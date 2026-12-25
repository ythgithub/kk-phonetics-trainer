// ==========================================================================
// 5-Stage Natural Phonics + American KK Phonetics Curriculum & Blender Bank
// ==========================================================================

window.ALPHABET_SOUNDS = [
  { letter: "Aa", kk: "æ", vowel: true, word: "apple", wordKk: "/ˈæpḷ/", zh: "苹果" },
  { letter: "Bb", kk: "b", vowel: false, word: "book", wordKk: "/bʊk/", zh: "书" },
  { letter: "Cc", kk: "k", vowel: false, word: "cat", wordKk: "/kæt/", zh: "猫" },
  { letter: "Dd", kk: "d", vowel: false, word: "dog", wordKk: "/dɔg/", zh: "狗" },
  { letter: "Ee", kk: "ɛ", vowel: true, word: "egg", wordKk: "/ɛg/", zh: "鸡蛋" },
  { letter: "Ff", kk: "f", vowel: false, word: "fish", wordKk: "/fɪʃ/", zh: "鱼" },
  { letter: "Gg", kk: "g", vowel: false, word: "go", wordKk: "/go/", zh: "去" },
  { letter: "Hh", kk: "h", vowel: false, word: "hot", wordKk: "/hɑt/", zh: "热的" },
  { letter: "Ii", kk: "ɪ", vowel: true, word: "sit", wordKk: "/sɪt/", zh: "坐" },
  { letter: "Jj", kk: "dʒ", vowel: false, word: "job", wordKk: "/dʒɑb/", zh: "工作" },
  { letter: "Kk", kk: "k", vowel: false, word: "key", wordKk: "/ki/", zh: "钥匙" },
  { letter: "Ll", kk: "l", vowel: false, word: "like", wordKk: "/laɪk/", zh: "喜欢" },
  { letter: "Mm", kk: "m", vowel: false, word: "map", wordKk: "/mæp/", zh: "地图" },
  { letter: "Nn", kk: "n", vowel: false, word: "no", wordKk: "/no/", zh: "不" },
  { letter: "Oo", kk: "ɑ", vowel: true, word: "hot", wordKk: "/hɑt/", zh: "热的" },
  { letter: "Pp", kk: "p", vowel: false, word: "pen", wordKk: "/pɛn/", zh: "钢笔" },
  { letter: "Qq", kk: "k", vowel: false, word: "quick", wordKk: "/kwɪk/", zh: "快的(qu=/kw/)" },
  { letter: "Rr", kk: "r", vowel: false, word: "red", wordKk: "/rɛd/", zh: "红色" },
  { letter: "Ss", kk: "s", vowel: false, word: "sun", wordKk: "/sʌn/", zh: "太阳" },
  { letter: "Tt", kk: "t", vowel: false, word: "top", wordKk: "/tɑp/", zh: "顶部" },
  { letter: "Uu", kk: "ʌ", vowel: true, word: "cup", wordKk: "/kʌp/", zh: "杯子" },
  { letter: "Vv", kk: "v", vowel: false, word: "very", wordKk: "/ˈvɛri/", zh: "非常" },
  { letter: "Ww", kk: "w", vowel: false, word: "we", wordKk: "/wi/", zh: "我们" },
  { letter: "Xx", kk: "s", vowel: false, word: "box", wordKk: "/bɑks/", zh: "盒子(x=/ks/)" },
  { letter: "Yy", kk: "j", vowel: false, word: "yes", wordKk: "/jɛs/", zh: "是的" },
  { letter: "Zz", kk: "z", vowel: false, word: "zoo", wordKk: "/zu/", zh: "动物园" }
];

window.PHONICS_STAGES = [
  {
    id: "stage1",
    num: "阶段 1",
    title: "26 字母基础音",
    shortSub: "建立字母与纯音直觉",
    goal: "先忘掉字母歌里的字母名（A/B/C），记住每个字母在单词里最常发的「本身音」。点字母格听纯音标，点小字听例词。",
    type: "alphabet",
    tips: [
      "5 个高亮蓝框是「元音字母 A, E, I, O, U」，在闭音节（如 cat, bed, sit, hot, cup）里发它们的短元音。",
      "21 个辅音字母的发音非常稳定，掌握后立刻就能拼出几百个三字母基础词（CVC 词）。",
      "注意 J 读 [dʒ]（job），Y 在词首读 [j]（yes），千万别把音标 [j] 和字母 J 搞混。"
    ]
  },
  {
    id: "stage2",
    num: "阶段 2",
    title: "5 元音长短音与 Magic E",
    shortSub: "打通 a/e/i/o/u 与元音音标",
    goal: "理解为什么 5 个元音字母能变出这么多音标：闭音节发「短音」，词尾加上不发音的魔法 e（Magic E）就变「长音（字母本音）」！",
    type: "lessons",
    lessons: [
      {
        pattern: "a → [æ] vs a_e → [e]",
        phonemes: ["æ", "e"],
        rule: "闭音节 a 读大口梅花音 [æ]；词尾有不发音 e 时，a 读字母本音 [e]（滑音 eɪ）。",
        words: [
          { w: "cap", kk: "/kæp/", zh: "帽子" },
          { w: "cape", kk: "/kep/", zh: "斗篷" },
          { w: "hat", kk: "/hæt/", zh: "礼帽" },
          { w: "hate", kk: "/het/", zh: "讨厌" },
          { w: "plan", kk: "/plæn/", zh: "计划" },
          { w: "plane", kk: "/plen/", zh: "飞机" }
        ]
      },
      {
        pattern: "e → [ɛ] vs e_e / ee → [i]",
        phonemes: ["ɛ", "i"],
        rule: "闭音节 e 读一指宽 [ɛ]；开音节或双 e 读微笑长音 [i]。",
        words: [
          { w: "pet", kk: "/pɛt/", zh: "宠物" },
          { w: "Pete", kk: "/pit/", zh: "皮特" },
          { w: "met", kk: "/mɛt/", zh: "遇见" },
          { w: "meet", kk: "/mit/", zh: "见面" },
          { w: "red", kk: "/rɛd/", zh: "红色" },
          { w: "read", kk: "/rid/", zh: "阅读" }
        ]
      },
      {
        pattern: "i → [ɪ] vs i_e → [aɪ]",
        phonemes: ["ɪ", "aɪ"],
        rule: "闭音节 i 读短促放松的 [ɪ]；词尾有 Magic E 时，i 读字母本音 [aɪ]。",
        words: [
          { w: "bit", kk: "/bɪt/", zh: "一点" },
          { w: "bite", kk: "/baɪt/", zh: "咬" },
          { w: "kit", kk: "/kɪt/", zh: "工具包" },
          { w: "kite", kk: "/kaɪt/", zh: "风筝" },
          { w: "win", kk: "/wɪn/", zh: "赢" },
          { w: "wine", kk: "/waɪn/", zh: "葡萄酒" }
        ]
      },
      {
        pattern: "o → [ɑ] vs o_e → [o]",
        phonemes: ["ɑ", "o"],
        rule: "美式闭音节 o 读大开口 [ɑ]；词尾有 Magic E 时，o 读圆唇滑音 [o]（oʊ）。",
        words: [
          { w: "hop", kk: "/hɑp/", zh: "单脚跳" },
          { w: "hope", kk: "/hop/", zh: "希望" },
          { w: "not", kk: "/nɑt/", zh: "不" },
          { w: "note", kk: "/not/", zh: "笔记" },
          { w: "cop", kk: "/kɑp/", zh: "警察" },
          { w: "cope", kk: "/kop/", zh: "应对" }
        ]
      },
      {
        pattern: "u → [ʌ] vs u_e → [u] / [ju]",
        phonemes: ["ʌ", "u"],
        rule: "闭音节 u 读短促 [ʌ]；词尾有 Magic E 时，u 读嘟嘴长音 [u] 或 [ju]。",
        words: [
          { w: "cut", kk: "/kʌt/", zh: "切" },
          { w: "cute", kk: "/kjut/", zh: "可爱" },
          { w: "tub", kk: "/tʌb/", zh: "浴缸" },
          { w: "tube", kk: "/tub/", zh: "管子" },
          { w: "us", kk: "/ʌs/", zh: "我们" },
          { w: "use", kk: "/juz/", zh: "使用" }
        ]
      }
    ]
  },
  {
    id: "stage3",
    num: "阶段 3",
    title: "常见字母组合",
    shortSub: "辅音组合 + 元音团队",
    goal: "两个字母手拉手发一个全新固定音。背熟这 8 组高频组合，阅读生词覆盖率立刻突破 80%。",
    type: "lessons",
    lessons: [
      {
        pattern: "sh → [ʃ] · ch / tch → [tʃ]",
        phonemes: ["ʃ", "tʃ"],
        rule: "两个组合都要明显撅嘴：sh 是安静“嘘”声，ch 是在前面加了爆破。",
        words: [
          { w: "she", kk: "/ʃi/", zh: "她" },
          { w: "ship", kk: "/ʃɪp/", zh: "船" },
          { w: "fish", kk: "/fɪʃ/", zh: "鱼" },
          { w: "chair", kk: "/tʃɛr/", zh: "椅子" },
          { w: "check", kk: "/tʃɛk/", zh: "检查" },
          { w: "watch", kk: "/wɑtʃ/", zh: "手表" }
        ]
      },
      {
        pattern: "th → [θ] (清) / [ð] (浊)",
        phonemes: ["θ", "ð"],
        rule: "见到 th 先把舌尖轻放上下齿间！实词多读清音 [θ]，代词/冠词多读浊音 [ð]。",
        words: [
          { w: "think", kk: "/θɪŋk/", zh: "思考" },
          { w: "three", kk: "/θri/", zh: "三" },
          { w: "mouth", kk: "/maʊθ/", zh: "嘴" },
          { w: "this", kk: "/ðɪs/", zh: "这个" },
          { w: "they", kk: "/ðe/", zh: "他们" },
          { w: "mother", kk: "/ˈmʌðɚ/", zh: "母亲" }
        ]
      },
      {
        pattern: "ph → [f] · ng → [ŋ] · ck → [k]",
        phonemes: ["f", "ŋ", "k"],
        rule: "ph 永远读 [f]；ng 读后鼻音 [ŋ]；短元音后面的 [k] 常写作 ck。",
        words: [
          { w: "phone", kk: "/fon/", zh: "电话" },
          { w: "photo", kk: "/ˈfoto/", zh: "照片" },
          { w: "sing", kk: "/sɪŋ/", zh: "唱歌" },
          { w: "long", kk: "/lɔŋ/", zh: "长的" },
          { w: "back", kk: "/bæk/", zh: "后面" },
          { w: "clock", kk: "/klɑk/", zh: "时钟" }
        ]
      },
      {
        pattern: "ee / ea → [i] · ai / ay → [e]",
        phonemes: ["i", "e"],
        rule: "口诀“两个元音走一起，第一个喊出自己名”：ee/ea 常读 [i]，ai/ay 常读 [e]。",
        words: [
          { w: "see", kk: "/si/", zh: "看见" },
          { w: "eat", kk: "/it/", zh: "吃" },
          { w: "tea", kk: "/ti/", zh: "茶" },
          { w: "rain", kk: "/ren/", zh: "雨" },
          { w: "day", kk: "/de/", zh: "一天" },
          { w: "play", kk: "/ple/", zh: "玩" }
        ]
      },
      {
        pattern: "oa / ow → [o] · oo → [u] / [ʊ]",
        phonemes: ["o", "u", "ʊ"],
        rule: "oa 和词尾 ow 常读 [o]；oo 多数读长音 [u]（food），在 k/d 前常读短松音 [ʊ]（book, good）。",
        words: [
          { w: "boat", kk: "/bot/", zh: "小船" },
          { w: "snow", kk: "/sno/", zh: "雪" },
          { w: "food", kk: "/fud/", zh: "食物" },
          { w: "moon", kk: "/mun/", zh: "月亮" },
          { w: "book", kk: "/bʊk/", zh: "书" },
          { w: "good", kk: "/gʊd/", zh: "好的" }
        ]
      },
      {
        pattern: "ou / ow → [aʊ] · oi / oy → [ɔɪ] · aw / au → [ɔ]",
        phonemes: ["aʊ", "ɔɪ", "ɔ"],
        rule: "掌握这三组双元音/圆唇组合：ou/ow 像“嗷”，oi/oy 像“欧衣”，aw/au 读圆唇 [ɔ]。",
        words: [
          { w: "house", kk: "/haʊs/", zh: "房子" },
          { w: "now", kk: "/naʊ/", zh: "现在" },
          { w: "coin", kk: "/kɔɪn/", zh: "硬币" },
          { w: "boy", kk: "/bɔɪ/", zh: "男孩" },
          { w: "law", kk: "/lɔ/", zh: "法律" },
          { w: "cause", kk: "/kɔz/", zh: "原因" }
        ]
      }
    ]
  },
  {
    id: "stage4",
    num: "阶段 4",
    title: "美式 R 控元音",
    shortSub: "地道美音的灵魂卷舌",
    goal: "当元音字母后面紧跟 r 时，r 会“霸道地”改变前面元音的读音，产生美式英语最具辨识度的卷舌音。",
    type: "lessons",
    lessons: [
      {
        pattern: "ir / er / ur / wor → [ɝ] (重读卷舌)",
        phonemes: ["ɝ"],
        rule: "这四种拼写不同，但重读时全读同一个饱满的卷舌音 [ɝ]！嘴唇微圆，舌尖悬空向后卷。",
        words: [
          { w: "bird", kk: "/bɝd/", zh: "鸟" },
          { w: "girl", kk: "/gɝl/", zh: "女孩" },
          { w: "her", kk: "/hɝ/", zh: "她" },
          { w: "turn", kk: "/tɝn/", zh: "转动" },
          { w: "work", kk: "/wɝk/", zh: "工作" },
          { w: "learn", kk: "/lɝn/", zh: "学习" }
        ]
      },
      {
        pattern: "词尾 -er / -or / -ar → [ɚ] (轻读卷舌)",
        phonemes: ["ɚ"],
        rule: "出现在非重读词尾时，全部弱化为轻快的卷舌音 [ɚ]，不要重读成“阿/欧”。",
        words: [
          { w: "teacher", kk: "/ˈtitʃɚ/", zh: "老师" },
          { w: "water", kk: "/ˈwɔtɚ/", zh: "水" },
          { w: "doctor", kk: "/ˈdɑktɚ/", zh: "医生" },
          { w: "actor", kk: "/ˈæktɚ/", zh: "演员" },
          { w: "dollar", kk: "/ˈdɑlɚ/", zh: "美元" },
          { w: "sister", kk: "/ˈsɪstɚ/", zh: "姐妹" }
        ]
      },
      {
        pattern: "ar → [ɑr] · or → [ɔr]",
        phonemes: ["ɑ", "ɔ", "r"],
        rule: "ar 先张大嘴发 [ɑ] 再卷舌；or 先圆唇发 [ɔ] 再卷舌，美音中 r 必须清晰卷出来。",
        words: [
          { w: "car", kk: "/kɑr/", zh: "汽车" },
          { w: "park", kk: "/pɑrk/", zh: "公园" },
          { w: "star", kk: "/stɑr/", zh: "星星" },
          { w: "fork", kk: "/fɔrk/", zh: "叉子" },
          { w: "sport", kk: "/spɔrt/", zh: "运动" },
          { w: "morning", kk: "/ˈmɔrnɪŋ/", zh: "早晨" }
        ]
      }
    ]
  },
  {
    id: "stage5",
    num: "阶段 5",
    title: "多音节拆分与重音",
    shortSub: "长难词拆成小块秒读",
    goal: "遇到长单词别慌：先数元音确定音节数，按规则切分小块，找到重音（ˈ），把非重读元音轻读成 [ə]！",
    type: "lessons",
    lessons: [
      {
        pattern: "双辅音中间切：VC / CV",
        phonemes: ["æ", "ɪ", "ʌ"],
        rule: "两个元音中间夹着两个辅音时，从两辅音中间一刀切开，前面通常变闭音节（短元音）。",
        words: [
          { w: "rab-bit", kk: "/ˈræbɪt/", zh: "兔子" },
          { w: "hap-py", kk: "/ˈhæpi/", zh: "开心" },
          { w: "sum-mer", kk: "/ˈsʌmɚ/", zh: "夏天" },
          { w: "din-ner", kk: "/ˈdɪnɚ/", zh: "晚餐" },
          { w: "pic-nic", kk: "/ˈpɪknɪk/", zh: "野餐" },
          { w: "doc-tor", kk: "/ˈdɑktɚ/", zh: "医生" }
        ]
      },
      {
        pattern: "单辅音归后面：V / CV",
        phonemes: ["e", "o", "u"],
        rule: "两个元音中间只有一个辅音时，通常把辅音归给后一个音节，前面变开音节（读长元音）。",
        words: [
          { w: "pa-per", kk: "/ˈpepɚ/", zh: "纸" },
          { w: "ti-ger", kk: "/ˈtaɪgɚ/", zh: "老虎" },
          { w: "mu-sic", kk: "/ˈmjuzɪk/", zh: "音乐" },
          { w: "o-pen", kk: "/ˈopən/", zh: "打开" },
          { w: "ro-bot", kk: "/ˈrobɑt/", zh: "机器人" },
          { w: "stu-dent", kk: "/ˈstudənt/", zh: "学生" }
        ]
      },
      {
        pattern: "高频词尾：-tion / -ble / -ing",
        phonemes: ["ʃ", "ə", "ŋ"],
        rule: "把常见后缀当成一个整体模块直接读：-tion 读 /ʃən/，重音通常落在 -tion 前一个音节！",
        words: [
          { w: "na-tion", kk: "/ˈneʃən/", zh: "国家" },
          { w: "sta-tion", kk: "/ˈsteʃən/", zh: "车站" },
          { w: "ac-tion", kk: "/ˈækʃən/", zh: "行动" },
          { w: "ta-ble", kk: "/ˈtebḷ/", zh: "桌子" },
          { w: "ap-ple", kk: "/ˈæpḷ/", zh: "苹果" },
          { w: "morn-ing", kk: "/ˈmɔrnɪŋ/", zh: "早晨" }
        ]
      },
      {
        pattern: "重音与弱读 Schwa [ə]",
        phonemes: ["ə"],
        rule: "英语有强弱节奏：重读音节饱满有力，非重读音节的元音几乎都会懒洋洋地弱化为 [ə]！",
        words: [
          { w: "a-BOUT", kk: "/əˈbaʊt/", zh: "关于" },
          { w: "ba-NA-na", kk: "/bəˈnænə/", zh: "香蕉" },
          { w: "SO-fa", kk: "/ˈsofə/", zh: "沙发" },
          { w: "PRO-blem", kk: "/ˈprɑbləm/", zh: "问题" },
          { w: "FA-mi-ly", kk: "/ˈfæməli/", zh: "家庭" },
          { w: "to-DAY", kk: "/təˈde/", zh: "今天" }
        ]
      }
    ]
  }
];

// ==========================================================================
// Phoneme Blender Word Bank (逐音素拼读工坊 + 听音拼词共用词库)
// ==========================================================================
window.BLENDER_WORDS = [
  // Stage 1: CVC
  { word: "cat", kk: "/kæt/", zh: "猫", stage: "阶段1 · CVC基础拼读", rule: "闭音节 a 读大口梅花音 [æ]", chunks: [{ g: "c", p: "k" }, { g: "a", p: "æ", vowel: true }, { g: "t", p: "t" }] },
  { word: "bed", kk: "/bɛd/", zh: "床", stage: "阶段1 · CVC基础拼读", rule: "闭音节 e 读一指宽 [ɛ]", chunks: [{ g: "b", p: "b" }, { g: "e", p: "ɛ", vowel: true }, { g: "d", p: "d" }] },
  { word: "sit", kk: "/sɪt/", zh: "坐", stage: "阶段1 · CVC基础拼读", rule: "闭音节 i 读短促放松的 [ɪ]", chunks: [{ g: "s", p: "s" }, { g: "i", p: "ɪ", vowel: true }, { g: "t", p: "t" }] },
  { word: "hot", kk: "/hɑt/", zh: "热的", stage: "阶段1 · CVC基础拼读", rule: "美式闭音节 o 读敞口 [ɑ]", chunks: [{ g: "h", p: "h" }, { g: "o", p: "ɑ", vowel: true }, { g: "t", p: "t" }] },
  { word: "cup", kk: "/kʌp/", zh: "杯子", stage: "阶段1 · CVC基础拼读", rule: "闭音节 u 读短促央元音 [ʌ]", chunks: [{ g: "c", p: "k" }, { g: "u", p: "ʌ", vowel: true }, { g: "p", p: "p" }] },
  { word: "dog", kk: "/dɔg/", zh: "狗", stage: "阶段1 · CVC基础拼读", rule: "o 在 g 前常读圆唇 [ɔ]", chunks: [{ g: "d", p: "d" }, { g: "o", p: "ɔ", vowel: true }, { g: "g", p: "g" }] },

  // Stage 2: Magic E
  { word: "cake", kk: "/kek/", zh: "蛋糕", stage: "阶段2 · Magic E", rule: "词尾 e 不发音，让前面 a 读长音 [e]", chunks: [{ g: "c", p: "k" }, { g: "a", p: "e", vowel: true }, { g: "k", p: "k" }, { g: "e", p: "", silent: true }] },
  { word: "bike", kk: "/baɪk/", zh: "自行车", stage: "阶段2 · Magic E", rule: "词尾 e 不发音，让前面 i 读长音 [aɪ]", chunks: [{ g: "b", p: "b" }, { g: "i", p: "aɪ", vowel: true }, { g: "k", p: "k" }, { g: "e", p: "", silent: true }] },
  { word: "home", kk: "/hom/", zh: "家", stage: "阶段2 · Magic E", rule: "词尾 e 不发音，让前面 o 读滑音 [o]", chunks: [{ g: "h", p: "h" }, { g: "o", p: "o", vowel: true }, { g: "m", p: "m" }, { g: "e", p: "", silent: true }] },
  { word: "time", kk: "/taɪm/", zh: "时间", stage: "阶段2 · Magic E", rule: "i_e 组合读 [aɪ]，结尾 m 要闭紧双唇", chunks: [{ g: "t", p: "t" }, { g: "i", p: "aɪ", vowel: true }, { g: "m", p: "m" }, { g: "e", p: "", silent: true }] },

  // Stage 3: Digraphs & Vowel Teams
  { word: "ship", kk: "/ʃɪp/", zh: "轮船", stage: "阶段3 · 字母组合", rule: "sh 组合发撅嘴清音 [ʃ]，i 发松元音 [ɪ]", chunks: [{ g: "sh", p: "ʃ" }, { g: "i", p: "ɪ", vowel: true }, { g: "p", p: "p" }] },
  { word: "sheep", kk: "/ʃip/", zh: "绵羊", stage: "阶段3 · 字母组合", rule: "ee 组合发微笑长音 [i]，与 ship 形成对比", chunks: [{ g: "sh", p: "ʃ" }, { g: "ee", p: "i", vowel: true }, { g: "p", p: "p" }] },
  { word: "think", kk: "/θɪŋk/", zh: "思考", stage: "阶段3 · 字母组合", rule: "th 轻咬舌尖 [θ]，n 在 k 前变后鼻音 [ŋ]", chunks: [{ g: "th", p: "θ" }, { g: "i", p: "ɪ", vowel: true }, { g: "n", p: "ŋ" }, { g: "k", p: "k" }] },
  { word: "this", kk: "/ðɪs/", zh: "这个", stage: "阶段3 · 字母组合", rule: "代词词首 th 读浊咬舌音 [ð]", chunks: [{ g: "th", p: "ð" }, { g: "i", p: "ɪ", vowel: true }, { g: "s", p: "s" }] },
  { word: "check", kk: "/tʃɛk/", zh: "检查", stage: "阶段3 · 字母组合", rule: "ch 读 [tʃ]，短元音后 ck 读 [k]", chunks: [{ g: "ch", p: "tʃ" }, { g: "e", p: "ɛ", vowel: true }, { g: "ck", p: "k" }] },
  { word: "rain", kk: "/ren/", zh: "雨", stage: "阶段3 · 字母组合", rule: "元音组合 ai 读美式滑音 [e]", chunks: [{ g: "r", p: "r" }, { g: "ai", p: "e", vowel: true }, { g: "n", p: "n" }] },
  { word: "boat", kk: "/bot/", zh: "小船", stage: "阶段3 · 字母组合", rule: "元音组合 oa 读圆唇滑音 [o]", chunks: [{ g: "b", p: "b" }, { g: "oa", p: "o", vowel: true }, { g: "t", p: "t" }] },
  { word: "house", kk: "/haʊs/", zh: "房子", stage: "阶段3 · 字母组合", rule: "ou 读双元音 [aʊ]，词尾 e 不发音", chunks: [{ g: "h", p: "h" }, { g: "ou", p: "aʊ", vowel: true }, { g: "s", p: "s" }, { g: "e", p: "", silent: true }] },
  { word: "coin", kk: "/kɔɪn/", zh: "硬币", stage: "阶段3 · 字母组合", rule: "oi 读双元音 [ɔɪ]", chunks: [{ g: "c", p: "k" }, { g: "oi", p: "ɔɪ", vowel: true }, { g: "n", p: "n" }] },
  { word: "sing", kk: "/sɪŋ/", zh: "唱歌", stage: "阶段3 · 字母组合", rule: "ng 组合读后鼻音 [ŋ]", chunks: [{ g: "s", p: "s" }, { g: "i", p: "ɪ", vowel: true }, { g: "ng", p: "ŋ" }] },

  // Stage 4: R-controlled
  { word: "bird", kk: "/bɝd/", zh: "鸟", stage: "阶段4 · R控卷舌", rule: "ir 组合读重读卷舌元音 [ɝ]", chunks: [{ g: "b", p: "b" }, { g: "ir", p: "ɝ", vowel: true }, { g: "d", p: "d" }] },
  { word: "work", kk: "/wɝk/", zh: "工作", stage: "阶段4 · R控卷舌", rule: "wor 中的 or 也读重读卷舌音 [ɝ]", chunks: [{ g: "w", p: "w" }, { g: "or", p: "ɝ", vowel: true }, { g: "k", p: "k" }] },
  { word: "teacher", kk: "/ˈtitʃɚ/", zh: "老师", stage: "阶段4 · R控卷舌", rule: "ea 读 [i]，ch 读 [tʃ]，非重读词尾 er 读 [ɚ]", chunks: [{ g: "t", p: "t" }, { g: "ea", p: "i", vowel: true }, { g: "ch", p: "tʃ" }, { g: "er", p: "ɚ", vowel: true }] },

  // Stage 5: Multi-syllable & Schwa
  { word: "about", kk: "/əˈbaʊt/", zh: "关于", stage: "阶段5 · 音节与弱读", rule: "非重读词首 a 弱化为 [ə]，重音在 bout", chunks: [{ g: "a", p: "ə", vowel: true }, { g: "b", p: "b" }, { g: "ou", p: "aʊ", vowel: true }, { g: "t", p: "t" }] },
  { word: "nation", kk: "/ˈneʃən/", zh: "国家", stage: "阶段5 · 音节与弱读", rule: "开音节 na 读长音 [e]，固定后缀 tion 读 /ʃən/", chunks: [{ g: "n", p: "n" }, { g: "a", p: "e", vowel: true }, { g: "ti", p: "ʃ" }, { g: "o", p: "ə", vowel: true }, { g: "n", p: "n" }] },
  { word: "banana", kk: "/bəˈnænə/", zh: "香蕉", stage: "阶段5 · 音节与弱读", rule: "重音在中间 na [æ]，首尾两个非重读 a 都弱化为 [ə]", chunks: [{ g: "b", p: "b" }, { g: "a", p: "ə", vowel: true }, { g: "n", p: "n" }, { g: "a", p: "æ", vowel: true }, { g: "n", p: "n" }, { g: "a", p: "ə", vowel: true }] }
];
