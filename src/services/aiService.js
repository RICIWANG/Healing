import { buildPromptSeeds, OUTPUT_FIELD_HINTS } from '../../promptConfig.js'
import { builtinLibrary } from '../../builtinLibrary.js'

// AI Service for generating healing content
export async function generateHealingContent(mood, language = 'zh-CN') {
  // Get prompt seeds for the mood
  const promptSeeds = buildPromptSeeds(mood)

  // Prepare content generation based on mood
  const content = {
    mood,
    language,
    generated_at: new Date().toISOString()
  }

  // Generate healing message
  content.healingMessage = await generateHealingMessage(mood, promptSeeds)

  // Generate poetry
  content.poetry = generatePoetry(mood, promptSeeds)

  // Generate philosophy quote
  content.philosophy = generatePhilosophy(mood, promptSeeds)

  // Generate image prompt
  content.imagePrompt = generateImagePrompt(mood, promptSeeds)

  // Generate music prompt
  content.musicPrompt = generateMusicPrompt(mood, promptSeeds)

  return content
}

// Generate healing message
async function generateHealingMessage(mood, promptSeeds) {
  // For now, use the builtin library, later replace with AI API
  const messages = builtinLibrary[mood]?.healingMessages || [
    '亲爱的，我知道你现在感受着这份情绪。请记住，每一种感受都是生活的一部分，都会过去。',
    '深呼吸，感受此刻的存在。你比你想象的更坚强。'
  ]

  return messages[Math.floor(Math.random() * messages.length)]
}

// Generate poetry
function generatePoetry(mood, promptSeeds) {
  const poetryTemplates = {
    anxious: [
      '静坐听风雨，\n心自安然。\n云卷云舒处，\n自在天地宽。',
      '风动帘栊轻，\n心安是归处。\n一念一清净，\n一花一世界。'
    ],
    lost: [
      '山重水复疑无路，\n柳暗花明又一村。\n人生如旅随处安，\n何处青山不故人。'
    ],
    lonely: [
      '独坐幽篁里，\n弹琴复长啸。\n深林人不知，\n明月来相照。'
    ],
    tired: [
      '且放白鹿青崖间，\n须行即骑访名山。\n安能摧眉折腰事权贵，\n使我不得开心颜。'
    ],
    nostalgic: [
      '此情可待成追忆，\n只是当时已惘然。\n年年岁岁花相似，\n岁岁年年人不同。'
    ],
    longing: [
      '君问归期未有期，\n巴山夜雨涨秋池。\n何当共剪西窗烛，\n却话巴山夜雨时。'
    ]
  }

  const templates = poetryTemplates[mood] || poetryTemplates.anxious
  return templates[Math.floor(Math.random() * templates.length)]
}

// Generate philosophy quote
function generatePhilosophy(mood, promptSeeds) {
  const philosophyQuotes = {
    anxious: '庄子曰：夫天地者，万物之逆旅也；光阴者，百代之过客也。人生如寄，何不乐哉？',
    lost: '老子曰：道可道，非常道。名可名，非常名。无名天地之始，有名万物之母。',
    lonely: '孔子曰：君子坦荡荡，小人长戚戚。独学而无友，则孤陋而寡闻。',
    tired: '佛曰：色即是空，空即是色。心无所住，而生其心。',
    nostalgic: '王羲之曰：固知一死生为虚诞，齐彭殇为妄作。后之视今，亦犹今之视昔。',
    longing: '李清照曰：此情无计可消除，才下眉头，却上心头。'
  }

  return philosophyQuotes[mood] || philosophyQuotes.anxious
}

// Generate image prompt following content rules
function generateImagePrompt(mood, promptSeeds) {
  const basePrompts = {
    anxious: '水墨山水画，清晨薄雾笼罩的山间，一条蜿蜒的小溪流向远方，宁静致远',
    lost: '水彩画，迷雾中的小径，远处的灯塔若隐若现，希望在前方',
    lonely: '油画，月夜下的竹林，微风轻拂，竹影婆娑，宁静祥和',
    tired: '古典油画，夕阳西下的湖畔，一只小船静静停泊，岁月静好',
    nostalgic: '工笔画，秋天的枫叶林，金黄的落叶铺满小径，温暖怀旧',
    longing: '水彩画，海岸线，海浪轻轻拍打着沙滩，远方有帆影点点'
  }

  // Ensure no modern technology elements
  const noTechElements = ['避免出现任何现代元素', '不要有高楼大厦', '不要有电子设备', '不要有城市景观']

  const basePrompt = basePrompts[mood] || basePrompts.anxious
  return `${basePrompt}。${noTechElements.join('，')}。`
}

// Generate music prompt following content rules
function generateMusicPrompt(mood, promptSeeds) {
  const musicTemplates = {
    anxious: '轻柔的钢琴曲，缓慢的节奏，配合微风和溪流声，营造宁静祥和的氛围',
    lost: '缓慢的大提琴独奏，深沉而舒缓，如同在迷雾中寻找方向',
    lonely: '空灵的竖琴独奏，音符轻盈，如同月光下的低语',
    tired: '缓慢的弦乐四重奏，温暖而舒缓，如同母亲温柔的怀抱',
    nostalgic: '温暖的小提琴独奏，略带忧伤但充满希望，如同回忆中的美好',
    longing: '缓慢的钢琴旋律，配合海浪声，深沉而悠远'
  }

  return musicTemplates[mood] || musicTemplates.anxious
}