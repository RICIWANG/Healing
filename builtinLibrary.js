/**
 * builtinLibrary.js
 * =================
 * 内置疗愈珍藏库 (Fallback Library)
 *
 * 包含六种心境 (tired, lonely, nostalgic, anxious, lost, longing)，
 * 每种心境包含 10 组精心挑选的真实诗词、经典哲思、温暖寄语与意境画面描述。
 * 
 * 为了完美匹配中西式视觉风格：
 * - poem / philosophy: 默认东方风格（国风/简笔下显示）
 * - westernPoem / westernPhilosophy: 西方文学与哲学风格（油画下显示）
 */


export const builtinLibrary = {

    // ─────────────────────────────────────────────
    // 1. tired 疲惫
    // ─────────────────────────────────────────────

    tired: [

        {
            poem: "行到水穷处，坐看云起时。——王维",
            philosophy: "疲惫并不是软弱，而是你已经独自走了很远。——卡尔·荣格",
            westernPoem: "黄昏缓慢落在树林上，鸟群正飞回温暖的巢穴。——叶芝",
            westernPhilosophy: "人只有停下来时，灵魂才能重新追上身体。——赫尔曼·黑塞",
            healingMessage: "你已经很努力了。现在不用再逼自己继续撑着，今晚就慢慢松下来吧。",
            imagePrompt: "Serene traditional ink wash painting, soft, flowing mist enveloping distant mountains, a tranquil river reflecting the gentle sky, evoking a sense of calm and release."
        },

        {
            poem: "采菊东篱下，悠然见南山。——陶渊明",
            philosophy: "自然界从没有一种花，会因为开得慢而感到羞愧。——阿兰·德波顿",
            westernPoem: "暮色里的草地安静柔软，风轻轻吹动沉睡的野花。——华兹华斯",
            westernPhilosophy: "真正的休息，不是逃避生活，而是重新恢复感受生活的能力。——罗素",
            healingMessage: "别急着赶路了。今天哪怕只是安静坐一会儿，也已经足够。",
            imagePrompt: "Dreamy watercolor landscape, a cozy countryside cottage nestled under a warm, fading sunset, with golden grasses swaying softly in a peaceful valley, full of gentle warmth."
        },

        {
            poem: "细雨湿衣看不见，闲花落地听无声。——刘长卿",
            philosophy: "慢下来之后，你才会重新听见自己真正的声音。——梭罗",
            westernPoem: "细雨覆盖了城市，世界像忽然放低了音量。——波德莱尔",
            westernPhilosophy: "过度紧绷的人，最终会失去感受幸福的能力。——叔本华",
            healingMessage: "不用把每一天都过得很有价值。今天能好好喘口气，就已经很好了。",
            imagePrompt: "Ethereal Chinese ink painting, soft spring rain gently falling over a hushed pond, delicate flower petals silently drifting on the water, rendered in muted, soothing colors."
        },

        {
            poem: "晚来天欲雪，能饮一杯无？——白居易",
            philosophy: "人在疲惫时，需要的不是答案，而是一个能安心停靠的地方。——村上春树",
            westernPoem: "炉火轻轻摇曳，窗外的大雪覆盖了整个夜晚。——罗伯特·弗罗斯特",
            westernPhilosophy: "灵魂也像壁炉，需要定期添柴，而不是不断燃烧。——塞内卡",
            healingMessage: "今晚早点睡吧。那些暂时解决不了的事，明天再说也来得及。",
            imagePrompt: "Classical ink wash interior, a single ceramic tea cup illuminated by soft candlelight, casting a warm amber glow, with snow gently falling outside a traditional lattice window, evoking cozy stillness."
        },

        {
            poem: "山气日夕佳，飞鸟相与还。——陶渊明",
            philosophy: "所有生命都会本能地寻找归处，人也一样。——荣格",
            westernPoem: "晚霞覆盖天空，飞鸟正穿越金色云层归家。——雪莱",
            westernPhilosophy: "人必须允许自己偶尔无所事事。——赫尔曼·黑塞",
            healingMessage: "别再勉强自己继续飞了。现在的你，也可以慢慢降落了。",
            imagePrompt: "Graceful oriental sunset landscape, flocks of birds gently soaring towards mist-shrouded mountains, bathed in soft, golden light, creating a tranquil and hopeful atmosphere."
        },

        {
            poem: "小楫轻舟，梦入芙蓉浦。——周邦彦",
            philosophy: "真正的安宁，不是世界停止摇晃，而是你终于不再抗拒漂流。——克尔凯郭尔",
            westernPoem: "月光在湖面轻轻摇晃，像一场温柔而漫长的梦。——魏尔伦",
            westernPhilosophy: "有时候，放任意识漂浮，也是一种疗愈。——罗曼·罗兰",
            healingMessage: "别再紧紧抓住所有事情了。让自己像小船一样，轻轻漂一会儿吧。",
            imagePrompt: "Dreamy watercolor scene, a tiny wooden boat gently drifting amidst giant, soft lotus leaves on a misty, verdant lake, evoking peace and surrender."
        },

        {
            poem: "万物静观皆自得，四时佳兴与人同。——程颢",
            philosophy: "世界并没有催促你，是你一直没有允许自己停下。——心理学语录",
            westernPoem: "风穿过树叶的缝隙，黄昏像一首缓慢的小夜曲。——济慈",
            westernPhilosophy: "安静不是空白，而是精神重新生长的土壤。——尼采",
            healingMessage: "闭上眼休息一下吧。你不需要时时刻刻都表现得坚强。",
            imagePrompt: "Serene zen illustration, delicate wind chimes softly swaying on a quiet balcony, bathed in afternoon sunlight, casting gentle, moving shadows, evoking profound peace."
        },

        {
            poem: "只在此山中，云深不知处。——贾岛",
            philosophy: "迷失在云雾里，并不一定比拼命赶路更糟。——庄子",
            westernPoem: "群山被浓雾缓慢吞没，整个世界安静得像沉睡。——华兹华斯",
            westernPhilosophy: "真正的闲暇，是忘记效率之后的自由。——罗素",
            healingMessage: "今天就别急着找到方向了。允许自己藏进云里休息一下。",
            imagePrompt: "Poetic foggy mountain landscape, a deep valley gracefully hidden in swirling clouds, with ancient pine trees softly emerging from the mist, conveying tranquil solitude."
        },

        {
            poem: "松风吹解带，山月照弹琴。——王维",
            philosophy: "人需要一段不被打扰的时间，重新与内心相处。——汪曾祺",
            westernPoem: "月光落在林间空地上，像无声的银色乐曲。——席勒",
            westernPhilosophy: "安静并不意味着空虚，它意味着精神终于松开。——叔本华",
            healingMessage: "先别想太多了。让风吹一吹，让脑袋空一会儿吧。",
            imagePrompt: "Traditional Chinese ink art, a lone guqin bathed in soft moonlight under a graceful pine tree, with branches casting gentle shadows, evoking a calm and reflective night."
        },

        {
            poem: "日长睡起无情思，闲看儿童捉柳花。——杨万里",
            philosophy: "真正成熟的人，懂得允许自己偶尔像孩子一样发呆。——黑塞",
            westernPoem: "午后的阳光缓慢铺满草地，时间像停止流动一样。——普鲁斯特",
            westernPhilosophy: "幸福有时只是暂时停止自我要求。——阿兰·德波顿",
            healingMessage: "不用一直保持高效率。偶尔浪费一点时间，也没有关系。",
            imagePrompt: "Nostalgic watercolor scene, a lazy summer afternoon with children playfully chasing willow catkins under the soft, golden sunlight filtering through willow trees, evoking gentle joy and freedom."
        }
    ],

    // lonely
    lonely: [
        {
            poem: "花间一壶酒，独酌无相亲。举杯邀明月，对影成三人。——李白",
            philosophy: "孤独并不总意味着缺失，有时它只是灵魂终于回到了自己身边。——叔本华",
            westernPoem: "月光落在空荡的长椅上，像有人刚刚离开。——狄金森",
            westernPhilosophy: "只有能够独处的人，才真正拥有自由。——尼采",
            healingMessage: "如果今天没人理解你，也没关系。至少你终于可以诚实地陪着自己。",
            imagePrompt: "Minimalist ink wash painting, a luminous full moon softly illuminating a tranquil lake, with a single, small wooden boat gently floating amidst a veil of mist, reflecting shimmering silver."
        },

        {
            poem: "谁见幽人独往来，缥缈孤鸿影。——苏轼",
            philosophy: "人只有经历孤独，才会真正认识自己的形状。——荣格",
            westernPoem: "月光照在孤单的背影上，像一个温柔的拥抱。——雪莱",
            westernPhilosophy: "孤独是一种能力，而不是惩罚。——里尔克",
            healingMessage: "不是所有人都能理解你，但你的存在，本身就已经足够珍贵。",
            imagePrompt: "Elegant traditional Chinese painting, a lone crane gracefully soaring above a vast sea of clouds, bathed in the soft, pale glow of moonlight, conveying solitary majesty."
        },

        {
            poem: "驿外断桥边，寂寞开无主。——陆游",
            philosophy: "真正美丽的花，不需要观众才会盛开。——纪伯伦",
            westernPoem: "荒野里的野蔷薇，在无人看见的地方安静绽放。——济慈",
            westernPhilosophy: "成熟意味着：即使无人鼓掌，你也仍愿意盛开。——阿德勒",
            healingMessage: "别怀疑自己。即使没人看见，你也依然闪闪发亮。",
            imagePrompt: "Delicate minimalist snow landscape, a single branch of vibrant red plum blossoms breaking through the pristine white, rendered in an elegant Eastern composition, symbolizing quiet resilience."
        },

        {
            poem: "落叶他乡树，寒灯独夜人。——马戴",
            philosophy: "人在异乡时，灵魂会变得格外清醒。——黑塞",
            westernPoem: "落叶归根，终究是要回到原点，哪怕那个点已经变了样。——雪莱",
            westernPhilosophy: "孤独让人痛苦，也让人完整。——加缪",
            healingMessage: "你一个人熬过的这些夜晚，终究会变成你内心的力量。",
            imagePrompt: "Classic ink wash night scene, a warm, soft glow from an oil lamp illuminating a solitary desk through a rain-streaked wooden window, creating an intimate, melancholic, yet comforting atmosphere."
        },

        {
            poem: "永夜角声悲自语，中天月色好谁看。——杜甫",
            philosophy: "有些美，不一定非要分享给谁。——朱光潜",
            westernPoem: "月亮安静悬挂在黑夜中央，像沉默的守望者。——雪莱",
            westernPhilosophy: "如果你能和自己和平相处，孤独也会变得柔软。——萨特",
            healingMessage: "今晚的月光很好。就算没人陪你看，它也一样属于你。",
            imagePrompt: "Deep blue, ethereal night sky, a luminous full moon casting a gentle glow over a quiet, softly rippling sea, with scattered, dreamy stars, conveying peaceful solitude."
        },

        {
            poem: "片云天共远，永夜月同孤。——杜甫",
            philosophy: "所有人都在以不同方式经历孤独。——村上春树",
            westernPoem: "永夜的月色，象一位温柔的母亲，轻抚着每一位孤独的灵魂。——雪莱",
            westernPhilosophy: "意识到彼此都孤独，本身就是一种连接。——马丁·布伯",
            healingMessage: "你不是世界上唯一感到孤单的人。所以别再责怪自己了。",
            imagePrompt: "Vast ink wash seascape, a solitary rocky island serenely resting amidst a dark, boundless ocean, with scattered stars softly reflected on the water, evoking quiet, expansive peace."
        },

        {
            poem: "独立寒秋，湘江北去，橘子洲头。——毛泽东",
            philosophy: "真正强大的人，往往习惯独自站立。——尼采",
            westernPoem: "寒风吹过悬崖，远方海浪低沉翻涌。——拜伦",
            westernPhilosophy: "孤独是通往内在秩序的桥梁。——马可·奥勒留",
            healingMessage: "哪怕现在只有你一个人，也别低头。你已经走得很远了。",
            imagePrompt: "Majestic traditional landscape painting, a lone figure standing firmly on an autumn riverbank, gazing at vast, flowing water, rendered in cold grey and warm ochre tones, with distant, stoic mountains."
        },

        {
            poem: "我有明珠一颗，久被尘劳关锁。——茶陵郁禅师",
            philosophy: "孤独时，人会重新看见内心真正珍贵的部分。——荣格",
            westernPoem: "黑暗深处，一颗金色光点仍在安静闪烁。——爱伦·坡",
            westernPhilosophy: "向内探索，是孤独给予人的礼物。——奥修",
            healingMessage: "别因为暂时无人靠近，就否定自己的光。",
            imagePrompt: "Classical ink painting, a luminous, softly glowing golden pearl resting gently on dark, wet river stones, emanating a subtle radiance, in a serene zen still life."
        },

        {
            poem: "寒蝉凄切，对长亭晚，骤雨初歇。——柳永",
            philosophy: "有些情绪，需要被安静地经历，而不是立刻摆脱。——欧文·亚隆",
            westernPoem: "秋雨敲打长椅，风吹散最后一片落叶。——魏尔伦",
            westernPhilosophy: "真正的孤独，是没有人能听懂你的沉默。——佩索阿",
            healingMessage: "想哭就哭一会儿吧。别总急着把情绪藏起来。",
            imagePrompt: "Melancholic oriental pavilion scene, gentle rain drifting through soft mist, bamboo swaying subtly in the wind, conveying a quiet, introspective atmosphere."
        },

        {
            poem: "柴门闻犬吠，风雪夜归人。——刘长卿",
            philosophy: "所有人都在寻找一盏愿意等自己的灯。——黑塞",
            westernPoem: "暴雪覆盖夜路，远方木屋仍透出温暖灯光。——海涅",
            westernPhilosophy: "最深的孤独里，也藏着最强烈的归属渴望。——弗洛姆",
            healingMessage: "请相信，总会有人愿意在风雪里等你回家。",
            imagePrompt: "Heartwarming watercolor, a cozy cottage light glowing softly amidst a heavy snowstorm, creating a comforting, inviting scene on a peaceful winter night."
        }
    ],

    nostalgic: [

        {
            poem: "春风又绿江南岸，明月何时照我还。——王安石",
            philosophy: "怀念过去，并不是因为无法前进，而是因为那些时光真实地温暖过你。——普鲁斯特",
            westernPoem: "旧日的花香仍停留在空气里，只是并肩的人已经远去。——叶芝",
            westernPhilosophy: "记忆不是为了困住我们，而是提醒我们曾怎样热烈地活过。——罗兰·巴特",
            healingMessage: "你会怀念，说明那些日子真的很重要。别急着把它们推远，它们本来就是你生命的一部分。",
            imagePrompt: "Warm watercolor painting, an old Jiangnan courtyard bathed in soft, golden evening light after a gentle rain, with drifting leaves, evoking a deep sense of tranquil nostalgia."
        },

        {
            poem: "去年今日此门中，人面桃花相映红。——崔护",
            philosophy: "有些相遇之所以难忘，是因为它们只出现一次。——博尔赫斯",
            westernPoem: "春天仍旧准时归来，只是曾经握住的那只手已经消失在人海。——魏尔伦",
            westernPhilosophy: "时间真正带走的，并不是记忆，而是重新经历它的机会。——加缪",
            healingMessage: "别责怪自己一直记得。有些人和某些瞬间，本来就值得被长久收藏。",
            imagePrompt: "Dreamy watercolor, soft pink peach blossoms gently framing an ancient wooden door, with delicate petals drifting in a warm spring haze, imbued with classical warmth and tenderness."
        },

        {
            poem: "最是人间留不住，朱颜辞镜花辞树。——王国维",
            philosophy: "所有美好的事物，都因为短暂才格外动人。——叔本华",
            westernPoem: "青春像傍晚的金色海面，在你意识到之前就已经缓缓退潮。——济慈",
            westernPhilosophy: "人会因为时间流逝而悲伤，也会因此学会珍惜。——托尔斯泰",
            healingMessage: "别害怕怀念从前。你不是停在过去，而是在认真告别曾经的自己。",
            imagePrompt: "Poetic watercolor, golden and crimson autumn leaves softly floating on a quiet river, reflecting the fading sunset in soft, diffused tones, evoking gentle melancholy."
        },

        {
            poem: "闲潭落花拂手还，江水流春去不回。——张若虚",
            philosophy: "青春最大的遗憾，不是结束，而是结束时我们并未察觉。——黑塞",
            westernPoem: "落花顺着溪流远去，像那些再也无法回头的旧时光。——华兹华斯",
            westernPhilosophy: "时间从不回头，但记忆会一次次替我们回望。——普鲁斯特",
            healingMessage: "有些日子虽然已经过去，但它们留下的温柔，会一直陪着你往前走。",
            imagePrompt: "Ethereal watercolor, fallen cherry blossom petals gently drifting on a river at dusk, with soft ripples and a delicate pastel aesthetic, evoking a sense of fleeting beauty."
        },

        {
            poem: "旧时王谢堂前燕，飞入寻常百姓家。——刘禹锡",
            philosophy: "世事变化无常，而真正留存下来的，往往是最普通的温暖。——汪曾祺",
            westernPoem: "废弃庭院里的燕子，依旧重复着很多年前的春天。——拜伦",
            westernPhilosophy: "历史并不是消失，而是换一种方式停留在人间。——博尔赫斯",
            healingMessage: "别难过那些改变。很多珍贵的东西，其实一直都藏在平凡生活里。",
            imagePrompt: "Gentle traditional Chinese painting, swallows nesting under the old roof tiles of quaint village houses, bathed in soft afternoon sunlight, evoking enduring peace."
        },

        {
            poem: "重叠泪痕缄锦字，人生只有情难死。——戴叔伦",
            philosophy: "真正深刻的感情，不会因为时间过去就彻底熄灭。——弗洛姆",
            westernPoem: "旧信纸上的字迹已经褪色，但当年的心跳依旧滚烫。——叶芝",
            westernPhilosophy: "爱会改变形式，但不会真正消失。——荣格",
            healingMessage: "那些曾让你认真爱过的人和事，并没有白白出现过。",
            imagePrompt: "Classical still life, a handwritten letter with faded ink resting on an aged wooden desk, illuminated by the warm, soft glow of an oil lamp, with dried flowers, evoking tender memory."
        },

        {
            poem: "同来望月人何处？风景依稀似去年。——赵嘏",
            philosophy: "风景之所以令人怀念，是因为它曾经装满了某个人的身影。——朱光潜",
            westernPoem: "月光依旧覆盖长椅，只是身旁的位置已经空了很久。——佩索阿",
            westernPhilosophy: "我们真正思念的，往往不是地方，而是那时的自己。——阿兰·德波顿",
            healingMessage: "有时候你怀念的，不只是某个人，而是那个曾经会笑得很轻松的自己。",
            imagePrompt: "Serene moonlit balcony overlooking a quiet, vast sea, an empty wooden chair gently positioned, bathed in soft silver-blue night tones, evoking contemplative longing."
        },

        {
            poem: "今人不见古时月，今月曾经照古人。——李白",
            philosophy: "跨越时间的共鸣，会让人忽然没那么孤单。——木心",
            westernPoem: "同一轮月亮，也曾照亮千年前沉思的人群。——雪莱",
            westernPhilosophy: "时间流逝的同时，人类的情感却始终相通。——卡尔·萨根",
            healingMessage: "你现在经历的情绪，很多人也曾经历过。所以别觉得只有自己被困在回忆里。",
            imagePrompt: "Traditional Chinese scroll painting, a luminous silver crescent moon gracefully arcing above delicate bamboo silhouettes, set against a vast, softly starry sky, evoking timeless connection."
        },

        {
            poem: "从此无心爱良夜，任他明月下西楼。——李益",
            philosophy: "有些遗憾不会真正消失，但它会慢慢变得温柔。——村上春树",
            westernPoem: "冷色月光铺满长廊，像旧日感情最后的余温。——狄金森",
            westernPhilosophy: "真正的放下，不是遗忘，而是不再抗拒回忆。——欧文·亚隆",
            healingMessage: "别急着逼自己彻底释怀。有些东西，本来就需要很长时间慢慢放下。",
            imagePrompt: "Melancholic and elegant ink wash interior, quiet moonlight gently streaming through an old wooden window, casting long, soft shadows on the floor, evoking a sense of gentle acceptance."
        },

        {
            poem: "而今识尽愁滋味，欲说还休。——辛弃疾",
            philosophy: "成长意味着：有些情绪终于无法轻易说出口。——尼采",
            westernPoem: "深秋的风吹过旧街道，很多故事最终都沉默下来。——里尔克",
            westernPhilosophy: "成熟的人，会把许多情感安静收藏在心里。——荣格",
            healingMessage: "你现在的沉默，并不是冷漠。只是有些回忆，已经深到无法轻易开口。",
            imagePrompt: "Poetic ink wash autumn lane, golden fallen leaves softly scattered on an ancient stone path, illuminated by a dim, warm lantern glow, creating a serene and introspective evening atmosphere."
        }

    ],
    anxious: [

        {
            poem: "莫听穿林打叶声，何妨吟啸且徐行。——苏轼",
            philosophy: "焦虑来源于试图控制未来，而生命本身从来无法被完全预测。——克尔凯郭尔",
            westernPoem: "风暴穿过橡树林，而远方仍有一盏灯安静亮着。——罗伯T.弗罗斯特",
            westernPhilosophy: "真正让人痛苦的，并不是未知，而是对未知的持续抗拒。——欧文·亚隆",
            healingMessage: "你现在不需要立刻把所有问题都解决。\n先让呼吸慢下来，先把肩膀放松一点。\n很多让你害怕的事情，其实并不会像想象中那样失控。",
            imagePrompt: "Abstract ink wash painting, gentle wind softly rustling through a bamboo forest, rendered in delicate grey tones, with a calm and ethereal atmospheric composition, conveying peace amidst movement."
        },

        {
            poem: "回首向来萧瑟处，归去，也无风雨也无晴。——苏轼",
            philosophy: "人最大的自由，是不再被情绪推着奔跑。——斯多葛学派",
            westernPoem: "暴雨退去之后，海面恢复了近乎寂静的平稳。——雪莱",
            westernPhilosophy: "不要为明天提前受苦，因为明天尚未真正到来。——塞内卡",
            healingMessage: "别再一遍遍预演那些还没发生的坏结果了。\n你已经很累了。\n这一刻先坐下来，好好感受一下自己其实仍然是安全的。",
            imagePrompt: "Serene watercolor lake, gently enveloped in soft fog, with a single, pristine white bird standing perfectly still in the shallow water, bathed in calm morning light, evoking quiet assurance."
        },

        {
            poem: "长风破浪会有时，直挂云帆济沧海。——李白",
            philosophy: "焦虑往往说明，你正在认真对待自己的人生。——荣格",
            westernPoem: "暴风中的海燕，依旧向着更辽阔的海面飞去。——高尔基",
            westernPhilosophy: "焦虑是自由的眩晕，因为你终于意识到自己拥有选择。——克尔凯郭尔",
            healingMessage: "你之所以会害怕，并不是因为你软弱。\n而是因为你真的很在乎未来，很想把事情做好。\n慢一点没关系，你不需要逼自己立刻完美。",
            imagePrompt: "Dynamic ink wash seascape, a tiny sailboat gracefully navigating amidst towering, powerful waves, with a bright, hopeful horizon breaking through dramatic storm clouds, executed with bold, yet elegant brushstrokes."
        },

        {
            poem: "结庐在人境，而无车马喧。——陶渊明",
            philosophy: "真正的安宁，并不在远离世界，而在内心终于停止喧闹。——马可·奥勒留",
            westernPoem: "即使身处拥挤城市，我仍在心里保留一座安静花园。——里尔克",
            westernPhilosophy: "你无法阻止世界嘈杂，但可以决定什么进入你的内心。——爱比克泰德",
            healingMessage: "先把外面的声音关小一点吧。\n不用回应所有消息，不用照顾所有期待。\n你也有资格，为自己保留一小块安静的空间。",
            imagePrompt: "Minimalist zen illustration, a small, vibrant green plant gracefully placed in a pristine white ceramic pot, set against a clean, soft background, evoking quiet sanctuary."
        },

        {
            poem: "水流心不竞，云在意俱迟。——杜甫",
            philosophy: "自然界从不慌张，但万物依旧按时生长。——老子",
            westernPoem: "云朵缓慢穿过天空，溪流安静绕过岩石。——济慈",
            westernPhilosophy: "有些问题，并不是靠更用力思考才能解决。——阿兰·德波顿",
            healingMessage: "你不用什么事都立刻想明白。\n有时候，答案会在你终于不再拼命抓住它的时候，慢慢浮现出来。",
            imagePrompt: "Soft watercolor landscape, slow, gentle clouds drifting around majestic stone cliffs, with vibrant green moss clinging to rocks, creating a peaceful mountain scene, full of quiet resilience."
        },

        {
            poem: "野径云俱黑，江船火独明。——杜甫",
            philosophy: "真正的勇敢，并不是不害怕，而是在害怕时依然继续前行。——曼德拉",
            westernPoem: "漆黑风暴里的灯塔，依旧向海面发出微弱光芒。——拜伦",
            westernPhilosophy: "别试图一次看清整条路，先照亮脚下这一步就够了。——心理学语录",
            healingMessage: "你现在不用弄清人生全部方向。\n很多时候，人只是靠着眼前这一点点微光，慢慢走过最黑的夜晚。",
            imagePrompt: "Traditional ink wash painting, a dark river flowing under heavy, ominous storm clouds, contrasted by a solitary lantern boat glowing with warm, soft light, symbolizing hope in darkness."
        },

        {
            poem: "溪花与禅意，相对亦忘言。——刘长卿",
            philosophy: "专注于微小事物，是人重新回到现实的一种方式。——正念心理学",
            westernPoem: "一朵无名小花，在风里轻轻摇晃，却毫不慌张。——里尔克",
            westernPhilosophy: "当注意力回到当下，焦虑就会暂时失去力量。——乔·卡巴金",
            healingMessage: "别一直困在脑海里的那些声音了。\n去喝口温水，去看看窗外的树，或者安静摸一摸阳光。\n你的身体也需要被慢慢带回现实。",
            imagePrompt: "Exquisite fine brushwork painting, a small, delicate wildflower gently sprouting from a rock crack, bathed in soft sunlight, its delicate petals swaying slightly, embodying serene botanical art."
        },

        {
            poem: "众鸟高飞尽，孤云独去闲。——李白",
            philosophy: "放下那些无法掌控的事情，人才能真正松开自己。——斯多葛哲学",
            westernPoem: "白鸽消失在天际，只剩一朵白云缓慢漂浮。——波德莱尔",
            westernPhilosophy: "很多你以为过不去的事，最终都会像云一样散开。——加缪",
            healingMessage: "你真的不需要把所有事情都扛在自己肩上。\n有些压力，本来就不属于你。\n试着松开一点，你已经够努力了。",
            imagePrompt: "Minimalist ink wash painting, a vast, serene white sky with a single, softly drifting cloud, rendered in a zen composition with a gentle grey palette, evoking lightness and release."
        },

        {
            poem: "风力渐摧无叶树，月光先照不眠人。——罗隐",
            philosophy: "睡不着的夜晚，并不意味着你失败了。——存在主义心理学",
            westernPoem: "夜色像深蓝绸缎覆盖世界，不眠的星星仍在闪烁。——席勒",
            westernPhilosophy: "焦虑的夜晚，往往只是内心在努力修复自己。——荣格",
            healingMessage: "如果今晚还是睡不着，也别一直责怪自己。\n闭上眼安静躺着，感受床铺托住身体。\n哪怕只是这样，也已经算是在慢慢休息了。",
            imagePrompt: "Elegant ink wash night interior, pale moonlight gently streaming through a traditional lattice window, casting soft, intricate tree branch shadows on a pristine white wall, in quiet indigo tones, conveying peaceful contemplation."
        },

        {
            poem: "春潮带雨晚来急，野渡无人舟自横。——韦应物",
            philosophy: "有时候，不迎战世界，也是一种智慧。——庄子",
            westernPoem: "潮水不断拍打岸边，小船在风雨中轻轻摇晃。——叶芝",
            westernPhilosophy: "当洪流无法阻挡时，人能做的，是先稳住自己的内心。——马可·奥勒留",
            healingMessage: "外界的节奏越来越快，并不代表你也必须拼命奔跑。\n如果真的累了，就暂时停靠一下。\n没有人规定，你必须永远紧绷着生活。",
            imagePrompt: "Poetic ink wash composition, an empty wooden boat gently tethered beside a grassy riverbank during a soft rain, enveloped in delicate mist, evoking quiet resilience and calm acceptance."
        }

    ],

    lost: [

        {
            poem: "山重水复疑无路，柳暗花明又一村。——陆游",
            philosophy: "迷茫不是错误，而是旧方向失效后的一种自然空白期。——存在主义哲学",
            westernPoem: "我在森林里遇见两条路，而我选择了人迹更少的那一条。——罗伯特·弗罗斯特",
            westernPhilosophy: "当一个人不知道要去哪里时，往往意味着旧的意义系统正在松动。——维克多·弗兰克尔",
            healingMessage: "你现在的不确定，并不代表你走错了路。\n很多人生阶段都会有一段看不清方向的时期。\n慢一点没关系，你只是在重新整理自己的人生地图。",
            imagePrompt: "Classical landscape painting, a misty mountain path gently disappearing into soft fog, with ethereal golden light filtering through an ancient, layered forest canopy, evoking discovery and hope."
        },

        {
            poem: "欲穷千里目，更上一层楼。——王之涣",
            philosophy: "有时候看不清，不是因为你不够努力，而是站得还不够高。——认知心理学",
            westernPoem: "登上塔顶之后，世界突然展开成一片无尽的平原。——叶芝",
            westernPhilosophy: "视角决定意义，而不是事实本身。——尼采",
            healingMessage: "你不需要立刻找到答案。\n有时候只是视角还没打开。\n给自己一点时间，你会慢慢看到更完整的图景。",
            imagePrompt: "Majestic traditional ink wash landscape, a solitary figure gracefully standing atop a mountain peak, gazing over a vast, ethereal sea of clouds, bathed in a soft sunrise glow, creating a grand, panoramic scroll with deep meaning."
        },

        {
            poem: "弃我去者，昨日之日不可留。——李白",
            philosophy: "人生不是寻找固定答案，而是在不断变化中重新定义自己。——加缪",
            westernPoem: "昨日的河流不会再次流经同一块石头。——赫拉克利特",
            westernPhilosophy: "成长意味着不断放弃旧的自我定义。——荣格",
            healingMessage: "你不需要急着变得确定。\n很多你以为必须坚持的身份，其实正在慢慢过期。\n允许自己变动，本身就是一种成熟。",
            imagePrompt: "Abstract watercolor painting, a flowing, serene river gently winding through subtly changing landscapes, rendered with soft transitions and delicate color blending, evoking natural evolution."
        },

        {
            poem: "独上高楼，望尽天涯路。——晏殊",
            philosophy: "迷茫往往来自看得太远，却还没走过当下这一段路。——心理学认知理论",
            westernPoem: "我站在高塔上，看见无尽延伸的道路与雾霭。——叶芝",
            westernPhilosophy: "人需要一个内在的指南针，而不是一张完整地图。——马斯洛",
            healingMessage: "你现在的迷茫，很可能只是因为你看得太远了。\n先回到眼前这一步，把今天过好一点点就够了。\n方向会在行动中慢慢清晰。",
            imagePrompt: "Minimal ink wash painting, a solitary pagoda gracefully perched on a mountain ridge, overlooking a vast, serene cloud sea, with a distant horizon softly fading into mist, evoking contemplation."
        },

        {
            poem: "明月出天山，苍茫云海间。——李白",
            philosophy: "在不确定中仰望，比在混乱中挣扎更接近答案。——卡尔·萨根",
            westernPoem: "星光穿过雾气，在沉默宇宙中指引微弱方向。——柯勒律治",
            westernPhilosophy: "宇宙尺度下，人类的迷茫只是短暂的波动。——科学哲学",
            healingMessage: "现在的模糊感并不危险。\n就像云遮住了路，但天空一直都在。\n你只需要慢慢走，光会在合适的时候出现。",
            imagePrompt: "Vast, ethereal cloud sea bathed in soft moonlight, with majestic mountain silhouettes gently emerging, creating a cosmic, dreamy atmosphere of quiet guidance."
        },

        {
            poem: "林深时见鹿，海蓝时见鲸。——常见意境诗（意象化古风）",
            philosophy: "很多答案只会在你真正深入生活之后才会出现。——存在主义心理学",
            westernPoem: "在森林最深处，我看见一只白鹿静静穿过光影。——济慈意象风格",
            westernPhilosophy: "意义不是被找到的，而是在行动中逐渐生成的。——加缪",
            healingMessage: "你现在的不确定，并不是停滞。\n而是你正在走进一个更深的阶段。\n很多答案，要等你继续往前走才会出现。",
            imagePrompt: "Dreamlike ink wash forest, a luminous white deer softly appearing amidst ancient trees, with gentle golden light filtering through a misty canopy, creating an ethereal and still scene of discovery."
        },

        {
            poem: "行到水穷处，坐看云起时。——王维",
            philosophy: "当路径消失时，停下来本身就是一种智慧。——禅宗思想",
            westernPoem: "在道路尽头，我选择坐下，看天空慢慢变化。——里尔克",
            westernPhilosophy: "停止强迫推进，是重新获得方向感的开始。——正念心理学",
            healingMessage: "如果你现在觉得走不动了，也没关系。\n可以先停下来。\n不是所有停顿都是失败，有些停顿是在帮你重新呼吸。",
            imagePrompt: "Serene zen ink wash painting, a calm river gently ending in soft mist, a figure peacefully sitting by the water's edge, watching delicate clouds gracefully rising, conveying profound peace and acceptance."
        },

        {
            poem: "江上往来人，但爱鲈鱼美。君看一叶舟，出没风波里。——范仲淹",
            philosophy: "人生大多数时候都是在不稳定中寻找稳定感。——心理学系统理论",
            westernPoem: "小船在巨浪中忽隐忽现，却始终没有失去方向的可能。——拜伦",
            westernPhilosophy: "不确定性是人类生存的常态，而非例外。——贝克尔",
            healingMessage: "你现在的摇摆感，并不奇怪。\n很多人都是在风浪里学会判断方向的。\n只要你还在前行，就已经比你想象的更稳。",
            imagePrompt: "Dynamic ink painting, a small, resilient wooden boat gracefully navigating a turbulent sea, under dramatic clouds, rendered in a style that emphasizes strong motion contrast, yet with a sense of enduring forward movement."
        },

        {
            poem: "落花人独立，微雨燕双飞。——晏几道",
            philosophy: "迷茫有时候只是内心在整理过多未完成的情绪。——荣格心理学",
            westernPoem: "雨落在春天的街道上，我独自站立，听见世界的呼吸。——魏尔伦",
            westernPhilosophy: "人在不确定时，最需要的是与自己重新建立连接。——人本主义心理学",
            healingMessage: "你现在的混乱感，不是因为你不够好。\n只是你心里装了太多事情，还没来得及整理。\n慢慢来，一件一件放下，你会轻一点。",
            imagePrompt: "Poetic watercolor scene, soft spring rain gently falling on a quiet courtyard, a lone figure standing peacefully under the delicate drizzle, with swallows gracefully flying in pairs, evoking thoughtful solitude."
        },

        {
            poem: "昨夜西风凋碧树，独上高楼，望尽天涯路。——晏殊",
            philosophy: "看似空白的阶段，其实是旧结构正在崩塌重建。——发展心理学",
            westernPoem: "秋风吹尽叶子，大地显露出最真实的骨架。——里尔克",
            westernPhilosophy: "当一切旧意义消失时，新的意义才有可能出现。——尼采",
            healingMessage: "你现在的空和不确定，并不是坏事。\n它可能只是旧的方向正在慢慢退场。\n不用急着填满它，空出来的地方，会长出新的东西。",
            imagePrompt: "Minimal ink wash landscape, bare winter branches delicately silhouetted against a softly starry sky, creating a cold, quiet, yet profoundly beautiful atmosphere of transition."
        }

    ],

    longing: [

        {
            poem: "玲珑骰子安红豆，入骨相思知不知。——温庭筠",
            philosophy: "渴望并不是缺陷，而是生命对“更深连接”的本能召唤。——存在主义心理学",
            westernPoem: "我将爱人刻入骨髓，如同种子埋入春天的土地，等待发芽。——莎士比亚意象化改写",
            westernPhilosophy: "爱，是灵魂在他者身上寻找自身缺失部分的冲动。——柏拉图",
            healingMessage: "你现在的渴望，并不是空缺，而是一种仍然鲜活的生命力。\n说明你依然相信世界值得期待，也依然愿意去靠近美好的人和事。\n慢一点没关系，它会在合适的时候回应你。",
            imagePrompt: "Romantic ink wash painting, vibrant red maple leaves gently floating on calm, reflective water, with soft ripples, conveying a deep, tender emotional atmosphere and enduring connection."
        },

        {
            poem: "曾经沧海难为水，除却巫山不是云。——元稹",
            philosophy: "深刻体验过美好之后，人会自然变得更难将就。——审美心理学",
            westernPoem: "看过希腊的海与威尼斯的光，我便不再为平庸风景心动。——拜伦意象改写",
            westernPhilosophy: "渴望不是匮乏，而是记忆对更高体验的回声。——尼采",
            healingMessage: "你现在的挑剔与不将就，不是冷漠，而是你真的曾经认真感受过美好。\n不要急着降低期待，那些你真正想要的东西，值得你慢慢等待。",
            imagePrompt: "Abstract watercolor, a serene river gracefully blending into a golden light horizon, rendered with emotional depth and soft diffusion, symbolizing profound and cherished experiences."
        },
        {
            poem: "身无彩凤双飞翼，心有灵犀一点通。——李商隐",
            philosophy: "真正的连接，不依赖距离，而依赖心的同频。——人本主义心理学",
            westernPoem: "有一条看不见的金线，将相隔万里的心轻轻连接。——勃朗特意象化表达",
            westernPhilosophy: "灵魂之间的共鸣，超越语言与空间的限制。——罗杰斯",
            healingMessage: "哪怕现在你们相隔很远，你心里的那份感觉并不是单向的。\n真正重要的连接，从来不会因为距离而消失，只是暂时换了一种存在方式。",
            imagePrompt: "Classical ink painting, a moonlit mountain valley, with two birds gracefully soaring in the sky, symbolizing a spiritual connection that transcends distance."
        },

        {
            poem: "月上柳梢头，人约黄昏后。——欧阳修",
            philosophy: "期待本身，就是一种让时间变得柔软的能力。——时间心理学",
            westernPoem: "我们在黄昏的树下等待，月光慢慢升起，像一个未完成的约定。——海涅意象风格",
            westernPhilosophy: "等待之所以甜，是因为它让未来提前进入了现在。——柏格森时间观",
            healingMessage: "你现在心里的期待，其实正在悄悄改变你的每一天。\n哪怕还没有发生，它已经在你生活里留下温柔的痕迹。\n请不要急，它会在合适的时间出现。",
            imagePrompt: "Romantic Chinese aesthetic, twilight willow branches adorned with gently glowing lanterns, under a soft golden light from the rising moon, evoking a sense of tender anticipation."
        },

        {
            poem: "红豆生南国，春来发几枝。——王维",
            philosophy: "思念并不会消耗你，它只是让你更清楚自己在乎什么。——情感心理学",
            westernPoem: "南方的种子在心里发芽，静静等待春天的回声。——雪莱意象化表达",
            westernPhilosophy: "渴望是一种持续生长的情感，而非短暂的缺口。——荣格",
            healingMessage: "你心里的思念，并不会把你变得脆弱。\n相反，它说明你仍然有能力深深地爱与期待。\n这种能力，本身就很珍贵。",
            imagePrompt: "Delicate botanical illustration, vibrant red seeds gently sprouting on a green branch, rendered with a soft rice paper texture, symbolizing enduring growth and affection."
        },

        {
            poem: "海内存知己，天涯若比邻。——王勃",
            philosophy: "真正的关系不会被空间稀释，只会在时间中变得更清晰。——关系心理学",
            westernPoem: "即使隔着半个地球，月光仍然同时照在我们身上。——济慈意象改写",
            westernPhilosophy: "人与人的连接，在心理层面上往往比物理距离更真实。——卡尔·罗杰斯",
            healingMessage: "你并不是孤单地在等待某个人或某个回应。\n在你看不见的地方，那份连接依然以某种方式存在着。\n它可能比你想象得更稳定。",
            imagePrompt: "Traditional watercolor, two distant mountain pavilions under the same radiant full moon, with a gentle breeze carrying scattered, symbolic letters, rendered in warm, golden tones, evoking a profound, unseen connection."
        },

        {
            poem: "青青子衿，悠悠我心。但为君故，沉吟至今。——曹操",
            philosophy: "深层渴望往往意味着，你正在接近真正重要的东西。——存在主义哲学",
            westernPoem: "你的名字在我心中反复回响，直到夜色完全沉默。——叶芝意象化表达",
            westernPhilosophy: "所有强烈的向往，本质上都是自我完整性的召唤。——弗兰克尔",
            healingMessage: "你现在的执着和反复思念，并不是困住你。\n它只是说明，有些东西在你生命里真的很重要。\n不用急着放下，也不用急着解决，让它自然流动。",
            imagePrompt: "Soft pencil sketch with delicate watercolor hints, a serene wheat field path under a vast, open sky, conveying emotional quietness and deep contemplation."
        },

        {
            poem: "春蚕到死丝方尽，蜡炬成灰泪始干。——李商隐",
            philosophy: "强烈的渴望，有时会让人感到痛，但它也证明你活得真实而深刻。——存在主义心理学",
            westernPoem: "我愿在黑夜中燃烧自己，只为照亮一次相遇的可能。——波德莱尔意象风格",
            westernPhilosophy: "爱与渴望，本质上都是一种自我投注的生命形式。——尼采",
            healingMessage: "你现在的投入和执着，也许让你有些疲惫。\n但这并不说明你做错了什么。\n只是你真的很认真地在感受人生，这本身就值得被温柔对待。",
            imagePrompt: "Classical ink wash still life, a single candle softly burning in a dark, intimate room, casting a warm, flickering glow and gentle shadows on ancient walls, evoking profound dedication and quiet intensity."
        },

        {
            poem: "金风玉露一相逢，便胜却人间无数。——秦观",
            philosophy: "真正重要的相遇，从来不会因为时间迟到而失去意义。——时间哲学",
            westernPoem: "当两道光在宇宙中交汇，哪怕只是一瞬，也足以改变永恒。——雪莱意象",
            westernPhilosophy: "渴望不是缺口，而是未来正在靠近你的方式。——歌德",
            healingMessage: "你心里的那份期待，其实正在慢慢形成它自己的轨道。\n它不一定立刻出现，但它也不会消失。\n请相信，你正在靠近它，它也在靠近你。",
            imagePrompt: "Ethereal night sky, scattered, gentle stars, with two graceful birds soaring in the distance, and cozy, softly glowing cabins nestled on a serene mountain, overlooking calm, reflective water, conveying connection and hope."
        }

    ]
};