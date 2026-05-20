/**
 * 心屿·随机疗愈亭 - Core Logic
 * ----------------------------
 * A minimalist healing portal powered by Gemini 2.0 Flash and Pollinations.ai.
 */
import { buildPromptSeeds, OUTPUT_FIELD_HINTS } from './promptConfig.js';
import { builtinLibrary } from './builtinLibrary.js';
import { ZEN_PLAYLIST } from './zenPlaylist.js';

// --- ⚙️ Configuration ---
const DEFAULT_API_KEY = "AIzaSyA5qOyQbMAouDl_UZmu0S_ZGAfueg8ypl8";
const DEFAULT_API_BASE = "https://generativelanguage.googleapis.com";

let currentProvider = localStorage.getItem('heal_api_provider') || 'gemini';
let currentApiKey = localStorage.getItem('heal_api_key') || localStorage.getItem('gemini_api_key') || DEFAULT_API_KEY;
let currentApiBase = localStorage.getItem('heal_api_base') || localStorage.getItem('gemini_api_base') || DEFAULT_API_BASE;
let currentApiModel = localStorage.getItem('heal_api_model') || (currentProvider === 'gemini' ? 'gemini-2.0-flash' : '');

// --- 🌐 Unified API Helpers ---
async function fetchAIResponse(provider, base, key, model, promptText, signal) {
    if (provider === 'gemini') {
        const url = `${base}/v1beta/models/${model || 'gemini-2.0-flash'}:generateContent?key=${key}`;
        return await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }]
            }),
            signal
        });
    } else {
        // OpenAI Compatible (DeepSeek, Zhipu, Custom)
        const url = `${base}/chat/completions`;
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${key}`
        };
        const body = {
            model: model,
            messages: [
                {
                    role: "system",
                    content: "你是一个疗愈助手。你必须严格按照指定的 JSON 格式输出响应，不要有任何 Markdown 代码块包裹，不要有任何解释文字。"
                },
                {
                    role: "user",
                    content: promptText
                }
            ]
        };
        // Zhipu and Deepseek support JSON mode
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

function generateMoodSVG(mood) {
    const width = 600, height = 400;
    let svgStr = "";

    // Common gradient definitions
    const defs = `
        <defs>
            <linearGradient id='softFade' x1='0%' y1='0%' x2='0%' y2='100%'>
                <stop offset='0%' style='stop-color:#faf8f2;stop-opacity:1' />
                <stop offset='100%' style='stop-color:#f0ebe2;stop-opacity:1' />
            </linearGradient>
            <linearGradient id='mist' x1='0%' y1='0%' x2='0%' y2='100%'>
                <stop offset='0%' style='stop-color:#faf8f2;stop-opacity:0' />
                <stop offset='100%' style='stop-color:#e8e4db;stop-opacity:0.6' />
            </linearGradient>
        </defs>
    `;

    switch (mood) {
        case "tired":
            // Gentle ripples, soft mountains, resting moon
            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                ${defs}
                <rect width='${width}' height='${height}' fill='url(#softFade)'/>
                <!-- Soft mountain silhouette -->
                <path d='M0,320 Q150,280 300,310 Q450,290 600,330 L600,400 L0,400 Z' fill='#d4c8bc' opacity='0.5'/>
                <path d='M0,340 Q200,300 400,330 Q500,320 600,350 L600,400 L0,400 Z' fill='#c9bda8' opacity='0.4'/>
                <!-- Gentle water ripples -->
                <path d='M100,350 Q200,345 300,350 T500,350' stroke='#a89884' fill='none' stroke-width='1' stroke-opacity='0.3'/>
                <path d='M120,360 Q220,355 320,360 T520,360' stroke='#a89884' fill='none' stroke-width='1' stroke-opacity='0.2'/>
                <!-- Resting moon -->
                <circle cx='480' cy='80' r='25' fill='#e8dcc8' opacity='0.6'/>
                <circle cx='475' cy='75' r='20' fill='#f0ebe2' opacity='0.4'/>
                <!-- Floating particles -->
                <circle cx='150' cy='200' r='2' fill='#bfae9a' opacity='0.4'/>
                <circle cx='350' cy='150' r='1.5' fill='#bfae9a' opacity='0.3'/>
                <circle cx='250' cy='250' r='2' fill='#bfae9a' opacity='0.35'/>
                <text x='300' y='380' text-anchor='middle' fill='#8c7a64' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 倦 ·</text>
            </svg>`;
            break;

        case "lonely":
            // Single boat, vast water, distant shore
            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                ${defs}
                <rect width='${width}' height='${height}' fill='#f7f3ed'/>
                <!-- Distant shore line -->
                <path d='M0,280 Q300,270 600,285 L600,400 L0,400 Z' fill='#d0c6b8' opacity='0.3'/>
                <!-- Water waves (gentle, distant) -->
                <path d='M0,300 Q150,295 300,300 T600,300' stroke='#b8a896' fill='none' stroke-width='0.8' opacity='0.4'/>
                <path d='M0,315 Q150,310 300,315 T600,315' stroke='#b8a896' fill='none' stroke-width='0.6' opacity='0.3'/>
                <path d='M0,330 Q150,325 300,330 T600,330' stroke='#b8a896' fill='none' stroke-width='0.5' opacity='0.2'/>
                <!-- Single boat -->
                <path d='M280,270 Q300,260 320,270 L315,280 L285,280 Z' fill='#7f6e5d' opacity='0.7'/>
                <line x1='300' y1='260' x2='300' y2='240' stroke='#8a7a6a' stroke-width='1.5' opacity='0.6'/>
                <path d='M300,240 Q320,245 300,255 Q280,245 300,240' fill='#c9b8a8' opacity='0.5'/>
                <!-- Mist overlay -->
                <rect width='${width}' height='${height}' fill='url(#mist)'/>
                <!-- Gentle moon glow -->
                <circle cx='150' cy='100' r='40' fill='#e0d6c8' opacity='0.2'/>
                <circle cx='150' cy='100' r='25' fill='#f0ebe2' opacity='0.4'/>
                <text x='300' y='380' text-anchor='middle' fill='#7f6e5d' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 独 ·</text>
            </svg>`;
            break;

        case "nostalgic":
            // Autumn leaves, warm tones, flowing wind
            svgStr = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='#faf8f2'/>
                <path d='M0,280 Q150,250 300,270 Q450,255 600,290 L600,400 L0,400 Z' fill='#d4c8b8' opacity='0.3'/>
                <path d='M50,150 Q150,140 250,155 Q350,145 450,160 Q550,150 580,155' stroke='#c9b8a6' fill='none' stroke-width='1.5' opacity='0.3' stroke-dasharray='8 4'/>
                <path d='M30,180 Q130,170 230,185 Q330,175 430,190 Q530,180 560,185' stroke='#d4c8b6' fill='none' stroke-width='1' opacity='0.25' stroke-dasharray='6 3'/>
                <ellipse cx='120' cy='200' rx='8' ry='4' fill='#c9a876' transform='rotate(-30 120 200)' opacity='0.8'/>
                <ellipse cx='280' cy='160' rx='6' ry='3' fill='#d4b896' transform='rotate(20 280 160)' opacity='0.7'/>
                <ellipse cx='420' cy='220' rx='7' ry='3.5' fill='#c9a876' transform='rotate(-15 420 220)' opacity='0.75'/>
                <ellipse cx='180' cy='280' rx='5' ry='2.5' fill='#d4b896' transform='rotate(45 180 280)' opacity='0.6'/>
                <ellipse cx='380' cy='140' rx='6' ry='3' fill='#c9a876' transform='rotate(-40 380 140)' opacity='0.65'/>
                <ellipse cx='500' cy='260' rx='7' ry='3.5' fill='#d4b896' transform='rotate(10 500 260)' opacity='0.7'/>
                <circle cx='520' cy='80' r='35' fill='#e8dcc0' opacity='0.25'/>
                <text x='300' y='380' text-anchor='middle' fill='#9c8a74' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 忆 ·</text>
            </svg>`;
            break;

        case "anxious":
            // Gentle bamboo, flowing water (calming version)
            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <defs>
                    <linearGradient id='calmFade' x1='0%' y1='0%' x2='0%' y2='100%'>
                        <stop offset='0%' style='stop-color:#faf8f2;stop-opacity:1' />
                        <stop offset='100%' style='stop-color:#f0ebe5;stop-opacity:1' />
                    </linearGradient>
                </defs>
                <rect width='${width}' height='${height}' fill='url(#calmFade)'/>
                <!-- Soft bamboo stalks -->
                <path d='M80,400 Q75,300 82,200 Q78,100 85,50' stroke='#8c7b68' fill='none' stroke-width='3' stroke-linecap='round' opacity='0.5'/>
                <path d='M150,400 Q145,320 152,240 Q148,160 155,80' stroke='#9c8b78' fill='none' stroke-width='2.5' stroke-linecap='round' opacity='0.4'/>
                <path d='M500,400 Q505,300 498,220 Q502,140 495,60' stroke='#8a7966' fill='none' stroke-width='2.5' stroke-linecap='round' opacity='0.45'/>
                <!-- Bamboo leaves -->
                <ellipse cx='100' cy='180' rx='18' ry='6' fill='#a89884' transform='rotate(-20 100 180)' opacity='0.35'/>
                <ellipse cx='170' cy='220' rx='16' ry='5' fill='#a89884' transform='rotate(15 170 220)' opacity='0.3'/>
                <ellipse cx='480' cy='200' rx='15' ry='5' fill='#a89884' transform='rotate(-25 480 200)' opacity='0.32'/>
                <!-- Gentle water stream -->
                <path d='M250,350 Q300,345 350,350 Q400,348 450,355 Q500,352 540,358' stroke='#b0a090' fill='none' stroke-width='2' stroke-linecap='round' opacity='0.3'/>
                <path d='M260,365 Q310,360 360,365 Q410,363 460,370' stroke='#b8a898' fill='none' stroke-width='1.5' stroke-linecap='round' opacity='0.25'/>
                <!-- Flowing mist -->
                <ellipse cx='400' cy='280' rx='80' ry='20' fill='#e0d6c8' opacity='0.15'/>
                <ellipse cx='200' cy='300' rx='60' ry='15' fill='#e0d6c8' opacity='0.12'/>
                <!-- Subtle ripples -->
                <ellipse cx='300' cy='200' rx='40' ry='15' stroke='#c0b0a0' fill='none' stroke-width='0.5' opacity='0.2'/>
                <text x='300' y='380' text-anchor='middle' fill='#8c7b68' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 澜 ·</text>
            </svg>`;
            break;

        case "lost":
            // Misty path, distant light, fog
            svgStr = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='#f5f3ef'/>
                <ellipse cx='300' cy='350' rx='350' ry='60' fill='#e0d6c8' opacity='0.2'/>
                <ellipse cx='250' cy='280' rx='300' ry='50' fill='#e8e2d8' opacity='0.15'/>
                <ellipse cx='350' cy='220' rx='250' ry='40' fill='#f0ebe0' opacity='0.1'/>
                <path d='M250,400 L270,350 L280,300 L285,250' stroke='#c8b8a8' fill='none' stroke-width='1' opacity='0.15' stroke-dasharray='4 6'/>
                <path d='M350,400 L330,350 L320,300 L315,250' stroke='#c8b8a8' fill='none' stroke-width='1' opacity='0.1' stroke-dasharray='4 6'/>
                <circle cx='300' cy='150' r='30' fill='#f0e8dc' opacity='0.4'/>
                <circle cx='300' cy='150' r='15' fill='#f5efe8' opacity='0.6'/>
                <circle cx='200' cy='250' r='2' fill='#d0c6b8' opacity='0.3'/>
                <circle cx='400' cy='280' r='1.5' fill='#d0c6b8' opacity='0.25'/>
                <circle cx='150' cy='320' r='2' fill='#d0c6b8' opacity='0.28'/>
                <circle cx='450' cy='300' r='1.8' fill='#d0c6b8' opacity='0.26'/>
                <text x='300' y='380' text-anchor='middle' fill='#8f7a64' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 迷 ·</text>
            </svg>`;
            break;

        case "longing":
            // Rising birds, moon glow, flowing curves
            svgStr = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='#faf8f2'/>
                <circle cx='300' cy='120' r='50' fill='#f5efe8' opacity='0.3'/>
                <circle cx='300' cy='120' r='25' fill='#f0ebe2' opacity='0.7'/>
                <!-- Rising birds (graceful curves) -->
                <path d='M200,220 Q230,210 250,225 Q270,215 280,230' stroke='#b8a080' fill='none' stroke-width='1.5' stroke-linecap='round' opacity='0.5'/>
                <path d='M320,200 Q350,190 370,205 Q390,195 400,210' stroke='#b8a080' fill='none' stroke-width='1.5' stroke-linecap='round' opacity='0.45'/>
                <path d='M250,180 Q280,170 300,185 Q320,175 330,190' stroke='#c0a888' fill='none' stroke-width='1.2' stroke-linecap='round' opacity='0.4'/>
                <path d='M360,170 Q390,160 410,175 Q430,165 440,180' stroke='#c0a888' fill='none' stroke-width='1.2' stroke-linecap='round' opacity='0.35'/>
                <!-- Flowing desire curves -->
                <path d='M100,320 Q200,300 300,320 Q400,310 500,330' stroke='#d4a88c' fill='none' stroke-width='1' opacity='0.25' stroke-dasharray='6 3'/>
                <path d='M80,340 Q200,325 300,340 Q420,330 520,350' stroke='#d8b094' fill='none' stroke-width='0.8' opacity='0.2' stroke-dasharray='4 2'/>
                <!-- Soft ripples -->
                <ellipse cx='300' cy='280' rx='60' ry='20' stroke='#c8b090' fill='none' stroke-width='0.5' opacity='0.15'/>
                <ellipse cx='300' cy='280' rx='80' ry='26' stroke='#c8b090' fill='none' stroke-width='0.5' opacity='0.1'/>
                <!-- Rising particles -->
                <circle cx='280' cy='250' r='2' fill='#c8a880' opacity='0.3'/>
                <circle cx='320' cy='230' r='1.5' fill='#c8a880' opacity='0.25'/>
                <circle cx='290' cy='270' r='1.8' fill='#c8a880' opacity='0.28'/>
                <text x='300' y='380' text-anchor='middle' fill='#b28b6e' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 望 ·</text>
            </svg>`;
            break;

        default:
            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='#faf8f2'/>
                <circle cx='300' cy='200' r='50' stroke='#c0b0a0' fill='none' stroke-width='1' opacity='0.5'/>
                <circle cx='300' cy='200' r='35' stroke='#d0c0b0' fill='none' stroke-width='0.8' opacity='0.4'/>
                <text x='300' y='380' text-anchor='middle' fill='#a09080' font-size='14' font-family='Georgia,serif'>· 心 ·</text>
            </svg>`;
    }
    return `data:image/svg+xml,${encodeURIComponent(svgStr)}`;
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
            promptText = `${promptText}, western impressionist oil painting style, thick textured brushstrokes, rich warm colors, masterpiece, fine art`;
        } else {
            // 确保国风下含有水墨/淡彩风格
            if (!promptText.toLowerCase().includes('ink wash') && !promptText.toLowerCase().includes('chinese')) {
                promptText = `${promptText}, traditional Chinese ink wash painting, minimalist light color style`;
            }
        }

        const aiUrl = `https://gen.pollinations.ai/image/${encodeURIComponent(promptText.trim())}?key=${"sk_Hdxx44pPVtHNZiCJRNosKjfnAGEiriyC"}&width=1024&height=640&nologo=true`;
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
 * Call Gemini API for AI-generated healing content
 */
window.generateAIContent = async function () {
    if (isGenerating) return;

    const btn = document.getElementById('ai-trigger');
    isGenerating = true;
    btn.disabled = true;
    btn.innerText = "✨ AI 构思中...";

    const moods = Object.keys(builtinLibrary);
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    currentMood = randomMood;
    updateBackground(randomMood);
    triggerBreathing();

    // 从配置模块获取本次随机种子（如需调整素材池，请编辑 promptConfig.js）
    const { imageSeed, tone, theme, dynasty, philSource } = buildPromptSeeds();

    const prompt = `你是一位博览群书的文学研究者与疗愈顾问。本次疗愈主题：「${theme}」，访客心境：「${randomMood}」。

    【核心规则——必须严格执行】：
    1. 【中国诗词与东方哲思必须真实】：
       - poem 字段必须是历史上真实存在的中国古诗词或现代诗原句，严禁自己编造！本次请从「${dynasty}」中寻找一句与主题相关的、不太为人知但读来动人的真实佳句。
       - philosophy 字段必须是真实存在的东方哲学语录或文学金句，严禁编造！本次请从「${philSource}」中寻找一句真实的、不太常见但极具穿透力的语录。
    2. 【西方诗词与西方哲思也必须真实】：
       - westernPoem 字段必须是一句真实存在的西方经典诗歌或现代欧美诗歌的中文译文（如莎士比亚、里尔克、叶芝、雪莱、波德莱尔、兰波、内鲁达等的诗句），与心境主题契合，严禁编造！
       - westernPhilosophy 字段必须是一句真实存在的西方哲学、文学或经典电影台词中文译文（如斯多葛学派、存在主义、加缪、萨特、尼采、黑塞、佩索阿等的语录），与心境契合，严禁编造！
    3. 【避开烂大街】：绝对避开中小学必背诗句 and 最著名的哲理名言。
    4. 【宁缺勿假】：如果实在找不到符合要求的真实诗句，才可以原创，但必须署名"心屿"。原创是万不得已的最后手段，不是默认选项。
    5. 【意象融合】：文字和画面必须融入「${imageSeed}」的意象，情感基调为「${tone}」。
    6. 【人物必须年轻化】：若图像描述（imagePrompt）涉及人物，必须将其描述为年轻人（例如 a young traveler, a young woman 等），表现出蓬勃向上、朝气乐观的生命力，严禁画老人（elderly, old man/woman）。

    请严格按 JSON 格式输出（不要有任何额外解释）：
    {
        "poem": "${OUTPUT_FIELD_HINTS.poem}",
        "philosophy": "${OUTPUT_FIELD_HINTS.philosophy}",
        "westernPoem": "${OUTPUT_FIELD_HINTS.westernPoem}",
        "westernPhilosophy": "${OUTPUT_FIELD_HINTS.westernPhilosophy}",
        "healingMessage": "${OUTPUT_FIELD_HINTS.healingMessage}",
        "imagePrompt": "一个英文句子,用于AI生成图像,必须包含 ${imageSeed} 元素，意境贴合心境"
    }`;

    try {
        if (!currentApiKey || currentApiKey === "YOUR_API_KEY_HERE") {
            throw new Error("KeyNotSet");
        }

        const response = await fetchAIResponse(
            currentProvider,
            currentApiBase,
            currentApiKey,
            currentApiModel,
            prompt
        );

        if (!response.ok) throw new Error("ApiError");

        let text = await parseAIResponse(currentProvider, response);

        const extractJSON = (str) => {
            const first = str.indexOf('{');
            const last = str.lastIndexOf('}');
            if (first !== -1 && last !== -1) {
                return str.substring(first, last + 1);
            }
            return str;
        };

        const aiData = JSON.parse(extractJSON(text));

        renderContent(aiData);
        showToast("AI 已为您开启专属疗愈空间");

    } catch (err) {
        console.error(err);
        if (err.message === "KeyNotSet") {
            showToast("请先在代码中配置 API Key。为您展示内置珍藏。");
        } else {
            showToast("AI 暂时休息，为您呈现内置珍藏。");
        }
        // Fallback to library
        const list = builtinLibrary[randomMood];
        renderContent(list[Math.floor(Math.random() * list.length)]);
    } finally {
        setTimeout(() => {
            isGenerating = false;
            btn.disabled = false;
            btn.innerText = "✨ AI 随机生成";
        }, 3000);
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

    let html = `<option value="random">🔀 随机播放 (全沉浸曲库)</option>`;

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

window.toggleZenPlay = function () {
    const audio = document.getElementById('bg-music');
    if (!isMusicPlaying) {
        if (!audio.src || audio.src.endsWith('undefined') || audio.src === window.location.href) {
            playRandomZenTrack();
        } else {
            audio.play().then(() => {
                isMusicPlaying = true;
                updateZenUI();
                showToast(`🍃 正在播放: ${document.getElementById('zen-current-track').innerText}`);
            }).catch(err => {
                console.error("Audio playback failed:", err);
                showToast("请重试或检查网络");
            });
        }
    } else {
        audio.pause();
        isMusicPlaying = false;
        updateZenUI();
        showToast("🍃 静心已暂停");
    }
};

window.changeZenMusic = function () {
    const select = document.getElementById('select-zen-music');
    currentTrackIndex = select.value;

    if (currentTrackIndex === 'random') {
        playRandomZenTrack();
    } else {
        playSpecificTrack(parseInt(currentTrackIndex));
    }
};

window.playSpecificTrack = function (index) {
    const audio = document.getElementById('bg-music');
    const track = ZEN_PLAYLIST[index];

    audio.src = track.src;
    document.getElementById('zen-current-track').innerText = track.title;

    audio.play().then(() => {
        isMusicPlaying = true;
        updateZenUI();
        showToast(`🍃 正在播放: ${track.title}`);
    }).catch(err => {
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

window.adjustZenVolume = function () {
    const audio = document.getElementById('bg-music');
    const slider = document.getElementById('zen-volume-slider');
    const display = document.getElementById('zen-volume-display');

    audio.volume = slider.value / 100;
    display.innerText = `${slider.value}%`;
};

window.updateZenUI = function () {
    const btn = document.getElementById('btn-toggle-zen-play');
    if (isMusicPlaying) {
        btn.innerText = "暂停静心";
        btn.style.background = "#8c7a64";
    } else {
        btn.innerText = "开启静心";
        btn.style.background = "#333";
    }
};

document.getElementById('bg-music').addEventListener('ended', function () {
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
