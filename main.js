/**
 * 心屿·随机疗愈亭 - Core Logic
 * ----------------------------
 * A minimalist healing portal powered by Gemini 2.0 Flash and Pollinations.ai.
 */
import {
    buildPromptSeeds,
    SYSTEM_PROMPT_STRICT,
    SYSTEM_PROMPT_CREATIVE,
    SYSTEM_PROMPT_MUSIC,
    buildUserPrompt,
    buildMusicUserPrompt
} from './promptConfig.js';
import { builtinLibrary } from './builtinLibrary.js';
import { ZEN_PLAYLIST } from './zenPlaylist.js';
import { generateMoodSVG } from './minimalistSvg.js';

// --- ⚙️ Configuration ---
const DEFAULT_API_KEY = "AIzaSyA5qOyQbMAouDl_UZmu0S_ZGAfueg8ypl8";
const DEFAULT_API_BASE = "https://generativelanguage.googleapis.com";

let currentProvider = localStorage.getItem('heal_api_provider') || 'gemini';
let currentApiKey = localStorage.getItem('heal_api_key') || localStorage.getItem('gemini_api_key') || DEFAULT_API_KEY;
let currentApiBase = localStorage.getItem('heal_api_base') || localStorage.getItem('gemini_api_base') || DEFAULT_API_BASE;
let currentApiModel = localStorage.getItem('heal_api_model') || (currentProvider === 'gemini' ? 'gemini-2.0-flash' : '');

let activeAbortController = null;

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
let visualStyle = 'image'; // 'image', 'oil' or 'svg'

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
 */
function renderContent(data) {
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

    // 初始状态：显示加载中，隐藏图片
    img.style.display = 'none';
    loader.style.display = 'block';
    loader.innerText = "画卷展开中...";

    const seed = Math.floor(Math.random() * 1000000);
    let isFallbackActive = false;

    // 随机备用图片 (Nature/Zen 风格)
    const fallbackUrl = `https://picsum.photos/1024/640?random=${seed}`;

    img.onload = null;
    img.onerror = null;

    // 定义加载成功处理
    img.onload = () => {
        loader.style.display = 'none';
        img.style.display = 'block';
        if (img.src.includes('pollinations')) {
            showToast("✨ AI 已为您绘制意境佳作");
        } else if (isFallbackActive) {
            showToast("AI 绘图繁忙，为您呈现心境意境");
        }
    };

    // 定义加载失败处理
    img.onerror = () => {
        if (!isFallbackActive && visualStyle !== 'svg') {
            isFallbackActive = true;
            console.warn("Primary image failed, switching to random fallback");
            loader.innerText = "正在捕捉意境...";
            img.src = fallbackUrl;
        } else {
            loader.innerText = "画卷展开失败，请重试";
            showToast("网络连接异常，请检查网络");
        }
    };

    // 处理视觉风格
    if (visualStyle === 'svg') {
        img.src = generateMoodSVG(currentMood);
    } else {
        let promptText = data.imagePrompt || "landscape, zen atmosphere, minimalist";

        // 动态处理风格转换以确保画面契合
        if (visualStyle === 'oil') {
            // 将可能的国风关键词替换为西方油画艺术风格
            promptText = promptText
                .replace(/chinese (ink wash|painting|style|art)/gi, "impressionist oil painting")
                .replace(/ink wash/gi, "oil painting");
            promptText = `${promptText}, western impressionist oil painting style, thick textured brushstrokes, rich warm colors, masterpiece, fine art, replace Chinese elements with Western elements`;
        } else {
            // 确保国风下含有水墨/淡彩风格
            if (!promptText.toLowerCase().includes('ink wash') && !promptText.toLowerCase().includes('chinese')) {
                promptText = `${promptText}, traditional Chinese ink wash painting, minimalist light color style`;
            }
        }

        const aiUrl = `https://gen.pollinations.ai/image/${encodeURIComponent(promptText.trim())}?key=${"sk_Hdxx44pPVtHNZiCJRNosKjfnAGEiriyC"}&width=1024&height=640&nologo=true&seed=${seed}`;
        console.log("Image Prompt:", promptText.trim());

        // 设置安全超时（12秒），如果 AI 绘图长时间没响应则强制切换到备用
        setTimeout(() => {
            if (loader.style.display !== 'none' && !isFallbackActive) {
                console.warn("AI Image timeout, triggering fallback");
                img.onerror();
            }
        }, 12000);

        img.src = aiUrl;
    }

    // 平滑滚动到内容区
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Select a built-in mood
 */
window.selectMood = function (mood) {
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

    if (activeAbortController) activeAbortController.abort();
    activeAbortController = new AbortController();

    try {
        if (!currentApiKey || currentApiKey === "YOUR_API_KEY_HERE") {
            throw new Error("KeyNotSet");
        }
        const response = await fetchAIResponse(
            currentProvider, currentApiBase, currentApiKey, currentApiModel,
            systemPrompt, userPrompt, activeAbortController.signal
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
window.saveContext = function () {
    const healing = document.getElementById('healing-text').innerText;
    const poem = document.getElementById('poem-text').innerText;
    const philosophy = document.getElementById('philosophy-text').innerText;

    const content = `【心屿·疗愈寄语】\n\n${healing}\n\n${poem}\n\n${philosophy}\n\n—— 愿你在这片刻得到宁静。`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeDate = new Date().toISOString().split('T')[0];
    a.download = `心屿疗愈-${safeDate}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    showToast("📸 疗愈文字已保存至您的设备");
};

/**
 * Zen modal and Audio controls
 */
let isMusicPlaying = false;
let currentTrackIndex = 'random';

// 动态构建音频下拉选择菜单，实现列表与 UI 的解耦
function initMusicSelect() {
    const select = document.getElementById('select-zen-music');
    if (!select) return;

    let html = `
        <option value="random">🔀 随机播放 (全沉浸曲库)</option>
        <option value="ai-music">✨ AI 随心乐章 (大模型实时生成)</option>
    `;

    const classical = ZEN_PLAYLIST.filter(t => t.category === 'guqin' || t.category === 'piano');
    const nature = ZEN_PLAYLIST.filter(t => t.category !== 'guqin' && t.category !== 'piano');

    if (classical.length > 0) {
        html += `<optgroup label="🎵 古典与传统">`;
        classical.forEach(track => {
            const idx = ZEN_PLAYLIST.indexOf(track);
            html += `<option value="${idx}">${track.title}</option>`;
        });
        html += `</optgroup>`;
    }

    if (nature.length > 0) {
        html += `<optgroup label="🍃 自然与冥想">`;
        nature.forEach(track => {
            const idx = ZEN_PLAYLIST.indexOf(track);
            html += `<option value="${idx}">${track.title}</option>`;
        });
        html += `</optgroup>`;
    }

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

window.toggleZenPlay = function () {
    const audio = document.getElementById('bg-music');
    if (!isMusicPlaying) {
        if (!audio.src || audio.src.endsWith('undefined') || audio.src === window.location.href) {
            const select = document.getElementById('select-zen-music');
            if (select && select.value === 'ai-music') {
                playAIMusic();
            } else if (select && select.value !== 'random') {
                playSpecificTrack(parseInt(select.value));
            } else {
                playRandomZenTrack();
            }
        } else {
            isAudioLoading = true;
            updateZenUI();
            audio.play().then(() => {
                isMusicPlaying = true;
                isAudioLoading = false;
                updateZenUI();
                showToast(`🍃 正在播放: ${document.getElementById('zen-current-track').innerText}`);
            }).catch(err => {
                isAudioLoading = false;
                updateZenUI();
                console.error("Audio playback failed:", err);
                showToast("请重试或检查网络");
            });
        }
    } else {
        audio.pause();
        isMusicPlaying = false;
        isAudioLoading = false;
        updateZenUI();
        showToast("🍃 静心已暂停");
    }
};

window.changeZenMusic = function () {
    const select = document.getElementById('select-zen-music');
    currentTrackIndex = select.value;

    if (currentTrackIndex === 'random') {
        playRandomZenTrack();
    } else if (currentTrackIndex === 'ai-music') {
        playAIMusic();
    } else {
        playSpecificTrack(parseInt(currentTrackIndex));
    }
};

window.playSpecificTrack = function (index) {
    const audio = document.getElementById('bg-music');
    const track = ZEN_PLAYLIST[index];

    audio.src = track.src;
    document.getElementById('zen-current-track').innerText = track.title;

    isAudioLoading = true;
    updateZenUI();

    audio.play().then(() => {
        isMusicPlaying = true;
        isAudioLoading = false;
        updateZenUI();
        showToast(`🍃 正在播放: ${track.title}`);
    }).catch(err => {
        isAudioLoading = false;
        isMusicPlaying = false;
        updateZenUI();
        console.error("Play specific track failed:", err);
        // Provide very specific feedback on why audio failed
        if (err.name === 'NotAllowedError') {
            showToast("❌ 浏览器阻止了自动播放，请先随便点击一下页面！");
        } else if (err.name === 'NotSupportedError') {
            showToast("❌ 浏览器不支持此音频格式 (OGG/MP3)");
        } else {
            showToast(`❌ 加载失败 (${err.name}): 网络受限或跨域拦截，请使用代理`);
        }
    });
};

window.playRandomZenTrack = function () {
    const randomIndex = Math.floor(Math.random() * ZEN_PLAYLIST.length);
    playSpecificTrack(randomIndex);
    document.getElementById('select-zen-music').value = 'random';
};

/**
 * Play AI-generated music via Pollinations audio API
 */
window.playAIMusic = async function () {
    const audio = document.getElementById('bg-music');
    document.getElementById('zen-current-track').innerText = "✨ AI 正在谱曲中...";
    isAudioLoading = true;
    updateZenUI();
    showToast("🎵 正在召唤大模型创作疗愈乐章...");

    if (activeAbortController) activeAbortController.abort();
    activeAbortController = new AbortController();

    try {
        if (!currentApiKey || currentApiKey === "YOUR_API_KEY_HERE") {
            throw new Error("KeyNotSet");
        }
        const mood = currentMood || "tired";
        const response = await fetchAIResponse(
            currentProvider, currentApiBase, currentApiKey, currentApiModel,
            SYSTEM_PROMPT_MUSIC, buildMusicUserPrompt(mood, visualStyle),
            activeAbortController.signal
        );
        if (!response.ok) throw new Error("ApiError");

        let musicPrompt = await parseAIResponse(currentProvider, response);
        musicPrompt = musicPrompt.trim().replace(/^["']|["']$/g, '');
        console.log("Generated Music Prompt:", musicPrompt);

        const audioUrl = `https://gen.pollinations.ai/audio/${encodeURIComponent(musicPrompt)}?model=elevenmusic&key=${currentApiKey}`;
        audio.src = audioUrl;
        document.getElementById('zen-current-track').innerText = `✨ AI 乐章`;

        audio.play().then(() => {
            isMusicPlaying = true;
            isAudioLoading = false;
            updateZenUI();
            showToast(`🌿 正在播放 AI 实时谱曲`);
        }).catch(err => {
            isAudioLoading = false;
            isMusicPlaying = false;
            updateZenUI();
            console.error("AI Music play failed:", err);
            showToast("音频播放失败，可能是浏览器自动播放限制，请点击按钮重试。");
        });
    } catch (err) {
        if (err.name === 'AbortError') { console.log('Music request aborted.'); return; }
        console.error(err);
        isAudioLoading = false;
        isMusicPlaying = false;
        updateZenUI();
        showToast("⚠️ AI 谱曲失败，为您随机播放内置禅乐");
        playRandomZenTrack();
    }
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
            btn.innerText = "暂停静心";
            btn.style.background = "#8c7a64";
        } else {
            btn.innerText = "开启静心";
            btn.style.background = "#333";
        }
    }
};

document.getElementById('bg-music').addEventListener('ended', function () {
    if (currentTrackIndex === 'random') {
        playRandomZenTrack();
    } else if (currentTrackIndex === 'ai-music') {
        playAIMusic();
    } else {
        let nextIndex = parseInt(currentTrackIndex) + 1;
        if (nextIndex >= ZEN_PLAYLIST.length) nextIndex = 0;
        document.getElementById('select-zen-music').value = nextIndex.toString();
        currentTrackIndex = nextIndex.toString();
        playSpecificTrack(nextIndex);
    }
});

// --- ⚙️ API Settings Modal Functions ---
window.openSettingsModal = function () {
    document.getElementById('select-provider').value = currentProvider;
    document.getElementById('input-api-key').value = currentApiKey === DEFAULT_API_KEY ? '' : currentApiKey;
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
        currentApiKey = DEFAULT_API_KEY;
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
            key || DEFAULT_API_KEY,
            model,
            null,
            "你好，请只回复'ping'。",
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
console.log("Healing Pavilion Initialized.");
