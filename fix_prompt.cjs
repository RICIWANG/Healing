// 用 Node.js 脚本精确替换 main.js 中的 prompt 部分
const fs = require('fs');
const filePath = 'c:\\Users\\Admin\\Healing\\main.js';

let content = fs.readFileSync(filePath, 'utf-8');

// 定位旧 prompt 的开始和结束标记
const startMarker = '    const timestamp = Date.now();';
const endMarker = '    }`;';

const startIdx = content.indexOf(startMarker);
// 从 startMarker 之后搜索 endMarker
const endIdx = content.indexOf(endMarker, startIdx);

if (startIdx === -1 || endIdx === -1) {
    console.error('ERROR: Could not find prompt markers!');
    console.log('startIdx:', startIdx, 'endIdx:', endIdx);
    process.exit(1);
}

const endOfEndMarker = endIdx + endMarker.length;

const newPromptBlock = `    // 随机指定朝代/来源，强制跳出"唐诗舒适区"
    const dynastySources = [
        "《诗经》或先秦古歌", "汉代乐府诗", "魏晋南北朝诗",
        "唐代中晚期不太有名的诗人（避开李白杜甫王维等大家）", "宋词（避开苏轼辛弃疾李清照等最著名的）",
        "元曲散曲", "明代诗词（如高启、于谦、唐寅等的非代表作）", "清代诗词（如纳兰性德的非代表作，或更冷门的清代诗人）",
        "近现代新诗（如废名、卞之琳、穆旦、郑愁予、洛夫、痖弦等）", "当代华语诗歌或歌词中的佳句"
    ];
    const philosophySources = [
        "斯多葛学派（塞涅卡、爱比克泰德、马可·奥勒留的非著名语录）", "存在主义（加缪、萨特的冷门语录）",
        "东方哲学（庄子、老子、禅宗公案中不太常见的句子）", "现代作家的日记或书信（如木心、史铁生、汪曾祺、杨绛）",
        "拉美文学（博尔赫斯、聂鲁达的冷门句子）", "欧洲文学（里尔克、佩索阿、黑塞的冷门句子）",
        "经典电影台词", "心理学家的温暖语录（如弗兰克尔、罗杰斯、荣格的非著名句子）"
    ];
    const randomDynasty = dynastySources[Math.floor(Math.random() * dynastySources.length)];
    const randomPhilSource = philosophySources[Math.floor(Math.random() * philosophySources.length)];

    const prompt = \`你是一位博览群书的文学研究者与疗愈顾问。本次疗愈主题：「\${randomTheme}」，访客心境：「\${randomMood}」。

    【核心规则——必须严格执行】：
    1. 【诗词必须真实】：poem 字段必须是历史上真实存在的诗词原句，严禁自己编造！本次请从「\${randomDynasty}」中寻找一句与主题相关的、不太为人知但读来动人的真实佳句。
    2. 【哲思必须真实】：philosophy 字段必须是真实存在的语录，严禁编造！本次请从「\${randomPhilSource}」中寻找一句真实的、不太常见但极具穿透力的语录。
    3. 【避开烂大街】：绝对避开中小学必背诗句和最著名的哲理名言。
    4. 【宁缺勿假】：如果实在找不到符合要求的真实诗句，才可以原创，但必须署名"心屿"。原创是万不得已的最后手段，不是默认选项。
    5. 【意象融合】：文字和画面必须融入「\${randomImage}」的意象，情感基调为「\${randomTone}」。

    请严格按 JSON 格式输出（不要有任何额外解释）：
    {
        "poem": "一句真实存在的古诗词或现代诗原句。附上作者名。（万不得已才可原创，署名心屿）",
        "philosophy": "一句真实存在的哲学语录、文学金句或经典台词。附上作者名。（万不得已才可原创，署名心屿）",
        "healingMessage": "一句你原创的现代疗愈寄语，像最懂他的知己一样，温柔且有穿透力，不少于40字",
        "imagePrompt": "一个英文句子,用于AI生成中国古风画,极简水墨或淡彩风格,必须包含 \${randomImage} 元素，意境贴合心境"
    }\`;`;

content = content.substring(0, startIdx) + newPromptBlock + content.substring(endOfEndMarker);

fs.writeFileSync(filePath, content, 'utf-8');
console.log('SUCCESS: Prompt replaced!');
console.log('New prompt starts at char index:', startIdx);
