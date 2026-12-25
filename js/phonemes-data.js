// 41 Standard KK American English Phonemes + 10 High-Frequency Minimal Pairs
window.PHONEMES = [
      // --- 单元音 Monophthongs (12) ---
      {
        id: "i", symbol: "i", ipaNote: "对应 IPA /iː/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "紧元音 · 微笑拉长",
        anchor: "see", anchorKk: "/si/",
        mouth: "嘴角向两侧明显拉开（像微笑“茄子”），上下齿微开，舌前部尽量抬高贴近硬腭，肌肉紧张。",
        tip: "比中文的“衣”口型更扁、肌肉更紧绷。在清辅音前（如 seat）稍短，在浊辅音或词尾（如 see, seed）更饱满。",
        spelling: "ee (see), ea (eat), ie (piece), e (me), ey (key)",
        confuseWith: ["ɪ"],
        examples: [
          { word: "see", kk: "/si/", meaning: "看见", hl: "ee" },
          { word: "eat", kk: "/it/", meaning: "吃", hl: "ea" },
          { word: "sheep", kk: "/ʃip/", meaning: "绵羊", hl: "ee" },
          { word: "key", kk: "/ki/", meaning: "钥匙", hl: "ey" }
        ]
      },
      {
        id: "ɪ", symbol: "ɪ", ipaNote: "松元音", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "松元音 · 短促放松",
        anchor: "sit", anchorKk: "/sɪt/",
        mouth: "嘴唇和双颊完全放松，不向两侧拉扯，下巴比 [i] 略微放下，舌位稍低且靠后，发短促松弛的音。",
        tip: "绝不是把 [i] 缩短！关键在于肌肉完全放松，声音听起来略带一点“额”的色彩（介于“衣”和“额”之间）。",
        spelling: "i (sit, big), y (gym), ui (build), e (pretty)",
        confuseWith: ["i", "ɛ"],
        examples: [
          { word: "sit", kk: "/sɪt/", meaning: "坐", hl: "i" },
          { word: "ship", kk: "/ʃɪp/", meaning: "轮船", hl: "i" },
          { word: "big", kk: "/bɪg/", meaning: "大的", hl: "i" },
          { word: "fish", kk: "/fɪʃ/", meaning: "鱼", hl: "i" }
        ]
      },
      {
        id: "e", symbol: "e", ipaNote: "对应 IPA /eɪ/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "美式带滑音 [e→ɪ]",
        anchor: "cake", anchorKk: "/kek/",
        mouth: "开口中等，嘴角微展，发音起始于 [ɛ] 稍上方，然后自然向上滑动到 [ɪ] 收尾。",
        tip: "KK 音标只写单个符号 [e]，但在地道美音中它明显带有双元音滑动感（就像字母 A 的读音），千万不要读成干瘪的中文“诶”。",
        spelling: "a_e (cake), ai (rain), ay (day), ea (great), ei (eight)",
        confuseWith: ["ɛ", "æ"],
        examples: [
          { word: "cake", kk: "/kek/", meaning: "蛋糕", hl: "a" },
          { word: "day", kk: "/de/", meaning: "一天", hl: "ay" },
          { word: "rain", kk: "/ren/", meaning: "雨", hl: "ai" },
          { word: "name", kk: "/nem/", meaning: "名字", hl: "a" }
        ]
      },
      {
        id: "ɛ", symbol: "ɛ", ipaNote: "对应 IPA /e/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "松元音 · 一指宽",
        anchor: "bed", anchorKk: "/bɛd/",
        mouth: "上下齿之间约容纳一根食指宽度，嘴唇自然放松不刻意咧开，舌尖轻抵下齿龈，发短促清晰的音。",
        tip: "常与 [æ] 混淆：发 [ɛ] 时下巴不要张得太大，保持轻松自然，约“一指宽”即可。",
        spelling: "e (bed, pen), ea (head, bread), a (many)",
        confuseWith: ["æ", "e"],
        examples: [
          { word: "bed", kk: "/bɛd/", meaning: "床", hl: "e" },
          { word: "pen", kk: "/pɛn/", meaning: "钢笔", hl: "e" },
          { word: "red", kk: "/rɛd/", meaning: "红色", hl: "e" },
          { word: "bread", kk: "/brɛd/", meaning: "面包", hl: "ea" }
        ]
      },
      {
        id: "æ", symbol: "æ", ipaNote: "梅花音 / 蝴蝶音", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "美式特色 · 大口扁嘴",
        anchor: "cat", anchorKk: "/kæt/",
        mouth: "下巴大幅度向下张开（约可放入两指宽），同时嘴角用力向两侧拉平，舌尖紧抵下齿背，舌前部压低。",
        tip: "美式英语最具辨识度的元音之一！发不好往往是嘴张得不够大或没有向两侧拉扁。记住：大开口 + 扁嘴唇。",
        spelling: "a (cat, apple, map, happy, black)",
        confuseWith: ["ɛ", "ɑ"],
        examples: [
          { word: "cat", kk: "/kæt/", meaning: "猫", hl: "a" },
          { word: "bad", kk: "/bæd/", meaning: "坏的", hl: "a" },
          { word: "apple", kk: "/ˈæpḷ/", meaning: "苹果", hl: "a" },
          { word: "map", kk: "/mæp/", meaning: "地图", hl: "a" }
        ]
      },
      {
        id: "ɑ", symbol: "ɑ", ipaNote: "对应英音 /ɒ/ 或 /ɑː/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "大开口后元音",
        anchor: "hot", anchorKk: "/hɑt/",
        mouth: "嘴巴自然张大（像看牙医时说“啊”），嘴唇完全不拢圆，舌头平放且略微后缩，声音从口腔深处发出。",
        tip: "美音中很多拼写为 o 的短音词（如 hot, box, not, stop）都读敞口 [ɑ]，而不是英式的圆唇短音 /ɒ/。",
        spelling: "o (hot, box, top), a (father, watch), al (calm)",
        confuseWith: ["ɔ", "ʌ"],
        examples: [
          { word: "hot", kk: "/hɑt/", meaning: "热的", hl: "o" },
          { word: "box", kk: "/bɑks/", meaning: "盒子", hl: "o" },
          { word: "father", kk: "/ˈfɑðɚ/", meaning: "父亲", hl: "a" },
          { word: "stop", kk: "/stɑp/", meaning: "停止", hl: "o" }
        ]
      },
      {
        id: "ɔ", symbol: "ɔ", ipaNote: "对应 IPA /ɔː/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "圆唇后元音",
        anchor: "dog", anchorKk: "/dɔg/",
        mouth: "双唇向前突出并收成椭圆形，下巴略微放下，舌后部抬高并后缩，声音浑厚低沉。",
        tip: "现代美语中部分地区存在 cot-caught 合并现象（[ɔ] 趋近 [ɑ]），但学习阶段保持适当圆唇能让 dog, law, call 更清晰地道。",
        spelling: "aw (law), au (cause), al (call, talk), o (dog, long), ough (bought)",
        confuseWith: ["ɑ", "o"],
        examples: [
          { word: "dog", kk: "/dɔg/", meaning: "狗", hl: "o" },
          { word: "law", kk: "/lɔ/", meaning: "法律", hl: "aw" },
          { word: "call", kk: "/kɔl/", meaning: "呼叫", hl: "a" },
          { word: "bought", kk: "/bɔt/", meaning: "买(过去式)", hl: "ough" }
        ]
      },
      {
        id: "o", symbol: "o", ipaNote: "对应 IPA /oʊ/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "美式带滑音 [o→ʊ]",
        anchor: "go", anchorKk: "/go/",
        mouth: "双唇先呈中等圆形，发声后嘴唇逐渐向前收紧变小，滑向 [ʊ] 音收尾。",
        tip: "和 [e] 一样，KK 写作单符号 [o]，但地道美音必须有嘴唇收圆的滑动过程（类似字母 O），不要发成静态的中文“欧”。",
        spelling: "o (go, no), o_e (home), oa (boat), ow (snow), oe (toe)",
        confuseWith: ["ɔ", "u"],
        examples: [
          { word: "go", kk: "/go/", meaning: "去", hl: "o" },
          { word: "home", kk: "/hom/", meaning: "家", hl: "o" },
          { word: "boat", kk: "/bot/", meaning: "小船", hl: "oa" },
          { word: "snow", kk: "/sno/", meaning: "雪", hl: "ow" }
        ]
      },
      {
        id: "ʊ", symbol: "ʊ", ipaNote: "松圆唇后元音", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "松元音 · 微圆短促",
        anchor: "book", anchorKk: "/bʊk/",
        mouth: "双唇略微向前松弛地微圆（不要用力嘟嘴），舌后部轻抬，发短促放松的音。",
        tip: "不要把 good / book 读成中文“古德 / 布克”那样紧绷的“乌”！嘴唇一定要放松，声音短而轻。",
        spelling: "oo (book, good, look), u (put, full, push), oul (could, would)",
        confuseWith: ["u", "ʌ"],
        examples: [
          { word: "book", kk: "/bʊk/", meaning: "书", hl: "oo" },
          { word: "good", kk: "/gʊd/", meaning: "好的", hl: "oo" },
          { word: "put", kk: "/pʊt/", meaning: "放", hl: "u" },
          { word: "full", kk: "/fʊl/", meaning: "满的", hl: "u" }
        ]
      },
      {
        id: "u", symbol: "u", ipaNote: "对应 IPA /uː/", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "紧元音 · 嘟嘴拉长",
        anchor: "food", anchorKk: "/fud/",
        mouth: "双唇用力向前突出并收成很小的圆形（像吹蜡烛），舌后部向软腭高高抬起，声音饱满拉长。",
        tip: "与 [ʊ] 形成鲜明对比：发 [u] 时嘴唇要明显用力向前嘟起。",
        spelling: "oo (food, moon), u_e (June), ue (blue), ew (new), o (do, two)",
        confuseWith: ["ʊ", "o"],
        examples: [
          { word: "food", kk: "/fud/", meaning: "食物", hl: "oo" },
          { word: "blue", kk: "/blu/", meaning: "蓝色", hl: "ue" },
          { word: "two", kk: "/tu/", meaning: "二", hl: "wo" },
          { word: "fool", kk: "/ful/", meaning: "傻瓜", hl: "oo" }
        ]
      },
      {
        id: "ʌ", symbol: "ʌ", ipaNote: "重读央元音", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "短促有力 · 倒V音",
        anchor: "cup", anchorKk: "/kʌp/",
        mouth: "嘴唇自然放松微张，舌头自然平放于口腔中央，发短促、干脆、略微靠后的“阿/额”音。",
        tip: "只出现在重读音节中。注意比 [ɑ] 开口小很多，发声短促有力，像轻轻叹气“呃”。",
        spelling: "u (cup, bus, sun), o (love, come, son), ou (young, touch)",
        confuseWith: ["ɑ", "ə"],
        examples: [
          { word: "cup", kk: "/kʌp/", meaning: "杯子", hl: "u" },
          { word: "bus", kk: "/bʌs/", meaning: "公交车", hl: "u" },
          { word: "love", kk: "/lʌv/", meaning: "爱", hl: "o" },
          { word: "sun", kk: "/sʌn/", meaning: "太阳", hl: "u" }
        ]
      },
      {
        id: "ə", symbol: "ə", ipaNote: "Schwa 央元音", group: "monophthong", groupLabel: "单元音",
        colorVar: "--c-vowel", voiced: true, tag: "英语最高频 · 轻读弱音",
        anchor: "about", anchorKk: "/əˈbaʊt/",
        mouth: "口腔、嘴唇、舌头处于完全自然放松的“懒人”状态，轻轻吐出极短极轻的“呃”音。",
        tip: "英语中出现频率最高的元音！只出现在非重读音节。把非重读音节弱化为 [ə] 是说出地道美语节奏感的关键。",
        spelling: "几乎所有元音字母在非重读音节都可能弱读为 [ə] (a, e, i, o, u)",
        confuseWith: ["ʌ", "ɚ"],
        examples: [
          { word: "about", kk: "/əˈbaʊt/", meaning: "关于", hl: "a" },
          { word: "sofa", kk: "/ˈsofə/", meaning: "沙发", hl: "a" },
          { word: "banana", kk: "/bəˈnænə/", meaning: "香蕉", hl: "a" },
          { word: "problem", kk: "/ˈprɑbləm/", meaning: "问题", hl: "e" }
        ]
      },

      // --- 卷舌元音 R-colored Vowels (2) ---
      {
        id: "ɝ", symbol: "ɝ", ipaNote: "重读卷舌元音", group: "r_vowel", groupLabel: "卷舌元音",
        colorVar: "--c-rvowel", voiced: true, tag: "美式核心 · 重读卷舌",
        anchor: "bird", anchorKk: "/bɝd/",
        mouth: "双唇略微向前收圆，舌身向后缩紧，舌尖向上向后微卷（不要碰到上颚），发饱满有力的卷舌音。",
        tip: "KK 音标独有的重读卷舌符号！注意卷舌时舌尖悬空不触碰上颚，同时嘴唇轻微嘟圆能让美音味道瞬间出来。",
        spelling: "ir (bird, girl), er (her), ur (turn, nurse), wor (work, world), ear (learn)",
        confuseWith: ["ɚ", "r"],
        examples: [
          { word: "bird", kk: "/bɝd/", meaning: "鸟", hl: "ir" },
          { word: "work", kk: "/wɝk/", meaning: "工作", hl: "or" },
          { word: "girl", kk: "/gɝl/", meaning: "女孩", hl: "ir" },
          { word: "turn", kk: "/tɝn/", meaning: "转动", hl: "ur" }
        ]
      },
      {
        id: "ɚ", symbol: "ɚ", ipaNote: "非重读卷舌元音", group: "r_vowel", groupLabel: "卷舌元音",
        colorVar: "--c-rvowel", voiced: true, tag: "美式核心 · 轻读卷舌",
        anchor: "teacher", anchorKk: "/ˈtitʃɚ/",
        mouth: "在完全放松的 [ə] 基础上，轻轻向后微卷舌尖，发短而轻的卷舌音。",
        tip: "只出现在非重读音节（如 -er, -or, -ar 结尾）。与 [ɝ] 发音动作相似，但时间更短、力度更轻。",
        spelling: "er (teacher, water), or (doctor), ar (dollar), ure (picture)",
        confuseWith: ["ɝ", "ə"],
        examples: [
          { word: "teacher", kk: "/ˈtitʃɚ/", meaning: "老师", hl: "er" },
          { word: "water", kk: "/ˈwɔtɚ/", meaning: "水", hl: "er" },
          { word: "doctor", kk: "/ˈdɑktɚ/", meaning: "医生", hl: "or" },
          { word: "sister", kk: "/ˈsɪstɚ/", meaning: "姐妹", hl: "er" }
        ]
      },

      // --- 双元音 Diphthongs (3) ---
      {
        id: "aɪ", symbol: "aɪ", ipaNote: "合口双元音", group: "diphthong", groupLabel: "双元音",
        colorVar: "--c-vowel", voiced: true, tag: "前重后轻 · 大口滑向[ɪ]",
        anchor: "time", anchorKk: "/taɪm/",
        mouth: "先张大嘴巴发饱满的 [a]，随后下巴自然合拢，舌前部抬高滑向放松的 [ɪ]。",
        tip: "发音要饱满完整，前长后短、前重后轻。不要像中文“爱”那样开口太小或滑得太急。",
        spelling: "i_e (time, like), y (my, fly), igh (night, light), ie (pie)",
        confuseWith: ["æ", "e"],
        examples: [
          { word: "time", kk: "/taɪm/", meaning: "时间", hl: "i" },
          { word: "my", kk: "/maɪ/", meaning: "我的", hl: "y" },
          { word: "night", kk: "/naɪt/", meaning: "夜晚", hl: "igh" },
          { word: "bike", kk: "/baɪk/", meaning: "自行车", hl: "i" }
        ]
      },
      {
        id: "aʊ", symbol: "aʊ", ipaNote: "合口双元音", group: "diphthong", groupLabel: "双元音",
        colorVar: "--c-vowel", voiced: true, tag: "前重后轻 · 大口滑向[ʊ]",
        anchor: "house", anchorKk: "/haʊs/",
        mouth: "嘴巴先张大发 [a]，然后双唇迅速向前收圆，下巴抬起滑向 [ʊ]。",
        tip: "起始嘴型一定要张开，结尾嘴唇要有明显的收圆动作，避免读成扁平的“傲”。",
        spelling: "ou (house, out, cloud), ow (now, how, brown)",
        confuseWith: ["o", "ɔ"],
        examples: [
          { word: "house", kk: "/haʊs/", meaning: "房子", hl: "ou" },
          { word: "now", kk: "/naʊ/", meaning: "现在", hl: "ow" },
          { word: "out", kk: "/aʊt/", meaning: "出去", hl: "ou" },
          { word: "brown", kk: "/braʊn/", meaning: "棕色", hl: "ow" }
        ]
      },
      {
        id: "ɔɪ", symbol: "ɔɪ", ipaNote: "合口双元音", group: "diphthong", groupLabel: "双元音",
        colorVar: "--c-vowel", voiced: true, tag: "圆唇滑向微笑[ɪ]",
        anchor: "boy", anchorKk: "/bɔɪ/",
        mouth: "先将双唇向前拢圆发 [ɔ]，再将嘴角向两侧放松展开，舌位前移滑向 [ɪ]。",
        tip: "注意由圆唇到扁唇的过渡要自然流畅，不要在中间断开成两个音节。",
        spelling: "oy (boy, toy, enjoy), oi (oil, coin, voice)",
        confuseWith: ["ɔ", "aɪ"],
        examples: [
          { word: "boy", kk: "/bɔɪ/", meaning: "男孩", hl: "oy" },
          { word: "toy", kk: "/tɔɪ/", meaning: "玩具", hl: "oy" },
          { word: "coin", kk: "/kɔɪn/", meaning: "硬币", hl: "oi" },
          { word: "voice", kk: "/vɔɪs/", meaning: "声音", hl: "oi" }
        ]
      },

      // --- 爆破音 Stops (6) ---
      {
        id: "p", symbol: "p", ipaNote: "清爆破音", group: "voiceless", groupLabel: "清辅音 · 爆破音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 送气爆破",
        anchor: "pen", anchorKk: "/pɛn/",
        mouth: "双唇紧闭蓄气，然后突然张开，气流冲破双唇发出爆破声，声带不振动。",
        tip: "在词首重读时强烈送气；但在 s 后（如 speak, sport）会“浊化/不送气”，听起来像轻读的 b。词尾时常做不完全爆破（如 stop）。",
        spelling: "p (pen, map), pp (apple, happy)",
        confuseWith: ["b"],
        examples: [
          { word: "pen", kk: "/pɛn/", meaning: "钢笔", hl: "p" },
          { word: "park", kk: "/pɑrk/", meaning: "公园", hl: "p" },
          { word: "happy", kk: "/ˈhæpi/", meaning: "开心", hl: "pp" },
          { word: "map", kk: "/mæp/", meaning: "地图", hl: "p" }
        ]
      },
      {
        id: "b", symbol: "b", ipaNote: "浊爆破音", group: "voiced", groupLabel: "浊辅音 · 爆破音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 声带振动",
        anchor: "book", anchorKk: "/bʊk/",
        mouth: "与 [p] 口型完全相同，双唇紧闭后张开爆破，但发音时声带振动，气流较弱。",
        tip: "用手轻摸喉结能感到明显振动。在词尾（如 job, web）不要拖出多余的“布”元音。",
        spelling: "b (book, job), bb (rabbit, hobby)",
        confuseWith: ["p", "v"],
        examples: [
          { word: "book", kk: "/bʊk/", meaning: "书", hl: "b" },
          { word: "big", kk: "/bɪg/", meaning: "大的", hl: "b" },
          { word: "baby", kk: "/ˈbebi/", meaning: "婴儿", hl: "b" },
          { word: "job", kk: "/dʒɑb/", meaning: "工作", hl: "b" }
        ]
      },
      {
        id: "t", symbol: "t", ipaNote: "清爆破音", group: "voiceless", groupLabel: "清辅音 · 爆破音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 美音常闪音",
        anchor: "time", anchorKk: "/taɪm/",
        mouth: "舌尖紧抵上齿龈挡住气流，随后迅速放开让气流爆破冲出，声带不振动。",
        tip: "美式特色：当 t 夹在两个元音之间且后者非重读时（如 water, better, city），美音常发成轻快的闪音 Flap T（听起来像轻快的 d）。",
        spelling: "t (time, cat), tt (letter), ed (worked)",
        confuseWith: ["d", "θ"],
        examples: [
          { word: "time", kk: "/taɪm/", meaning: "时间", hl: "t" },
          { word: "top", kk: "/tɑp/", meaning: "顶部", hl: "t" },
          { word: "water", kk: "/ˈwɔtɚ/", meaning: "水(美音闪音)", hl: "t" },
          { word: "cat", kk: "/kæt/", meaning: "猫", hl: "t" }
        ]
      },
      {
        id: "d", symbol: "d", ipaNote: "浊爆破音", group: "voiced", groupLabel: "浊辅音 · 爆破音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 舌尖抵龈",
        anchor: "day", anchorKk: "/de/",
        mouth: "与 [t] 舌位相同，舌尖紧抵上齿龈后弹开，声带振动，送气弱。",
        tip: "在词尾（如 good, red）发完后不要额外加“德”的元音尾巴。",
        spelling: "d (day, red), dd (add, middle), ed (played)",
        confuseWith: ["t", "ð"],
        examples: [
          { word: "day", kk: "/de/", meaning: "一天", hl: "d" },
          { word: "dog", kk: "/dɔg/", meaning: "狗", hl: "d" },
          { word: "good", kk: "/gʊd/", meaning: "好的", hl: "d" },
          { word: "red", kk: "/rɛd/", meaning: "红色", hl: "d" }
        ]
      },
      {
        id: "k", symbol: "k", ipaNote: "清爆破音", group: "voiceless", groupLabel: "清辅音 · 爆破音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 舌根爆破",
        anchor: "cat", anchorKk: "/kæt/",
        mouth: "舌后部抬起紧贴软腭阻断气流，然后突然放开送气爆破，声带不振动。",
        tip: "在 s 后（如 sky, school）不送气，听感接近 g。注意词尾不要加“克”的元音。",
        spelling: "k (key), c (cat), ck (back), ch (school), q (queen)",
        confuseWith: ["g"],
        examples: [
          { word: "cat", kk: "/kæt/", meaning: "猫", hl: "c" },
          { word: "key", kk: "/ki/", meaning: "钥匙", hl: "k" },
          { word: "back", kk: "/bæk/", meaning: "后面", hl: "ck" },
          { word: "school", kk: "/skul/", meaning: "学校", hl: "ch" }
        ]
      },
      {
        id: "g", symbol: "g", ipaNote: "浊爆破音", group: "voiced", groupLabel: "浊辅音 · 爆破音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 舌根振动",
        anchor: "go", anchorKk: "/go/",
        mouth: "与 [k] 舌位相同，舌后部贴紧软腭后弹开，同时声带振动。",
        tip: "注意在词尾（如 big, dog, bag）轻轻收住，不要拖出“哥”的音。",
        spelling: "g (go, big), gg (egg), gu (guess), gh (ghost)",
        confuseWith: ["k", "ŋ"],
        examples: [
          { word: "go", kk: "/go/", meaning: "去", hl: "g" },
          { word: "girl", kk: "/gɝl/", meaning: "女孩", hl: "g" },
          { word: "big", kk: "/bɪg/", meaning: "大的", hl: "g" },
          { word: "egg", kk: "/ɛg/", meaning: "鸡蛋", hl: "gg" }
        ]
      },

      // --- 摩擦音 Fricatives (9) ---
      {
        id: "f", symbol: "f", ipaNote: "清唇齿摩擦音", group: "voiceless", groupLabel: "清辅音 · 摩擦音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 上齿咬下唇",
        anchor: "fish", anchorKk: "/fɪʃ/",
        mouth: "上门牙轻轻接触下嘴唇内侧，气流从唇齿缝隙间持续挤出产生摩擦声，声带不振动。",
        tip: "只要上齿轻触下唇即可，不用咬太死，保持气流顺畅摩擦。",
        spelling: "f (fish, five), ff (coffee), ph (phone), gh (laugh)",
        confuseWith: ["v"],
        examples: [
          { word: "fish", kk: "/fɪʃ/", meaning: "鱼", hl: "f" },
          { word: "five", kk: "/faɪv/", meaning: "五", hl: "f" },
          { word: "phone", kk: "/fon/", meaning: "电话", hl: "ph" },
          { word: "coffee", kk: "/ˈkɔfi/", meaning: "咖啡", hl: "ff" }
        ]
      },
      {
        id: "v", symbol: "v", ipaNote: "浊唇齿摩擦音", group: "voiced", groupLabel: "浊辅音 · 摩擦音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 咬唇振动",
        anchor: "very", anchorKk: "/ˈvɛri/",
        mouth: "与 [f] 完全一致：上门牙轻触下嘴唇内侧，气流挤出摩擦的同时声带振动。",
        tip: "高频易错音！千万不要把 very, vest 读成 w（双唇圆撮），一定要用上门牙碰到下嘴唇！",
        spelling: "v (very, love, five), f (of)",
        confuseWith: ["w", "f"],
        examples: [
          { word: "very", kk: "/ˈvɛri/", meaning: "非常", hl: "v" },
          { word: "vest", kk: "/vɛst/", meaning: "背心", hl: "v" },
          { word: "voice", kk: "/vɔɪs/", meaning: "声音", hl: "v" },
          { word: "love", kk: "/lʌv/", meaning: "爱", hl: "v" }
        ]
      },
      {
        id: "θ", symbol: "θ", ipaNote: "清咬舌音", group: "voiceless", groupLabel: "清辅音 · 摩擦音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 轻咬舌尖吐气",
        anchor: "think", anchorKk: "/θɪŋk/",
        mouth: "将舌尖轻轻伸到上下门牙之间（露出一点点即可），气流从舌尖与上齿缝隙吹出，声带不振动。",
        tip: "不要读成 [s]（think ≠ sink）！秘诀是“轻轻含住舌尖吹气”，舌头不要退回牙齿后面。",
        spelling: "th (think, thank, three, mouth, bath)",
        confuseWith: ["s", "ð"],
        examples: [
          { word: "think", kk: "/θɪŋk/", meaning: "思考", hl: "th" },
          { word: "thank", kk: "/θæŋk/", meaning: "感谢", hl: "th" },
          { word: "three", kk: "/θri/", meaning: "三", hl: "th" },
          { word: "mouth", kk: "/maʊθ/", meaning: "嘴巴", hl: "th" }
        ]
      },
      {
        id: "ð", symbol: "ð", ipaNote: "浊咬舌音", group: "voiced", groupLabel: "浊辅音 · 摩擦音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 轻咬舌尖振动",
        anchor: "this", anchorKk: "/ðɪs/",
        mouth: "舌尖轻放上下门牙之间，与 [θ] 口型完全相同，但发音时声带振动，能感到舌尖微微发麻。",
        tip: "常见于高频功能词（the, this, that, they, mother）。千万不要用 [d] 或 [z] 代替！",
        spelling: "th (this, that, they, father, breathe)",
        confuseWith: ["d", "z", "θ"],
        examples: [
          { word: "this", kk: "/ðɪs/", meaning: "这个", hl: "th" },
          { word: "they", kk: "/ðe/", meaning: "他们", hl: "th" },
          { word: "mother", kk: "/ˈmʌðɚ/", meaning: "母亲", hl: "th" },
          { word: "breathe", kk: "/brið/", meaning: "呼吸", hl: "th" }
        ]
      },
      {
        id: "s", symbol: "s", ipaNote: "清齿龈摩擦音", group: "voiceless", groupLabel: "清辅音 · 摩擦音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 嘶嘶气流",
        anchor: "sun", anchorKk: "/sʌn/",
        mouth: "上下齿自然合拢，舌尖靠近上齿龈（不触碰也不伸出牙齿），气流从窄缝中挤出，声带不振动。",
        tip: "发 [s] 时舌尖一定藏在牙齿后面，与咬舌音 [θ] 区分开。",
        spelling: "s (sun, bus), ss (class), c (city, nice), sc (science)",
        confuseWith: ["θ", "z"],
        examples: [
          { word: "sun", kk: "/sʌn/", meaning: "太阳", hl: "s" },
          { word: "see", kk: "/si/", meaning: "看见", hl: "s" },
          { word: "city", kk: "/ˈsɪti/", meaning: "城市", hl: "c" },
          { word: "bus", kk: "/bʌs/", meaning: "公交车", hl: "s" }
        ]
      },
      {
        id: "z", symbol: "z", ipaNote: "浊齿龈摩擦音", group: "voiced", groupLabel: "浊辅音 · 摩擦音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 蜜蜂嗡嗡声",
        anchor: "zoo", anchorKk: "/zu/",
        mouth: "与 [s] 口型舌位相同，但声带持续振动，发出类似蜜蜂飞舞的“嗡嗡”摩擦声。",
        tip: "很多以 s 结尾的复数、第三人称单数或高频词（is, has, was, music, easy）实际读浊音 [z]！",
        spelling: "z (zoo, zero), zz (buzz), s (is, easy, music, dogs)",
        confuseWith: ["s", "ð"],
        examples: [
          { word: "zoo", kk: "/zu/", meaning: "动物园", hl: "z" },
          { word: "zero", kk: "/ˈzɪro/", meaning: "零", hl: "z" },
          { word: "easy", kk: "/ˈizi/", meaning: "容易的", hl: "s" },
          { word: "music", kk: "/ˈmjuzɪk/", meaning: "音乐", hl: "s" }
        ]
      },
      {
        id: "ʃ", symbol: "ʃ", ipaNote: "清腭龈摩擦音", group: "voiceless", groupLabel: "清辅音 · 摩擦音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 安静“嘘”声",
        anchor: "she", anchorKk: "/ʃi/",
        mouth: "双唇明显向前突出略微收圆，舌前部向硬腭抬起，气流从宽缝中吹出，声带不振动。",
        tip: "就像示意别人安静时的“嘘——”，但嘴唇要更明显地向前撅起，比中文“师”口型更圆。",
        spelling: "sh (she, fish), ti (nation), ci (special), s (sure, sugar)",
        confuseWith: ["s", "ʒ", "tʃ"],
        examples: [
          { word: "she", kk: "/ʃi/", meaning: "她", hl: "sh" },
          { word: "shoe", kk: "/ʃu/", meaning: "鞋子", hl: "sh" },
          { word: "fish", kk: "/fɪʃ/", meaning: "鱼", hl: "sh" },
          { word: "nation", kk: "/ˈneʃən/", meaning: "国家", hl: "ti" }
        ]
      },
      {
        id: "ʒ", symbol: "ʒ", ipaNote: "浊腭龈摩擦音", group: "voiced", groupLabel: "浊辅音 · 摩擦音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 振动版“嘘”",
        anchor: "vision", anchorKk: "/ˈvɪʒən/",
        mouth: "与 [ʃ] 完全相同的撅嘴口型和舌位，但声带持续振动。",
        tip: "几乎不出现在英语词首，常见于 -sion / -sure 词尾（television, measure, usual）。不要读成中文的“日”。",
        spelling: "s (usual, measure, pleasure), si (vision, decision), ge (garage)",
        confuseWith: ["ʃ", "dʒ", "r"],
        examples: [
          { word: "vision", kk: "/ˈvɪʒən/", meaning: "视力/愿景", hl: "si" },
          { word: "usual", kk: "/ˈjuʒuəl/", meaning: "通常的", hl: "s" },
          { word: "measure", kk: "/ˈmɛʒɚ/", meaning: "测量", hl: "s" },
          { word: "pleasure", kk: "/ˈplɛʒɚ/", meaning: "愉快", hl: "s" }
        ]
      },
      {
        id: "h", symbol: "h", ipaNote: "清声门摩擦音", group: "voiceless", groupLabel: "清辅音 · 摩擦音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 轻哈气",
        anchor: "hot", anchorKk: "/hɑt/",
        mouth: "嘴巴自然张开（直接摆好后面元音的口型），从喉咙轻轻哈出一口气，声带不振动。",
        tip: "比中文的“喝”轻得多！不要用力摩擦喉咙，像冬天往镜子上哈气一样轻柔自然。",
        spelling: "h (hot, home, happy), wh (who, whole)",
        confuseWith: [],
        examples: [
          { word: "hot", kk: "/hɑt/", meaning: "热的", hl: "h" },
          { word: "home", kk: "/hom/", meaning: "家", hl: "h" },
          { word: "happy", kk: "/ˈhæpi/", meaning: "开心", hl: "h" },
          { word: "who", kk: "/hu/", meaning: "谁", hl: "wh" }
        ]
      },

      // --- 破擦音 Affricates (2) ---
      {
        id: "tʃ", symbol: "tʃ", ipaNote: "清破擦音", group: "voiceless", groupLabel: "清辅音 · 破擦音",
        colorVar: "--c-voiceless", voiced: false, tag: "清音 · 撅嘴爆擦",
        anchor: "chair", anchorKk: "/tʃɛr/",
        mouth: "双唇向前突出，舌尖先紧抵上齿龈后部阻断气流，然后放开并伴随 [ʃ] 的摩擦气流，声带不振动。",
        tip: "注意双唇要向前撅起，比中文“吃”更靠前且嘴唇更圆，结尾不带元音。",
        spelling: "ch (chair, check), tch (watch, kitchen), tu (picture, nature)",
        confuseWith: ["dʒ", "ʃ"],
        examples: [
          { word: "chair", kk: "/tʃɛr/", meaning: "椅子", hl: "ch" },
          { word: "check", kk: "/tʃɛk/", meaning: "检查", hl: "ch" },
          { word: "watch", kk: "/wɑtʃ/", meaning: "手表/观看", hl: "tch" },
          { word: "teacher", kk: "/ˈtitʃɚ/", meaning: "老师", hl: "ch" }
        ]
      },
      {
        id: "dʒ", symbol: "dʒ", ipaNote: "浊破擦音", group: "voiced", groupLabel: "浊辅音 · 破擦音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 撅嘴振动",
        anchor: "job", anchorKk: "/dʒɑb/",
        mouth: "与 [tʃ] 口型舌位完全相同，双唇前突，爆破后接摩擦，但全程声带振动。",
        tip: "不要读成中文扁唇的“知/鸡”，保持双唇微撅且喉部明显振动。",
        spelling: "j (job, jump), g (orange, page), dge (bridge, judge)",
        confuseWith: ["tʃ", "ʒ"],
        examples: [
          { word: "job", kk: "/dʒɑb/", meaning: "工作", hl: "j" },
          { word: "jump", kk: "/dʒʌmp/", meaning: "跳", hl: "j" },
          { word: "orange", kk: "/ˈɔrɪndʒ/", meaning: "橙子", hl: "ge" },
          { word: "bridge", kk: "/brɪdʒ/", meaning: "桥", hl: "dge" }
        ]
      },

      // --- 鼻音 Nasals (3) ---
      {
        id: "m", symbol: "m", ipaNote: "双唇鼻音", group: "voiced", groupLabel: "浊辅音 · 鼻音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 闭唇鼻腔共鸣",
        anchor: "map", anchorKk: "/mæp/",
        mouth: "上下嘴唇完全紧闭，气流从鼻腔顺畅流出，声带振动。",
        tip: "关键在词尾（如 time, home, name）！发完词尾 [m] 时双唇一定要彻底合拢，不要张着嘴草草结束。",
        spelling: "m (map, time), mm (summer), mb (climb, thumb)",
        confuseWith: ["n"],
        examples: [
          { word: "map", kk: "/mæp/", meaning: "地图", hl: "m" },
          { word: "time", kk: "/taɪm/", meaning: "时间", hl: "m" },
          { word: "home", kk: "/hom/", meaning: "家", hl: "m" },
          { word: "summer", kk: "/ˈsʌmɚ/", meaning: "夏天", hl: "mm" }
        ]
      },
      {
        id: "n", symbol: "n", ipaNote: "齿龈鼻音", group: "voiced", groupLabel: "浊辅音 · 鼻音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 舌尖顶上龈",
        anchor: "no", anchorKk: "/no/",
        mouth: "嘴巴微张，舌尖紧抵上齿龈堵住口腔通道，气流完全从鼻腔流出，声带振动。",
        tip: "在词尾（如 sun, pen, ten）务必把舌尖顶到上齿龈上，避免漏掉鼻音或和 [ŋ] 混淆。",
        spelling: "n (no, sun), nn (sunny), kn (know, knife)",
        confuseWith: ["ŋ", "l", "m"],
        examples: [
          { word: "no", kk: "/no/", meaning: "不", hl: "n" },
          { word: "name", kk: "/nem/", meaning: "名字", hl: "n" },
          { word: "sun", kk: "/sʌn/", meaning: "太阳", hl: "n" },
          { word: "know", kk: "/no/", meaning: "知道", hl: "kn" }
        ]
      },
      {
        id: "ŋ", symbol: "ŋ", ipaNote: "后鼻音", group: "voiced", groupLabel: "浊辅音 · 鼻音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 舌根顶软腭",
        anchor: "sing", anchorKk: "/sɪŋ/",
        mouth: "嘴巴微张，舌尖自然放低，舌后部高高抬起紧贴软腭，气流从鼻腔发出，声带振动。",
        tip: "类似中文后鼻音 -ng。注意 sing 结尾不要多发一个明显的 [g] 爆破音（但 finger 中间有 [g]）。",
        spelling: "ng (sing, long, song), n+k/c (think, bank, uncle)",
        confuseWith: ["n", "g"],
        examples: [
          { word: "sing", kk: "/sɪŋ/", meaning: "唱歌", hl: "ng" },
          { word: "long", kk: "/lɔŋ/", meaning: "长的", hl: "ng" },
          { word: "think", kk: "/θɪŋk/", meaning: "思考", hl: "n" },
          { word: "morning", kk: "/ˈmɔrnɪŋ/", meaning: "早晨", hl: "ng" }
        ]
      },

      // --- 流音 Liquids (2) ---
      {
        id: "l", symbol: "l", ipaNote: "舌边音 (Clear/Dark L)", group: "voiced", groupLabel: "浊辅音 · 舌边音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 清晰L / 模糊L",
        anchor: "like", anchorKk: "/laɪk/",
        mouth: "元音前（Clear L，如 like）：舌尖轻抵上齿龈后弹开；元音后/词尾（Dark L，如 call, milk）：舌尖抵上齿龈且舌后部隆起，带轻微“欧”感。",
        tip: "美式英语的词尾 Dark L 非常关键！读 call, ball, feel 时，舌尖必须顶住上齿龈，千万不要吞掉读成“考/波”。",
        spelling: "l (like, love, feel), ll (call, full, yellow)",
        confuseWith: ["r", "n"],
        examples: [
          { word: "like", kk: "/laɪk/", meaning: "喜欢(清晰L)", hl: "l" },
          { word: "light", kk: "/laɪt/", meaning: "光(清晰L)", hl: "l" },
          { word: "call", kk: "/kɔl/", meaning: "呼叫(模糊L)", hl: "ll" },
          { word: "feel", kk: "/fil/", meaning: "感觉(模糊L)", hl: "l" }
        ]
      },
      {
        id: "r", symbol: "r", ipaNote: "美式卷舌音", group: "voiced", groupLabel: "浊辅音 · 卷舌音",
        colorVar: "--c-voiced", voiced: true, tag: "美式灵魂 · 撅嘴卷舌",
        anchor: "red", anchorKk: "/rɛd/",
        mouth: "双唇向前收圆微撅，舌身向后收紧，舌尖向上向后微卷悬空（绝不碰上颚），声带振动。",
        tip: "不要读成中文的“日”！发美式 [r] 时嘴唇先略微嘟圆，舌尖千万不要碰到上齿龈（碰到了就变成 [l] 或摩擦音）。",
        spelling: "r (red, right, car), rr (sorry), wr (write, wrong)",
        confuseWith: ["l", "w", "ɝ"],
        examples: [
          { word: "red", kk: "/rɛd/", meaning: "红色", hl: "r" },
          { word: "right", kk: "/raɪt/", meaning: "正确的", hl: "r" },
          { word: "car", kk: "/kɑr/", meaning: "汽车", hl: "r" },
          { word: "write", kk: "/raɪt/", meaning: "写", hl: "wr" }
        ]
      },

      // --- 半元音 Glides (2) ---
      {
        id: "j", symbol: "j", ipaNote: "硬腭半元音", group: "voiced", groupLabel: "浊辅音 · 半元音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 类似“耶”起音",
        anchor: "yes", anchorKk: "/jɛs/",
        mouth: "嘴角微展，舌前部高抬接近硬腭（像发 [i]），然后迅速滑向后面的元音，声带振动。",
        tip: "注意在 KK 音标中，[j] 永远代表 yes 里的“耶”音，不是字母 J（job 的音标是 [dʒ]）！",
        spelling: "y (yes, you, yellow), u (use, music, cute)",
        confuseWith: ["dʒ", "i"],
        examples: [
          { word: "yes", kk: "/jɛs/", meaning: "是的", hl: "y" },
          { word: "you", kk: "/ju/", meaning: "你", hl: "y" },
          { word: "yellow", kk: "/ˈjɛlo/", meaning: "黄色", hl: "y" },
          { word: "music", kk: "/ˈmjuzɪk/", meaning: "音乐", hl: "u" }
        ]
      },
      {
        id: "w", symbol: "w", ipaNote: "双唇软腭半元音", group: "voiced", groupLabel: "浊辅音 · 半元音",
        colorVar: "--c-voiced", voiced: true, tag: "浊音 · 嘟嘴滑开",
        anchor: "we", anchorKk: "/wi/",
        mouth: "双唇用力向前收成很小的圆形（像吹口哨），声带振动并迅速向后接元音滑开。",
        tip: "与 [v] 严格区分：发 [w] 时牙齿绝不能碰下嘴唇，纯粹靠双唇嘟圆滑开！",
        spelling: "w (we, water, west), wh (what, white), u (quick, one)",
        confuseWith: ["v", "r"],
        examples: [
          { word: "we", kk: "/wi/", meaning: "我们", hl: "w" },
          { word: "west", kk: "/wɛst/", meaning: "西方", hl: "w" },
          { word: "water", kk: "/ˈwɔtɚ/", meaning: "水", hl: "w" },
          { word: "what", kk: "/wɑt/", meaning: "什么", hl: "wh" }
        ]
      }
    ];

window.MINIMAL_PAIRS = [
      {
        title: "[i] vs [ɪ]", subtitle: "紧元音拉长 vs 松元音短促",
        tip: "[i] 嘴角用力拉开微笑；[ɪ] 嘴巴和脸颊彻底放松，微带“额”感。",
        pairs: [
          { a: { word: "sheep", kk: "/ʃip/", zh: "绵羊" }, b: { word: "ship", kk: "/ʃɪp/", zh: "轮船" } },
          { a: { word: "seat", kk: "/sit/", zh: "座位" }, b: { word: "sit", kk: "/sɪt/", zh: "坐下" } },
          { a: { word: "leave", kk: "/liv/", zh: "离开" }, b: { word: "live", kk: "/lɪv/", zh: "居住" } }
        ]
      },
      {
        title: "[ɛ] vs [æ]", subtitle: "一指宽自然音 vs 两指宽梅花音",
        tip: "[ɛ] 下巴自然微张约一指宽；[æ] 下巴大幅张开约两指宽，同时嘴角向两侧拉扁。",
        pairs: [
          { a: { word: "bed", kk: "/bɛd/", zh: "床" }, b: { word: "bad", kk: "/bæd/", zh: "坏的" } },
          { a: { word: "pen", kk: "/pɛn/", zh: "钢笔" }, b: { word: "pan", kk: "/pæn/", zh: "平底锅" } },
          { a: { word: "men", kk: "/mɛn/", zh: "男人们" }, b: { word: "man", kk: "/mæn/", zh: "男人" } }
        ]
      },
      {
        title: "[ɑ] vs [ʌ]", subtitle: "大开口后元音 vs 短促央元音",
        tip: "[ɑ] 像看牙医张大嘴说“啊”；[ʌ] 嘴型小得多，短促放松像轻叹“呃”。",
        pairs: [
          { a: { word: "hot", kk: "/hɑt/", zh: "热的" }, b: { word: "hut", kk: "/hʌt/", zh: "小屋" } },
          { a: { word: "cop", kk: "/kɑp/", zh: "警察" }, b: { word: "cup", kk: "/kʌp/", zh: "杯子" } },
          { a: { word: "lock", kk: "/lɑk/", zh: "锁" }, b: { word: "luck", kk: "/lʌk/", zh: "运气" } }
        ]
      },
      {
        title: "[u] vs [ʊ]", subtitle: "用力嘟嘴长音 vs 放松微圆短音",
        tip: "[u] 双唇用力向前嘟成小圆孔；[ʊ] 嘴唇放松微圆，发音短促。",
        pairs: [
          { a: { word: "fool", kk: "/ful/", zh: "傻瓜" }, b: { word: "full", kk: "/fʊl/", zh: "满的" } },
          { a: { word: "pool", kk: "/pul/", zh: "泳池" }, b: { word: "pull", kk: "/pʊl/", zh: "拉" } },
          { a: { word: "Luke", kk: "/luk/", zh: "卢克" }, b: { word: "look", kk: "/lʊk/", zh: "看" } }
        ]
      },
      {
        title: "[θ] vs [s]", subtitle: "轻咬舌尖 vs 舌尖藏齿后",
        tip: "[θ] 舌尖必须轻放上下门牙之间吹气；[s] 舌尖缩在齿后发嘶嘶声。",
        pairs: [
          { a: { word: "think", kk: "/θɪŋk/", zh: "思考" }, b: { word: "sink", kk: "/sɪŋk/", zh: "下沉" } },
          { a: { word: "thank", kk: "/θæŋk/", zh: "感谢" }, b: { word: "sank", kk: "/sæŋk/", zh: "下沉(过去)" } },
          { a: { word: "mouth", kk: "/maʊθ/", zh: "嘴巴" }, b: { word: "mouse", kk: "/maʊs/", zh: "老鼠" } }
        ]
      },
      {
        title: "[ð] vs [d]", subtitle: "浊咬舌摩擦 vs 舌尖爆破",
        tip: "[ð] 轻含舌尖持续振动摩擦；[d] 舌尖顶住上齿龈瞬间弹开爆破。",
        pairs: [
          { a: { word: "they", kk: "/ðe/", zh: "他们" }, b: { word: "day", kk: "/de/", zh: "一天" } },
          { a: { word: "there", kk: "/ðɛr/", zh: "那里" }, b: { word: "dare", kk: "/dɛr/", zh: "敢于" } },
          { a: { word: "then", kk: "/ðɛn/", zh: "然后" }, b: { word: "den", kk: "/dɛn/", zh: "兽穴" } }
        ]
      },
      {
        title: "[v] vs [w]", subtitle: "上齿咬下唇 vs 双唇嘟圆",
        tip: "[v] 上门牙必须轻触下嘴唇振动；[w] 牙齿不碰嘴唇，双唇向前嘟圆滑开。",
        pairs: [
          { a: { word: "vest", kk: "/vɛst/", zh: "背心" }, b: { word: "west", kk: "/wɛst/", zh: "西方" } },
          { a: { word: "vine", kk: "/vaɪn/", zh: "藤蔓" }, b: { word: "wine", kk: "/waɪn/", zh: "葡萄酒" } },
          { a: { word: "very", kk: "/ˈvɛri/", zh: "非常" }, b: { word: "wary", kk: "/ˈwɛri/", zh: "谨慎的" } }
        ]
      },
      {
        title: "[n] vs [ŋ]", subtitle: "前鼻音(舌尖) vs 后鼻音(舌根)",
        tip: "[n] 舌尖顶住上齿龈；[ŋ] 舌尖放低，用舌后部顶住软腭发鼻音。",
        pairs: [
          { a: { word: "sin", kk: "/sɪn/", zh: "罪过" }, b: { word: "sing", kk: "/sɪŋ/", zh: "唱歌" } },
          { a: { word: "thin", kk: "/θɪn/", zh: "瘦的" }, b: { word: "thing", kk: "/θɪŋ/", zh: "事情" } },
          { a: { word: "ran", kk: "/ræn/", zh: "跑(过去)" }, b: { word: "rang", kk: "/ræŋ/", zh: "响铃(过去)" } }
        ]
      },
      {
        title: "[l] vs [r]", subtitle: "舌尖顶上龈 vs 撅嘴悬空卷舌",
        tip: "[l] 舌尖必须碰到上齿龈；[r] 双唇微撅，舌尖向后微卷且悬空不碰上颚。",
        pairs: [
          { a: { word: "light", kk: "/laɪt/", zh: "光线" }, b: { word: "right", kk: "/raɪt/", zh: "正确/右边" } },
          { a: { word: "glass", kk: "/glæs/", zh: "玻璃" }, b: { word: "grass", kk: "/græs/", zh: "草地" } },
          { a: { word: "play", kk: "/ple/", zh: "玩耍" }, b: { word: "pray", kk: "/pre/", zh: "祈祷" } }
        ]
      },
      {
        title: "[e] vs [ɛ]", subtitle: "美式滑音[e→ɪ] vs 短促单音",
        tip: "[e] 读字母 A 的滑动音；[ɛ] 保持静态嘴型短促发出，不要往上滑。",
        pairs: [
          { a: { word: "pain", kk: "/pen/", zh: "疼痛" }, b: { word: "pen", kk: "/pɛn/", zh: "钢笔" } },
          { a: { word: "late", kk: "/let/", zh: "迟到" }, b: { word: "let", kk: "/lɛt/", zh: "允许" } },
          { a: { word: "taste", kk: "/test/", zh: "品尝" }, b: { word: "test", kk: "/tɛst/", zh: "测试" } }
        ]
      }
    ];
