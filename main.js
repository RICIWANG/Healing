/**
 * 心屿·随机疗愈亭 - Core Logic
 * ----------------------------
 * A minimalist healing portal powered by AI and Pollinations.ai.
 *
 * Configuration: Use the ⚙️ button to set up your API provider.
 * Supported: DeepSeek (recommended for China), Zhipu AI, Gemini, or custom OpenAI-compatible APIs.
 */
import {
    buildPromptSeeds,
    SYSTEM_PROMPT_STRICT,
    SYSTEM_PROMPT_CREATIVE,
    buildUserPrompt
} from './promptConfig.js';
import { builtinLibrary } from './builtinLibrary.js';
import { ZEN_PLAYLIST } from './zenPlaylist.js';
import { generateMoodSVG } from './minimalistSvg.js';
import {
    initAuth,
    login,
    register,
    logout,
    isAuthenticated,
    showAuthModal,
    closeAuthModal
} from './auth.js';

// Initialize authentication
initAuth();

// Expose auth functions to window for HTML access
window.showAuthModal = showAuthModal;
window.closeAuthModal = closeAuthModal;
window.handleLogin = async function(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    await login(email, password);
};

window.handleRegister = async function(event) {
    event.preventDefault();
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-password-confirm').value;

    if (password !== confirmPassword) {
        showToast("❌ 两次输入的密码不一致");
        return;
    }

    await register(email, password);
};

// --- ⚙️ Configuration ---
// API configuration is stored in localStorage only
// Use the ⚙️ button to configure your API provider

let currentProvider = localStorage.getItem('heal_api_provider') || '';
let currentApiKey = localStorage.getItem('heal_api_key') || '';
let currentApiBase = localStorage.getItem('heal_api_base') || '';
let currentApiModel = localStorage.getItem('heal_api_model') || '';

// Predefined provider configurations
const PROVIDER_CONFIGS = {
    gemini: {
        apiBase: 'https://generativelanguage.googleapis.com',
        model: 'gemini-2.0-flash'
    },
    deepseek: {
        apiBase: 'https://api.deepseek.com',
        model: 'deepseek-chat'
    },
    zhipu: {
        apiBase: 'https://open.bigmodel.cn/api/paas/v4',
        model: 'glm-4-flash'
    }
};

// Fill in missing config from provider defaults
if (currentProvider && PROVIDER_CONFIGS[currentProvider]) {
    if (!currentApiBase) currentApiBase = PROVIDER_CONFIGS[currentProvider].apiBase;
    if (!currentApiModel) currentApiModel = PROVIDER_CONFIGS[currentProvider].model;
}

// Log configuration status
if (!currentApiKey) {
    console.log('⚠️  No API key configured. Click ⚙️ to set up your API provider.');
} else {
    console.log('✅ API configured for provider:', currentProvider);
}

let textAbortController = null;

// --- 🌐 Unified API Helpers ---
async function fetchAIResponse(provider, base, key, model, systemPrompt, userPrompt, signal) {
    if (provider === 'gemini') {
        const url = `${base}/v1beta/models/${model || 'gemini-2.0-flash'}:generateContent?key=${key}`;
        const body = {
            contents: [{ parts: [{ text: userPrompt }] }]
        };
        if (systemPrompt) {
            body.systemInstruction = { parts: [{ text: systemPrompt }] };
        }
        return await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal
        });
    } else {
        const url = `${base}/chat/completions`;
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${key}`
        };
        const messages = [];
        if (systemPrompt) {
            messages.push({ role: "system", content: systemPrompt });
        }
        messages.push({ role: "user", content: userPrompt });
        const body = { model, messages };
        if (provider === 'deepseek' || provider === 'zhipu') {
            body.response_format = { type: "json_object" };
        }
        return await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(body),
            signal
        });
    }
}

async function parseAIResponse(provider, response) {
    const result = await response.json();
    if (provider === 'gemini') {
        return result.candidates[0].content.parts[0].text;
    } else {
        return result.choices[0].message.content;
    }
}

// --- 🧠 Application State ---
let currentMood = "";
let currentData = null; // 缓存当前显示的数据，便于实时切换风格
let isGenerating = false;
let isImageLoading = false;
let visualStyle = 'image'; // 'image', 'oil' or 'svg'
let imageTimeoutId = null;
let renderGeneration = 0; // 渲染代次计数器，用于丢弃过期的图片加载回调

// --- 🛡️ Button State Management ---
function getMoodButtons() {
    const buttons = document.querySelectorAll('.mood-btn');
    console.log(`getMoodButtons() found ${buttons.length} buttons`);
    return buttons;
}

function getStyleButtons() {
    const buttons = document.querySelectorAll('.style-btn');
    console.log(`getStyleButtons() found ${buttons.length} buttons`);
    return buttons;
}

function setButtonsDisabled(disabled) {
    console.log(`setButtonsDisabled(${disabled}) called`);

    try {
        const moodButtons = getMoodButtons();
        console.log(`Disabling ${moodButtons.length} mood buttons`);
        moodButtons.forEach((btn, index) => {
            btn.disabled = disabled;
            btn.style.opacity = disabled ? '0.5' : '1';
            btn.style.cursor = disabled ? 'not-allowed' : 'pointer';
        });

        const styleButtons = getStyleButtons();
        console.log(`Disabling ${styleButtons.length} style buttons`);
        styleButtons.forEach((btn, index) => {
            btn.disabled = disabled;
            btn.style.opacity = disabled ? '0.5' : '1';
            btn.style.cursor = disabled ? 'not-allowed' : 'pointer';
        });

        console.log(`✅ setButtonsDisabled(${disabled}) completed`);
    } catch (err) {
        console.error('Error in setButtonsDisabled:', err);
    }
}

// Force re-enable all buttons (call this from console if needed)
window.forceEnableButtons = function() {
    console.log('Force enabling all buttons...');
    setButtonsDisabled(false);
    showToast("✅ 按钮已重新启用");
};

function updateLoadingState(text) {
    const loader = document.getElementById('img-loader');
    if (loader) {
        loader.innerText = text;
    }
}

// --- 🛠️ Core Functions ---

/**
 * Toggle between image and SVG styles
 */
window.setVisualStyle = function (style) {
    visualStyle = style;
    document.querySelectorAll('.style-btn').forEach(btn => btn.classList.remove('active'));
    const targetBtn = document.getElementById(`style-${style}`);
    if (targetBtn) targetBtn.classList.add('active');

    let styleName = '国风';
    if (style === 'oil') styleName = '油画';
    if (style === 'svg') styleName = '简笔';
    showToast(`已切换至${styleName}风格`);

    // 实时重新渲染已加载的内容，增强交互体验
    if (currentData) {
        renderContent(currentData);
    }
};

/**
 * Update page background based on mood
 */
function updateBackground(mood) {
    document.body.style.background = `var(--mood-${mood})`;
}

/**
 * Display non-intrusive toast notification
 */
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 4000);
}

/**
 * Trigger breathing guidance text
 */
function triggerBreathing() {
    const guide = document.getElementById('breathing-guide');
    const messages = ["吸气... 感受身体的扩张", "呼气... 让烦恼随之流走", "吸气... 接纳当下的平静", "呼气... 肩膀放松，眉心舒展"];
    guide.innerText = messages[Math.floor(Math.random() * messages.length)];
    guide.style.opacity = 1;
    setTimeout(() => { guide.style.opacity = 0; }, 8000);
}

/**
 * Render content to the card and load image
 * 使用代次计数器（generation counter）彻底解决快速连续点击时的竞态问题：
 * 当 img.src 被重新赋值时，浏览器会中断前一张图的加载并触发 onerror，
 * 但此时 onerror 已经指向了新的闭包，导致新请求被错误地降级。
 * 通过在每个回调中检查代次是否匹配，过期事件会被静默丢弃。
 */
function renderContent(data) {
    // 禁用按钮防止重复点击
    isImageLoading = true;
    setButtonsDisabled(true);
    updateLoadingState("画卷展开中...");

    // 清理之前的未决图片加载超时
    if (imageTimeoutId) {
        clearTimeout(imageTimeoutId);
        imageTimeoutId = null;
    }

    // 递增代次，使所有之前绑定的回调自动失效
    renderGeneration++;
    const thisGeneration = renderGeneration;

    console.log(`Rendering content for generation ${thisGeneration}, mood: ${currentMood}`);
    console.log('Data keys:', Object.keys(data));
    console.log('Data.imagePrompt exists?', !!data.imagePrompt);

    currentData = data; // 保存当前数据以便实时切换风格时使用
    const card = document.getElementById('content-card');
    card.style.display = 'block';

    document.getElementById('healing-text').innerText = data.healingMessage || "";
    if (visualStyle === 'oil') {
        document.getElementById('poem-text').innerText = data.westernPoem || data.poem || "";
        document.getElementById('philosophy-text').innerText = data.westernPhilosophy || data.philosophy || "";
    } else {
        document.getElementById('poem-text').innerText = data.poem || "";
        document.getElementById('philosophy-text').innerText = data.philosophy || "";
    }

    const img = document.getElementById('main-image');
    const loader = document.getElementById('img-loader');

    console.log(`Starting render ${thisGeneration}, current renderGen=${renderGeneration}`);

    // 初始状态：显示加载中，隐藏图片
    img.style.display = 'none';
    loader.style.display = 'block';
    loader.innerText = "画卷展开中...";

    const seed = Math.floor(Math.random() * 1000000);
    const timestamp = Date.now();
    const uniqueId = `${thisGeneration}-${timestamp}`;

    console.log(`Image unique ID: ${uniqueId}`);

    // 定义加载成功处理——仅当代次匹配时才执行
    img.onload = (e) => {
        console.log(`✅ [${uniqueId}] Image onload triggered`);
        console.log(`  Generation check: this=${thisGeneration}, current=${renderGeneration}`);
        if (thisGeneration !== renderGeneration) {
            console.log(`  ⚠️  Skipping - generation mismatch`);
            return;
        }
        if (imageTimeoutId) {
            clearTimeout(imageTimeoutId);
            imageTimeoutId = null;
        }
        loader.style.display = 'none';
        img.style.display = 'block';
        isImageLoading = false;
        setButtonsDisabled(false);
        showToast("✨ AI 已为您绘制意境佳作");
        console.log(`✅ [${uniqueId}] Image displayed successfully`);
    };

    img.onerror = (e) => {
        console.error(`❌ [${uniqueId}] Image onerror triggered`);
        console.error(`  Generation check: this=${thisGeneration}, current=${renderGeneration}`);
        console.error(`  Error event:`, e);
        if (thisGeneration !== renderGeneration) {
            console.log(`  ⚠️  Skipping - generation mismatch`);
            return;
        }
        loader.innerText = "画卷展开失败，请重试";
        isImageLoading = false;
        setButtonsDisabled(false);
        showToast("图片加载失败");
    };

    // 处理视觉风格
    if (visualStyle === 'svg') {
        img.src = generateMoodSVG(currentMood);
        // SVG is generated instantly, so enable buttons immediately
        isImageLoading = false;
        setButtonsDisabled(false);
    } else {
        let promptText = data.imagePrompt || "landscape, zen atmosphere, minimalist";

        // 动态处理风格转换以确保画面契合
        if (visualStyle === 'oil') {
            promptText = promptText
                .replace(/chinese (ink wash|painting|style|art)/gi, "impressionist oil painting")
                .replace(/ink wash/gi, "oil painting");
            promptText = `${promptText}, western impressionist oil painting style, thick textured brushstrokes, rich warm colors, masterpiece, fine art, replace Chinese elements with Western elements`;
        } else {
            if (!promptText.toLowerCase().includes('ink wash') && !promptText.toLowerCase().includes('chinese')) {
                promptText = `${promptText}, traditional Chinese ink wash painting, minimalist light color style`;
            }
        }

        console.log("Image Prompt:", promptText.trim());

        // 简化图片加载：直接设置 img.src，让浏览器处理
        const currentSeed = seed;
        const aiUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText.trim())}?width=1024&height=640&nologo=true&seed=${currentSeed}&t=${timestamp}`;

        console.log(`[${uniqueId}] Loading image from:`, aiUrl.substring(0, 60) + '...');
        console.log(`[${uniqueId}] Full URL:`, aiUrl);
        console.log(`[${uniqueId}] Image source set - waiting for onload/onerror`);

        // 直接设置图片源，使用 img.onload 和 img.onerror 处理结果
        img.src = aiUrl;

        // 如果45秒后还没加载成功，使用备用图源
        // Pollinations.ai 图片生成通常需要 20-40 秒
        imageTimeoutId = setTimeout(() => {
            console.log(`⏱️  [${uniqueId}] Timeout check - thisGen=${thisGeneration}, renderGen=${renderGeneration}`);
            if (thisGeneration !== renderGeneration) {
                console.log(`  ⚠️  Skipping - generation mismatch`);
                return;
            }
            // 只有当图片还未显示时才使用备用图源
            if (loader.style.display !== 'none' && img.style.display === 'none') {
                console.warn(`⏱️  [${uniqueId}] Image timeout after 45s - using fallback`);
                loader.innerText = "正在捕捉意境...";
                const fallbackUrl = `https://picsum.photos/1024/640?random=${Date.now()}`;
                img.src = fallbackUrl;
                showToast("AI 绘图繁忙，为您呈现心境意境");
            } else if (img.style.display !== 'none') {
                console.log(`  ✅ Image already displayed, skipping fallback`);
            } else {
                console.log(`  ⏸️  Loader hidden, image may be loading`);
            }
        }, 45000);
    }

    // 平滑滚动到内容区
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Select a built-in mood
 */
window.selectMood = function (mood) {
    // 终止正在进行的 AI 文本生成请求，并重置 AI 生成状态，防止竞态覆盖内容
    if (textAbortController) {
        textAbortController.abort();
        textAbortController = null;
    }
    isGenerating = false;
    const btnStrict = document.getElementById('ai-trigger');
    const btnCreative = document.getElementById('ai-trigger-creative');
    if (btnStrict) {
        btnStrict.disabled = false;
        btnStrict.innerText = "✨ AI 考据生成";
    }
    if (btnCreative) {
        btnCreative.disabled = false;
        btnCreative.innerText = "🎨 AI 灵感创作";
    }

    currentMood = mood;
    updateBackground(mood);
    triggerBreathing();

    const list = builtinLibrary[mood];
    const randomPick = list[Math.floor(Math.random() * list.length)];
    renderContent(randomPick);
};

/**
 * Call AI for healing content (strict=real quotes only, creative=AI can create)
 */
window.generateAIContent = async function (mode = 'strict') {
    // Check authentication for AI features
    if (!isAuthenticated()) {
        showToast("⚠️ 此功能仅限注册用户使用");
        showAuthModal('login');
        return;
    }

    if (isGenerating) return;

    const btnStrict = document.getElementById('ai-trigger');
    const btnCreative = document.getElementById('ai-trigger-creative');
    isGenerating = true;
    if (btnStrict) btnStrict.disabled = true;
    if (btnCreative) btnCreative.disabled = true;
    const activeBtn = mode === 'strict' ? btnStrict : btnCreative;
    if (activeBtn) activeBtn.innerText = "✨ AI 构思中...";

    const moods = Object.keys(builtinLibrary);
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    currentMood = randomMood;
    updateBackground(randomMood);
    triggerBreathing();

    const { imageSeed, tone, theme, dynasty, philSource } = buildPromptSeeds();
    const systemPrompt = mode === 'strict' ? SYSTEM_PROMPT_STRICT : SYSTEM_PROMPT_CREATIVE;
    const userPrompt = buildUserPrompt(randomMood, theme, visualStyle, imageSeed, tone, dynasty, philSource);

    if (textAbortController) textAbortController.abort();
    textAbortController = new AbortController();

    try {
        if (!currentApiKey || currentApiKey === "YOUR_API_KEY_HERE") {
            throw new Error("KeyNotSet");
        }
        const response = await fetchAIResponse(
            currentProvider, currentApiBase, currentApiKey, currentApiModel,
            systemPrompt, userPrompt, textAbortController.signal
        );
        if (!response.ok) throw new Error("ApiError");

        let text = await parseAIResponse(currentProvider, response);
        const extractJSON = (str) => {
            const f = str.indexOf('{'), l = str.lastIndexOf('}');
            return (f !== -1 && l !== -1) ? str.substring(f, l + 1) : str;
        };
        const aiData = JSON.parse(extractJSON(text));
        renderContent(aiData);
        showToast("AI 已为您开启专属疗愈空间");
    } catch (err) {
        if (err.name === 'AbortError') { console.log('Request aborted.'); return; }
        console.error(err);
        if (err.message === "KeyNotSet") {
            showToast("请先在代码中配置 API Key。为您展示内置珍藏。");
        } else {
            showToast("AI 暂时休息，为您呈现内置珍藏。");
        }
        const list = builtinLibrary[randomMood];
        renderContent(list[Math.floor(Math.random() * list.length)]);
    } finally {
        setTimeout(() => {
            isGenerating = false;
            if (btnStrict) { btnStrict.disabled = false; btnStrict.innerText = "✨ AI 考据生成"; }
            if (btnCreative) { btnCreative.disabled = false; btnCreative.innerText = "🎨 AI 灵感创作"; }
        }, 1500);
    }
};

// --- 🗣️ Premium Voice Initialization for Natural TTS ---
let systemVoices = [];
function loadSystemVoices() {
    if ('speechSynthesis' in window) {
        systemVoices = window.speechSynthesis.getVoices();
        console.log("Loaded TTS Voices: ", systemVoices.map(v => v.name).join(', '));
    }
}
if ('speechSynthesis' in window) {
    // Initial attempt
    loadSystemVoices();
    // Some browsers need the event
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadSystemVoices;
    }
}

/**
 * Speak content using Web Speech API with Premium Natural Neural Voices
 */
window.speakContent = function () {
    if (!('speechSynthesis' in window)) {
        showToast("您的浏览器不支持朗读功能");
        return;
    }

    const healing = document.getElementById('healing-text').innerText;
    if (!healing || healing.trim() === '') {
        showToast("⚠️ 请先点击上方的「心境」生成文字后再朗读~");
        return;
    }

    window.speechSynthesis.cancel();

    const poem = document.getElementById('poem-text').innerText;
    const philosophy = document.getElementById('philosophy-text').innerText;

    const utterance = new SpeechSynthesisUtterance(`${healing}。诗云：${poem}。哲人云：${philosophy}`);
    utterance.lang = 'zh-CN';
    // 降低语速 (默认1.0)，0.72 更加沉稳从容
    utterance.rate = 0.72;
    // 降低音调 (默认1.0)，0.85 会让声音更低沉、温暖、不尖锐
    utterance.pitch = 0.85;
    // 略微降低音量，增强耳边的呢喃感
    utterance.volume = 0.9;

    // Advanced Voice Selection Logic
    if (systemVoices.length === 0) {
        systemVoices = window.speechSynthesis.getVoices();
    }

    let selectedVoice = null;

    // 1. Try to find premium neural voices (Microsoft / Google Online)
    const premiumKeywords = ['Xiaoxiao', 'Neural', 'Online', 'Google 普通话'];
    for (let kw of premiumKeywords) {
        selectedVoice = systemVoices.find(v => v.lang.includes('zh') && v.name.includes(kw));
        if (selectedVoice) break;
    }

    // 2. Fallback to any Chinese voice
    if (!selectedVoice) {
        selectedVoice = systemVoices.find(v => v.lang === 'zh-CN' || v.lang === 'zh-HK' || v.lang === 'zh-TW');
    }

    if (selectedVoice) {
        utterance.voice = selectedVoice;
        console.log("Using Voice:", selectedVoice.name);
    }

    window.speechSynthesis.speak(utterance);
};

/**
 * Save functionality - Download as text file
 */
window.saveContext = async function () {
    // Check authentication for save feature
    if (!isAuthenticated()) {
        showToast("⚠️ 此功能仅限注册用户使用");
        showAuthModal('login');
        return;
    }

    const healing = document.getElementById('healing-text').innerText;
    const poem = document.getElementById('poem-text').innerText;
    const philosophy = document.getElementById('philosophy-text').innerText;
    const img = document.getElementById('main-image');

    // 检查是否有内容
    if (!healing && !poem) {
        showToast("⚠️ 请先选择一个心情后再保存");
        return;
    }

    showToast("📸 正在保存疗愈内容...");

    try {
        // 获取当前图片
        let imageBase64 = '';
        let imageAlt = '';

        if (img && img.src && !img.src.startsWith('data:') && !img.src.includes('svg')) {
            try {
                const response = await fetch(img.src);
                const blob = await response.blob();
                imageBase64 = await new Promise((resolve) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result);
                    reader.readAsDataURL(blob);
                });
                imageAlt = img.alt || '疗愈意境图';
            } catch (err) {
                console.warn('Failed to fetch image:', err);
            }
        } else if (img.src && img.src.includes('svg')) {
            // SVG 文件，直接使用 URL
            imageBase64 = img.src;
            imageAlt = '疗愈意境图';
        }

        // 随机选择一首古典音乐
        const randomMusic = ZEN_PLAYLIST[Math.floor(Math.random() * ZEN_PLAYLIST.length)];
        const moodName = currentMood ? getMoodName(currentMood) : '未知';
        const date = new Date().toLocaleString('zh-CN');

        // 创建 HTML 文件
        const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>心屿·疗愈 - ${moodName}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Georgia', 'Noto Serif SC', serif;
            background: linear-gradient(135deg, #fcfbf7 0%, #f0f4f8 100%);
            min-height: 100vh;
            padding: 40px 20px;
            color: #2c2c2c;
            line-height: 1.8;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 60px;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.08);
        }
        .header {
            text-align: center;
            margin-bottom: 40px;
            padding-bottom: 30px;
            border-bottom: 2px solid #f0f0f0;
        }
        .header h1 {
            font-size: 2.5rem;
            color: #1a1a1a;
            margin-bottom: 10px;
            letter-spacing: 2px;
        }
        .header .date {
            color: #999;
            font-size: 0.9rem;
        }
        .mood {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 8px 24px;
            border-radius: 20px;
            font-size: 0.9rem;
            margin-top: 20px;
        }
        .image-section {
            text-align: center;
            margin: 40px 0;
        }
        .image-section img {
            max-width: 100%;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.12);
        }
        .section {
            margin: 40px 0;
            padding: 30px;
            background: #fafafa;
            border-radius: 12px;
            border-left: 4px solid #667eea;
        }
        .section-label {
            font-size: 0.85rem;
            color: #999;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
        }
        .section-content {
            font-size: 1.1rem;
            color: #333;
            white-space: pre-wrap;
        }
        .music-section {
            text-align: center;
            margin: 40px 0;
            padding: 30px;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            border-radius: 12px;
        }
        .music-section h3 {
            margin-bottom: 20px;
            color: #4a5568;
        }
        .music-title {
            color: #666;
            font-size: 1rem;
            font-style: italic;
        }
        .footer {
            text-align: center;
            margin-top: 60px;
            padding-top: 30px;
            border-top: 2px solid #f0f0f0;
            color: #999;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>心屿·疗愈</h1>
            <div class="date">${date}</div>
            <div class="mood">${moodName}</div>
        </div>

        ${imageBase64 ? `
        <div class="image-section">
            <img src="${imageBase64}" alt="${imageAlt}">
        </div>
        ` : ''}

        <div class="section">
            <div class="section-label">疗愈寄语</div>
            <div class="section-content">${healing || '暂无内容'}</div>
        </div>

        <div class="section">
            <div class="section-label">诗意哲思</div>
            <div class="section-content">${poem || '暂无内容'}</div>
        </div>

        <div class="section">
            <div class="section-label">哲思</div>
            <div class="section-content">${philosophy || '暂无内容'}</div>
        </div>

        <div class="music-section">
            <h3>🎵 推荐禅乐</h3>
            <p class="music-title">${randomMusic.composer} - ${randomMusic.title}</p>
            <p style="font-size: 0.85rem; color: #999; margin-top: 8px;">
                （请在心屿·疗愈亭应用中播放）
            </p>
        </div>

        <div class="footer">
            <p>—— 愿你在这片刻得到宁静 ——</p>
            <p style="margin-top: 10px; font-size: 0.8rem;">© 心屿·随机疗愈亭</p>
        </div>
    </div>
</body>
</html>`;

        // 下载 HTML 文件
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const safeDate = new Date().toISOString().split('T')[0];
        a.download = `心屿疗愈-${moodName}-${safeDate}.html`;
        a.click();
        URL.revokeObjectURL(url);

        showToast("📸 疗愈内容已保存至您的设备");

    } catch (err) {
        console.error('Save failed:', err);
        showToast("保存失败，请重试");
    }
};

// Helper function to get mood name in Chinese
function getMoodName(mood) {
    const moodNames = {
        'tired': '疲惫',
        'lonely': '孤单',
        'nostalgic': '怀旧',
        'anxious': '焦虑',
        'lost': '迷茫',
        'longing': '渴望'
    };
    return moodNames[mood] || mood;
}

/**
 * Zen modal and Audio controls
 */
let isMusicPlaying = false;
let currentTrackIndex = 'random';

// 动态构建音频下拉选择菜单，实现列表与 UI 的解耦
function initMusicSelect() {
    const select = document.getElementById('select-zen-music');
    if (!select) return;

    let html = `<option value="random">🔀 随机播放</option>`;

    ZEN_PLAYLIST.forEach((track, idx) => {
        html += `<option value="${idx}">${track.title} (本地文件)</option>`;
    });

    select.innerHTML = html;
}

window.showZenTip = function () {
    const modal = document.getElementById('zen-modal');
    modal.style.display = 'flex';
    updateZenUI();
};

window.closeModal = function () {
    document.getElementById('zen-modal').style.display = 'none';
};

let isAudioLoading = false;

// 统一停止所有音频（包括 Web Audio 和 audio 元素）
window.stopAllAudio = async function() {
    console.log('🛑 stopAllAudio called');

    // 停止音频元素
    const audio = document.getElementById('bg-music');
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }

    // 重置状态
    isMusicPlaying = false;
    isAudioLoading = false;

    console.log('🛑 stopAllAudio completed');
};

// 强制停止所有音频（可在控制台调用）
window.forceStopAll = function() {
    console.log('🚨 forceStopAll called');
    stopAllAudio();
    updateZenUI();
    showToast("🚨 已强制停止所有音频");
};

window.toggleZenPlay = async function () {
    if (!isMusicPlaying) {
        const select = document.getElementById('select-zen-music');
        if (select && select.value !== 'random') {
            playSpecificTrack(parseInt(select.value));
        } else {
            playRandomZenTrack();
        }
    } else {
        await stopAllAudio();
        isMusicPlaying = false;
        isAudioLoading = false;
        updateZenUI();
        showToast("🍃 音乐已暂停");
    }
};

window.changeZenMusic = async function () {
    const select = document.getElementById('select-zen-music');
    currentTrackIndex = select.value;

    // 停止当前播放的所有音频
    await stopAllAudio();

    if (currentTrackIndex === 'random') {
        playRandomZenTrack();
    } else {
        playSpecificTrack(parseInt(currentTrackIndex));
    }
};

window.playSpecificTrack = async function (index) {
    const track = ZEN_PLAYLIST[index];

    console.log(`🎵 playSpecificTrack called: ${track.title}, composer: ${track.composer}`);

    document.getElementById('zen-current-track').innerText = `${track.composer} - ${track.title}`;

    isAudioLoading = true;
    updateZenUI();

    // 停止之前的所有音频
    await stopAllAudio();

    // 使用 audio 元素播放
    const audio = document.getElementById('bg-music');
    const volume = document.getElementById('zen-volume-slider').value / 100;

    audio.src = track.url;
    audio.volume = volume;

    console.log(`🎵 Playing audio file: ${track.url}`);

    audio.play().then(() => {
        console.log(`🎵 Audio started successfully`);
        isMusicPlaying = true;
        isAudioLoading = false;
        updateZenUI();
        showToast(`🍃 正在播放: ${track.title}`);
    }).catch(err => {
        console.error("Audio play failed:", err);
        isAudioLoading = false;
        isMusicPlaying = false;
        updateZenUI();
        showToast("音频播放失败 - 请检查网络连接");
    });
};

window.playRandomZenTrack = async function () {
    // 停止当前播放
    await stopAllAudio();

    const randomIndex = Math.floor(Math.random() * ZEN_PLAYLIST.length);
    await playSpecificTrack(randomIndex);
    document.getElementById('select-zen-music').value = 'random';
};


window.adjustZenVolume = function () {
    const audio = document.getElementById('bg-music');
    const slider = document.getElementById('zen-volume-slider');
    const display = document.getElementById('zen-volume-display');

    audio.volume = slider.value / 100;
    display.innerText = `${slider.value}%`;
};

window.updateZenUI = function () {
    const btn = document.getElementById('btn-toggle-zen-play');
    if (isAudioLoading) {
        btn.innerText = "加载中...";
        btn.disabled = true;
        btn.style.background = "#555";
    } else {
        btn.disabled = false;
        if (isMusicPlaying) {
            btn.innerText = "暂停音乐";
            btn.style.background = "#8c7a64";
        } else {
            btn.innerText = "开启音乐";
            btn.style.background = "#333";
        }
    }
};
// 监听音频播放状态
const bgMusic = document.getElementById('bg-music');

bgMusic.addEventListener('play', function() {
    console.log('🎵 Audio element started playing');
});

bgMusic.addEventListener('pause', function() {
    console.log('⏸️ Audio element paused');
    // 如果不是用户主动暂停，可能是切换曲目
    if (isMusicPlaying && !isAudioLoading) {
        // 这可能是一个异常的暂停
    }
});

bgMusic.addEventListener('ended', function () {
    console.log('🎵 Audio ended, playing next track');
    if (currentTrackIndex === 'random') {
        playRandomZenTrack();
    } else {
        let nextIndex = parseInt(currentTrackIndex) + 1;
        if (nextIndex >= ZEN_PLAYLIST.length) nextIndex = 0;
        document.getElementById('select-zen-music').value = nextIndex.toString();
        currentTrackIndex = nextIndex.toString();
        playSpecificTrack(nextIndex);
    }
});

bgMusic.addEventListener('error', function(e) {
    // 只有当正在尝试播放音频文件时才显示错误
    if (bgMusic.src && bgMusic.src !== window.location.href && !bgMusic.src.endsWith('/')) {
        console.error('🎵 Audio error:', e);
        showToast("音频播放出错");
    } else {
        // 忽略空 src 的错误
        console.log('🎵 Audio element error (expected for Web Audio sounds)');
    }
});

// --- ⚙️ API Settings Modal Functions ---
window.openSettingsModal = function () {
    document.getElementById('select-provider').value = currentProvider;
    document.getElementById('input-api-key').value = currentApiKey;
    document.getElementById('input-api-base').value = currentApiBase;
    document.getElementById('input-api-model').value = currentApiModel;
    document.getElementById('test-result').style.display = 'none';
    document.getElementById('settings-modal').style.display = 'flex';
};

window.closeSettingsModal = function () {
    document.getElementById('settings-modal').style.display = 'none';
};

window.onProviderChange = function () {
    const provider = document.getElementById('select-provider').value;
    const baseInput = document.getElementById('input-api-base');
    const modelInput = document.getElementById('input-api-model');

    if (provider === 'gemini') {
        baseInput.value = 'https://generativelanguage.googleapis.com';
        modelInput.value = 'gemini-2.0-flash';
    } else if (provider === 'deepseek') {
        baseInput.value = 'https://api.deepseek.com';
        modelInput.value = 'deepseek-chat';
    } else if (provider === 'zhipu') {
        baseInput.value = 'https://open.bigmodel.cn/api/paas/v4';
        modelInput.value = 'glm-4-flash';
    } else {
        baseInput.value = '';
        modelInput.value = '';
    }
};

window.saveSettings = function () {
    const provider = document.getElementById('select-provider').value;
    const key = document.getElementById('input-api-key').value.trim();
    let base = document.getElementById('input-api-base').value.trim();
    const model = document.getElementById('input-api-model').value.trim();

    if (base.endsWith('/')) {
        base = base.slice(0, -1);
    }

    localStorage.setItem('heal_api_provider', provider);
    currentProvider = provider;

    if (key) {
        localStorage.setItem('heal_api_key', key);
        currentApiKey = key;
    } else {
        localStorage.removeItem('heal_api_key');
        currentApiKey = '';
    }

    if (base) {
        localStorage.setItem('heal_api_base', base);
        currentApiBase = base;
    }

    if (model) {
        localStorage.setItem('heal_api_model', model);
        currentApiModel = model;
    }

    closeSettingsModal();
    showToast("⚙️ API 配置保存成功");
};

window.testConnection = async function () {
    const btn = document.getElementById('btn-test-connection');
    const resultDiv = document.getElementById('test-result');

    const provider = document.getElementById('select-provider').value;
    const key = document.getElementById('input-api-key').value.trim();
    let base = document.getElementById('input-api-base').value.trim() || DEFAULT_API_BASE;
    const model = document.getElementById('input-api-model').value.trim();

    if (base.endsWith('/')) {
        base = base.slice(0, -1);
    }

    btn.disabled = true;
    btn.innerText = "测试中...";
    resultDiv.style.display = 'block';
    resultDiv.style.background = '#fcf8e3';
    resultDiv.style.color = '#8a6d3b';
    resultDiv.innerText = "⏳ 正在连接 API 节点，请稍候...";

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        const response = await fetchAIResponse(
            provider,
            base,
            key,
            model,
            null,
            "你好，请只回复'ping',输出json格式",
            controller.signal
        );

        clearTimeout(timeoutId);

        if (response.ok) {
            resultDiv.style.background = '#dff0d8';
            resultDiv.style.color = '#3c763d';
            resultDiv.innerText = `✅ 连接成功！节点响应正常。`;
        } else {
            const errBody = await response.text().catch(() => "");
            resultDiv.style.background = '#f2dede';
            resultDiv.style.color = '#a94442';
            resultDiv.innerText = `❌ 连接失败，服务器返回状态码 ${response.status}。\n详情: ${errBody.substring(0, 100)}`;
        }
    } catch (err) {
        resultDiv.style.background = '#f2dede';
        resultDiv.style.color = '#a94442';
        if (err.name === 'AbortError') {
            resultDiv.innerText = `❌ 连接超时 (8s)。说明您的网络无法直接访问该 API 节点。如果您在中国大陆，请开启全局代理 VPN，或使用可用的国内代理 Base URL。`;
        } else {
            resultDiv.innerText = `❌ 网络连接异常: ${err.message || err}。请检查您的网络连接或代理地址。`;
        }
    } finally {
        btn.disabled = false;
        btn.innerText = "测试连接";
    }
};

// Initial state
initMusicSelect();

// Initialize audio volume on page load
const initialVolume = document.getElementById('zen-volume-slider').value / 100;
const audioElement = document.getElementById('bg-music');
if (audioElement) {
    audioElement.volume = initialVolume;
}

// Auth form handlers (called from HTML)
window.handleLogin = async function(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    await login(email, password);
};

window.handleRegister = async function(event) {
    event.preventDefault();
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-password-confirm').value;

    if (password !== confirmPassword) {
        showToast("❌ 两次输入的密码不一致");
        return;
    }

    await register(email, password);
};

// Export auth functions to window for HTML access
window.showAuthModal = function(mode) {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;

    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (mode === 'register') {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    } else {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    }

    modal.style.display = 'flex';
};

window.closeAuthModal = function() {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        modal.style.display = 'none';
    }
};

console.log("Healing Pavilion Initialized.");
