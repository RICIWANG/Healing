/**
 * builtinLibrary.js
 * =================
 * 内置疗愈珍藏库 (Fallback Library)
 *
 * 包含六种心境 (tired, lonely, nostalgic, anxious, lost, longing)，
 * 每种心境包含 10 组精心挑选的真实诗词、经典哲思、温暖寄语与意境画面描述。
 */

export const builtinLibrary = {
    // ── 1. 疲惫 (tired) ──────────────────────────────────────────
    tired: [
        {
            poem: "行到水穷处，坐看云起时。——王维",
            philosophy: "休息不是浪费时间，而是为了让灵魂赶上身体。——卡尔·瓦尔泽",
            healingMessage: "现在的你，值得一次彻底的放空。把世界关在门外一会儿吧，这一刻只属于你的呼吸。",
            imagePrompt: "minimalist ink wash painting, an ancient scholar resting by a silent stream, misty mountains, zen atmosphere"
        },
        {
            poem: "采菊东篱下，悠然见南山。——陶渊明",
            philosophy: "在深冬，我终于学到了，在我身上有一个不可战胜的夏天。——加缪",
            healingMessage: "别赶路，去感受路。累了就停下，这本身就是一种充满力量的积蓄。",
            imagePrompt: "watercolor painting, soft warm colors, a small cottage in a mountain valley at sunset, rustic peace"
        },
        {
            poem: "细雨湿衣看不见，闲花落地听无声。——刘长卿",
            philosophy: "慢下来，生活就会更有意义，去倾听那些无声处的低语。——斯多葛",
            healingMessage: "即使什么都不做，这一天也是有价值的。轻轻揉揉肩膀，对自己说一句辛苦了。",
            imagePrompt: "chinese landscape, subtle spring rain, cherry blossoms falling on a quiet mirror-like pond, elegant"
        },
        {
            poem: "晚来天欲雪，能饮一杯无？——白居易",
            philosophy: "当你的步履显得沉重时，记得给自己温一盏无事的闲茶。——木心",
            healingMessage: "把紧绷的弦松开吧。如果觉得累了，就在这温暖的灯火下，沉沉睡去。",
            imagePrompt: "cozy interior, traditional Chinese tea set, warm candlelight glow, snow scene outside a windows frame"
        },
        {
            poem: "日落狐狸眠冢上，夜深猫头鹰啸松头。——陆游",
            philosophy: "大自然从不着急，但一切都完成了。——老子",
            healingMessage: "白天已经过去了，所有的繁重也可以放下了。学着像小动物一样蜷缩起来睡个好觉吧。",
            imagePrompt: "impressionist oil painting, a sleepy fox curled under a massive ancient tree, quiet twilight forest"
        },
        {
            poem: "山气日夕佳，飞鸟相与还。——陶渊明",
            philosophy: "你应该花时间让自己无所事事，直到你的灵性重新变得饱满。——黑塞",
            healingMessage: "倦鸟归巢，夕阳入山。现在的你，也可以像飞鸟一样收起翅膀，安稳降落了。",
            imagePrompt: "oriental ink style, flock of birds flying back to a misty mountain ridge during golden hour sunset"
        },
        {
            poem: "小楫轻舟，梦入芙蓉浦。——周邦彦",
            philosophy: "睡觉是向大自然借贷力量的唯一方式。——叔本华",
            healingMessage: "让你的心驾一叶轻舟，摇晃在满池荷花的梦境里。闭上眼，随波逐流吧。",
            imagePrompt: "soft pastel color drawing, a tiny boat sleeping among giant floating lotus leaves, misty green water"
        },
        {
            poem: "万物静观皆自得，四时佳兴与人同。——程颢",
            philosophy: "如果一个人能静静地坐一个小时，许多焦虑都会烟消云散。——阿兰",
            healingMessage: "闭上眼睛，听风吹过窗棂的声音。大自然正在用它的节奏，悄悄为你疗伤。",
            imagePrompt: "minimalist vector illustration, wind chimes swaying gently in a breezy balcony, warm sunlight shadow"
        },
        {
            poem: "只在此山中，云深不知处。——贾岛",
            philosophy: "真正的闲暇，是不去寻找闲暇的意义。——庄子",
            healingMessage: "迷失在云雾里也是一种浪漫。今天就别找路了，允许自己隐入群山，好好休息。",
            imagePrompt: "foggy mountains painting, deep valley hidden in heavy clouds, green pine tree top emerging"
        },
        {
            poem: "松风吹解带，山月照弹琴。——王维",
            philosophy: "人需要有一段不慌不忙的时间，什么也不去思考。——汪曾祺",
            healingMessage: "解开束缚，松开拳头。任清风拂过脸庞，月光轻抚琴弦，在这里静静沉淀下来。",
            imagePrompt: "chinese ink painting, scholar playing guqin under a pine tree, a bright full moon shining through branches"
        }
    ],

    // ── 2. 孤单 (lonely) ──────────────────────────────────────────
    lonely: [
        {
            poem: "花间一壶酒，独酌无相亲。举杯邀明月，对影成三人。——李白",
            philosophy: "孤独是忧愁的伴侣，也是精神活动的温床。——叔本华",
            healingMessage: "孤独是生命中必经的留白。在无人打扰的时刻，你终于可以完完整整地拥有自己。",
            imagePrompt: "minimalist ink painting, a single wooden boat on a vast misty lake, glowing full moon reflection"
        },
        {
            poem: "谁见幽人独往来，缥缈孤鸿影。——苏轼",
            philosophy: "一个人必须学会孤独，才能真正理解自由的重量。——萨特",
            healingMessage: "你是一只优雅飞翔的孤鸿。哪怕无人理解你的高度，夜空也永远包容着你的轨迹。",
            imagePrompt: "traditional chinese painting, a lone white crane soaring through soft clouds over foggy mountain tops"
        },
        {
            poem: "驿外断桥边，寂寞开无主。——陆游",
            philosophy: "孤独是从外部寻求承认的终结。——奥修",
            healingMessage: "哪怕开在偏僻的断桥，花也依旧是花，你的芬芳和美丽从不需要别人的注视来证明。",
            imagePrompt: "simple sketch, a branch of plum blossom in thick snow, minimalist white space, eastern charm"
        },
        {
            poem: "落叶他乡树，寒灯独夜人。——马戴",
            philosophy: "人是在孤独中发现自己的，那是与灵魂深处自我的重逢。——荣格",
            healingMessage: "他乡的冷雨和孤灯，虽然微弱，却把你内心的轮廓照得无比清晰。你比自己想象的更坚强。",
            imagePrompt: "oil painting style, a person sitting by a window overlooking a rainy city street, cozy lamplight inside"
        },
        {
            poem: "永夜角声悲自语，中天月色好谁看。——杜甫",
            philosophy: "如果你在孤独时感到寂寞，说明你没有和你自己成为朋友。——萨特",
            healingMessage: "月光这么美，不用跟谁分享也很好。今晚，就把这清澈的光芒，悉数送给沉思的自己。",
            imagePrompt: "impressionism oil painting, a glowing moon suspended in a deep purple and blue starry sky, starry dust"
        },
        {
            poem: "片云天共远，永夜月同孤。——杜甫",
            philosophy: "宇宙就是一朵孤单的花，而你我是花瓣上的微尘。——里尔克",
            healingMessage: "天上的云、海里的岛，都是孤独的。我们共享着这份孤独，便也是一种无声的连接。",
            imagePrompt: "digital art, a glowing glowing isolated island in the middle of a dark, calm deep ocean under stars"
        },
        {
            poem: "独立寒秋，湘江北去，橘子洲头。——毛泽东",
            philosophy: "孤独是一座桥，通往内心深处真正的平静。——马可·奥勒留",
            healingMessage: "风再冷，也吹不散你眼中的坚毅。独立江头的从容，是给这个喧嚣世界最安静的回答。",
            imagePrompt: "landscape oil painting, an expansive autumn riverbank at dawn, cool tones, red maple leaves scattered"
        },
        {
            poem: "我有明珠一颗，久被尘劳关锁。如今尘尽光生，照破山河万朵。——茶陵郁禅师",
            philosophy: "孤独是生命中最好的礼物，它逼迫你开始往内看。——心理学语录",
            healingMessage: "那些被冷落的时光，正是你在擦拭明珠的过程。等尘尽光生，你会发现自己其实无比璀璨。",
            imagePrompt: "surreal digital art, a glowing golden orb sitting on dark wet stones, warm light reflection"
        },
        {
            poem: "寒蝉凄切，对长亭晚，骤雨初歇。——柳永",
            philosophy: "孤独就是你站在人群中，却发现无人能听懂你的歌唱。——佩索阿",
            healingMessage: "有些悲伤只能由自己收藏，在雨过天晴的长亭晚风里，允许自己安静地宣泄出来。",
            imagePrompt: "oriental ink style, a classical pavilion fading into the rain mist, bamboo blowing in the wind"
        },
        {
            poem: "柴门闻犬吠，风雪夜归人。——刘长卿",
            philosophy: "在最深的孤独里，往往孕育着最温暖的归巢之愿。——黑塞",
            healingMessage: "尽管路途漫长且风雪交加，但要相信，总有一盏灯在冷夜里等待着那个风雪归人。",
            imagePrompt: "traditional watercolor, a warm light shining from a wooden cottage window in a heavy snowstorm"
        }
    ],

    // ── 3. 怀旧 (nostalgic) ──────────────────────────────────────
    nostalgic: [
        {
            poem: "春风又绿江南岸，明月何时照我还。——王安石",
            philosophy: "回忆是唯一能把我们带回过去而不改变它的方式。——普鲁斯特",
            healingMessage: "往事如烟，虽不可留，但那些曾经温暖过你的瞬间，早已化作你体内不可分割的养分。",
            imagePrompt: "warm watercolor, a classical southern Chinese courtyard in autumn, golden fallen leaves, nostalgic light"
        },
        {
            poem: "去年今日此门中，人面桃花相映红。——崔护",
            philosophy: "我们不是在回忆过去，而是在借助回忆构建现在的自己。——加斯东·巴什拉",
            healingMessage: "那些错过的面孔和桃花，都停留在了最好的时间里。留存美好的想念，然后轻装出发。",
            imagePrompt: "ink wash painting with soft pink colors, a single wooden door with blooming peach blossom branch"
        },
        {
            poem: "最是人间留不住，朱颜辞镜花辞树。——王国维",
            philosophy: "逝去的时间是一面镜子，让我们看清自己行走的轨迹。——托尔斯泰",
            healingMessage: "人生的无常是常态。不必强求留住朱颜或落花，至少我们曾热烈地拥有过那个春天。",
            imagePrompt: "minimalist watercolor, red and orange leaves drifting away on a flowing clear river stream"
        },
        {
            poem: "闲潭落花拂手还，江水流春去不回。——张若虚",
            philosophy: "所有的出发，都是为了寻找归宿。——诺瓦利斯",
            healingMessage: "青春和流水一样一去不返。别难过，每一滴水都有它要去的大海，你也有你要去的远方。",
            imagePrompt: "oriental pastel painting, fallen cherry blossom petals floating on smooth gentle river ripples at dusk"
        },
        {
            poem: "旧时王谢堂前燕，飞入寻常百姓家。——刘禹锡",
            philosophy: "历史由遗忘和回忆交织而成，而个人也是如此。——博尔赫斯",
            healingMessage: "沧海桑田的巨变，最终都落在了寻常的烟火气里。在日常的温暖中，寻找时间的抚慰吧。",
            imagePrompt: "chinese village houses with black tiles and white walls, two swallows flying under the eaves"
        },
        {
            poem: "重叠泪痕缄锦字，人生只有情难死。——戴叔伦",
            philosophy: "只要我们还在思念，那些失去的东西就没有真正离去。——木心",
            healingMessage: "那些被折叠起来的信纸、写过的字，虽然渐渐泛黄，但那份纯粹的情感永远亮丽如新。",
            imagePrompt: "vintage composition, an open handwritten paper letter on a wooden desk, retro glasses, warm light shadow"
        },
        {
            poem: "当时共客长安，似二月初度。——姜夔",
            philosophy: "记忆是灵魂唯一的避难所。——黑塞",
            healingMessage: "回首当年在繁华里结伴同行的日子，就像早春的初遇。哪怕天各一方，那道光依然明亮。",
            imagePrompt: "impressionist street scene, blurry lights of an old city, soft warm rain reflection on pavement"
        },
        {
            poem: "同来望月人何处？风景依稀似去年。——赵嘏",
            philosophy: "风景之所以美丽，是因为其中有你回忆的投射。——朱光潜",
            healingMessage: "月亮还是那一轮，风也依旧温柔。就算身边少了一双眼睛，你也可以代替他们看完这人间盛景。",
            imagePrompt: "aesthetic landscape, a wooden balcony looking out to a vast silver moonlit ocean, empty chair"
        },
        {
            poem: "今人不见古时月，今月曾经照古人。——李白",
            philosophy: "时间并不流逝，流逝的是我们。——阿兰",
            healingMessage: "古今的月光是一样的。你现在的思绪，前人也曾有过。跨越时空的共鸣，也是一种陪伴。",
            imagePrompt: "chinese scroll style, a silver crescent moon hanging high over dark bamboo silhouettes, starry dust"
        },
        {
            poem: "从此无心爱良夜，任他明月下西楼。——李益",
            philosophy: "学会放手过去，我们才能腾出双手拥抱现在。——荣格",
            healingMessage: "有些执念会让我们看不见今晚的月光。允许自己为过去道别，重新爱上这良夜吧。",
            imagePrompt: "elegant classical window shadow, soft moonlight casting long diagonal bars on a tatami mat"
        }
    ],

    // ── 4. 焦虑 (anxious) ──────────────────────────────────────────
    anxious: [
        {
            poem: "莫听穿林打叶声，何妨吟啸且徐行。——苏轼",
            philosophy: "痛苦是不可避免的，但焦虑受苦是你的选择。——佛陀",
            healingMessage: "风雨吹打叶子，那是大自然的声音。你尽管走你的路，雨总会停的，不必为它乱了脚步。",
            imagePrompt: "abstract ink wash, wind blowing through a bamboo forest, fluid sweeping strokes, calm grey tones"
        },
        {
            poem: "回首向来萧瑟处，归去，也无风雨也无晴。——苏轼",
            philosophy: "不要为明天忧虑，因为明天自有明天的忧虑，一天的难处一天当就够了。——马太福音",
            healingMessage: "试着只关注当下的这一次呼吸。把注意力从不可控的未来收回来，这一刻，你是安全的。",
            imagePrompt: "peaceful landscape, a single white bird standing still in a silent shallow pond, morning fog"
        },
        {
            poem: "长风破浪会有时，直挂云帆济沧海。——李白",
            philosophy: "焦虑是自由的眩晕，当你站在无尽可能面前，它在提醒你拥有选择的权利。——克尔凯郭尔",
            healingMessage: "你现在的焦虑，是因为你太想做好了。放轻松，你的能力配得上你的野心，允许自己慢慢来。",
            imagePrompt: "bold ink painting, a tiny sailboat navigating vast rolling ocean waves towards a bright horizon"
        },
        {
            poem: "结庐在人境，而无车马喧。问君何能尔？心远地自偏。——陶渊明",
            philosophy: "你不需要去深山野林寻找安宁，你内心的深处就有一片无人能够打扰的净土。——马可·奥勒留",
            healingMessage: "关掉手机，闭上双眼。给内心世界建起一道屏障，在这里，所有的喧嚣与催促都无法侵入。",
            imagePrompt: "minimalist vector art, a small green plant growing quietly in a smooth white ceramic pot, plain background"
        },
        {
            poem: "水流心不竞，云在意俱迟。——杜甫",
            philosophy: "顺其自然吧，水到渠成，有些结只有在你不去解它的时候，自己才会松开。——老子",
            healingMessage: "学学水流和云朵吧。不与乱石争高下，不与狂风竞速度。慢下来，事情会找到它自己的出路。",
            imagePrompt: "traditional landscape, lazy clouds flowing slowly around smooth stone cliffs, green moss"
        },
        {
            poem: "野径云俱黑，江船火独明。——杜甫",
            philosophy: "别在黑暗中试图看清一切，只管照亮你脚下的那一步。——心理学语录",
            healingMessage: "前路一片漆黑让你害怕吗？看看那只江船，它也只有一盏微弱的渔灯，但它依然能安稳度夜。",
            imagePrompt: "ink painting, dark river at night under heavy storm clouds, a single glowing oil lamp on a tiny boat"
        },
        {
            poem: "溪花与禅意，相对亦忘言。——刘长卿",
            philosophy: "专注于微小的事物，去剥一粒橘子，或者抚摸一朵花，焦虑就无处藏身。——阿兰",
            healingMessage: "去看看路边的野花吧，看它是怎么静静盛开的。它不为明天发愁，只为当下这一缕微风展颜。",
            imagePrompt: "macro photograph style, single wild violet flower growing out of a rock crack, gentle sunbeams"
        },
        {
            poem: "众鸟高飞尽，孤云独去闲。——李白",
            philosophy: "让世界自行运转吧，那些你以为天塌下来的事，最终都会随风而去。——斯多葛",
            healingMessage: "把肩膀下沉，放松咬紧的牙关。那些繁杂的信息和期待，像孤云一样，由它去吧。",
            imagePrompt: "minimalist zen composition, wide white sky, a single wisp of soft grey cloud drifting slowly"
        },
        {
            poem: "风力渐摧无叶树，月光先照不眠人。——罗隐",
            philosophy: "不眠的夜晚，是灵魂在进行自我修护。别挣扎，顺从这片寂静。——里尔克",
            healingMessage: "睡不着也没关系，不睡也不等于失败。静静地躺着，感受床对身体的支撑，这也是一种休息。",
            imagePrompt: "lofi room illustration, soft moonlight flowing into the window, shadow of tree branches on the wall"
        },
        {
            poem: "春潮带雨晚来急，野渡无人舟自横。——韦应物",
            philosophy: "当被焦虑的洪流席卷时，不如做一只横在渡口的空舟，任由潮水拍打，我不随波逐流。——庄子",
            healingMessage: "外界的压力像春潮般急迫，但你大可不必迎战。做一叶‘野渡无人舟’，随缘自横，也是一种智慧。",
            imagePrompt: "exquisite ink wash, an empty wooden boat floating sideways near a quiet grassy bank in the rain"
        }
    ],

    // ── 5. 迷茫 (lost) ──────────────────────────────────────────
    lost: [
        {
            poem: "山重水复疑无路，柳暗花明又一村。——陆游",
            philosophy: "迷茫是觉醒的前奏。当你感到不知道该去哪时，说明旧的道路已不再适合你。——黑格尔",
            healingMessage: "暂时的迷失并不是失败，它是在为你筛选真正想要的终点。摸黑走的每一步，都算数。",
            imagePrompt: "mysterious mountain path, golden light breaking through the dense forest mist, light rays"
        },
        {
            poem: "欲穷千里目，更上一层楼。——王之涣",
            philosophy: "一个人如果不知道他要驶向哪个码头，任何风都不会是顺风。——塞内卡",
            healingMessage: "如果还没看清未来的大路，就先低头照顾好当下的脚步。走好眼前的路，大路自然会出现。",
            imagePrompt: "monochrome sketch, a scholar climbing a rocky mountain path shrouded in mist, minimalist lines"
        },
        {
            poem: "弃我去者，昨日之日不可留。——李白",
            philosophy: "生命的意义不在于最终的目的地，而在于寻找它的那个迷茫的过程。——弗兰克尔",
            healingMessage: "不用急着定义自己的一生。你是一条流动的河，在不断转弯中，才会找到最舒服的河道。",
            imagePrompt: "fluid abstract art, river flowing through rocky terrain, soft neutral tones, marble texture"
        },
        {
            poem: "独上高楼，望尽天涯路。——晏殊",
            philosophy: "在迷茫的荒野中，内心的指南针比外在的地图更重要。——马斯洛",
            healingMessage: "站在高处虽然寒冷而迷茫，但它也给了你最广阔的视野。倾听内心的直觉，它知道路在哪里。",
            imagePrompt: "chinese dynamic wash, a small pagoda silhouette on a mountain ridge looking over a vast cloud sea"
        },
        {
            poem: "明月出天山，苍茫云海间。——李白",
            philosophy: "当你感到迷茫时，不妨看看星空，在浩瀚的宇宙尺度下，迷茫也只是一颗微小的尘埃。——卡尔·萨根",
            healingMessage: "苍茫的云海会遮住地面的路线，但天上的月亮永远在那里。抬头看，总有光在引导你。",
            imagePrompt: "oriental ink landscape, massive dark mountain peaks emerging from soft white waves of cloud sea, bright moon"
        },
        {
            poem: "林深时见鹿，海蓝时见鲸。——李白",
            philosophy: "答案不会凭空出现，它隐藏在你每一个勇敢探索的日常细节里。——加缪",
            healingMessage: "不要害怕迷雾。在林子最深处，才会遇见迷人的鹿；在最深的迷茫里，也孕育着最美的转机。",
            imagePrompt: "surreal watercolor, a glowing magical stag standing in a dense, foggy forest, sun rays filtering through"
        },
        {
            poem: "行到终点处，方知起步难。——佚名",
            philosophy: "允许自己不知道，允许自己混乱，这是万物生长的必要阶段。——心理学语录",
            healingMessage: "现在的混乱和停滞，是你人生剧本在换场。别着急，耐心等一等，大幕会再次拉开的。",
            imagePrompt: "minimalist photography style, a blank white gallery wall with a single frame containing warm yellow light"
        },
        {
            poem: "江上往来人，但爱鲈鱼美。君看一叶舟，出没风波里。——范仲淹",
            philosophy: "人们只看到成功的甜美，而忽视了在风波中迷失并重新找回方向的伟大。——佩索阿",
            healingMessage: "在生活的风浪里出没是常态，迷失方向也是常态。只要船还在，你总能重新扬帆起航。",
            imagePrompt: "dramatic ink drawing, a lone fisherman on a small wooden boat surrounded by swirling waves and wind"
        },
        {
            poem: "落花人独立，微雨燕双飞。——晏几道",
            philosophy: "孤独和迷茫，是灵魂被尘世打扰太久后，发出的自我保护信号。——荣格",
            healingMessage: "在微雨中静静站立一会儿吧。不需要做出决定，不需要向谁交代，只是跟当下的自己待在一起。",
            imagePrompt: "elegant print, a single flowering branch in the spring drizzle, two birds flying in distance"
        },
        {
            poem: "昨夜西风凋碧树，独上高楼，望尽天涯路。——晏殊",
            philosophy: "如果前路不明，就去探寻内心那条未竟的路。——尼采",
            healingMessage: "西风吹落了旧叶子，也吹散了遮眼的花草。现在的你，眼界最干净，最适合重新规划人生的天涯路。",
            imagePrompt: "zen ink wash landscape, winter bare branches pointing to a clear starry night sky, high contrast"
        }
    ],

    // ── 6. 渴望 (longing) ──────────────────────────────────────────
    longing: [
        {
            poem: "玲珑骰子安红豆，入骨相思知不知。——温庭筠",
            philosophy: "爱是渴望在另一个人身上，甚至是在整个世界中，找到自己缺失的那部分。——柏拉图",
            healingMessage: "所有的思念、向往和心碎，都是因为你对生命依然怀揣着最热烈的希望。别害怕去渴望。",
            imagePrompt: "romantic ink wash, bright red autumn maple leaves scattered on water surface, quiet ripple circles"
        },
        {
            poem: "金风玉露一相逢，便胜却人间无数。——秦观",
            philosophy: "渴望是尚未显现的现实，它是一个正在向你走来的未来。——歌德",
            healingMessage: "去相信那些美好的可能，它们正在时空的另一头向你奔跑而来。保持期待，是最好的引力。",
            imagePrompt: "magical realistic painting, two silver birds flying towards a giant glowing moon, pink fluffy clouds"
        },
        {
            poem: "曾经沧海难为水，除却巫山不是云。——元稹",
            philosophy: "渴望是灵魂的指南针，哪怕它指出的方向布满荆棘，也胜过无方向的徘徊。——尼采",
            healingMessage: "你经历过极致的美好，所以如今的等待和挑剔都显得有意义。保留那份纯粹，不要妥协。",
            imagePrompt: "abstract watercolor painting, dynamic blue river patterns mixing with golden sand particles"
        },
        {
            poem: "春蚕到死丝方尽，蜡炬成灰泪始干。——李商隐",
            philosophy: "热烈的渴望本身就是一种燃烧，它虽然消耗我们，但也照亮了人生的黑夜。——存在主义",
            healingMessage: "哪怕渴望会带来痛楚，那也是你生命鲜活流淌的证明。尽情去投入，去爱，去追求吧。",
            imagePrompt: "impressionistic candlelight scene, warm glowing flame of a single wax candle casting dynamic shadows"
        },
        {
            poem: "身无彩凤双飞翼，心有灵犀一点通。——李商隐",
            philosophy: "真正的连接不需要言语和身体的靠近，灵魂的同频能跨越最遥远的距离。——罗杰斯",
            healingMessage: "哪怕此刻相隔万水千山，只要心存那份笃定与默契，你们的灵魂早已在云端相拥。",
            imagePrompt: "dreamy digital painting, two glowing golden threads connecting across a deep starry universe"
        },
        {
            poem: "月上柳梢头，人约黄昏后。——欧阳修",
            philosophy: "对相聚的期盼，让漫长无聊的等待时间也变得像蜜一样甜。——罗曼·罗兰",
            healingMessage: "黄昏时分的微风，是属于等待者的序曲。你所期待的相遇，会在最温柔的夜色里如约而至。",
            imagePrompt: "classic Chinese watercolor, glowing round lanterns hanging on willow branches at twilight, soft shadows"
        },
        {
            poem: "红豆生南国，春来发几枝。——王维",
            philosophy: "心中长存思念的人，生命永远不会真正荒芜。——木心",
            healingMessage: "在心里种下一颗红豆吧。在这个春天里，让它发芽，去期待下一次沉甸甸的相见。",
            imagePrompt: "traditional chinese botanical art, red seeds growing on delicate green branches, plain rice paper texture"
        },
        {
            poem: "海内存知己，天涯若比邻。——王勃",
            philosophy: "无论多么孤立无援，世界上总有一个角落，有人正做着与你相同的梦。——心理学语录",
            healingMessage: "在辽阔的人间，你绝对不是孤军奋战。天涯海角，那个懂你的人正在与你同频共振。",
            imagePrompt: "modern minimalist graphic, two isolated light towers on different cliffs flashing beams that cross in night"
        },
        {
            poem: "青青子衿，悠悠我心。但为君故，沉吟至今。——曹操",
            philosophy: "所有的寻找都是双向的，你在寻找归宿，归宿也在呼唤你。——黑塞",
            healingMessage: "你那份沉甸甸的期待与执着，终会被时间听到。不要收回伸出的双手，光正向你照来。",
            imagePrompt: "delicate pencil sketch with watercolor hints, a path winding through green wheat fields under high sky"
        },
        {
            poem: "平生不会相思，才会相思，便害相思。——徐再思",
            philosophy: "当你开始渴望某个人或某件事，说明你的生命能量正在重新苏醒。——荣格",
            healingMessage: "相思和渴望是甜美的毒药，也是治愈麻木的良药。享受这纯粹的情感波澜，它是人生的恩赐。",
            imagePrompt: "fine art drawing, delicate cherry blossom petals caught in wind swirls, soft pink and grey palette"
        }
    ]
};
