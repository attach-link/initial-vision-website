/* =========================================================
   Initial Vision — Multilingual (EN default), Interactive
   ========================================================= */

let currentLang = "en";
let activeCompanion = "cat";
let perceptionMode = "acoustic";
let currentScene = 0;

const I18N = {
  en: {
    pageTitle: "Initial Vision — Every Step, Gently Seen",
    skipLink: "Skip to main content",
    brandSub: "Walk Together",
    navMission: "Mission",
    navCompanions: "Companions",
    navMotion: "In Motion",
    navPerception: "Perception",
    motionTag: "03 / In Motion",
    motionTitle: "Guiding through real places, moment by moment",
    motionSub: "A live cinematic story reel showing Mira, Stride, and Dawn moving gently through cafés, city streets, parks, and terminals.",
    chipMira: "Mira · Cat",
    chipStride: "Stride · Dog",
    chipDawn: "Dawn · Humanoid",
    reelScenes: [
      { label: "INITIAL MIRA · NEW YORK CAFÉ", text: "Morning light in New York — Mira rests softly beside you, keeping the room calm and readable." },
      { label: "INITIAL MIRA · HOME", text: "At home, a gentle purr and warm ceramic touch help you locate everyday essentials effortlessly." },
      { label: "INITIAL STRIDE · TOKYO STREET", text: "Down sunlit Tokyo avenues, Stride matches your stride and glides smoothly around pedestrians." },
      { label: "INITIAL STRIDE · CROSSWALK", text: "At busy autumn intersections, Stride reads signals early and leads you safely across." },
      { label: "INITIAL STRIDE · LONDON PARK", text: "Along London promenades, every curb and shadow turns into quiet, confident momentum." },
      { label: "INITIAL DAWN · AIRPORT ATRIUM", text: "Inside soaring terminals and galleries, Dawn walks slightly ahead—guiding with calm voice and gesture." }
    ],
    navStories: "Stories",
    navPhilosophy: "Design",
    navContact: "Contact",
    navCta: "Book a Walk",
    contrastBtn: "Contrast",
    heroEyebrow: "INITIAL VISION · HUMAN-CENTERED ROBOTICS",
    heroTitle: "Every step,<br><em>gently seen</em>.",
    heroDesc: "Through robotic cats, guide dogs, and humanoid companions, we translate the complexity of every city into tactile reassurance, soft spatial sound, and quiet companionship.",
    heroPrimaryBtn: "Meet Our Companions",
    heroSecondaryBtn: "Experience Perception",
    scrollHint: "Scroll to explore",
    missionTag: "01 / Our Mission",
    missionTitle: "Technology should never feel cold—<br>it should feel like a steady hand beside you.",
    missionQuote: "“True freedom isn’t the absence of every obstacle. It’s opening your front door to an unfamiliar street and knowing someone looked ahead—and gently whispers: it’s safe to walk.”",
    missionBody: "At Initial Vision, we design for people of every background, language, and city who refuse to let low vision shrink their world. By blending ceramic warmth, calm acoustics, and intuitive robotics, we build trusted companions for cafés, parks, airports, and home.",
    p1Title: "Safety First",
    p1Desc: "On-device multimodal sensing spots curbs, puddles, steps, and moving crowds early—slowing smoothly before risk arrives.",
    p2Title: "Warm Presence",
    p2Desc: "No harsh beeps or sudden jerks. Soft matte shells, quiet joints, and warm spatial audio turn guidance into comfort.",
    p3Title: "Respect & Autonomy",
    p3Desc: "You always set the destination and pace. Our companions adapt to your rhythm while keeping every choice in your hands.",
    compTag: "02 / Our Companions",
    compTitle: "Three forms, one promise—from living rooms to global journeys",
    compSub: "Designed around different environments so every traveler finds the right balance of agility, strength, and care.",
    tabCatKicker: "Home · Indoor",
    tabCatName: "Initial Mira · Robotic Cat",
    tabDogKicker: "Streets · All-Terrain",
    tabDogName: "Initial Stride · Robotic Dog",
    tabHumKicker: "Hubs · Full-Scenario",
    tabHumName: "Initial Dawn · Humanoid",
    miniCatRole: "Home · Café · Indoor",
    miniCatTitle: "Initial Mira · Robotic Cat",
    miniCatDesc: "Glides through tight spaces with gentle warmth and calm tactile reassurance.",
    miniDogRole: "Commute · Parks · All-Weather",
    miniDogTitle: "Initial Stride · Robotic Dog",
    miniDogDesc: "Steady across curbs, rain, and crowds—your reliable outdoor navigator.",
    miniHumRole: "Airports · Hospitals · Travel",
    miniHumTitle: "Initial Dawn · Humanoid",
    miniHumDesc: "Helps carry bags, press elevators, and narrate complex venues with care.",
    percTag: "04 / Perception",
    percTitle: "When the world isn’t seen with eyes,<br>how can it be felt with warmth?",
    percIntro: "Move your cursor or touch the canvas below. Switch between three sensory languages to feel how Initial Vision transforms raw sensor data into calm, intuitive guidance.",
    modeAcoustic: "Acoustic Flow",
    modeTactile: "Tactile Pulse",
    modePath: "Spatial Path",
    capAcoustic: "<strong>Acoustic Flow:</strong> Distances to doorways, curbs, and passersby become soft spatial sound ripples that guide you gently without overwhelming your surroundings.",
    capTactile: "<strong>Tactile Pulse:</strong> A gentle warm vibration on the handle conveys direction and rhythm—like a quiet tap on your hand telling you to shift slightly left.",
    capPath: "<strong>Spatial Path:</strong> Across busy stations and sidewalks, our companions map the smoothest, step-free corridor so you can walk at your own pace.",
    dayTitle: "A Day in Gentle Company",
    t1Time: "07:30 · Morning",
    t1Title: "Mira greets the light",
    t1Desc: "A soft purr wakes you gently and helps locate your coffee cup and keys on the table.",
    t2Time: "09:00 · Commute",
    t2Title: "Stride crosses the avenue",
    t2Desc: "Reads traffic lights and street work early, leading you smoothly to your stop.",
    t3Time: "14:30 · Journey",
    t3Title: "Dawn guides the terminal",
    t3Desc: "Updates your gate calmly, presses elevator buttons, and helps carry your bag.",
    t4Time: "21:00 · Home",
    t4Title: "Warmth waits by the door",
    t4Desc: "Your companion settles softly onto its charging mat, ready for tomorrow’s walk.",
    storiesTag: "05 / Global Community",
    storiesTitle: "Designed with people from every city and walk of life",
    storiesSub: "Illustrative co-design stories reflecting how diverse travelers across continents envision independent mobility.",
    gal1City: "London · Initial Stride",
    gal2City: "New York · Initial Mira",
    gal3City: "Zurich · Initial Dawn",
    gal4City: "Tokyo · Initial Stride",
    q1Text: "I used to ask friends to walk new routes with me twice. Now Stride pauses smoothly at the curb, gives one gentle pulse, and I know the scent of fresh coffee is just ten steps ahead.",
    q1Name: "Marcus Reid",
    q1Role: "Sound Designer · London",
    q2Text: "What moved me most wasn’t how smart Mira is—it’s how calm she feels. Resting beside my laptop with a soft warm purr, she makes unfamiliar cafés feel like home.",
    q2Name: "Amara Okafor",
    q2Role: "Accessibility Writer · New York",
    q3Text: "My mother stopped visiting galleries because crowded stations exhausted her. With Dawn beside her, she flew across the country last autumn—and smiled the whole way home.",
    q3Name: "Eleanor Hoffmann",
    q3Role: "Retired Teacher · Zurich",
    philTag: "06 / Design Philosophy",
    philTitle: "Quiet the engineering, amplify the humanity",
    c1Title: "Soft Organic Forms",
    c1Desc: "Matte ceramic-inspired shells and woven textiles replace harsh plastic, blending naturally into homes and public spaces.",
    c2Title: "Whisper-Quiet Motion",
    c2Desc: "Custom-tuned actuators and cushioned feet keep every step soft on wood, tile, and busy city sidewalks.",
    c3Title: "Privacy-First Sensing",
    c3Desc: "Navigation and obstacle understanding run locally on-device—protecting both our users and everyone around them.",
    c4Title: "Global Co-Design",
    c4Desc: "Every handle curve and voice chime is shaped alongside blind travelers, guide-dog trainers, and families worldwide.",
    contactTag: "07 / Connect & Experience",
    contactTitle: "Would you like to walk<br>a calm route with us?",
    contactDesc: "Whether you’re a family curious to try a companion, a mobility nonprofit, or an airport or hospital partner anywhere in the world, we’d love to hear from you.",
    contactEmailLabel: "Email: ",
    contactStudiosLabel: "Studios: ",
    contactStudiosVal: "London · New York · Tokyo · Shanghai",
    labelName: "Your name",
    phName: "e.g., Alex Morgan",
    labelContact: "Email or phone",
    phContact: "How we can gently reach you",
    labelInterest: "Companion of interest",
    optCat: "Initial Mira · Robotic Cat (Home & indoor)",
    optDog: "Initial Stride · Robotic Dog (All-terrain outdoor)",
    optHum: "Initial Dawn · Humanoid (Full-scenario travel)",
    optPartner: "Nonprofit / institutional partnership",
    labelNote: "Note (optional)",
    phNote: "Your city, preferred language, or daily routes",
    submitBtn: "Request a Gentle Demo",
    formError: "Please share your name and contact details so we can reach you.",
    formSending: "Sending your message…",
    formNetworkError: "Could not reach the server right now. Please try again in a moment.",
    formVerifyError: "Please complete the human verification and try again.",
    formSuccess: "Thank you, {name}. We received your interest in {interest} and will reach out to {contact} within one business day.",
    footerTagline: "Every step, gently seen",
    footerPoetic: "May every journey toward the horizon carry a quiet light of reassurance.",
    footerRights: "All rights reserved.",
    footerBottomNote: "Warm embodied robotics · Designed for accessible mobility worldwide",
    companions: {
      cat: {
        badge: "Home & Café · Tactile Emotional Companion",
        en: "INITIAL MIRA · ROBOTIC GUIDE CAT",
        title: "Initial Mira",
        tagline: "A quiet, agile companion tuned to your calmest daily rhythm.",
        desc: "Built for homes, cafés, and familiar transit platforms. Mira gently locates everyday objects, navigates narrow spaces, and eases stress in busy rooms with subtle warm purring vibrations.",
        tags: ["Indoor obstacle sensing", "Object location cues", "Warm haptic feedback", "Whisper-quiet gait"],
        m1Val: "2.8 kg", m1Label: "Featherlight body",
        m2Val: "26 dB", m2Label: "Library-quiet motion",
        m3Val: "10 h", m3Label: "Daily battery life",
        cta: "Book a Mira home demo"
      },
      dog: {
        badge: "Streets & Parks · All-Terrain Guidance",
        en: "INITIAL STRIDE · ROBOTIC GUIDE DOG",
        title: "Initial Stride",
        tagline: "Steady across curbs, rain, and busy avenues—every step grounded.",
        desc: "Equipped with a low-center-of-gravity ergonomic handle and multimodal perception, Stride recognizes crosswalks, puddles, overhanging obstacles, and curbs—guiding with natural tension instead of abrupt stops.",
        tags: ["Traffic-light sensing", "Overhead hazard alerts", "Rain & snow traction", "Ergonomic tension handle"],
        m1Val: "16 kg", m1Label: "Low-center stability",
        m2Val: "IP54", m2Label: "All-weather ready",
        m3Val: "18 km", m3Label: "Full-day range",
        cta: "Book a Stride street walk"
      },
      humanoid: {
        badge: "Airports & Hospitals · Full-Scenario Assistant",
        en: "INITIAL DAWN · HUMANOID COMPANION",
        title: "Initial Dawn",
        tagline: "Reads the signs ahead, presses the elevator, and carries your bag.",
        desc: "Inside airports, museums, and clinics, Dawn walks at a natural human height—offering calm spatial narration, guiding hands, lightweight luggage help, and seamless elevator navigation.",
        tags: ["Complex venue navigation", "Light luggage carry", "Spatial voice guide", "Reassuring gestures"],
        m1Val: "158 cm", m1Label: "Approachable height",
        m2Val: "6 kg", m2Label: "Gentle carry load",
        m3Val: "8 h", m3Label: "All-day assistance",
        cta: "Book a Dawn travel demo"
      }
    }
  },

  zh: {
    pageTitle: "Initial Vision — 让每一步，都被温柔看见",
    skipLink: "跳至主要内容",
    brandSub: "初见 · 同行",
    navMission: "初心",
    navCompanions: "同行伙伴",
    navMotion: "实景动态",
    navPerception: "感知视界",
    motionTag: "03 / 实景动态",
    motionTitle: "穿过咖啡馆、街角与航站楼，一路温柔同行",
    motionSub: "以电影感运镜呈现灵眸猫、伴行犬与晨光在不同生活场景中的引导画面（架构已预留真实 MP4 视频替换接口）。",
    chipMira: "灵眸猫 · 机器猫",
    chipStride: "伴行犬 · 机器狗",
    chipDawn: "晨光 · 人形机器人",
    reelScenes: [
      { label: "灵眸猫 · 纽约晨光咖啡馆", text: "在晨光洒满的咖啡馆里，灵眸猫安静守在手边，让陌生空间也变得熟悉安心。" },
      { label: "灵眸猫 · 温暖居家", text: "在家中的木桌旁，轻柔呼噜与微温陶瓷触感，陪你从容找到日常小物。" },
      { label: "伴行犬 · 东京林荫道", text: "沿着阳光斑驳的街角同行，伴行犬自然贴合你的步伐，稳健避开人潮。" },
      { label: "伴行犬 · 秋日斑马线", text: "在繁忙路口提前识别红绿灯与路沿，以轻柔牵引带你安心过街。" },
      { label: "伴行犬 · 伦敦公园步道", text: "穿过开阔的林荫广场，每一步都充满自由、笃定与轻盈。" },
      { label: "晨光 · 机场与展馆中庭", text: "在广阔复杂的航站楼与博物馆里，晨光走在前侧半步，温柔伸手引导方向。" }
    ],
    navStories: "全球故事",
    navPhilosophy: "设计哲学",
    navContact: "联系我们",
    navCta: "预约体验",
    contrastBtn: "高对比",
    heroEyebrow: "INITIAL VISION · 温润具身智能",
    heroTitle: "让每一步，<br>都被<em>温柔看见</em>。",
    heroDesc: "我们以机器猫、机器狗与人形机器人为媒介，将复杂的世界翻译成可触摸的安心、可倾听的光线，与无声却坚定的陪伴。",
    heroPrimaryBtn: "认识三位同行伙伴",
    heroSecondaryBtn: "体验感知视界",
    scrollHint: "向下探索",
    missionTag: "01 / 我们的初心",
    missionTitle: "科技不该是冰冷的指令，<br>而是一双随时愿意轻握你的手。",
    missionQuote: "“真正的自由，不是消除所有障碍，而是当你推开家门走向陌生的街角时，心里知道——有人替你先看了一眼世界，并轻轻告诉你：前面很安全。”",
    missionBody: "在 Initial Vision，我们为世界各地不同肤色、语言与城市的视障者而设计。用圆润的陶瓷触感、柔和的声景提示与沉稳的步态，重建人与环境之间的信任。",
    p1Title: "安全先行",
    p1Desc: "多模态本地实时感知，毫秒级识别台阶、井盖、积水与动态行人，在危险靠近前温柔减速提醒。",
    p2Title: "温润有度",
    p2Desc: "告别机械蜂鸣与突兀急刹。采用亲肤温感外壳、低噪仿生关节与如朋友轻声细语般的空间语音。",
    p3Title: "尊重独立",
    p3Desc: "把节奏与决定权始终交回使用者手中。你决定想去哪里、走多快，我们只负责温柔照亮前路。",
    compTag: "02 / 同行伙伴",
    compTitle: "三种形态，守护从客厅到全球远行的每一程",
    compSub: "针对居家、街道与大型综合空间的不同尺度，我们设计了各有所长的三位温柔伙伴。",
    tabCatKicker: "居家 · 近程",
    tabCatName: "灵眸猫 · 机器猫",
    tabDogKicker: "街道 · 全地形",
    tabDogName: "伴行犬 · 机器狗",
    tabHumKicker: "枢纽 · 全场景",
    tabHumName: "晨光 · 人形机器人",
    miniCatRole: "居家 · 咖啡馆 · 近程",
    miniCatTitle: "灵眸猫 · 机器猫",
    miniCatDesc: "灵巧穿越狭窄空间，用温润触感与低声陪伴抚平焦躁。",
    miniDogRole: "通勤 · 公园 · 全天候",
    miniDogTitle: "伴行犬 · 机器狗",
    miniDogDesc: "稳健应对台阶、雨雪与人潮，做最可靠的户外引路者。",
    miniHumRole: "机场 · 医院 · 全场景",
    miniHumTitle: "晨光 · 人形机器人",
    miniHumDesc: "协助取放行李、按电梯与语音导览，从容穿行复杂场所。",
    percTag: "04 / 感知视界",
    percTitle: "如果世界不再依赖双眼，<br>它可以如何被“看见”？",
    percIntro: "移动鼠标或轻触下方画布，切换三种感知语言，感受 Initial Vision 如何将冷冰冰的传感器数据转化为柔软、直观的指引。",
    modeAcoustic: "声波引导",
    modeTactile: "触觉脉动",
    modePath: "空间光径",
    capAcoustic: "<strong>声波引导：</strong>将前方行人、门廊与转角距离编码为轻柔的空间音效，靠近时如水波般温润提示，不打扰环境宁静。",
    capTactile: "<strong>触觉脉动：</strong>轻触手柄即可感受到方向与节奏的微温震动，像有人轻轻拍一下你的手背，告诉你“向左微转一步”。",
    capPath: "<strong>空间光径：</strong>在复杂的街道与大厅中，实时勾勒出一条最平缓、无台阶的安全路径，让你从容保持自己的步伐。",
    dayTitle: "一天中的温柔陪伴",
    t1Time: "07:30 · 清晨",
    t1Title: "灵眸猫唤醒晨光",
    t1Desc: "轻触床边呼噜报时，顺手替你确认早餐杯与钥匙的桌面位置。",
    t2Time: "09:00 · 通勤",
    t2Title: "伴行犬穿过街角",
    t2Desc: "感知红绿灯与施工围挡，稳稳牵引你步入树荫下的公交站台。",
    t3Time: "14:30 · 远行",
    t3Title: "晨光守候在航站楼",
    t3Desc: "轻挽手臂同行，为你播报登机口变化、协助按电梯并照看随身行囊。",
    t4Time: "21:00 · 归家",
    t4Title: "暖光在门后亮起",
    t4Desc: "结束漫长的一天，伙伴安静回到充电垫上，等待明天再一起出发。",
    storiesTag: "05 / 全球社区",
    storiesTitle: "与来自不同城市与文化的人们共同设计",
    storiesSub: "以下为共创阶段的典型体验原型故事，记录了全球各地出行者对自由与尊严的共同期盼。",
    gal1City: "伦敦 · 伴行犬",
    gal2City: "纽约 · 灵眸猫",
    gal3City: "苏黎世 · 晨光",
    gal4City: "东京 · 伴行犬",
    q1Text: "以前去陌生的街角咖啡馆总要请朋友陪我走两遍。现在伴行犬在路口稳稳停住，轻轻震一下，我就知道咖啡香气就在十步之外。",
    q1Name: "Marcus Reid",
    q1Role: "声音设计师 · 伦敦",
    q2Text: "最打动我的不是灵眸猫有多聪明，而是它很安静。趴在书桌旁发出像小猫一样的微温震动，让陌生的咖啡馆也像家一样安心。",
    q2Name: "Amara Okafor",
    q2Role: "无障碍撰稿人 · 纽约",
    q3Text: "母亲因为怕人多的车站几乎不再去美术馆。有了晨光陪着，她去年秋天第一次独自飞往外地，一路都在笑。",
    q3Name: "Eleanor Hoffmann",
    q3Role: "退休教师 · 苏黎世",
    philTag: "06 / 设计哲学",
    philTitle: "隐去冰冷的参数，留下可感的美好",
    c1Title: "圆润仿生外壳",
    c1Desc: "温润哑光陶瓷感材质与透气织物纹理替代冰冷塑料，自然融入居家与公共美学。",
    c2Title: "低噪温柔动力",
    c2Desc: "重新调校电机与柔性足垫，在木地板、瓷砖与人行道上都保持轻柔脚步声。",
    c3Title: "本地隐私感知",
    c3Desc: "日常避障与环境理解优先在端侧完成，用心守护每位使用者与行人的隐私。",
    c4Title: "全球共创实验室",
    c4Desc: "每一处手柄弧度与提示音，都邀请世界各地视障者、导盲犬训练师与家属共同打磨。",
    contactTag: "07 / 预约与合作",
    contactTitle: "想与我们一起，<br>试走一段安心的路吗？",
    contactDesc: "无论您是希望预约体验的家庭、视障公益机构，还是全球交通与医疗场所合作伙伴，我们都很期待听见您的声音。",
    contactEmailLabel: "合作邮箱：",
    contactStudiosLabel: "共创空间：",
    contactStudiosVal: "伦敦 · 纽约 · 东京 · 上海",
    labelName: "您的称呼",
    phName: "例如：林女士 / Alex",
    labelContact: "联系方式（电话或邮箱）",
    phContact: "方便我们与您轻声联络",
    labelInterest: "感兴趣的同行伙伴",
    optCat: "灵眸猫 · 机器猫（居家近程陪伴）",
    optDog: "伴行犬 · 机器狗（户外全地形领航）",
    optHum: "晨光 · 人形机器人（全场景综合助手）",
    optPartner: "机构合作 / 公益共创交流",
    labelNote: "想告诉我们的话（选填）",
    phNote: "您所在的城市、偏好的语言或日常出行路线",
    submitBtn: "提交预约，静候微光",
    formError: "请填写您的称呼和联系方式，方便我们温柔联络您。",
    formSending: "正在温柔提交中…",
    formNetworkError: "暂时无法连接到服务器，请稍后再试。",
    formVerifyError: "请先完成人机验证后再提交。",
    formSuccess: "谢谢你，{name}。我们已收到你对「{interest}」的预约意向，将在 1 个工作日内通过 {contact} 与你联系。",
    footerTagline: "让每一步，都被温柔看见",
    footerPoetic: "愿每一双走向远方的眼睛，都拥有安心的微光。",
    footerRights: "保留所有权利。",
    footerBottomNote: "温润具身智能 · 为全球无障碍出行而设计",
    companions: {
      cat: {
        badge: "居家与咖啡馆 · 情感触觉陪伴",
        en: "INITIAL MIRA · ROBOTIC GUIDE CAT",
        title: "灵眸猫",
        tagline: "轻盈安静的近程领航员，也是懂你呼吸节奏的暖心伙伴。",
        desc: "专为室内与熟悉社区打造的柔性四足伴侣。它能安静地在书桌、餐馆与地铁站台为你探测物品位置、避开障碍，并通过微温震动缓解陌生环境中的紧张情绪。",
        tags: ["室内微障识别", "桌面物品寻回", "温感触觉反馈", "超静音步态"],
        m1Val: "2.8 kg", m1Label: "轻巧便携机身",
        m2Val: "26 dB", m2Label: "图书馆级静谧",
        m3Val: "10 h", m3Label: "单次安心续航",
        cta: "预约灵眸猫线下体验"
      },
      dog: {
        badge: "户外与通勤 · 全地形稳健领航",
        en: "INITIAL STRIDE · ROBOTIC GUIDE DOG",
        title: "伴行犬",
        tagline: "从容面对台阶、人潮与四季雨雪，每一步都脚踏实地。",
        desc: "配备低重心柔性导盲手柄与多模态环境感知阵列，伴行犬能精准识别红绿灯、路面凹陷、积水及上方悬垂障碍，用自然牵引张力替代突兀急停。",
        tags: ["红绿灯语义识别", "悬垂障碍预警", "雨雪全地形步态", "柔性张力手柄"],
        m1Val: "16 kg", m1Label: "稳健低重心架构",
        m2Val: "IP54", m2Label: "日常防雨防尘",
        m3Val: "18 km", m3Label: "全天通勤里程",
        cta: "预约伴行犬试走体验"
      },
      humanoid: {
        badge: "机场与医院 · 全场景综合助手",
        en: "INITIAL DAWN · HUMANOID COMPANION",
        title: "晨光",
        tagline: "看得懂路标，也愿意为你按一次电梯、拎一件行囊。",
        desc: "在机场、医院、博物馆等复杂公共空间，晨光以接近人类的视线高度与温和语态为你提前探路，提供细致语音描述、轻量行李协助与无障碍电梯衔接。",
        tags: ["复杂室内导航", "轻量行李协助", "自然空间语音", "温和手势引导"],
        m1Val: "158 cm", m1Label: "亲切同行身高",
        m2Val: "6 kg", m2Label: "单手贴心承重",
        m3Val: "8 h", m3Label: "全天陪护续航",
        cta: "预约晨光全场景演示"
      }
    }
  },

  ja: {
    pageTitle: "Initial Vision — すべての歩みに、やさしいまなざしを",
    skipLink: "メインコンテンツへ移動",
    brandSub: "ともに歩く",
    navMission: "想い",
    navCompanions: "パートナー",
    navMotion: "シーン映像",
    navPerception: "知覚の世界",
    motionTag: "03 / シーン映像",
    motionTitle: "カフェ、街角、空港を、やさしい一歩とともに",
    motionSub: "Mira・Stride・Dawn がさまざまな空間を案内するシネマティックリール。",
    chipMira: "Mira · 猫型",
    chipStride: "Stride · 犬型",
    chipDawn: "Dawn · 人型",
    reelScenes: [
      { label: "INITIAL MIRA · ニューヨーク", text: "朝の光が差し込むカフェで、Mira はそっと手元に寄り添います。" },
      { label: "INITIAL MIRA · 自宅", text: "穏やかな温もりと振動で、身の回りのものを優しく見つけます。" },
      { label: "INITIAL STRIDE · 東京", text: "木漏れ日の通りで、Stride はあなたの歩幅に合わせて進みます。" },
      { label: "INITIAL STRIDE · 横断歩道", text: "信号や段差をいち早く検知し、安心して交差点を渡れます。" },
      { label: "INITIAL STRIDE · ロンドン", text: "広い公園の遊歩道も、自信と笑顔で自由に歩けます。" },
      { label: "INITIAL DAWN · 空港・美術館", text: "広大なアトリウムでも、Dawn が少し先を歩き穏やかに案内します。" }
    ],
    navStories: "ストーリー",
    navPhilosophy: "デザイン",
    navContact: "お問い合わせ",
    navCta: "体験を予約",
    contrastBtn: "高コントラスト",
    heroEyebrow: "INITIAL VISION · あたたかなロボティクス",
    heroTitle: "すべての歩みに、<br><em>やさしいまなざし</em>を。",
    heroDesc: "猫型・犬型・人型のロボットパートナーとともに、複雑な街並みを穏やかな触覚、空間音響、そして安心できる寄り添いへと変えていきます。",
    heroPrimaryBtn: "パートナーを見る",
    heroSecondaryBtn: "知覚を体験する",
    scrollHint: "スクロールして見る",
    missionTag: "01 / 私たちの想い",
    missionTitle: "テクノロジーは冷たい命令ではなく、<br>そっと寄り添う手であるべきです。",
    missionQuote: "「本当の自由とは、障害をなくすことではありません。玄関を開けて知らない街へ踏み出すとき、誰かが少し先を見て『大丈夫』とそっと伝えてくれることです。」",
    missionBody: "Initial Vision は、世界中のあらゆる街や言語で暮らす視覚障害のある人々のために、セラミックの温もりと静かな音響、自然な動きで信頼できる相棒をつくります。",
    p1Title: "安全第一",
    p1Desc: "端末内のマルチモーダル認識で段差や水たまり、人混みをいち早く検知し、優しく減速してお知らせします。",
    p2Title: "温かな存在感",
    p2Desc: "強い警告音や急停止はありません。マットな質感、静音関節、穏やかな空間音響が安心を届けます。",
    p3Title: "自立への敬意",
    p3Desc: "目的地も歩く速さも、決めるのはいつもあなたです。パートナーはその歩幅に静かに寄り添います。",
    compTag: "02 / パートナー",
    compTitle: "3つのカタチで、自宅から世界への旅まで",
    compSub: "屋内、街角、空港や病院など、場面ごとに最適な軽やかさと頼もしさを備えた3体です。",
    tabCatKicker: "室内・近距離",
    tabCatName: "Mira · 猫型ロボット",
    tabDogKicker: "街・全天候",
    tabDogName: "Stride · 犬型ロボット",
    tabHumKicker: "空港・複合施設",
    tabHumName: "Dawn · 人型ロボット",
    miniCatRole: "自宅・カフェ・屋内",
    miniCatTitle: "Mira · 猫型ロボット",
    miniCatDesc: "狭い空間を軽やかに進み、温もりのある振動で心を落ち着かせます。",
    miniDogRole: "通勤・公園・全天候",
    miniDogTitle: "Stride · 犬型ロボット",
    miniDogDesc: "段差や雨、人混みも安定して進み、街での移動を頼もしく支えます。",
    miniHumRole: "空港・病院・旅先",
    miniHumTitle: "Dawn · 人型ロボット",
    miniHumDesc: "荷物運びやエレベーター操作、丁寧な案内で大きな施設も安心です。",
    percTag: "04 / 知覚の世界",
    percTitle: "目に頼らない世界は、<br>どんな温かさで感じられるだろう？",
    percIntro: "下のキャンバスを動かしたり触れたりして、3つの知覚モードを切り替えてみてください。",
    modeAcoustic: "音波ガイド",
    modeTactile: "触覚パルス",
    modePath: "空間の光路",
    capAcoustic: "<strong>音波ガイド：</strong>入口や段差、周囲の人との距離をやわらかな音の波紋として伝え、静かに方向を案内します。",
    capTactile: "<strong>触覚パルス：</strong>ハンドルの微細な温振動で、手をそっと引かれるように進む向きを直感的に知らせます。",
    capPath: "<strong>空間の光路：</strong>賑やかな駅や通りでも、段差の少ない滑らかな通り道をリアルタイムに描きます。",
    dayTitle: "一日を共にするやさしい時間",
    t1Time: "07:30 · 朝",
    t1Title: "Mira が朝を知らせる",
    t1Desc: "穏やかな振動で目覚めを支え、カップや鍵の場所も確認します。",
    t2Time: "09:00 · 通勤",
    t2Title: "Stride と街角を渡る",
    t2Desc: "信号や工事区間を早めに読み取り、停留所まで安心して導きます。",
    t3Time: "14:30 · 旅路",
    t3Title: "Dawn が空港を案内",
    t3Desc: "搭乗口の変更を穏やかに伝え、エレベーターや荷物をそっと手伝います。",
    t4Time: "21:00 · 帰宅",
    t4Title: "玄関に灯るぬくもり",
    t4Desc: "一日の終わりに静かに充電マットへ戻り、明日の散歩を待ちます。",
    storiesTag: "05 / グローバルコミュニティ",
    storiesTitle: "世界中の多様な街と暮らしとともに",
    storiesSub: "各地の共創パートナーとともに描く、日常の移動の物語（イメージプロトタイプ）。",
    gal1City: "ロンドン · Stride",
    gal2City: "ニューヨーク · Mira",
    gal3City: "チューリッヒ · Dawn",
    gal4City: "東京 · Stride",
    q1Text: "新しいカフェに行くときはいつも友人に二度付き合ってもらっていました。今では Stride が縁石でそっと止まり、コーヒーの香りがすぐそこにあると分かります。",
    q1Name: "Marcus Reid",
    q1Role: "サウンドデザイナー・ロンドン",
    q2Text: "一番心に残ったのは賢さではなく静けさです。机の横で温かく喉を鳴らすように寄り添う Mira のおかげで、初めての店も自宅のように感じます。",
    q2Name: "Amara Okafor",
    q2Role: "ライター・ニューヨーク",
    q3Text: "混雑した駅が負担で美術館を諦めていた母が、Dawn と一緒に秋の旅行を楽しみ、ずっと笑顔で帰ってきました。",
    q3Name: "Eleanor Hoffmann",
    q3Role: "元教師・チューリッヒ",
    philTag: "06 / デザイン哲学",
    philTitle: "技術を静め、人の温かさを引き立てる",
    c1Title: "丸みのある有機的造形",
    c1Desc: "硬質なプラスチックの代わりに、マットなセラミック感と織物素材を採用しました。",
    c2Title: "ささやくような静音性",
    c2Desc: "繊細なモーター制御と柔らかな足裏で、室内でも街路でも静かな歩みを実現します。",
    c3Title: "プライバシー重視の認識",
    c3Desc: "移動や障害認識は端末内で完結し、利用者も周囲の人々のプライバシーも守ります。",
    c4Title: "世界規模の共創",
    c4Desc: "ハンドル形状や案内音は、世界中の視覚障害者や家族、訓練士とともに磨いています。",
    contactTag: "07 / ご相談・体験予約",
    contactTitle: "安心できる一歩を、<br>一緒に歩いてみませんか？",
    contactDesc: "体験を希望されるご家族、支援団体、空港や病院などのパートナーからのご連絡を心よりお待ちしています。",
    contactEmailLabel: "メール：",
    contactStudiosLabel: "拠点：",
    contactStudiosVal: "ロンドン・ニューヨーク・東京・上海",
    labelName: "お名前",
    phName: "例：佐藤 / Alex",
    labelContact: "メールアドレス・電話番号",
    phContact: "ご連絡先をご入力ください",
    labelInterest: "ご関心のあるパートナー",
    optCat: "Initial Mira · 猫型ロボット（屋内）",
    optDog: "Initial Stride · 犬型ロボット（屋外）",
    optHum: "Initial Dawn · 人型ロボット（総合支援）",
    optPartner: "団体・施設との共創パートナーシップ",
    labelNote: "メッセージ（任意）",
    phNote: "お住まいの都市やご希望の体験内容",
    submitBtn: "体験を申し込む",
    formError: "お名前とご連絡先をご入力ください。",
    formSending: "送信しています…",
    formNetworkError: "サーバーに接続できませんでした。しばらくしてから再度お試しください。",
    formVerifyError: "認証を完了してから再度お試しください。",
    formSuccess: "{name}様、ありがとうございます。「{interest}」のお問い合わせを受け付けました。1営業日以内に {contact} へご連絡します。",
    footerTagline: "すべての歩みに、やさしいまなざしを",
    footerPoetic: "遠くを目指すその一歩に、いつも静かな安心の光がありますように。",
    footerRights: "All rights reserved.",
    footerBottomNote: "温かな身体性ロボティクス・世界のアクセシブルな移動のために",
    companions: {
      cat: {
        badge: "自宅・カフェ・触覚コンパニオン",
        en: "INITIAL MIRA · ROBOTIC GUIDE CAT",
        title: "Initial Mira",
        tagline: "あなたの穏やかなリズムに寄り添う、静かな相棒。",
        desc: "自宅やカフェ、駅のホームで身近な物を探し、狭い通路を軽やかに避けながら、ほのかな温振動で緊張をやわらげます。",
        tags: ["室内障害認識", "持ち物ガイド", "温感フィードバック", "超静音歩行"],
        m1Val: "2.8 kg", m1Label: "軽量コンパクト",
        m2Val: "26 dB", m2Label: "図書館並みの静かさ",
        m3Val: "10 h", m3Label: "安心の稼働時間",
        cta: "Mira の体験を予約"
      },
      dog: {
        badge: "街・公園・全天候ナビゲーション",
        en: "INITIAL STRIDE · ROBOTIC GUIDE DOG",
        title: "Initial Stride",
        tagline: "段差も雨の日も人混みも、揺るがぬ安心の一歩を。",
        desc: "低重心設計と握りやすいハンドルで、信号や水たまり、上方の障害物をいち早く認識。急停止ではなく自然な張力で導きます。",
        tags: ["信号認識", "上方障害アラート", "雨雪対応", "人間工学ハンドル"],
        m1Val: "16 kg", m1Label: "安定した低重心",
        m2Val: "IP54", m2Label: "防塵防滴性能",
        m3Val: "18 km", m3Label: "一日分の航続距離",
        cta: "Stride の試歩を予約"
      },
      humanoid: {
        badge: "空港・病院・総合アシスト",
        en: "INITIAL DAWN · HUMANOID COMPANION",
        title: "Initial Dawn",
        tagline: "案内を読み、ボタンを押し、荷物もそっと運ぶ存在。",
        desc: "空港や美術館、病院などの広い空間で、人に近い目線から穏やかに案内。手荷物の補助やエレベーター連携にも対応します。",
        tags: ["複雑な屋内案内", "軽量荷物アシスト", "空間音声ガイド", "やさしい手振り"],
        m1Val: "158 cm", m1Label: "親しみやすい高さ",
        m2Val: "6 kg", m2Label: "サポート積載量",
        m3Val: "8 h", m3Label: "終日アシスト",
        cta: "Dawn のデモを予約"
      }
    }
  },

  es: {
    pageTitle: "Initial Vision — Cada paso, visto con ternura",
    skipLink: "Saltar al contenido principal",
    brandSub: "Caminar Juntos",
    navMission: "Misión",
    navCompanions: "Compañeros",
    navMotion: "En Movimiento",
    navPerception: "Percepción",
    motionTag: "03 / En Movimiento",
    motionTitle: "Guiando por cafés, calles y aeropuertos, paso a paso",
    motionSub: "Una secuencia cinematográfica con Mira, Stride y Dawn en distintos espacios reales.",
    chipMira: "Mira · Gato",
    chipStride: "Stride · Perro",
    chipDawn: "Dawn · Humanoide",
    reelScenes: [
      { label: "INITIAL MIRA · CAFÉ EN NUEVA YORK", text: "Bajo la luz de la mañana, Mira descansa a tu lado llenando el espacio de calma." },
      { label: "INITIAL MIRA · HOGAR", text: "En casa, su suave vibración te ayuda a encontrar tus objetos cotidianos sin esfuerzo." },
      { label: "INITIAL STRIDE · CALLE DE TOKIO", text: "Por avenidas arboladas, Stride acompaña tu ritmo esquivando peatones con suavidad." },
      { label: "INITIAL STRIDE · CRUCE PEATONAL", text: "Lee los semáforos con antelación y te guía con firmeza al cruzar la calle." },
      { label: "INITIAL STRIDE · PARQUE EN LONDRES", text: "En amplios paseos, cada bordillo se convierte en un avanzar seguro y sereno." },
      { label: "INITIAL DAWN · AEROPUERTO", text: "En terminales y museos, Dawn camina un paso adelante guiando con gestos amables." }
    ],
    navStories: "Historias",
    navPhilosophy: "Diseño",
    navContact: "Contacto",
    navCta: "Reservar paseo",
    contrastBtn: "Contraste",
    heroEyebrow: "INITIAL VISION · ROBÓTICA HUMANA",
    heroTitle: "Cada paso,<br><em>visto con ternura</em>.",
    heroDesc: "Con gatos, perros y compañeros humanoides robóticos, traducimos cada ciudad en calma táctil, sonido espacial suave y compañía constante.",
    heroPrimaryBtn: "Conoce a los compañeros",
    heroSecondaryBtn: "Explorar percepción",
    scrollHint: "Desliza para explorar",
    missionTag: "01 / Nuestra Misión",
    missionTitle: "La tecnología nunca debe sentirse fría;<br>debe sentirse como una mano amiga.",
    missionQuote: "“La verdadera libertad no es eliminar cada obstáculo, sino abrir la puerta hacia una calle nueva sabiendo que alguien miró adelante y susurra: es seguro avanzar.”",
    missionBody: "En Initial Vision diseñamos para personas de todas las culturas, idiomas y ciudades. Combinamos calidez cerámica, acústica serena y robótica intuitiva para el hogar, parques y aeropuertos.",
    p1Title: "Seguridad Primero",
    p1Desc: "Sensores locales detectan bordillos, charcos, escalones y multitudes a tiempo, reduciendo la velocidad suavemente.",
    p2Title: "Presencia Cálida",
    p2Desc: "Sin pitidos bruscos ni tirones. Acabados mate suaves, movimiento silencioso y voz espacial serena.",
    p3Title: "Autonomía y Respeto",
    p3Desc: "Tú siempre eliges el destino y el ritmo. Nuestros compañeros se adaptan a tu paso con total respeto.",
    compTag: "02 / Compañeros",
    compTitle: "Tres formas, una promesa: del hogar a grandes viajes",
    compSub: "Pensados para distintos entornos, equilibrando agilidad, firmeza y cercanía.",
    tabCatKicker: "Hogar · Interior",
    tabCatName: "Initial Mira · Gato Robótico",
    tabDogKicker: "Calles · Todo Terreno",
    tabDogName: "Initial Stride · Perro Robótico",
    tabHumKicker: "Estaciones · Integral",
    tabHumName: "Initial Dawn · Humanoide",
    miniCatRole: "Hogar · Café · Interior",
    miniCatTitle: "Initial Mira · Gato Robótico",
    miniCatDesc: "Se desliza en espacios pequeños con calidez táctil y serenidad.",
    miniDogRole: "Ciudad · Parques · Todo clima",
    miniDogTitle: "Initial Stride · Perro Robótico",
    miniDogDesc: "Firme ante bordillos, lluvia y multitudes: tu guía exterior confiable.",
    miniHumRole: "Aeropuertos · Hospitales",
    miniHumTitle: "Initial Dawn · Humanoide",
    miniHumDesc: "Ayuda con equipaje, ascensores y orientación en lugares complejos.",
    percTag: "04 / Percepción",
    percTitle: "Cuando el mundo no se ve con los ojos,<br>¿cómo puede sentirse con calidez?",
    percIntro: "Mueve el cursor o toca el lienzo inferior y cambia entre tres lenguajes sensoriales para sentir cómo transformamos datos en calma.",
    modeAcoustic: "Onda Sonora",
    modeTactile: "Pulso Táctil",
    modePath: "Ruta Luminosa",
    capAcoustic: "<strong>Onda Sonora:</strong> Las distancias a puertas, bordillos y peatones se convierten en suaves ondas sonoras espaciales.",
    capTactile: "<strong>Pulso Táctil:</strong> Una vibración cálida en el asa transmite dirección y ritmo, como un leve toque en tu mano.",
    capPath: "<strong>Ruta Luminosa:</strong> En calles y estaciones concurridas, trazamos el camino más suave y libre de escalones.",
    dayTitle: "Un día en compañía serena",
    t1Time: "07:30 · Mañana",
    t1Title: "Mira saluda la luz",
    t1Desc: "Un suave ronroneo te despierta y ayuda a ubicar tu taza y llaves en la mesa.",
    t2Time: "09:00 · Trayecto",
    t2Title: "Stride cruza la avenida",
    t2Desc: "Lee semáforos y obras con antelación, guiándote con calma hasta tu parada.",
    t3Time: "14:30 · Viaje",
    t3Title: "Dawn guía la terminal",
    t3Desc: "Avisa cambios de puerta, pulsa el ascensor y te ayuda con el equipaje ligero.",
    t4Time: "21:00 · Casa",
    t4Title: "Calidez tras la puerta",
    t4Desc: "Al terminar el día, descansa suavemente en su base listo para mañana.",
    storiesTag: "05 / Comunidad Global",
    storiesTitle: "Creado junto a personas de cada ciudad y cultura",
    storiesSub: "Historias ilustrativas de co-diseño que reflejan cómo viajeros de distintos continentes imaginan su libertad.",
    gal1City: "Londres · Initial Stride",
    gal2City: "Nueva York · Initial Mira",
    gal3City: "Zúrich · Initial Dawn",
    gal4City: "Tokio · Initial Stride",
    q1Text: "Antes pedía ayuda para aprender rutas nuevas. Ahora Stride se detiene suavemente en la acera y sé que el aroma a café está a diez pasos.",
    q1Name: "Marcus Reid",
    q1Role: "Diseñador sonoro · Londres",
    q2Text: "Lo que más me conmovió no fue su inteligencia, sino su calma. Con su suave vibración cálida, Mira hace que cualquier café se sienta como casa.",
    q2Name: "Amara Okafor",
    q2Role: "Escritora de accesibilidad · Nueva York",
    q3Text: "Mi madre evitaba las estaciones llenas. Con Dawn a su lado, volvió a viajar el otoño pasado y sonrió todo el camino.",
    q3Name: "Eleanor Hoffmann",
    q3Role: "Profesora jubilada · Zúrich",
    philTag: "06 / Filosofía de Diseño",
    philTitle: "Silenciar la ingeniería, amplificar lo humano",
    c1Title: "Formas Orgánicas",
    c1Desc: "Materiales mate inspirados en cerámica y textiles suaves que se integran en el hogar.",
    c2Title: "Movimiento Silencioso",
    c2Desc: "Motores calibrados y apoyos suaves para caminar en silencio sobre madera o acera.",
    c3Title: "Privacidad Local",
    c3Desc: "La navegación y percepción se procesan en el dispositivo, cuidando tu privacidad.",
    c4Title: "Co-Diseño Global",
    c4Desc: "Cada curva y sonido nace junto a personas ciegas, entrenadores y familias del mundo.",
    contactTag: "07 / Contacto y Pruebas",
    contactTitle: "¿Te gustaría caminar<br>una ruta serena con nosotros?",
    contactDesc: "Si eres una familia interesada, una asociación o un socio de aeropuertos u hospitales, nos encantará escucharte.",
    contactEmailLabel: "Correo: ",
    contactStudiosLabel: "Estudios: ",
    contactStudiosVal: "Londres · Nueva York · Tokio · Shanghái",
    labelName: "Tu nombre",
    phName: "ej., Sofía / Alex",
    labelContact: "Correo o teléfono",
    phContact: "Cómo podemos contactarte con calma",
    labelInterest: "Compañero de interés",
    optCat: "Initial Mira · Gato robótico (Hogar)",
    optDog: "Initial Stride · Perro robótico (Exterior)",
    optHum: "Initial Dawn · Humanoide (Viajes y espacios)",
    optPartner: "Alianza institucional / ONG",
    labelNote: "Mensaje (opcional)",
    phNote: "Tu ciudad, idioma preferido o rutas habituales",
    submitBtn: "Solicitar demostración",
    formError: "Por favor indica tu nombre y datos de contacto.",
    formSending: "Enviando tu mensaje…",
    formNetworkError: "No pudimos conectar con el servidor. Inténtalo de nuevo en un momento.",
    formVerifyError: "Por favor completa la verificación e inténtalo de nuevo.",
    formSuccess: "Gracias, {name}. Recibimos tu interés en {interest} y te escribiremos a {contact} en un día laborable.",
    footerTagline: "Cada paso, visto con ternura",
    footerPoetic: "Que cada viaje hacia el horizonte lleve una luz serena de confianza.",
    footerRights: "Todos los derechos reservados.",
    footerBottomNote: "Robótica cálida · Diseñada para una movilidad accesible global",
    companions: {
      cat: {
        badge: "Hogar y Café · Compañía Táctil",
        en: "INITIAL MIRA · ROBOTIC GUIDE CAT",
        title: "Initial Mira",
        tagline: "Una compañía ágil y silenciosa al ritmo de tu día.",
        desc: "Creada para el hogar y cafés. Mira localiza objetos cotidianos, esquiva obstáculos pequeños y reduce el estrés con vibraciones cálidas.",
        tags: ["Obstáculos interiores", "Ubicación de objetos", "Calidez háptica", "Paso ultrasilencioso"],
        m1Val: "2.8 kg", m1Label: "Peso ligero",
        m2Val: "26 dB", m2Label: "Silencio de biblioteca",
        m3Val: "10 h", m3Label: "Autonomía diaria",
        cta: "Reservar prueba de Mira"
      },
      dog: {
        badge: "Calles y Parques · Todo Terreno",
        en: "INITIAL STRIDE · ROBOTIC GUIDE DOG",
        title: "Initial Stride",
        tagline: "Firme ante bordillos, lluvia y avenidas concurridas.",
        desc: "Con centro de gravedad bajo y asa ergonómica, Stride detecta semáforos, charcos y obstáculos elevados guiando con suavidad natural.",
        tags: ["Lectura de semáforos", "Alertas elevadas", "Lluvia y nieve", "Asa ergonómica"],
        m1Val: "16 kg", m1Label: "Alta estabilidad",
        m2Val: "IP54", m2Label: "Todo clima",
        m3Val: "18 km", m3Label: "Alcance diario",
        cta: "Reservar paseo con Stride"
      },
      humanoid: {
        badge: "Aeropuertos y Hospitales · Integral",
        en: "INITIAL DAWN · HUMANOID COMPANION",
        title: "Initial Dawn",
        tagline: "Lee señales, pulsa el ascensor y lleva tu equipaje ligero.",
        desc: "En aeropuertos, museos y clínicas, Dawn camina a altura humana ofreciendo narración espacial tranquila y gestos de apoyo.",
        tags: ["Espacios complejos", "Equipaje ligero", "Guía de voz espacial", "Gestos serenos"],
        m1Val: "158 cm", m1Label: "Altura cercana",
        m2Val: "6 kg", m2Label: "Carga asistida",
        m3Val: "8 h", m3Label: "Jornada completa",
        cta: "Reservar demo de Dawn"
      }
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileMenu();
  initAccessibilityToggles();
  initScrollReveal();
  initCompanionShowcase();
  initMotionReel();
  initPerceptionCanvas();
  initContactForm();
  initLanguageSwitcher();
});

/* ---------- Sticky Header ---------- */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  const update = () => header.classList.toggle("scrolled", window.scrollY > 40);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Mobile Navigation ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Accessibility Toggles ---------- */
function initAccessibilityToggles() {
  const fontBtn = document.getElementById("fontToggle");
  const contrastBtn = document.getElementById("contrastToggle");

  const applyState = (btn, cls, key, active) => {
    document.body.classList.toggle(cls, active);
    btn.setAttribute("aria-pressed", String(active));
    try { localStorage.setItem(key, active ? "1" : "0"); } catch (_) {}
  };

  if (fontBtn) {
    applyState(fontBtn, "large-text", "iv_large_text", safeGet("iv_large_text") === "1");
    fontBtn.addEventListener("click", () => {
      applyState(fontBtn, "large-text", "iv_large_text", !document.body.classList.contains("large-text"));
    });
  }

  if (contrastBtn) {
    applyState(contrastBtn, "high-contrast", "iv_high_contrast", safeGet("iv_high_contrast") === "1");
    contrastBtn.addEventListener("click", () => {
      applyState(contrastBtn, "high-contrast", "iv_high_contrast", !document.body.classList.contains("high-contrast"));
    });
  }
}

function safeGet(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}

/* ---------- Language Switcher (Default: EN) ---------- */
function initLanguageSwitcher() {
  const select = document.getElementById("langSelect");
  const saved = safeGet("iv_lang");
  const initial = saved && I18N[saved] ? saved : "en";
  if (select) {
    select.value = initial;
    select.addEventListener("change", () => applyLanguage(select.value));
  }
  applyLanguage(initial);
}

function applyLanguage(lang) {
  if (!I18N[lang]) lang = "en";
  currentLang = lang;
  const dict = I18N[lang];
  try { localStorage.setItem("iv_lang", lang); } catch (_) {}

  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  updateSpotlightUI(activeCompanion, false);
  updatePerceptionCaption();
  updateCinemaCaption();
}

/* ---------- Gentle Scroll Reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------- Interactive Companion Showcase ---------- */
const COMPANION_IMAGES = {
  cat: "images/product-cat.jpg",
  dog: "images/product-dog.jpg",
  humanoid: "images/product-humanoid.jpg"
};

function updateSpotlightUI(key, animate = true) {
  const data = I18N[currentLang].companions[key];
  const img = document.getElementById("spotImage");
  if (!data || !img) return;

  activeCompanion = key;
  document.querySelectorAll(".tab-btn").forEach((t) => {
    const match = t.dataset.companion === key;
    t.classList.toggle("active", match);
    t.setAttribute("aria-selected", String(match));
  });

  if (animate) {
    img.style.opacity = "0.25";
    setTimeout(() => {
      img.src = COMPANION_IMAGES[key];
      img.alt = data.title;
      img.style.opacity = "1";
    }, 150);
  } else {
    img.src = COMPANION_IMAGES[key];
    img.alt = data.title;
  }

  document.getElementById("spotBadge").textContent = data.badge;
  document.getElementById("spotEn").textContent = data.en;
  document.getElementById("spotTitle").textContent = data.title;
  document.getElementById("spotTagline").textContent = data.tagline;
  document.getElementById("spotDesc").textContent = data.desc;
  document.getElementById("spotTags").innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
  document.getElementById("m1Val").textContent = data.m1Val;
  document.getElementById("m1Label").textContent = data.m1Label;
  document.getElementById("m2Val").textContent = data.m2Val;
  document.getElementById("m2Label").textContent = data.m2Label;
  document.getElementById("m3Val").textContent = data.m3Val;
  document.getElementById("m3Label").textContent = data.m3Label;
  document.getElementById("spotCta").innerHTML = `${data.cta} <span aria-hidden="true">→</span>`;
}

function initCompanionShowcase() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateSpotlightUI(btn.dataset.companion, true));
  });

  document.querySelectorAll(".mini-card").forEach((card) => {
    const go = () => {
      updateSpotlightUI(card.dataset.select, true);
      document.getElementById("spotlightCard").scrollIntoView({ behavior: "smooth", block: "center" });
    };
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });
}

/* ---------- Cinematic Guiding Motion Reel ---------- */
const SCENE_DURATION = 5800; // ms per scene

function updateCinemaCaption() {
  const scenes = I18N[currentLang].reelScenes;
  if (!scenes || !scenes[currentScene]) return;
  const ch = document.getElementById("cinemaChapter");
  const sub = document.getElementById("cinemaSubtitle");
  const tc = document.getElementById("cinemaTimecode");
  if (ch) ch.textContent = scenes[currentScene].label;
  if (sub) sub.textContent = scenes[currentScene].text;
  if (tc) tc.textContent = `0${currentScene + 1} / 0${scenes.length}`;
}

function initMotionReel() {
  const player = document.getElementById("cinemaPlayer");
  if (!player) return;

  const frames = Array.from(player.querySelectorAll(".cinema-frame"));
  const segs = Array.from(player.querySelectorAll(".prog-seg"));
  const chips = Array.from(player.querySelectorAll(".chip-btn"));
  const playBtn = document.getElementById("cinemaPlayPause");
  const prevBtn = document.getElementById("cinemaPrev");
  const nextBtn = document.getElementById("cinemaNext");

  let isPlaying = true;
  let elapsed = 0;
  let lastTs = performance.now();

  const syncChip = (idx) => {
    const group = idx <= 1 ? 0 : idx <= 4 ? 2 : 5;
    chips.forEach((c) => c.classList.toggle("active", Number(c.dataset.jump) === group));
  };

  const goTo = (idx) => {
    currentScene = (idx + frames.length) % frames.length;
    elapsed = 0;
    frames.forEach((f, i) => {
      const active = i === currentScene;
      f.classList.remove("active");
      if (active) {
        void f.offsetWidth; // restart Ken Burns motion cleanly
        f.classList.add("active");
      }
    });
    segs.forEach((s, i) => {
      s.classList.toggle("active", i === currentScene);
      s.classList.toggle("done", i < currentScene);
      const bar = s.querySelector("span");
      bar.style.width = i < currentScene ? "100%" : "0%";
    });
    syncChip(currentScene);
    updateCinemaCaption();
  };

  const tick = (now) => {
    const dt = now - lastTs;
    lastTs = now;
    if (isPlaying) {
      elapsed += dt;
      const pct = Math.min(100, (elapsed / SCENE_DURATION) * 100);
      const activeBar = segs[currentScene]?.querySelector("span");
      if (activeBar) activeBar.style.width = `${pct}%`;
      if (elapsed >= SCENE_DURATION) {
        goTo(currentScene + 1);
      }
    }
    requestAnimationFrame(tick);
  };

  playBtn?.addEventListener("click", () => {
    isPlaying = !isPlaying;
    player.classList.toggle("paused", !isPlaying);
    playBtn.textContent = isPlaying ? "❚❚" : "▶";
    playBtn.setAttribute("aria-pressed", String(!isPlaying));
    playBtn.setAttribute("aria-label", isPlaying ? "Pause reel" : "Play reel");
  });

  prevBtn?.addEventListener("click", () => goTo(currentScene - 1));
  nextBtn?.addEventListener("click", () => goTo(currentScene + 1));
  segs.forEach((seg) => seg.addEventListener("click", () => goTo(Number(seg.dataset.goto))));
  chips.forEach((chip) => chip.addEventListener("click", () => goTo(Number(chip.dataset.jump))));

  goTo(0);
  requestAnimationFrame(tick);
}

/* ---------- Interactive Perception Canvas ---------- */
function updatePerceptionCaption() {
  const caption = document.getElementById("modeCaption");
  if (!caption) return;
  const dict = I18N[currentLang];
  const map = {
    acoustic: dict.capAcoustic,
    tactile: dict.capTactile,
    path: dict.capPath
  };
  caption.innerHTML = map[perceptionMode];
}

function initPerceptionCanvas() {
  const canvas = document.getElementById("perceptionCanvas");
  const modeButtons = document.querySelectorAll(".mode-btn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let time = 0;
  const pointer = { x: 0.52, y: 0.5, active: false };
  const ripples = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const updatePointer = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (clientX - rect.left) / rect.width;
    pointer.y = (clientY - rect.top) / rect.height;
    pointer.active = true;
  };

  canvas.addEventListener("pointermove", (e) => {
    updatePointer(e.clientX, e.clientY);
    if (perceptionMode === "acoustic" && Math.random() < 0.14) {
      ripples.push({ x: pointer.x * width, y: pointer.y * height, r: 8, alpha: 0.58 });
    }
  });

  canvas.addEventListener("pointerdown", (e) => {
    updatePointer(e.clientX, e.clientY);
    ripples.push({ x: pointer.x * width, y: pointer.y * height, r: 10, alpha: 0.85 });
  });

  canvas.addEventListener("pointerleave", () => { pointer.active = false; });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      perceptionMode = btn.dataset.mode;
      modeButtons.forEach((b) => b.classList.toggle("active", b === btn));
      updatePerceptionCaption();
      ripples.length = 0;
    });
  });

  const particles = Array.from({ length: 42 }, (_, i) => ({
    t: i / 42,
    offset: (Math.random() - 0.5) * 44,
    speed: 0.0016 + Math.random() * 0.0015,
    size: 1.5 + Math.random() * 2.4
  }));

  function render() {
    time += 0.016;
    ctx.clearRect(0, 0, width, height);

    const px = pointer.active ? pointer.x * width : width * (0.5 + Math.sin(time * 0.45) * 0.16);
    const py = pointer.active ? pointer.y * height : height * (0.52 + Math.cos(time * 0.35) * 0.08);

    const glow = ctx.createRadialGradient(px, py, 10, px, py, Math.max(width, height) * 0.45);
    glow.addColorStop(0, "rgba(226, 155, 101, 0.22)");
    glow.addColorStop(0.45, "rgba(96, 128, 114, 0.10)");
    glow.addColorStop(1, "rgba(23, 19, 16, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    if (perceptionMode === "acoustic") {
      for (let i = 0; i < 5; i++) {
        const phase = (time * 0.38 + i * 0.2) % 1;
        const radius = phase * Math.min(width, height) * 0.58;
        const alpha = (1 - phase) * 0.42;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.strokeStyle = i % 2 === 0
          ? `rgba(232, 174, 122, ${alpha})`
          : `rgba(126, 166, 150, ${alpha * 0.85})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.2;
        rp.alpha -= 0.011;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(248, 212, 170, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#F4C89E";
      ctx.fill();
    } else if (perceptionMode === "tactile") {
      const cols = Math.max(12, Math.floor(width / 46));
      const rows = Math.max(6, Math.floor(height / 46));
      const stepX = width / (cols + 1);
      const stepY = height / (rows + 1);

      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          const x = c * stepX;
          const y = r * stepY;
          const dist = Math.hypot(x - px, y - py);
          const wave = Math.sin(dist * 0.025 - time * 2.6) * 0.5 + 0.5;
          const near = Math.max(0, 1 - dist / 240);
          const radius = 2 + near * 6.5 + wave * 1.4;
          const alpha = 0.16 + near * 0.72;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = near > 0.35
            ? `rgba(235, 168, 114, ${alpha})`
            : `rgba(148, 180, 166, ${alpha * 0.75})`;
          ctx.fill();
        }
      }
    } else {
      const pathY = (xNorm) => {
        const pull = (py - height * 0.5) * Math.sin(xNorm * Math.PI) * 0.75;
        return height * 0.54 + Math.sin(xNorm * Math.PI * 2.2 - time * 0.8) * 34 + pull;
      };

      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const nx = i / 60;
        const x = nx * width;
        const y = pathY(nx);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(226, 155, 101, 0.18)";
      ctx.lineWidth = 42;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.strokeStyle = "rgba(244, 200, 158, 0.75)";
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([6, 12]);
      ctx.strokeStyle = "rgba(130, 168, 152, 0.45)";
      ctx.lineWidth = 1.4;
      [-28, 28].forEach((offset) => {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const nx = i / 60;
          const x = nx * width;
          const y = pathY(nx) + offset;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      ctx.restore();

      particles.forEach((p) => {
        p.t = (p.t + p.speed) % 1;
        const x = p.t * width;
        const y = pathY(p.t) + Math.sin(p.t * 10 + time * 1.6) * (p.offset * 0.45);
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 224, 186, 0.8)";
        ctx.fill();
      });
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* ---------- Friendly Consultation Form (Cloudflare D1 /api/messages) ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[currentLang];
    const name = form.userName.value.trim();
    const contact = form.userContact.value.trim();
    const note = form.userNote.value.trim();
    const sel = form.interest;
    const interestCode = sel.value;
    const interestLabel = sel.options[sel.selectedIndex].textContent;
    const website = form.website ? form.website.value : "";
    const turnstileInput = form.querySelector('input[name="cf-turnstile-response"]');
    const payload = {
      name,
      contact,
      interest: interestCode,
      note,
      lang: currentLang,
      website
    };
    if (turnstileInput && turnstileInput.value) {
      payload.turnstileToken = turnstileInput.value;
    }

    if (!name || !contact) {
      feedback.style.color = "#A96034";
      feedback.textContent = dict.formError;
      return;
    }

    feedback.style.color = "var(--ink-muted)";
    feedback.textContent = dict.formSending;
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (res.status === 403) {
        feedback.style.color = "#A96034";
        feedback.textContent = dict.formVerifyError;
        return;
      }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Request failed");
      }

      feedback.style.color = "var(--sage)";
      feedback.textContent = dict.formSuccess
        .replace("{name}", name)
        .replace("{interest}", interestLabel)
        .replace("{contact}", contact);
      form.reset();
      if (window.turnstile && typeof window.turnstile.reset === "function") {
        window.turnstile.reset();
      }
    } catch (_) {
      feedback.style.color = "#A96034";
      feedback.textContent = dict.formNetworkError;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
