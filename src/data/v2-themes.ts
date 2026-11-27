// 由 scripts/sync-upstream-themes.mjs 自动生成，请勿手工改动结构
import type { Theme } from './themes'
import type { ThemePage } from './pages'

export const v2Themes: Theme[] = [
  {
    "id": "arcade",
    "name": "Arcade",
    "zh": "街机",
    "genre": "playful",
    "band": "深",
    "displayStyle": "像素体",
    "hue": "高彩",
    "displayFace": "Silkscreen and Bungee",
    "bodyFace": "Chivo",
    "accentName": "电光品红",
    "note": "深蓝底配电光品红与荧光青，复古街机面板与像素级硬边。",
    "posture": "full-palette",
    "material": "aubergine CRT ground, lilac-white ink, Bungee capitals split in RGB over Chivo, Silkscreen figures, hard offset shadows, ember and acid signals",
    "pictured": "Marquee Hero, Stage hero",
    "keywords": [
      "game",
      "indie",
      "game studio",
      "launch party",
      "demo night",
      "hackathon",
      "festival",
      "meetup",
      "retro",
      "pixel",
      "arcade",
      "nostalgia",
      "synth",
      "lo-fi",
      "toy",
      "zine",
      "club night",
      "loud"
    ],
    "photo": "tint accent",
    "fontLink": "https://fonts.googleapis.com/css2?family=Bungee&family=Chivo:wght@400;700;900&family=Silkscreen:wght@700&display=swap",
    "isBespoke": false
  },
  {
    "id": "blueprint",
    "name": "Blueprint",
    "zh": "蓝图",
    "genre": "modern-minimal",
    "band": "中",
    "displayStyle": "几何无衬线",
    "hue": "中性",
    "displayFace": "Chakra Petch",
    "bodyFace": "IBM Plex Sans",
    "accentName": "工程白",
    "note": "普鲁士蓝晒图纸张配亮白线框与等宽坐标，建筑制图仪感。",
    "posture": "drenched",
    "material": "prussian-blue sheet, white line ink, Chakra Petch capitals over IBM Plex Sans with mono measurements, square double keylines and dimension strings, photographs printed as cyanotypes, the white line as the only signal",
    "pictured": "Bento Grid, Poster hero",
    "keywords": [
      "architecture",
      "architect",
      "engineering",
      "construction",
      "structural",
      "interiors",
      "planning",
      "surveying",
      "cad",
      "drafting",
      "fabrication",
      "prefab",
      "developer",
      "technical",
      "spec",
      "permit",
      "renovation",
      "build",
      "drawings",
      "architecture studio",
      "timber"
    ],
    "photo": "duotone paper-3 ink con=30 exp=-10",
    "fontLink": "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@500&display=swap",
    "isBespoke": false
  },
  {
    "id": "broadside",
    "name": "Broadside",
    "zh": "大报",
    "genre": "editorial",
    "band": "浅",
    "displayStyle": "压缩展示体",
    "hue": "暖",
    "displayFace": "Six Caps",
    "bodyFace": "Archivo Narrow",
    "accentName": "朱红",
    "note": "旧新闻纸配超宽黑体与朱红版心线，大字号街头招贴气势。",
    "posture": "committed",
    "material": "grained buff stock, near-black ink, Six Caps and Bevan wood capitals over Archivo Narrow, ink rules at one point or five, one vermilion",
    "pictured": "Marquee Hero, Settled hero",
    "keywords": [
      "auction",
      "sale",
      "market",
      "fair",
      "event",
      "one night",
      "announcement",
      "town",
      "notice",
      "poster",
      "bill",
      "lots",
      "machinery",
      "tools",
      "festival",
      "fete",
      "hammer",
      "date",
      "venue",
      "tickets"
    ],
    "photo": "duotone ink paper con=20",
    "fontLink": "https://fonts.googleapis.com/css2?family=Six+Caps&family=Bevan&family=Archivo+Narrow:wght@400;500;600&display=swap",
    "isBespoke": false
  },
  {
    "id": "console",
    "name": "Console",
    "zh": "控制台",
    "genre": "modern-minimal",
    "band": "深",
    "displayStyle": "怪诞无衬线",
    "hue": "高彩",
    "displayFace": "Host Grotesk",
    "bodyFace": "var(--font-display)",
    "accentName": "信号琥珀",
    "note": "硬件面板深灰、物理拨杆圆角与信号琥珀，机架式仪器质感。",
    "posture": "restrained",
    "material": "graphite ground in three lightness steps, pale ink, hairline panels cut from one surface, Host Grotesk 500 for reading, Atkinson Hyperlegible Mono for what was measured, amber for a person and cool blue for an instrument",
    "pictured": "Audit Trail, Stage hero",
    "keywords": [
      "lab",
      "laboratory",
      "protocol",
      "experiment",
      "notebook",
      "science",
      "research",
      "observability",
      "monitoring",
      "version control",
      "audit",
      "compliance",
      "instruments",
      "data",
      "devtools",
      "engineering",
      "telemetry",
      "record",
      "operations",
      "dark",
      "developer"
    ],
    "photo": "duotone paper-3 ink",
    "fontLink": "https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&family=Atkinson+Hyperlegible+Mono:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "darkroom",
    "name": "Darkroom",
    "zh": "暗房",
    "genre": "atmospheric",
    "band": "深",
    "displayStyle": "压缩展示体",
    "hue": "高彩",
    "displayFace": "Sofia Sans Extra Condensed",
    "bodyFace": "Barlow",
    "accentName": "安全灯红",
    "note": "银盐暗房纯黑与安全灯深红，高对比摄影冲印室气氛。",
    "posture": "restrained",
    "material": "warm print-black ground, a fine light grain, fibre-white ink, hairline Sofia Sans Extra Condensed capitals over Barlow, zero radius, black-and-white photographs printed deeper than the ground, one amber safelight",
    "pictured": "Photographic, Poster hero",
    "keywords": [
      "photographer",
      "photography",
      "film",
      "analogue",
      "darkroom",
      "prints",
      "portfolio",
      "exhibition",
      "gallery",
      "edition",
      "commission",
      "cinematographer",
      "negative",
      "archive",
      "monochrome",
      "lab",
      "moody",
      "black and white",
      "night",
      "print shop",
      "travel",
      "places",
      "landscape",
      "portrait",
      "photo studio"
    ],
    "photo": "mono high=-20 shad=-12",
    "fontLink": "https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@200;400&family=Barlow:wght@300;400&display=swap",
    "isBespoke": false
  },
  {
    "id": "dose",
    "name": "Dose",
    "zh": "剂量",
    "genre": "modern-minimal",
    "band": "浅",
    "displayStyle": "怪诞无衬线",
    "hue": "高彩",
    "displayFace": "Schibsted Grotesk",
    "bodyFace": "Instrument Sans",
    "accentName": "医疗钴蓝",
    "note": "纯白医疗纸面配清晰分组胶囊与温和钴蓝，家庭健康档案秩序。",
    "posture": "committed",
    "material": "warm morning paper with a fibre grain and window light, translucent tinted plastic, green-black ink, Schibsted Grotesk over Instrument Sans with DM Mono pharmacy labels, moulded controls, one pharmacy green",
    "pictured": "Care Register, Organiser hero",
    "keywords": [
      "health",
      "medication",
      "pharmacy",
      "care",
      "carer",
      "family",
      "reminders",
      "schedule",
      "app",
      "mobile",
      "medicine",
      "patients",
      "clinic",
      "prescription",
      "tracking",
      "calm",
      "trust",
      "routine",
      "elderly",
      "parents"
    ],
    "photo": "natural sat=-15 con=-6",
    "fontLink": "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@700&family=Instrument+Sans:wght@400;500&family=DM+Mono:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "dusk",
    "name": "Dusk",
    "zh": "暮色",
    "genre": "modern-minimal",
    "band": "深",
    "displayStyle": "怪诞无衬线",
    "hue": "冷",
    "displayFace": "Wix Madefor Display",
    "bodyFace": "Wix Madefor Text",
    "accentName": "长春花紫",
    "note": "暮色地平线实景接石板灰底，烟熏玻璃承载产品，长春花紫与杏黄双信号。",
    "posture": "committed",
    "material": "a real landscape at the turn of the light behind the hero, slate below it, the product in smoked glass with a lit top edge, Wix Madefor Display at a quiet weight over Wix Madefor Text, bone wells for light surfaces, one periwinkle signal and one apricot",
    "pictured": "Narrative Workflow, Stage hero",
    "keywords": [
      "treasury",
      "banking",
      "fintech",
      "payments",
      "reconciliation",
      "ledger",
      "accounting",
      "close",
      "month end",
      "audit",
      "balance",
      "cash management",
      "payouts",
      "settlement",
      "compliance",
      "controller",
      "bookkeeping",
      "finance team",
      "invoicing",
      "payroll",
      "overnight",
      "automation"
    ],
    "photo": "natural con=4 vib=6",
    "fontLink": "https://fonts.googleapis.com/css2?family=Wix+Madefor+Display:wght@400;500;600&family=Wix+Madefor+Text:wght@400;500;600&display=swap",
    "isBespoke": false
  },
  {
    "id": "formwork",
    "name": "Formwork",
    "zh": "模板",
    "genre": "editorial",
    "band": "中",
    "displayStyle": "压缩展示体",
    "hue": "暖",
    "displayFace": "Oswald",
    "bodyFace": "Archivo",
    "accentName": "安全橙",
    "note": "清水混凝土灰配粗黑结构线与安全橙，施工与工业制造台账。",
    "posture": "restrained",
    "material": "warm grey concrete paper with a speck grain, near-black ink, Oswald capitals over Archivo, square cast edges and hard shadows, hard black-and-white photographs of poured concrete, one safety orange signal",
    "pictured": "Site Board, Poster hero",
    "keywords": [
      "construction",
      "concrete",
      "skatepark",
      "contractor",
      "civil",
      "landscape",
      "foundry",
      "industrial",
      "fabrication",
      "workshop",
      "engineering",
      "cast",
      "welded",
      "builders",
      "hardware",
      "tools",
      "site",
      "heavy"
    ],
    "photo": "natural sat=-100 con=35 exp=8",
    "fontLink": "https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Archivo:wght@400;500&family=Archivo+Narrow:wght@500&display=swap",
    "isBespoke": false
  },
  {
    "id": "furrow",
    "name": "Furrow",
    "zh": "犁沟",
    "genre": "modern-minimal",
    "band": "浅",
    "displayStyle": "怪诞无衬线",
    "hue": "暖",
    "displayFace": "Red Hat Display",
    "bodyFace": "Red Hat Text",
    "accentName": "田野绿",
    "note": "农田土壤与米白账本，手写笔记式的自然衬线与植物绿信号。",
    "posture": "committed",
    "material": "warm manila paper, near-black ink in rules, a generated survey map in sienna contours and slate water, Red Hat Display 600 over Red Hat Text with Red Hat Mono figures, moulded 6px keys, a waterproof notebook card, one tangerine signal and a grass green for what is in date",
    "pictured": "Field Record, Map hero",
    "keywords": [
      "farm",
      "agriculture",
      "land",
      "field",
      "livestock",
      "sheep",
      "cattle",
      "crop",
      "records",
      "compliance",
      "inspection",
      "fleet",
      "field service",
      "rural",
      "contractor",
      "hectares",
      "yard",
      "outdoors",
      "seasonal",
      "working",
      "units"
    ],
    "photo": "natural con=8 sat=-6",
    "fontLink": "https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600&family=Red+Hat+Text:wght@400;500&family=Red+Hat+Mono:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "halftone",
    "name": "Halftone",
    "zh": "网点",
    "genre": "playful",
    "band": "浅",
    "displayStyle": "粗衬线",
    "hue": "暖",
    "displayFace": "Ultra",
    "bodyFace": "Chivo",
    "accentName": "洋红网点",
    "note": "漫画铜版纸网点肌理配高饱和洋红，波普平面视觉节奏。",
    "posture": "committed",
    "material": "butter-cream stock, brown-black ink, Ultra over Chivo, three-pixel ink rules and square wells, one vermilion printed solid and through a dot screen, photographs in full colour",
    "pictured": "Back of the Can, Settled hero",
    "keywords": [
      "drinks",
      "soda",
      "food brand",
      "print shop",
      "zine",
      "magazine",
      "record label",
      "packaging",
      "campaign",
      "label",
      "bottle",
      "can",
      "screen print",
      "bold",
      "one colour",
      "retail",
      "craft",
      "loud",
      "fruit",
      "snack"
    ],
    "photo": "natural vib=25 sat=10 con=6",
    "fontLink": "https://fonts.googleapis.com/css2?family=Ultra&family=Chivo:wght@400;500;700&display=swap",
    "isBespoke": false
  },
  {
    "id": "hedgerow",
    "name": "Hedgerow",
    "zh": "树篱",
    "genre": "editorial",
    "band": "深",
    "displayStyle": "高对比衬线",
    "hue": "高彩",
    "displayFace": "Prata",
    "bodyFace": "Manrope",
    "accentName": "植物铜绿",
    "note": "英国乡野树篱墨绿纸面与烫金铜色，蒸馏酒厂标贴雅致感。",
    "posture": "drenched",
    "material": "deep leaf-green paper, cream ink, Prata heads over Manrope, low-key photographs in true colour, square flat surfaces with pill controls, one chartreuse signal with a moss strength for cream",
    "pictured": "Field Guide, Poster hero",
    "keywords": [
      "distillery",
      "gin",
      "brewery",
      "forager",
      "botanicals",
      "nature reserve",
      "walking",
      "trail",
      "seeds",
      "plants",
      "nursery",
      "hedge",
      "countryside",
      "field guide",
      "provenance",
      "harvest",
      "batch",
      "seasonal",
      "map",
      "miles"
    ],
    "photo": "natural sat=-10 con=8 exp=-8",
    "fontLink": "https://fonts.googleapis.com/css2?family=Prata&family=Manrope:wght@400;500;700&display=swap",
    "isBespoke": false
  },
  {
    "id": "ink",
    "name": "Ink",
    "zh": "墨水",
    "genre": "editorial",
    "band": "浅",
    "displayStyle": "怪诞无衬线",
    "hue": "高彩",
    "displayFace": "Epilogue",
    "bodyFace": "var(--font-display)",
    "accentName": "朱砂印泥",
    "note": "宣纸米白与浓墨书法衬线，一方朱砂红印鉴点睛。",
    "posture": "restrained",
    "material": "white paper, a black with no hue, Epilogue 700 over Epilogue 400, hairline rules and state pills, one teal that means in",
    "pictured": "Catalogue, Settled hero",
    "keywords": [
      "library",
      "lending",
      "community",
      "civic",
      "notice board",
      "catalogue",
      "rota",
      "volunteer",
      "non-profit",
      "neighbourhood",
      "borrow",
      "tools",
      "repair",
      "membership",
      "events",
      "local",
      "competent",
      "monochrome"
    ],
    "photo": "muted",
    "fontLink": "https://fonts.googleapis.com/css2?family=Epilogue:wght@400;600;700&family=IBM+Plex+Mono:wght@400&display=swap",
    "isBespoke": false
  },
  {
    "id": "kiln",
    "name": "Kiln",
    "zh": "窑火",
    "genre": "atmospheric",
    "band": "深",
    "displayStyle": "高对比衬线",
    "hue": "暖",
    "displayFace": "Boska",
    "bodyFace": "Geist",
    "accentName": "釉青",
    "note": "陶土暖胚纸配柴烧釉青与泥褐，手作器物工作室器皿质感。",
    "posture": "full-palette",
    "material": "near-black ground, cream ink, Boska over Geist, smoked wells, photographs lit by the work, a heat ramp that marks temperature, one ember signal",
    "pictured": "Workbench, Stage hero",
    "keywords": [
      "kiln",
      "ceramics",
      "pottery",
      "firing",
      "glaze",
      "heat",
      "temperature",
      "ceramics studio",
      "craft",
      "sensor",
      "monitor",
      "hardware",
      "iot",
      "warmth",
      "dark",
      "glow",
      "schedule",
      "workshop"
    ],
    "photo": "warm sepia=50 sat=-12 con=8 exp=-6",
    "fontLink": "https://fonts.googleapis.com/css2?family=Geist:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "loom",
    "name": "Loom",
    "zh": "织机",
    "genre": "editorial",
    "band": "浅",
    "displayStyle": "罗马衬线",
    "hue": "冷",
    "displayFace": "Libre Caslon Display",
    "bodyFace": "Hanken Grotesk",
    "accentName": "靛蓝纬线",
    "note": "亚麻本色经纬底纹配植物靛蓝，纺织品样本册的纤维秩序。",
    "posture": "committed",
    "material": "ecru paper with sand steps, warm near-black ink, Libre Caslon Display heads and prices over Hanken Grotesk, thin rules and one ink rule, cloth photographed close in window light, one deep indigo",
    "pictured": "Narrative Workflow, Poster hero",
    "keywords": [
      "weaving",
      "textile",
      "linen",
      "wool",
      "weaving studio",
      "cloth",
      "craft",
      "atelier",
      "handmade",
      "natural",
      "indigo",
      "fabric",
      "by the metre",
      "workshop",
      "maker",
      "slow",
      "commission",
      "interiors",
      "samples"
    ],
    "photo": "natural sat=-12 con=-4",
    "fontLink": "https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Hanken+Grotesk:wght@400;500&family=DM+Mono:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "overprint",
    "name": "Overprint",
    "zh": "叠印",
    "genre": "playful",
    "band": "浅",
    "displayStyle": "重磅无衬线",
    "hue": "冷",
    "displayFace": "Anybody",
    "bodyFace": "Archivo",
    "accentName": "荧光粉青",
    "note": "叠印胶片透明叠层与高彩度专色撞色，实验印刷海报气质。",
    "posture": "full-palette",
    "material": "grey newsprint stock, near-black ink, wide heavy Anybody capitals over Archivo, flat square fills, a teal pass and an orange pass that print moss where they cross, photographs pulled through one pass",
    "pictured": "Marquee Hero, Poster hero",
    "keywords": [
      "venue",
      "gigs",
      "live music",
      "festival",
      "music",
      "label",
      "print studio",
      "bar",
      "club",
      "poster",
      "tickets",
      "events",
      "nightlife",
      "two-colour",
      "screenprint",
      "punk",
      "zine",
      "loud",
      "listings",
      "door"
    ],
    "photo": "mono con=30",
    "fontLink": "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@100..150,900&family=Archivo:wght@400;600&family=Archivo+Narrow:wght@600&display=swap",
    "isBespoke": false
  },
  {
    "id": "pasteup",
    "name": "Paste-up",
    "zh": "拼贴",
    "genre": "playful",
    "band": "中",
    "displayStyle": "压缩展示体",
    "hue": "高彩",
    "displayFace": "League Gothic",
    "bodyFace": "Newsreader",
    "accentName": "荧光黄胶",
    "note": "独立杂志剪贴拼版与粗糙纸边、胶带黄高光，朋克 Zine 生命力。",
    "posture": "committed",
    "material": "kraft board, a fibre wash, near-black toner, League Gothic capitals over a Newsreader galley, white copy paper on paper lifts, hard ink offsets, one sheet of fluorescent yellow",
    "pictured": "Bento Grid, Stage hero",
    "keywords": [
      "zine",
      "fair",
      "market",
      "festival",
      "print fair",
      "book fair",
      "exhibitors",
      "punk",
      "diy",
      "collective",
      "gig",
      "poster",
      "workshop",
      "night market",
      "flea",
      "indie",
      "community",
      "launch",
      "loud",
      "photocopy",
      "flyer"
    ],
    "photo": "mono con=45",
    "fontLink": "https://fonts.googleapis.com/css2?family=League+Gothic&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap",
    "isBespoke": false
  },
  {
    "id": "piste",
    "name": "Piste",
    "zh": "雪道",
    "genre": "playful",
    "band": "浅",
    "displayStyle": "压缩展示体",
    "hue": "冷",
    "displayFace": "Barlow Condensed",
    "bodyFace": "Barlow",
    "accentName": "救援橙",
    "note": "高海拔雪地亮白配冷灰等高线与救援橙，高山运动路书感。",
    "posture": "committed",
    "material": "snow-white paper, cold near-black ink, Barlow Condensed 800 caps over Barlow, square edges on 2px ink rules, one cobalt for signal and field",
    "pictured": "Morning Report, Poster hero",
    "keywords": [
      "ski",
      "mountain",
      "resort",
      "snow",
      "winter",
      "outdoor",
      "sport",
      "trail",
      "lift",
      "race",
      "alpine",
      "tickets",
      "season pass",
      "conditions",
      "weather",
      "club",
      "active",
      "bold"
    ],
    "photo": "natural con=10 vib=15",
    "fontLink": "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Barlow:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "refract",
    "name": "Refract",
    "zh": "折射",
    "genre": "atmospheric",
    "band": "浅",
    "displayStyle": "怪诞无衬线",
    "hue": "冷",
    "displayFace": "Funnel Display",
    "bodyFace": "Funnel Sans",
    "accentName": "泳池水蓝",
    "note": "阳光穿透水波的清澈浅蓝与池壁瓷砖格线，露天泳池夏日光感。",
    "posture": "restrained",
    "material": "sunlit white plaster with real light falling across it, water caustics or prism dispersion rendered live, deep pool-blue ink, Funnel Display at a light weight over Funnel Sans, clear surfaces that cast tinted shadows, one water signal",
    "pictured": "Timetable-led, Stage hero",
    "keywords": [
      "pool",
      "lido",
      "swim",
      "spa",
      "hotel",
      "resort",
      "water",
      "skincare",
      "sunscreen",
      "eyewear",
      "glass",
      "optics",
      "light",
      "daylight",
      "architecture",
      "interiors",
      "studio",
      "wellness",
      "bathhouse",
      "summer",
      "clean",
      "calm",
      "product launch",
      "hardware"
    ],
    "photo": "natural con=3 exp=4",
    "fontLink": "https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300;400;500&family=Funnel+Sans:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "ribbon",
    "name": "Ribbon",
    "zh": "丝带",
    "genre": "atmospheric",
    "band": "浅",
    "displayStyle": "怪诞无衬线",
    "hue": "高彩",
    "displayFace": "Instrument Sans",
    "bodyFace": "Figtree",
    "accentName": "夜空薰衣草",
    "note": "柔雾深紫夜色配 Instrument Sans 直立标题，助眠声景舒缓秩序。",
    "posture": "committed",
    "material": "warm off-white or blue-black night, Instrument Sans at a quiet weight over Figtree, machined parts lit from above, the hour drawn as light on a generated canvas, one signal",
    "pictured": "Night Notes, Stage hero, in the two-in-the-morning colourway",
    "keywords": [
      "sleep",
      "sound",
      "soundscape",
      "audio",
      "night",
      "rest",
      "calm",
      "wellness",
      "meditation",
      "white noise",
      "ambient",
      "listen",
      "headphones",
      "wind down",
      "bedtime",
      "quiet",
      "breathing",
      "app",
      "subscription"
    ],
    "photo": "muted sepia=14",
    "fontLink": "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=Figtree:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap",
    "isBespoke": false
  },
  {
    "id": "rim",
    "name": "Rim",
    "zh": "轮缘",
    "genre": "modern-minimal",
    "band": "深",
    "displayStyle": "怪诞无衬线",
    "hue": "暖",
    "displayFace": "Switzer",
    "bodyFace": "var(--font-display)",
    "accentName": "碳纤维红",
    "note": "钛灰哑光金属配碳纤维细格与刹车卡钳红，精密机械工业感。",
    "posture": "committed",
    "material": "warm black paper, warm off-white ink, Switzer 500 with Geist Mono for every measurement, square hairline surfaces, the earth photographed straight down, an orange signal and a sky-blue second",
    "pictured": "Map / Diagram, Ledge hero",
    "keywords": [
      "space",
      "satellite",
      "earth observation",
      "orbit",
      "imagery",
      "ground station",
      "telemetry",
      "hardware",
      "schedule",
      "utc",
      "infrastructure",
      "mission",
      "sensor",
      "monitoring",
      "instrument",
      "night",
      "dark",
      "measured"
    ],
    "photo": "natural sat=-20 con=10",
    "fontLink": "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&display=swap",
    "isBespoke": false
  },
  {
    "id": "solstice",
    "name": "Solstice",
    "zh": "至日",
    "genre": "editorial",
    "band": "浅",
    "displayStyle": "高对比衬线",
    "hue": "暖",
    "displayFace": "Yeseva One",
    "bodyFace": "Archivo",
    "accentName": "日晷金",
    "note": "太阳历暖沙金配深褐石刻线与天文数字，节气年历仪式感。",
    "posture": "restrained",
    "material": "cream paper, warm brown ink, Yeseva One over Archivo and Archivo Narrow, gold hairlines and hard paper shadows, photographs in low warm light, one vermilion signal",
    "pictured": "Midsummer, Stage hero",
    "keywords": [
      "farm",
      "orchard",
      "cider",
      "perry",
      "winery",
      "harvest",
      "seasonal",
      "food",
      "almanac",
      "produce",
      "vineyard",
      "calendar",
      "market",
      "craft drink",
      "label",
      "bottle",
      "rural",
      "slow",
      "sun",
      "midsummer"
    ],
    "photo": "warm high=-12",
    "fontLink": "https://fonts.googleapis.com/css2?family=Yeseva+One&family=Archivo:wght@400;500&family=Archivo+Narrow:wght@600&display=swap",
    "isBespoke": false
  },
  {
    "id": "spore",
    "name": "Spore",
    "zh": "孢子",
    "genre": "atmospheric",
    "band": "深",
    "displayStyle": "罗马衬线",
    "hue": "暖",
    "displayFace": "Young Serif",
    "bodyFace": "Instrument Sans",
    "accentName": "菌丝青",
    "note": "森林腐殖深褐配微光菌丝青，自然博物与真菌实验观察录。",
    "posture": "committed",
    "material": "coffee-ground black with a warm grain, parchment ink, Young Serif over Instrument Sans, soft pills and grained wells, photographs lit by lamps and candles, one oyster pink",
    "pictured": "Photographic, Stage hero",
    "keywords": [
      "grower",
      "mushroom",
      "fungi",
      "farm",
      "food",
      "producer",
      "fermentation",
      "wine",
      "natural wine",
      "wine bar",
      "bottle shop",
      "cellar",
      "preserves",
      "dark",
      "culture",
      "night market",
      "harvest",
      "subscription",
      "small batch"
    ],
    "photo": "warm con=6 exp=-4",
    "fontLink": "https://fonts.googleapis.com/css2?family=Young+Serif&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap",
    "isBespoke": false
  },
  {
    "id": "squeeze",
    "name": "Squeeze",
    "zh": "鲜榨",
    "genre": "playful",
    "band": "中",
    "displayStyle": "几何无衬线",
    "hue": "暖",
    "displayFace": "Gabarito",
    "bodyFace": "Manrope",
    "accentName": "柑橘橙",
    "note": "鲜艳果蔬海报色块、厚重粗体与饱满大圆角，街头饮品活力感。",
    "posture": "drenched",
    "material": "forest-green paper with real chroma, warm white ink, Gabarito 800 heads and figures over Manrope, soft rounded tiles a step lighter or deeper, fruit photographed bright and close, juicy peach controls",
    "pictured": "Bento Grid, Stage hero",
    "keywords": [
      "fruit",
      "food box",
      "grocer",
      "market",
      "delivery",
      "weekly",
      "seasonal",
      "farm shop",
      "subscription",
      "produce",
      "veg box",
      "cheerful",
      "family",
      "treats",
      "stall",
      "orchard",
      "local",
      "fresh"
    ],
    "photo": "natural vib=12 con=4",
    "fontLink": "https://fonts.googleapis.com/css2?family=Gabarito:wght@800&family=Manrope:wght@500;700&display=swap",
    "isBespoke": false
  },
  {
    "id": "sticker",
    "name": "Sticker",
    "zh": "贴纸",
    "genre": "playful",
    "band": "浅",
    "displayStyle": "重磅展示体",
    "hue": "高彩",
    "displayFace": "Bowlby One SC",
    "bodyFace": "Sofia Sans",
    "accentName": "贴纸蓝",
    "note": "纯白背纸配彩色贴纸描边与圆润手写感，轻快社区互动工具。",
    "posture": "full-palette",
    "material": "warm off-white paper, warm black ink, Bowlby One SC over Sofia Sans, white die-cut borders on hard offset shadows, hot pink, lime and ink fills set with type",
    "pictured": "Bento Grid, Stage hero",
    "keywords": [
      "stickers",
      "print",
      "merch",
      "shop",
      "maker",
      "creator",
      "diy",
      "craft",
      "vinyl",
      "packaging",
      "labels",
      "small business",
      "ecommerce",
      "fun",
      "loud",
      "pink",
      "cut",
      "ship",
      "order"
    ],
    "photo": "natural vib=15 con=5",
    "fontLink": "https://fonts.googleapis.com/css2?family=Bowlby+One+SC&family=Sofia+Sans:wght@400;600;700&display=swap",
    "isBespoke": false
  },
  {
    "id": "terrazzo",
    "name": "Terrazzo",
    "zh": "水磨石",
    "genre": "modern-minimal",
    "band": "浅",
    "displayStyle": "几何无衬线",
    "hue": "暖",
    "displayFace": "Syne",
    "bodyFace": "Onest",
    "accentName": "赭石碎彩",
    "note": "暖石材底面嵌入矿物碎彩与几何衬线，建筑空间选材目录。",
    "posture": "restrained",
    "material": "off-white paper, white card surfaces ruled in ink over a hard offset, wide Syne heads over Onest, JetBrains Mono for codes and millimetres, surfaces photographed flat-on in true colour, rust the one signal",
    "pictured": "Sample Drawer, Ledge hero",
    "keywords": [
      "materials",
      "library",
      "architects",
      "samples",
      "catalogue",
      "surfaces",
      "stone",
      "timber",
      "terrazzo",
      "ceramic",
      "tile",
      "interiors",
      "interiors studio",
      "showroom",
      "specification",
      "swatches",
      "supplier",
      "drawer",
      "photography",
      "tactile"
    ],
    "photo": "natural con=4",
    "fontLink": "https://fonts.googleapis.com/css2?family=Syne:wght@700&family=Onest:wght@400;500&family=JetBrains+Mono:wght@500&display=swap",
    "isBespoke": false
  },
  {
    "id": "ultraviolet",
    "name": "Ultraviolet",
    "zh": "紫外",
    "genre": "modern-minimal",
    "band": "浅",
    "displayStyle": "几何无衬线",
    "hue": "冷",
    "displayFace": "Outfit",
    "bodyFace": "Onest",
    "accentName": "紫外霓虹",
    "note": "深邃黑夜底配高纯度紫外光束与等宽参数，合成器与音视频工具。",
    "posture": "committed",
    "material": "lavender paper or a violet-black night, Outfit set lowercase over Onest, hairline pills, one saturated violet in two strengths, photographs pulled into the violet",
    "pictured": "Workbench, Stage hero, in the night colourway",
    "keywords": [
      "music",
      "audio",
      "stems",
      "remix",
      "dj",
      "producer",
      "player",
      "streaming",
      "tempo",
      "playlist",
      "creator",
      "app",
      "consumer",
      "lowercase",
      "violet",
      "sound",
      "beats",
      "recording studio"
    ],
    "photo": "tint accent con=10",
    "fontLink": "https://fonts.googleapis.com/css2?family=Outfit:wght@300;500&family=Onest:wght@400&display=swap",
    "isBespoke": false
  },
  {
    "id": "vantage",
    "name": "Vantage",
    "zh": "制高点",
    "genre": "modern-minimal",
    "band": "深",
    "displayStyle": "怪诞无衬线",
    "hue": "高彩",
    "displayFace": "Geologica",
    "bodyFace": "Geologica",
    "accentName": "测绘黄",
    "note": "深空灰与测绘标线黄、激光点云坐标，工程勘测与三维扫描仪。",
    "posture": "restrained",
    "material": "blue-black ground, a live point cloud of the real thing as the hero's light, a sweep that lights it, pale steel ink, Geologica with sharpened corners at a light weight, hairline frames with corner ticks, one lime signal for what was found",
    "pictured": "Feature Ledger, Stage hero",
    "keywords": [
      "lidar",
      "scan",
      "survey",
      "mapping",
      "3d",
      "spatial",
      "point cloud",
      "robotics",
      "autonomy",
      "drone",
      "construction",
      "digital twin",
      "geospatial",
      "measurement",
      "sensor",
      "inspection",
      "engineering",
      "heritage",
      "digitisation",
      "infrastructure",
      "reality capture",
      "terrain"
    ],
    "photo": "muted con=6 sat=-20",
    "fontLink": "https://fonts.googleapis.com/css2?family=Geologica:wght,CRSV,SHRP@200..500,0,0..100&display=swap",
    "isBespoke": false
  },
  {
    "id": "vellum",
    "name": "Vellum",
    "zh": "牛皮纸",
    "genre": "editorial",
    "band": "浅",
    "displayStyle": "哥特黑体",
    "hue": "冷",
    "displayFace": "Grenze Gotisch",
    "bodyFace": "Hanken Grotesk",
    "accentName": "松烟墨青",
    "note": "半透明硫酸牛皮纸暖灰配古籍细衬线，档案馆文献阅览室。",
    "posture": "committed",
    "material": "parchment paper, a long tan fibre wash on bands, umber ink, Grenze Gotisch heads over Hanken Grotesk with Grenze roman for statements, hairline and double rules, one ultramarine pigment",
    "pictured": "Trade Ledger, Poster hero",
    "keywords": [
      "roastery",
      "coffee",
      "bakery",
      "wine",
      "cellar",
      "apothecary",
      "bookshop",
      "press",
      "letterpress",
      "guild",
      "heritage",
      "artisan",
      "manuscript",
      "parchment",
      "edition",
      "tasting",
      "vintage",
      "craft",
      "old world",
      "slow"
    ],
    "photo": "warm con=6",
    "fontLink": "https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@600&family=Grenze:wght@400&family=Hanken+Grotesk:wght@400;500;600&display=swap",
    "isBespoke": false
  },
  {
    "id": "wayfind",
    "name": "Wayfind",
    "zh": "导视",
    "genre": "modern-minimal",
    "band": "浅",
    "displayStyle": "等宽体",
    "hue": "冷",
    "displayFace": "Chivo Mono",
    "bodyFace": "var(--font-display)",
    "accentName": "机场黄",
    "note": "交通枢纽导视系统高对比黑黄牌与无衬线箭头，清晰公共空间识别。",
    "posture": "committed",
    "material": "cool grey paper, blue-black ink, Chivo Mono throughout, square 2px ink borders, ink plates, cobalt for what is live, amber for figures on ink",
    "pictured": "Station Sequence, Stage hero",
    "keywords": [
      "transit",
      "metro",
      "rail",
      "station",
      "wayfinding",
      "departures",
      "timetable",
      "live",
      "map",
      "commute",
      "city",
      "platform",
      "signage",
      "logistics",
      "status",
      "operations",
      "schedule",
      "mobility",
      "travel",
      "trip",
      "journey",
      "itinerary",
      "booking",
      "flights",
      "airport"
    ],
    "photo": "natural sat=-12 con=10",
    "fontLink": "https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@400;500;800&display=swap",
    "isBespoke": false
  },
  {
    "id": "werkstatt",
    "name": "Werkstatt",
    "zh": "工坊台",
    "genre": "playful",
    "band": "中",
    "displayStyle": "几何无衬线",
    "hue": "冷",
    "displayFace": "Jost",
    "bodyFace": "Karla",
    "accentName": "包豪斯红",
    "note": "包豪斯工业原色（红/黄/蓝配暖灰纸）与硬朗机械几何排版。",
    "posture": "full-palette",
    "material": "warm putty ground with a lighter well, near-black ink, Jost 700 capitals and numerals over Karla, square 2px and 3px ink rules that box cells, flat ultramarine, vermilion and yellow primaries",
    "pictured": "Catalogue, Settled hero",
    "keywords": [
      "school",
      "programme",
      "workshop",
      "maker",
      "course",
      "bootcamp",
      "academy",
      "apply",
      "admissions",
      "tuition",
      "timetable",
      "bauhaus",
      "craft",
      "design education",
      "design school",
      "residency",
      "cohort",
      "prospectus"
    ],
    "photo": "mono",
    "fontLink": "https://fonts.googleapis.com/css2?family=Jost:wght@700&family=Karla:wght@400;600&display=swap",
    "isBespoke": false
  }
]

export const v2ThemePages: ThemePage[] = [
  {
    "theme": "arcade",
    "macroNo": 0,
    "macro": "Marquee Hero, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a game / indie / game studio page, Arcade",
    "brand": "Arcade · 街机",
    "discipline": "互动游戏发行",
    "title": "Arcade（街机）材质样本",
    "standfirst": "深蓝底配电光品红与荧光青，复古街机面板与像素级硬边。",
    "body": [
      "A late-night cabinet: an aubergine ground under a CRT screen, Bungee capitals split in RGB over Chivo, Silkscreen figures, hard offset shadows, two loud inks that take turns like two players. Photographs come through the screen, tinted in the lead. It is loud through colour, lettering, light and press physics, never drawn props; not a neon synthwave poster, not a pixel-art game page.",
      "文案语气（Voice）：Coin-op plain, said over the noise: the night, the hour, the door price, the machines. Short lines, verbs first, no nostalgia."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: full-palette"
      },
      {
        "k": "展示字体",
        "v": "Silkscreen and Bungee",
        "d": "像素体 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=14%)",
        "d": "色相角 H=312°"
      },
      {
        "k": "摄影处理",
        "v": "tint accent",
        "d": "官方实景示例：Marquee Hero, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Figures as a score line: the prompt's real numbers in Silkscreen at `--text-display-s` and up, ember and acid alternating, parted by `--rule-bar` verticals across the twelve columns."
      },
      {
        "t": "材质用法 02",
        "d": "Two-player comparison: two wells side by side, one keyed ember and one acid (a top bar and the figure ink), rows matched across them for two audiences or two choices; the inks are the players, nothing is drawn."
      },
      {
        "t": "材质用法 03",
        "d": "A timetable or price list as a menu: Rows of Silkscreen times or prices against Chivo 900 titles on hairlines, one cursor row lit ember."
      },
      {
        "t": "材质用法 04",
        "d": "Statement and working control: one Bungee line at display size on the ember field; or the press surface as a stepper with a running total in Silkscreen at display size."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never magenta and cyan as the pair, never a starfield; the screen is the texture."
      },
      {
        "q": "禁忌 2",
        "a": "Never a soft shadow, a phosphor glow or a gradient on a button."
      },
      {
        "q": "禁忌 3",
        "a": "Never a drawn sprite, joystick, controller or pixel character; the night is photographed."
      },
      {
        "q": "禁忌 4",
        "a": "Never a page of tinted photographs back to back: an ember picture beside an ember picture is one orange wall."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "blueprint",
    "macroNo": 0,
    "macro": "Bento Grid, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a architecture / architect / engineering page, Blueprint",
    "brand": "Blueprint · 蓝图",
    "discipline": "建筑工程工具",
    "title": "Blueprint（蓝图）材质样本",
    "standfirst": "普鲁士蓝晒图纸张配亮白线框与等宽坐标，建筑制图仪感。",
    "body": [
      "A drafting sheet as a material: Prussian-blue paper, a white line for ink, Chakra Petch drafted capitals over IBM Plex Sans, mono measurements with their units, keylines instead of cards, and photographs printed as cyanotypes, the sheet's blue in the shadows and its white in the light. It reads technical because everything is a line, a dimension or a print on one ground and the line is the only signal. It is not a dark product page with a blue gradient, not a neon wireframe.",
      "文案语气（Voice）：Specification voice: the building type, the stage, the year, the format, a unit on every figure; nothing a drawing note could not carry."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: drenched"
      },
      {
        "k": "展示字体",
        "v": "Chakra Petch",
        "d": "几何无衬线 · weight 600"
      },
      {
        "k": "纸色明度",
        "v": "中纸 (L=35%)",
        "d": "色相角 H=256°"
      },
      {
        "k": "摄影处理",
        "v": "duotone paper-3 ink con=30 exp=-10",
        "d": "官方实景示例：Bento Grid, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Figures as dimensions: the prompt's one number in Chakra Petch at display size, set on a dimension string that spans ten or twelve columns between its two real ends (a first year and now, a smallest and largest span), the ends in mono."
      },
      {
        "t": "材质用法 02",
        "d": "Tables as drawing registers: a stage schedule, a deliverables list or a price list as a keylined table, stage numbers in mono in their own column, the row title one weight heavier, a `--rule-heavy` line under the head row; on `--color-paper-2` it reads as the register sheet of a set."
      },
      {
        "t": "材质用法 03",
        "d": "Forms as a title block: fields set as cells of a keylined block, each label at the cell's top left, the cells sized by what they hold, the submit in the ink fill at the block's foot."
      },
      {
        "t": "材质用法 04",
        "d": "Comparisons and steps as elevations: two options side by side as columns parted by one heavy line, or stages as a run along one long dimension string with a tick at each stage, each stage a numeral, a title and a line."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a filled card, a blur or a lifted panel; the sheet has lines, not layers."
      },
      {
        "q": "禁忌 2",
        "a": "Never a second colour on the cyanotype, in type or in a photograph; the red pencil belongs to the brownline sheet."
      },
      {
        "q": "禁忌 3",
        "a": "Never a building, frame or section drawn to stand in for a project, and never a dimension string with an invented value; a drawing is real project data or it is absent."
      },
      {
        "q": "禁忌 4",
        "a": "Never the grid as wallpaper behind prose, and never a lowercase h1 or h2."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "broadside",
    "macroNo": 0,
    "macro": "Marquee Hero, Settled hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a auction / sale / market page, Broadside",
    "brand": "Broadside · 大报",
    "discipline": "公民倡议与出版",
    "title": "Broadside（大报）材质样本",
    "standfirst": "旧新闻纸配超宽黑体与朱红版心线，大字号街头招贴气势。",
    "body": [
      "A printer's bill: grained buff stock, near-black ink, Six Caps fitted to the measure over Bevan, Archivo Narrow small print, rules at one point or five, one vermilion. It is loud because the capitals are tall and the rules heavy, never because anything is drawn; photographs print plainly in the ink, like the plate on a sale bill. Not a western pastiche, nor a soft cream editorial page.",
      "文案语气（Voice）：A sale bill read aloud: the date, the place, the lot and the hour, each said once. Shouted in capitals, explained in the small print, in the words of the trade it sells to."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Six Caps",
        "d": "压缩展示体 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=92%)",
        "d": "色相角 H=88°"
      },
      {
        "k": "摄影处理",
        "v": "duotone ink paper con=20",
        "d": "官方实景示例：Marquee Hero, Settled hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A timetable as a bill: each day a column under a five-point rule, its name fitted in Six Caps to the column, the hour in Bevan, the small print under a 1pt rule; columns parted by a five-point vertical rule."
      },
      {
        "t": "材质用法 02",
        "d": "A count or a date fitted to the full measure in Six Caps, the one vermilion line of its screen, its small print beneath."
      },
      {
        "t": "材质用法 03",
        "d": "Particulars as rows: a Bevan label on the left, the fact in Archivo Narrow 600 on the right, hair rules between, a five-point rule over the first; a fact not yet known prints as a muted fill, never invented."
      },
      {
        "t": "材质用法 04",
        "d": "A form on the vermilion band: buff fields with an ink keyline, the ink block as its action, the head in Bevan."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a ragged big line; a Six Caps line that does not fill its measure is fitted or cut."
      },
      {
        "q": "禁忌 2",
        "a": "Never a fourth face outside code: the case is Six Caps, Bevan and the narrow."
      },
      {
        "q": "禁忌 3",
        "a": "Never a rounded corner; frames, controls and photographs are square."
      },
      {
        "q": "禁忌 4",
        "a": "Never a second colour, in type or in a picture; photographs print in the ink."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "console",
    "macroNo": 0,
    "macro": "Audit Trail, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a lab / laboratory / protocol page, Console",
    "brand": "Console · 控制台",
    "discipline": "硬件与系统监控",
    "title": "Console（控制台）材质样本",
    "standfirst": "硬件面板深灰、物理拨杆圆角与信号琥珀，机架式仪器质感。",
    "body": [
      "An instrument kept by careful people: a graphite ground stepped in three lightnesses, hairline panels cut from one surface, Host Grotesk for what a person reads, Atkinson Hyperlegible Mono for what an instrument measured, amber for a person and cool blue for an instrument. The ground is neutral so both meanings sit on it at equal weight, and nothing glows. It is not a neon terminal, a glass dashboard or a science-fiction control room.",
      "文案语气（Voice）：A lab notebook kept by a careful person: the value, its unit, the time, who signed. A number without a unit or a time is nothing."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Host Grotesk",
        "d": "怪诞无衬线 · weight 500"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=17%)",
        "d": "色相角 H=250°"
      },
      {
        "k": "摄影处理",
        "v": "duotone paper-3 ink",
        "d": "官方实景示例：Audit Trail, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Diffs: a comparison set as two versions in one panel, a gutter of plus and minus in ok and bad, the changed rows on the soft tints, the reason in the person's words beside them."
      },
      {
        "t": "材质用法 02",
        "d": "Readings: a single value at display size in the measured face, the struck value it replaced above it, and who, when and why beneath in amber, cool and ink; a statement made of a record."
      },
      {
        "t": "材质用法 03",
        "d": "Trails: rows as an audit trail on a 1px `--color-rule-2` spine, each entry a version, a person in amber, a time in cool, a reason in ink; a timetable or changelog reads the same way."
      },
      {
        "t": "材质用法 04",
        "d": "Panels: a bento or a comparison cut from one surface with 1px seams, one panel the lead, each panel holding the product at full fidelity rather than a picture of it."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never swap the meanings; an amber reading or a cool deviation is the theme lying."
      },
      {
        "q": "禁忌 2",
        "a": "Never a floating card with a shadow under it."
      },
      {
        "q": "禁忌 3",
        "a": "Never a third signal or a photograph in colour."
      },
      {
        "q": "禁忌 4",
        "a": "Never mono on a label, a head or a button; mono is what an instrument wrote."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "darkroom",
    "macroNo": 0,
    "macro": "Photographic, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a photographer / photography / film page, Darkroom",
    "brand": "Darkroom · 暗房",
    "discipline": "胶片与摄影工作室",
    "title": "Darkroom（暗房）材质样本",
    "standfirst": "银盐暗房纯黑与安全灯深红，高对比摄影冲印室气氛。",
    "body": [
      "A print room with the lights off: a warm black ground a step lighter than a print's own black, so a photograph sits on it as an object; fibre-white ink; hairline extra-condensed capitals over Barlow; one amber safelight. Photographs are black and white, printed deep and large, and the type carries the rest. It is not a film-strip costume, a moody gradient, flat screen black or a white-matted gallery.",
      "文案语气（Voice）：Lab notes and a collector's sheet: series, plate, place, month, edition, paper. Exact numbers, short lines, no adjectives about light or soul."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "氛围体 (atmospheric)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Sofia Sans Extra Condensed",
        "d": "压缩展示体 · weight 200"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=12.5%)",
        "d": "色相角 H=55°"
      },
      {
        "k": "摄影处理",
        "v": "mono high=-20 shad=-12",
        "d": "官方实景示例：Photographic, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Figures as an edition: the prompt's real numbers (plates, prints of each, the run) in the 200 hairline at 12rem and over on a grained well, vertical hairlines between them, each with a muted Barlow line beneath; the size is the drama, the colour stays ink."
      },
      {
        "t": "材质用法 02",
        "d": "A collector's sheet: Rows under full-width hairlines, the label in muted Barlow on the left and the value in display capitals at title size on the right: series, subject, negative, paper, edition, sizes."
      },
      {
        "t": "材质用法 03",
        "d": "A process as a contact strip: Steps across the twelve columns, each stage a hairline numeral at section size over a short line (exposed, developed, printed, editioned), parted by verticals; nothing drawn."
      },
      {
        "t": "材质用法 04",
        "d": "A choice set as numerals: a working picker of plates or sizes in 1px rule cells, each a display numeral at title size, the chosen one lit by the safelight, beside a plain form on the ground."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never an amber wash, band, glow or amber head; the safelight lights a control or a number, never a section."
      },
      {
        "q": "禁忌 2",
        "a": "Never a sprocket hole, a film strip, a grease-pencil ring or a drawn frame."
      },
      {
        "q": "禁忌 3",
        "a": "Never Sofia Sans Extra Condensed above 400 for a head, and never a figure in anything but the 200."
      },
      {
        "q": "禁忌 4",
        "a": "Never sepia, duotone or a tint on a picture, and never flat screen black under the prints."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "dose",
    "macroNo": 0,
    "macro": "Care Register, Organiser hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a health / medication / pharmacy page, Dose",
    "brand": "Dose · 剂量",
    "discipline": "医疗与健康应用",
    "title": "Dose（剂量）材质样本",
    "standfirst": "纯白医疗纸面配清晰分组胶囊与温和钴蓝，家庭健康档案秩序。",
    "body": [
      "Translucent plastic and daylight: warm morning paper with a fine fibre grain, window light falling across it, bands of soft tinted plastic like a pill organiser, green-black ink, Schibsted Grotesk heads over Instrument Sans, and DM Mono for the time and the dose, set like a pharmacy label. One pharmacy green does every signal. It is trustworthy because it is exact and unhurried, and it lives in a kitchen, not a clinic. It is not a clinical blue portal, not a wellness pastel and not an alarm.",
      "文案语气（Voice）：A pharmacist's plainness, spoken by a family: the name, the dose, the time, who gave it, in the words a son or daughter uses (Mum, your brother). Never a journey, never a warning in red."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Schibsted Grotesk",
        "d": "怪诞无衬线 · weight 700"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=97.6%)",
        "d": "色相角 H=88°"
      },
      {
        "k": "摄影处理",
        "v": "natural sat=-15 con=-6",
        "d": "官方实景示例：Care Register, Organiser hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A sequence as plastic bands: each stage a full-width band in its own tint, the number in Schibsted at display size, two phone screens of the product on it, the minute each happened in DM Mono beside its line."
      },
      {
        "t": "材质用法 02",
        "d": "A record as labels: the photograph beside two pharmacy labels, one stamped given in green, one missed in grey, each stating the dose, time and person."
      },
      {
        "t": "材质用法 03",
        "d": "Statement on the ink band: one plain sentence in Schibsted 700 at `--text-display`, one line in mint beneath it."
      },
      {
        "t": "材质用法 04",
        "d": "A first step in a tray: the form on a sunken plastic tray, choices as plastic keys, the product's screen beside it answering live."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never red or amber for a missed or late state; it is grey."
      },
      {
        "q": "禁忌 2",
        "a": "Never a plastic tint as a signal or a second brand colour; the green does every signal."
      },
      {
        "q": "禁忌 3",
        "a": "Never clinical stock: spilled pills, blister packs in close-up, white coats."
      },
      {
        "q": "禁忌 4",
        "a": "Never glossy toy plastic: tints stay pale, light is daylight, no gradients beyond the glint and the shade."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "dusk",
    "macroNo": 0,
    "macro": "Narrative Workflow, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a treasury / banking / fintech page, Dusk",
    "brand": "Dusk · 暮色",
    "discipline": "财务与对账软件",
    "title": "Dusk（暮色）材质样本",
    "standfirst": "暮色地平线实景接石板灰底，烟熏玻璃承载产品，长春花紫与杏黄双信号。",
    "body": [
      "Money software at the calm end of the day: a real photograph of land at dusk behind the hero, the head set dark on its palest part, the product beside it in smoked glass. Below, the page turns to slate and light surfaces are bone wells. It reads as expensive and unhurried, never a neon trading screen or a dashboard of tiles.",
      "文案语气（Voice）：Calm and exact: what ran, when, what is left."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Wix Madefor Display",
        "d": "怪诞无衬线 · weight 500"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=17.5%)",
        "d": "色相角 H=268°"
      },
      {
        "k": "摄影处理",
        "v": "natural con=4 vib=6",
        "d": "官方实景示例：Narrative Workflow, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A run as an account list: accounts with a round initial, line counts in muted, a status word with its icon, balances right-aligned with muted cents; the open item closes the list as an apricot strip with its action."
      },
      {
        "t": "材质用法 02",
        "d": "A tour as a list beside one pane: four jobs in a ruled list, the chosen one marked by a periwinkle dot and opened to one line, one glass pane beside it that changes with it."
      },
      {
        "t": "材质用法 03",
        "d": "A month as a strip of nights: one slim rounded bar a day in periwinkle, its height the work done, a flagged day marked by an apricot dot above its bar, the open day in apricot, days still to come hatched; a ruled tally of four figures under it."
      },
      {
        "t": "材质用法 04",
        "d": "A hand-off in a well: the note or message the product sends, set as the real card on bone."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a drawn or generated sky, and never text on the busy part of a photograph."
      },
      {
        "q": "禁忌 2",
        "a": "Never a gradient button, a third signal colour or a red debit."
      },
      {
        "q": "禁忌 3",
        "a": "Never a grid of stat tiles; figures live in rows, lists and one ruled tally."
      },
      {
        "q": "禁忌 4",
        "a": "Never glass on glass, never a glow behind glass, never glass without its lit edge."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "formwork",
    "macroNo": 0,
    "macro": "Site Board, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a construction / concrete / skatepark page, Formwork",
    "brand": "Formwork · 模板",
    "discipline": "工业制造与土木",
    "title": "Formwork（模板）材质样本",
    "standfirst": "清水混凝土灰配粗黑结构线与安全橙，施工与工业制造台账。",
    "body": [
      "A site-office voice: warm grey concrete for paper, near-black ink, Oswald 700 capitals over Archivo, square cast edges, hard shadows and one safety orange. It feels heavy and exact because the surface is poured, every edge is straight and the photographs show the concrete itself in black and white, so the orange is the only colour on the page. It is not a black-and-yellow hazard page and not a glossy architecture portfolio.",
      "文案语气（Voice）：A foreman's plain talk: what was poured, where, for whom and when it opens. Short lines, every figure with its unit."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Oswald",
        "d": "压缩展示体 · weight 700"
      },
      {
        "k": "纸色明度",
        "v": "中纸 (L=74%)",
        "d": "色相角 H=80°"
      },
      {
        "k": "摄影处理",
        "v": "natural sat=-100 con=35 exp=8",
        "d": "官方实景示例：Site Board, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A figure cast as a plate: the prompt's one real count in Oswald at 14 to 20rem on a plate with the hard shadow, its unit and what it counts in Archivo beside it."
      },
      {
        "t": "材质用法 02",
        "d": "Steps as a pour sequence: three or four stages across the twelve columns under a `--rule-bar`, each an Oswald numeral at `--text-display-s`, a one-word stage and one plain line, verticals in `--color-paper-3` between."
      },
      {
        "t": "材质用法 03",
        "d": "Comparison as two plates: two audiences or two jobs side by side, each a plate with its rows on hairlines; orange only on the one action."
      },
      {
        "t": "材质用法 04",
        "d": "Statement on the ink band: one line of Oswald capitals at display size in `--color-plate-ink` on `--color-ink`, grain screened."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a rounded corner, a blurred shadow or a second accent; the hard shadow and the orange are the material."
      },
      {
        "q": "禁忌 2",
        "a": "Never draw the concrete (board seams, tie holes, cracks, a hazard stripe); photograph it."
      },
      {
        "q": "禁忌 3",
        "a": "Never a colour photograph beside the orange; pictures print in black and white."
      },
      {
        "q": "禁忌 4",
        "a": "Never Oswald in lowercase or at a light weight; it is 700 capitals."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "furrow",
    "macroNo": 0,
    "macro": "Field Record, Map hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a farm / agriculture / land page, Furrow",
    "brand": "Furrow · 犁沟",
    "discipline": "农业记录与农场",
    "title": "Furrow（犁沟）材质样本",
    "standfirst": "农田土壤与米白账本，手写笔记式的自然衬线与植物绿信号。",
    "body": [
      "A working records voice drawn on the land itself: warm manila paper, near-black ink, and the place the work happens generated as a survey map (contours, hedges, walls, water, the holding edged in tangerine like a title plan) with the records pinned where they happened. Entries open as waterproof notebook pages; the rest is ruled lists, figures with their units and moulded keys. Tangerine is ear tag and baler twine; green is what is in date. It is not a pastoral lifestyle page, not a glossy dashboard and not a sat-nav.",
      "文案语气（Voice）：Plain and unit-bearing: 3.6 ha, 10 ml, 28 days, a pound sign on a price. Never a number without its unit, never a pastoral adjective."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Red Hat Display",
        "d": "怪诞无衬线 · weight 600"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=96%)",
        "d": "色相角 H=85°"
      },
      {
        "k": "摄影处理",
        "v": "natural con=8 sat=-6",
        "d": "官方实景示例：Field Record, Map hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "The day on the map: entries pinned where they happened, one open as a notebook card."
      },
      {
        "t": "材质用法 02",
        "d": "The book as an index: a ruled table on the white sheet, a segmented filter of the logs above, chips for in date and in withdrawal."
      },
      {
        "t": "材质用法 03",
        "d": "One day by the hour: logs as rows against the hours, each entry a pin with its tag."
      },
      {
        "t": "材质用法 04",
        "d": "The bill over the land: the price as ruled lines on the tangerine field, a contour fragment with a hedge, a gate and one pin behind it."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never tangerine as type; it is a fill with ink on it."
      },
      {
        "q": "禁忌 2",
        "a": "Never a map tile, a satellite photograph or a pin-drop icon; the land is a generated survey."
      },
      {
        "q": "禁忌 3",
        "a": "Never grain or creases outside the map."
      },
      {
        "q": "禁忌 4",
        "a": "Never mono on a label, a chip or a head."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "halftone",
    "macroNo": 0,
    "macro": "Back of the Can, Settled hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a drinks / soda / food brand page, Halftone",
    "brand": "Halftone · 网点",
    "discipline": "视觉刊物与漫画展",
    "title": "Halftone（网点）材质样本",
    "standfirst": "漫画铜版纸网点肌理配高饱和洋红，波普平面视觉节奏。",
    "body": [
      "A loud one-colour print voice: butter-cream stock, brown-black ink, a fat Ultra slab for heads, Chivo for everything else, 3px ink rules and one vermilion that prints solid on controls and as a dot screen on a band or a well. Photographs are the only full colour, close and bright like a label's product shot. It feels screen-printed because there is one ink and its dots fade from solid to nothing, not because anything is drawn. It is not a comic-book pop-art page and not a pastel snack brand.",
      "文案语气（Voice）：The label: the fruit, the calories, the size of the can, the price of the box. Blunt, sweet and specific; never a lifestyle."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Ultra",
        "d": "粗衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=96.2%)",
        "d": "色相角 H=94°"
      },
      {
        "k": "摄影处理",
        "v": "natural vib=25 sat=10 con=6",
        "d": "官方实景示例：Back of the Can, Settled hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A figure as a poster: one real number (the calories, the size, the price) in Ultra at 240px and over, solid spot on the cream, its unit and its one line in Ultra ink at section size beside it."
      },
      {
        "t": "材质用法 02",
        "d": "The label as a panel: a 3px ink rule over full-width rows, the name in Chivo 700, the value in Ultra at item size, hairlines between, the way a can's back reads; never shrunk into a box."
      },
      {
        "t": "材质用法 03",
        "d": "The order on the spot: a spot band with a cream knockout head, a stepper and its running total in Ultra, the screen fading in from one edge behind the empty side."
      },
      {
        "t": "材质用法 04",
        "d": "A statement knocked out: one blunt sentence in Ultra at display size, cream out of the ink or the spot, nothing else on the field but its links."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a second ink; one spot does dots, buttons and fields, and a blue link on the cream is a different printer."
      },
      {
        "q": "禁忌 2",
        "a": "Never a gradient that is not dots; a fade is a screen from solid to nothing."
      },
      {
        "q": "禁忌 3",
        "a": "Never dots under or across type or a photograph."
      },
      {
        "q": "禁忌 4",
        "a": "Never a synthesised bold Ultra, a soft shadow or a rounded well."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "hedgerow",
    "macroNo": 0,
    "macro": "Field Guide, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a distillery / gin / brewery page, Hedgerow",
    "brand": "Hedgerow · 树篱",
    "discipline": "精酿蒸馏酒厂",
    "title": "Hedgerow（树篱）材质样本",
    "standfirst": "英国乡野树篱墨绿纸面与烫金铜色，蒸馏酒厂标贴雅致感。",
    "body": [
      "A dark page that reads as green, not night: a deep leaf-green ground, cream ink, Prata's sharp high-contrast names over a quiet Manrope, plants photographed close in shade, and one chartreuse that marks the controls and the few lines the page draws. It feels botanical, exact and fresh, like a field guide opened on a bench. It is not black luxury with a gold accent, and not a rustic kraft-paper page.",
      "文案语气（Voice）：A field guide's: the plant and where it grows, then how far and when, only where the prompt knows; never invent a distance or a month. Provenance as a sentence, never a badge."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: drenched"
      },
      {
        "k": "展示字体",
        "v": "Prata",
        "d": "高对比衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=24%)",
        "d": "色相角 H=158°"
      },
      {
        "k": "摄影处理",
        "v": "natural sat=-10 con=8 exp=-8",
        "d": "官方实景示例：Field Guide, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Index as a field guide: Rows with the common name in Prata at `--text-2xl` or larger, the Latin name in the label style, then one line, under the chartreuse rule; the plants carry a section with no picture."
      },
      {
        "t": "材质用法 02",
        "d": "Figures as a bottle label: the batch, the count, the price, the distance in Prata at `--text-display-s` and up, parted by `--color-rule` verticals on a `--color-paper-2` band; one figure in chartreuse."
      },
      {
        "t": "材质用法 03",
        "d": "Statement in cream: one Prata sentence at display size on the green, or the cream band holding a working control (a quantity and its running total in Prata) with moss rules."
      },
      {
        "t": "材质用法 04",
        "d": "Table as a still log: batch, date bottled, count and price as ruled rows, numerals tabular, the current row's rule chartreuse."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a second accent; sold out is muted, not red."
      },
      {
        "q": "禁忌 2",
        "a": "Never a black or blue-black ground; the dark is leaf green, or plum on `sloe`."
      },
      {
        "q": "禁忌 3",
        "a": "Never a bright, high-key photograph: a berry on white or a sunny meadow reads as a hole in the green."
      },
      {
        "q": "禁忌 4",
        "a": "Never chartreuse running text, a chartreuse band, or chartreuse on cream."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "ink",
    "macroNo": 0,
    "macro": "Catalogue, Settled hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a library / lending / community page, Ink",
    "brand": "Ink · 墨水",
    "discipline": "文献与文化出版",
    "title": "Ink（墨水）材质样本",
    "standfirst": "宣纸米白与浓墨书法衬线，一方朱砂红印鉴点睛。",
    "body": [
      "A notice printed in plain black: white paper, a black with no hue, Epilogue at 700 for the head and 400 for everything you read, hairline rules, and one teal that means in or open. Its photographs show the things on the shelves, in daylight with the colour turned down. It feels competent, local and kind, the way a well-run community desk does. It is not a cold corporate monochrome and not a warm cream editorial page.",
      "文案语气（Voice）：The desk volunteer's: what is in, when it is back, who is on Saturday. Short, kind, exact, never institutional."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Epilogue",
        "d": "怪诞无衬线 · weight 700"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=99.5%)",
        "d": "色相角 H=100°"
      },
      {
        "k": "摄影处理",
        "v": "muted",
        "d": "官方实景示例：Catalogue, Settled hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "The shelf as a ruled list: every thing a row under the ink rule, its name at 600, one line on what it is, its state pill at the row's end, a filter field that narrows the rows as you type."
      },
      {
        "t": "材质用法 02",
        "d": "Steps as a notice: how it works as three or four numbered stages across the columns, each numeral in Epilogue 700 at display size over a hairline, the stage that means in carrying the pale teal pill."
      },
      {
        "t": "材质用法 03",
        "d": "A timetable of opening days: the next dates as rows, the hours in each, the next one inked; the dates come from the clock, never typed in."
      },
      {
        "t": "材质用法 04",
        "d": "Figures in plain black: a count, a fee and the hours set large in Epilogue 700 on a `--color-paper-2` well, the one that means open in teal."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a second colour: teal means in, and out is an outline, never red."
      },
      {
        "q": "禁忌 2",
        "a": "Never a warm black. The ink has no hue, and the page says so: `waive 22 · ink and greys at zero chroma · a notice board is printed in plain black`."
      },
      {
        "q": "禁忌 3",
        "a": "Never a teal field or teal running text; teal is a state, not a surface."
      },
      {
        "q": "禁忌 4",
        "a": "Never a resting shadow; the paper stays flat."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "kiln",
    "macroNo": 0,
    "macro": "Workbench, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a kiln / ceramics / pottery page, Kiln",
    "brand": "Kiln · 窑火",
    "discipline": "陶瓷与手作器物",
    "title": "Kiln（窑火）材质样本",
    "standfirst": "陶土暖胚纸配柴烧釉青与泥褐，手作器物工作室器皿质感。",
    "body": [
      "A dark workshop with the kiln door open a crack: a near-black ground, cream ink, Boska's cut high-contrast serif over a plain Geist, and heat only where something is hot. The photographs carry the fire; a ramp from ash through oxblood, ember and amber to white heat colours a temperature as it climbs. Warm in one place, cold everywhere else. It is not a dark luxury page with an orange button, and not a glowing gradient poster.",
      "文案语气（Voice）：Calm and physical, in a potter's words: the cone, the degrees, the hour, the load. Name the firing, never the feeling."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "氛围体 (atmospheric)",
        "d": "姿态 posture: full-palette"
      },
      {
        "k": "展示字体",
        "v": "Boska",
        "d": "高对比衬线 · weight 500"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=13%)",
        "d": "色相角 H=40°"
      },
      {
        "k": "摄影处理",
        "v": "warm sepia=50 sat=-12 con=8 exp=-6",
        "d": "官方实景示例：Workbench, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A firing schedule as rows: each segment's rate and target in Boska figures, keyed by a short bar of the ramp step its target reaches."
      },
      {
        "t": "材质用法 02",
        "d": "A reading or a warning set as a statement: Boska at `--text-display` across ten columns, cream on the ground, the hour and the kiln beside it in Geist; nothing else on the screen."
      },
      {
        "t": "材质用法 03",
        "d": "A log as a full-width table: date, firing and cone in Geist, the peak in Boska keyed to its ramp step, a sparkline of the whole curve per row in `--color-ink-2`."
      },
      {
        "t": "材质用法 04",
        "d": "A price or a temperature as one figure on a smoked band, the action beside it."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never the ramp as a fill: no heat gradient behind text, on the ground, in a slot or across a band."
      },
      {
        "q": "禁忌 2",
        "a": "Never orange type; the ember is a fill, and every letter stays cream."
      },
      {
        "q": "禁忌 3",
        "a": "Never a brown or warm-lit ground; it stays near-black so the heat has somewhere to rise from."
      },
      {
        "q": "禁忌 4",
        "a": "Never a bright, flat-lit photograph or a pot on white seamless."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "loom",
    "macroNo": 0,
    "macro": "Narrative Workflow, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a weaving / textile / linen page, Loom",
    "brand": "Loom · 织机",
    "discipline": "纺织与材料品牌",
    "title": "Loom（织机）材质样本",
    "standfirst": "亚麻本色经纬底纹配植物靛蓝，纺织品样本册的纤维秩序。",
    "body": [
      "A weaving studio speaking quietly: ecru paper, Caslon cut for display with a book's calm over a plain Hanken Grotesk, thin rules, and one deep indigo, the colour of dyed yarn, that arrives as a band or a button and never as a wash. The cloth is photographed close in window light; nothing is drawn to stand in for it. It reads crafted because the page is ruled like a pattern book. It is not a cream-and-terracotta craft page and not a linen photograph behind everything.",
      "文案语气（Voice）：The weaver speaking plainly at the loom: the fibre, the metre, the weeks, the room the cloth is for. Prices and times said once, nothing sold hard."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Libre Caslon Display",
        "d": "罗马衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=95%)",
        "d": "色相角 H=85°"
      },
      {
        "k": "摄影处理",
        "v": "natural sat=-12 con=-4",
        "d": "官方实景示例：Narrative Workflow, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "The specification as ruled rows: fibre, width, weight, lead time and price as a pattern-book sheet, the label on the left in Hanken, the value in Caslon at title size and up, the price row set largest; an ink rule above the first row."
      },
      {
        "t": "材质用法 02",
        "d": "The price as a figure: the price a metre in Caslon at display size beside the sum worked out in rows (metres, rate, total), on a sand well or on the indigo band where the order is placed."
      },
      {
        "t": "材质用法 03",
        "d": "Time as a ruled scale: a lead time drawn as weeks on a hairline scale in DM Mono, the span the cloth is on the loom as a sand bar and the window it lands in as an indigo line; a chart of the prompt's own weeks, never a drawn thread."
      },
      {
        "t": "材质用法 04",
        "d": "A comparison in two columns: linen beside wool, parted by one ink rule, rows aligned."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never indigo as a page wash or a tint on the ecru colourway; it is a band, a line or a fill."
      },
      {
        "q": "禁忌 2",
        "a": "Never a mono label voice; widths and weights earn the mono, the captions do not."
      },
      {
        "q": "禁忌 3",
        "a": "Never a ruler, a warp or a thread pattern drawn on the page; the cloth is photographed and the metre priced in type."
      },
      {
        "q": "禁忌 4",
        "a": "Never a warm accent (rust, clay, terracotta) next to the ecru; sand is a paper, not an accent."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "overprint",
    "macroNo": 0,
    "macro": "Marquee Hero, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a venue / gigs / live music page, Overprint",
    "brand": "Overprint · 叠印",
    "discipline": "平面设计与艺术节",
    "title": "Overprint（叠印）材质样本",
    "standfirst": "叠印胶片透明叠层与高彩度专色撞色，实验印刷海报气质。",
    "body": [
      "A two-colour screenprint on cheap stock: grey newsprint, near-black ink, wide heavy Anybody capitals over a plain Archivo body, and two transparent flat inks, teal and orange, that print a deep moss where they cross. Photographs print hard through one pass, as a bill prints them. All in register, flat and square: the noise is scale and two inks, never effects. It is not a retro poster pastiche, a misregistered print or a neon flyer.",
      "文案语气（Voice）：The bill on the wall: who plays, which night, doors, the price, and whether it has sold out."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: full-palette"
      },
      {
        "k": "展示字体",
        "v": "Anybody",
        "d": "重磅无衬线 · weight 900"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=91.5%)",
        "d": "色相角 H=92°"
      },
      {
        "k": "摄影处理",
        "v": "mono con=30",
        "d": "官方实景示例：Marquee Hero, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Figures as a bill: the prompt's own times, capacity or price set at poster scale in wide Anybody, each figure on its own pass field; two fields cross by a column so the overlap prints moss, and no letter stands in it."
      },
      {
        "t": "材质用法 02",
        "d": "The listing as a ruled table: under the 4px bar, heads in Archivo Narrow, the act in wide capitals at title size, nights and prices in tabular figures; an on-sale cell takes pass 1, a sold-out cell pass 2."
      },
      {
        "t": "材质用法 03",
        "d": "Steps as numbered bills: a process as three or four cells under the bar, each numeral wide and heavy, each cell flooded in one pass, alternating."
      },
      {
        "t": "材质用法 04",
        "d": "A band of ink: the black field with stock type and grain, holding one statement in wide capitals or a form with a pass-1 control."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a third ink; the moss is printed by the overlap, never mixed into a fill, a control or a letter."
      },
      {
        "q": "禁忌 2",
        "a": "Never out of register or set apart: no echo, no offset copy, no recoloured word, no ghosted second head."
      },
      {
        "q": "禁忌 3",
        "a": "Never a photograph in colour, or one printed through both passes."
      },
      {
        "q": "禁忌 4",
        "a": "Never shapes drawn to show the overprint off; the passes print surfaces the page already has."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "pasteup",
    "macroNo": 0,
    "macro": "Bento Grid, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a zine / fair / market page, Paste-up",
    "brand": "Paste-up · 拼贴",
    "discipline": "地下刊物与演出",
    "title": "Paste-up（拼贴）材质样本",
    "standfirst": "独立杂志剪贴拼版与粗糙纸边、胶带黄高光，朋克 Zine 生命力。",
    "body": [
      "A hand-made flyer: kraft board, near-black toner, League Gothic capitals at poster size over a Newsreader galley, white copy paper on real paper shadows, controls on hard ink offsets, one sheet of fluorescent yellow. Photographs come off the copier, black and white, the greys crushed. The paste-up lives in the paper, the tilt and the lift, never in props. It is not a grunge texture pack, a scrapbook of stickers and tape, or a clean modern poster.",
      "文案语气（Voice）：Flyer voice: the date, the door, the price, the table number."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "League Gothic",
        "d": "压缩展示体 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "中纸 (L=73%)",
        "d": "色相角 H=70°"
      },
      {
        "k": "摄影处理",
        "v": "mono con=45",
        "d": "官方实景示例：Bento Grid, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "The facts as a wall of flyers: the prompt's date, count, price and deadline each on its own sheet in League Gothic at poster size, mixed spans and heights, overlapping by a few pixels, two or three tilted, one on the fluorescent; no photograph among them."
      },
      {
        "t": "材质用法 02",
        "d": "A typed sheet: a timetable, a price list or the where-and-when as a ruled table on one copy sheet at a slight tilt, the left column in League Gothic, the rest in Newsreader."
      },
      {
        "t": "材质用法 03",
        "d": "The toner band: one line in League Gothic at `--text-display` or larger, board-coloured on toner, across ten columns."
      },
      {
        "t": "材质用法 04",
        "d": "The form as a sheet: fields on copy paper, square, on a hard offset, beside its head and the deadline set big on the board."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never paste-up props: no tape, stickers, stamps or scrawled notes."
      },
      {
        "q": "禁忌 2",
        "a": "Never a word set apart in a head: no cut-out word, no yellow word, no italic word."
      },
      {
        "q": "禁忌 3",
        "a": "Never a soft shadow on a control; controls sit on a hard ink offset."
      },
      {
        "q": "禁忌 4",
        "a": "Never a grunge overlay, a torn edge or a photograph in colour."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "piste",
    "macroNo": 0,
    "macro": "Morning Report, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a ski / mountain / resort page, Piste",
    "brand": "Piste · 雪道",
    "discipline": "滑雪与户外装备",
    "title": "Piste（雪道）材质样本",
    "standfirst": "高海拔雪地亮白配冷灰等高线与救援橙，高山运动路书感。",
    "body": [
      "A mountain morning in print: snow-white paper, cold near-black ink, Barlow Condensed 800 in capitals for every head and figure, square edges on 2px ink rules, and one cobalt doing all the colour work, from the primary control to a full field. Photographs bring the mountain in, crisp and in full colour, cut square, and the paper is the snow they open onto. It reads bold because the type is loud and the colour one cold blue; it is not a lens-flare resort brochure, a sporty gradient or a rounded app.",
      "文案语气（Voice）：The morning report: the hour, the group, the week booked, called across the snow. Never a slogan about freedom or powder."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Barlow Condensed",
        "d": "压缩展示体 · weight 800"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=98.5%)",
        "d": "色相角 H=260°"
      },
      {
        "k": "摄影处理",
        "v": "natural con=10 vib=15",
        "d": "官方实景示例：Morning Report, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A figure row as a lift board: the prompt's numbers in the condensed face at up to twice `--text-display`, cobalt on snow, under a `--rule-bar` ink rule and parted by hairlines, each with one Barlow line."
      },
      {
        "t": "材质用法 02",
        "d": "Statement on the field: one short line in condensed capitals at display size and beyond, paper on cobalt edge to edge, the line the morning report would shout."
      },
      {
        "t": "材质用法 03",
        "d": "Steps or a timetable: an `<ol>` with each numeral in the condensed face at `--text-display` in cobalt over a 2px ink rule, a capital title and one line; or a ruled table of times and groups with the head rule in ink."
      },
      {
        "t": "材质用法 04",
        "d": "Forms as a ticket desk: square 52px inputs and ink steppers on paper-2, the cobalt primary the only colour on the band."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never lowercase display or a light condensed; Barlow Condensed at 800."
      },
      {
        "q": "禁忌 2",
        "a": "Never a rounded corner, a pill or a soft card."
      },
      {
        "q": "禁忌 3",
        "a": "Never a second accent hue, never cobalt on running text or as a card fill on snow paper."
      },
      {
        "q": "禁忌 4",
        "a": "Never a sky gradient, a sunset grade, or a drawn mountain, snowflake or piste map."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "refract",
    "macroNo": 0,
    "macro": "Timetable-led, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a pool / lido / swim page, Refract",
    "brand": "Refract · 折射",
    "discipline": "露天泳池与水上场馆",
    "title": "Refract（折射）材质样本",
    "standfirst": "阳光穿透水波的清澈浅蓝与池壁瓷砖格线，露天泳池夏日光感。",
    "body": [
      "White plaster in strong sun, with light doing the decorating: a net of water caustics moving across the ground, or a prism throwing a spectrum and its bright cusps over the page. Everything else is quiet: deep pool-blue ink, Funnel Display at a light weight, clear surfaces whose shadows carry a tint of the light that passed through them. It feels like a cool room on a hot afternoon. It is not a rainbow gradient, not frosted glass on a blur, not a blue tech landing page.",
      "文案语气（Voice）：Bright and plain, a little sensory: the temperature, the hour, what the light does."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "氛围体 (atmospheric)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Funnel Display",
        "d": "怪诞无衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=98.2%)",
        "d": "色相角 H=95°"
      },
      {
        "k": "摄影处理",
        "v": "natural con=3 exp=4",
        "d": "官方实景示例：Timetable-led, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Times to book as lanes: when the visitor picks a session, the sessions as long ruled rows, the time in display figures, a status pill at the right edge, the next open row lit by a thin band of the light behind it."
      },
      {
        "t": "材质用法 02",
        "d": "A figure in sun: one number at statement size in Funnel Display 300 with the light falling across the space beside it, its unit and source in one muted line."
      },
      {
        "t": "材质用法 03",
        "d": "The day as light: a strip of hours as slim bars whose height is the light or the demand, the present hour marked by an accent dot, the rest in `--color-shade`."
      },
      {
        "t": "材质用法 04",
        "d": "The product on the table: the product's real screen as a clear panel lying in the light, its cast shadow tinted, one working control that moves the light itself."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a rainbow on type, a gradient button or a spectral border on more than one object."
      },
      {
        "q": "禁忌 2",
        "a": "Never frosted glass or a backdrop blur; clear surfaces stay clear."
      },
      {
        "q": "禁忌 3",
        "a": "Never the light under running text, and never two lit grounds in a row."
      },
      {
        "q": "禁忌 4",
        "a": "Never a grey drop shadow; every shadow carries the light's tint and falls from one sun."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "ribbon",
    "macroNo": 0,
    "macro": "Night Notes, Stage hero, in the two-in-the-morning colourway",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a sleep / sound / soundscape page, Ribbon",
    "brand": "Ribbon · 丝带",
    "discipline": "助眠与冥想应用",
    "title": "Ribbon（丝带）材质样本",
    "standfirst": "柔雾深紫夜色配 Instrument Sans 直立标题，助眠声景舒缓秩序。",
    "body": [
      "The hour before sleep, set quietly: Instrument Sans at 400, upright and tightly set, for every head, Figtree in a soft grey for reading, hairline rules instead of boxes, and the night itself drawn as slow light behind a machined instrument that really sets the levels. The calm comes from light type, slow light and well-made parts. It is not a glossy wellness app and not a sky of stars and moons.",
      "文案语气（Voice）：Calm and specific: the hour, the sound, how loud. Never a promise of perfect sleep."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "氛围体 (atmospheric)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Instrument Sans",
        "d": "怪诞无衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=98.5%)",
        "d": "色相角 H=85°"
      },
      {
        "k": "摄影处理",
        "v": "muted sepia=14",
        "d": "官方实景示例：Night Notes, Stage hero, in the two-in-the-morning colourway"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "The instrument as the hero: the product's controls built as a machined panel that really works, beside a one-line head, over the drawn night."
      },
      {
        "t": "材质用法 02",
        "d": "Rows as a list of levels: each part's name in the display face on hairlines, its line in Figtree, its level as a display figure; the same panel in the app's frame beside it, synced."
      },
      {
        "t": "材质用法 03",
        "d": "Time as a drawn curve: what changes over the night drawn as lines falling together across the width, columns marking the moments, levels in tabular Figtree beneath."
      },
      {
        "t": "材质用法 04",
        "d": "Price under the horizon: the figure in the display face at 8 to 10rem over the same land and lit row, one Figtree line, the lit pill."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never an italic or a heavy head; the display stays upright at 400 and 500."
      },
      {
        "q": "禁忌 2",
        "a": "Never a starfield, a moon, a navy-to-violet gradient or a stock sleeper."
      },
      {
        "q": "禁忌 3",
        "a": "Never a plastic or flat control on the instrument; parts are machined, lit from above, one light."
      },
      {
        "q": "禁忌 4",
        "a": "Never a drawn waveform or equaliser; levels live on faders and lines."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "rim",
    "macroNo": 0,
    "macro": "Map / Diagram, Ledge hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a space / satellite / earth observation page, Rim",
    "brand": "Rim · 轮缘",
    "discipline": "单车与精密机械",
    "title": "Rim（轮缘）材质样本",
    "standfirst": "钛灰哑光金属配碳纤维细格与刹车卡钳红，精密机械工业感。",
    "body": [
      "An instrument at night: warm black paper, warm off-white ink, Switzer at a medium weight for every head, Geist Mono for every number that measures something, square surfaces parted by hairlines, an orange signal and a sky-blue second, and the earth shown the way an instrument sees it, from straight above. It reads as exact because every edge is hard and every time carries its zone. It is not a glowing sci-fi page of starfields and halos, and not a neon dashboard.",
      "文案语气（Voice）：Measured and exact: the site, the pass, the time in UTC, the area in square kilometres. No wonder, no frontier."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Switzer",
        "d": "怪诞无衬线 · weight 500"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=9%)",
        "d": "色相角 H=75°"
      },
      {
        "k": "摄影处理",
        "v": "natural sat=-20 con=10",
        "d": "官方实景示例：Map / Diagram, Ledge hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Measurements as figures: two to four real quantities in Geist Mono at display size across the twelve columns, parted by vertical hairlines, the unit half size in muted: a range, a window, a price."
      },
      {
        "t": "材质用法 02",
        "d": "A diagram of real time: a horizontal UTC axis in hairlines with ticks, the window as a 10px sky-blue band and each event a 1px pin in its signal with its time in mono beside it; a chart of the system, never decoration."
      },
      {
        "t": "材质用法 03",
        "d": "The product built: the order or the queue on a `--color-paper-2` well with corner ticks, fields in mono, the chosen row on `--color-paper-3` with an orange square."
      },
      {
        "t": "材质用法 04",
        "d": "Ruled rows and a form-first close: hairline rows with a Switzer title on the left and the line on the right; a form on paper-2 whose values type in mono."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never anything round: no pill, no avatar circle, no rounded button or frame."
      },
      {
        "q": "禁忌 2",
        "a": "Never a bare time; `09:30` without a zone is the theme lying."
      },
      {
        "q": "禁忌 3",
        "a": "Never bold display; Switzer 500 is the ceiling and the black does the weight."
      },
      {
        "q": "禁忌 4",
        "a": "Never the planet from space, a starfield, a glow or an orbit traced round a globe."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "solstice",
    "macroNo": 0,
    "macro": "Midsummer, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a farm / orchard / cider page, Solstice",
    "brand": "Solstice · 至日",
    "discipline": "天文馆与节气文化",
    "title": "Solstice（至日）材质样本",
    "standfirst": "太阳历暖沙金配深褐石刻线与天文数字，节气年历仪式感。",
    "body": [
      "An almanac's warmth: cream paper, warm brown ink, Yeseva One heads, Archivo for the reading and Archivo Narrow for the small print, gold hairlines doing the ruling, square surfaces on hard paper shadows, photographs taken in low late light, and one vermilion signal. It reads as seasonal and rural through the ink, the gold, a fat serif and the light in its pictures, never through drawings of produce. It is not a farmhouse script page and not a terracotta-on-cream template.",
      "文案语气（Voice）：The almanac: the hour of light, the pressing day, the orchard by name. Never a toast to the good life."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Yeseva One",
        "d": "高对比衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=94%)",
        "d": "色相角 H=80°"
      },
      {
        "k": "摄影处理",
        "v": "warm high=-12",
        "d": "官方实景示例：Midsummer, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "The product built, standing in the light: the bottle cut out at full height with its label set in live type (the name in Yeseva, the kind in vermilion small print, a gold hairline, the run), on a sky that grades from the cream down through dusk into a dark field, a low warm glow behind it."
      },
      {
        "t": "材质用法 02",
        "d": "The label as a ruled list: a paper-2 well inset with a gold hairline, its facts as rows (style, bottle, run, price, release), small-print labels left and Yeseva values right, dotted gold rules between them."
      },
      {
        "t": "材质用法 03",
        "d": "The year on one line: the seasons from blossom to bottle as stops on a hairline across the brown band, the months in gold small print, the stages in cream Yeseva, the present one marked in the sun's colour."
      },
      {
        "t": "材质用法 04",
        "d": "An order that counts: a pill stepper beside the one vermilion button whose label carries the running total, under a statement head at display size on a cream to dusk ground."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a second warm colour; a second orange makes a fruit stand."
      },
      {
        "q": "禁忌 2",
        "a": "Never a neutral ink; a grey-black kills the cream."
      },
      {
        "q": "禁忌 3",
        "a": "Never a rounded card or a soft shadow; a raised well is square, ruled and hard-shadowed."
      },
      {
        "q": "禁忌 4",
        "a": "Never a cold or flat-lit photograph: a blue noon sky or a flash turns the cream sickly."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "spore",
    "macroNo": 0,
    "macro": "Photographic, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a grower / mushroom / fungi page, Spore",
    "brand": "Spore · 孢子",
    "discipline": "生物科研与自然馆",
    "title": "Spore（孢子）材质样本",
    "standfirst": "森林腐殖深褐配微光菌丝青，自然博物与真菌实验观察录。",
    "body": [
      "A cellar at night: coffee-ground black warmed toward brown, a warm grain on its wells, parchment Young Serif over Instrument Sans, soft pills, photographs lit only by lamps and candles, and one oyster-mushroom pink. It feels close and handmade because the warmth sits in the ground, the grain, the figures and one soft colour, never in drawn light. It is not a dark-mode template with a glow, nor a wellness label.",
      "文案语气（Voice）：A maker's log: the name, the day, the hour, the vintage, the price. No wellness, no mystique, no \"curated\"."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "氛围体 (atmospheric)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Young Serif",
        "d": "罗马衬线 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=15%)",
        "d": "色相角 H=60°"
      },
      {
        "k": "摄影处理",
        "v": "warm con=6 exp=-4",
        "d": "官方实景示例：Photographic, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "One figure as the section: a count or a price in Young Serif at two to four times `--text-display` on a grained well, its plain label beneath, beside two or three hairline rows that say what the number means."
      },
      {
        "t": "材质用法 02",
        "d": "The week as a timetable: Rows of day names in Young Serif at `--text-title`, the hours beside them, closed days dropped to muted, tonight's row lifted to paper-3 with its pink chip; a head block on columns 1 to 4 beside them."
      },
      {
        "t": "材质用法 03",
        "d": "A list or price list: ruled rows with the name in Young Serif, the second name in italic, the price flush right in pink; set three or five columns deep and it reads as the shelf."
      },
      {
        "t": "材质用法 04",
        "d": "A grained band that holds a form: paper-3 with the speck grain, the price large in pink beside square fields and the pink pill; or a statement in Young Serif at `--text-display` across ten columns."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a second hue; a green for \"in stock\" makes a garden centre."
      },
      {
        "q": "禁忌 2",
        "a": "Never drawn light as the mood (a beam, a pool, a glow behind a head); the light lives in the photographs."
      },
      {
        "q": "禁忌 3",
        "a": "Never a neutral or blue-black ground; every dark step tints toward hue 60."
      },
      {
        "q": "禁忌 4",
        "a": "Never pink running text or a pink outline; pink is a fill, a price or the focus."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "squeeze",
    "macroNo": 0,
    "macro": "Bento Grid, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a fruit / food box / grocer page, Squeeze",
    "brand": "Squeeze · 鲜榨",
    "discipline": "鲜榨饮品与快消",
    "title": "Squeeze（鲜榨）材质样本",
    "standfirst": "鲜艳果蔬海报色块、厚重粗体与饱满大圆角，街头饮品活力感。",
    "body": [
      "A market stall in colour: a forest-green ground with real chroma, warm white ink, Gabarito's round, heavy heads and figures over a sturdy Manrope, soft tiles a step lighter or deeper, fruit photographed bright and close, juicy peach controls and one warm-white card. It is cheerful because the green is the whole surface and the fruit is the colour on it; a price or a day set huge in Gabarito is as much the material as a crate of fruit. It is not a neutral grocery template with a green button, and not an organic label in serif and kraft.",
      "文案语气（Voice）：The stall-holder's, out loud on a Thursday morning: the fruit, the day it comes, what ripe feels like in the hand. Short, warm sentences with the price said plainly; never gourmet, never a wellness pitch."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: drenched"
      },
      {
        "k": "展示字体",
        "v": "Gabarito",
        "d": "几何无衬线 · weight 800"
      },
      {
        "k": "纸色明度",
        "v": "中纸 (L=41%)",
        "d": "色相角 H=154°"
      },
      {
        "k": "摄影处理",
        "v": "natural vib=12 con=4",
        "d": "官方实景示例：Bento Grid, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A price, a size or a day set as one figure at statement size: Gabarito 800 in ink straight on the green, its unit at full weight, the head and one line beside it on the remaining columns. The green and the figure carry the screen alone."
      },
      {
        "t": "材质用法 02",
        "d": "A timetable of real dates as tiles or full-width rows: each date big in Gabarito, the weekday in the label style, the chosen one sunk to `--color-paper-3` and ringed in peach; a stall's chalkboard that works as a control."
      },
      {
        "t": "材质用法 03",
        "d": "A promise set as a statement on the deeper green band, Gabarito at display size across ten columns, one action under it."
      },
      {
        "t": "材质用法 04",
        "d": "Questions or plain terms as rows: Gabarito titles on the left, Manrope answers on the right, hair rules in `--color-rule` between."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a neutral ground. White is for the one card; grey does not exist. The page is green."
      },
      {
        "q": "禁忌 2",
        "a": "Never a dull or greyed green; the ground keeps its chroma, or it turns to army surplus."
      },
      {
        "q": "禁忌 3",
        "a": "Never a weight under 500, a serif, or a mono figure: numbers are Gabarito."
      },
      {
        "q": "禁忌 4",
        "a": "Never a hairline border; a 1px rule lives only between list rows."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "sticker",
    "macroNo": 0,
    "macro": "Bento Grid, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a stickers / print / merch page, Sticker",
    "brand": "Sticker · 贴纸",
    "discipline": "社区工具与贴纸包",
    "title": "Sticker（贴纸）材质样本",
    "standfirst": "纯白背纸配彩色贴纸描边与圆润手写感，轻快社区互动工具。",
    "body": [
      "A print shop's material: a warm off-white sheet, warm black ink, Bowlby One SC capitals over Sofia Sans, hot pink and lime fills, every raised surface edged in a thick white die-cut on a hard offset shadow. It feels loud and handmade because the depth is printed and the colours are fills, never tints. It is not a soft pastel shop with blurred shadows, and not a cartoon toy page.",
      "文案语气（Voice）：Cheerful and exact: the price, the quantity, the size, the ship day. It sounds like the person at the cutter."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: full-palette"
      },
      {
        "k": "展示字体",
        "v": "Bowlby One SC",
        "d": "重磅展示体 · weight 400"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=95.7%)",
        "d": "色相角 H=82°"
      },
      {
        "k": "摄影处理",
        "v": "natural vib=15 con=5",
        "d": "官方实景示例：Bento Grid, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Facts as die-cut fills: a Bento whose tiles are pink, lime, ink and white fills, each one fact in Bowlby with one Sofia line, edged white on the hard shadow and tilted a degree or two in alternate directions; the lead tile carries the lone figure."
      },
      {
        "t": "材质用法 02",
        "d": "Steps as stuck-down cards: three or four `<ol>` cards in a row, the numeral in Bowlby on a lime disc, the cards tilted against each other and overlapping the dashed rule they sit on."
      },
      {
        "t": "材质用法 03",
        "d": "A working control on the lime field: a stepper, a running total in Bowlby and a bar that fills toward a threshold the prompt gave, on a white die-cut card beside a dashed price ladder."
      },
      {
        "t": "材质用法 04",
        "d": "A statement in Bowlby on the ink band, ten columns wide, with one pink or lime tag stuck across its corner carrying the fact it argues."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a soft blurred drop under a raised surface; the shadow is a hard offset or there is no shadow."
      },
      {
        "q": "禁忌 2",
        "a": "Never a die-cut border thinner than 4px, or in any colour but white."
      },
      {
        "q": "禁忌 3",
        "a": "Never pink text on the paper; pink is a fill with white on it."
      },
      {
        "q": "禁忌 4",
        "a": "Never a drawn sticker, mascot or doodle; the die-cut edges a real surface, a fact or a photograph, never a shape drawn to stand for a design."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "terrazzo",
    "macroNo": 0,
    "macro": "Sample Drawer, Ledge hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a materials / library / architects page, Terrazzo",
    "brand": "Terrazzo · 水磨石",
    "discipline": "室内建筑与展厅",
    "title": "Terrazzo（水磨石）材质样本",
    "standfirst": "暖石材底面嵌入矿物碎彩与几何衬线，建筑空间选材目录。",
    "body": [
      "A materials library's specification voice: off-white paper, near-black ink, wide Syne heads over a plain Onest body, JetBrains Mono for the codes and the millimetres, and white card surfaces ruled in 2px ink over a hard offset, holding the surfaces themselves photographed flat-on and close. Controls are ink; colour arrives only in aggregate, in the stone, timber, terrazzo and glaze the photographs show, with rust as the one signal. It is organised like a sample drawer and reads like a spec sheet. It is not a pastel lifestyle page and not confetti.",
      "文案语气（Voice）：A catalogue's plainness: the family, the finish, the code, the size at one to one. Never sells the feeling of stone."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Syne",
        "d": "几何无衬线 · weight 700"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=96%)",
        "d": "色相角 H=82°"
      },
      {
        "k": "摄影处理",
        "v": "natural con=4",
        "d": "官方实景示例：Sample Drawer, Ledge hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Specification table: the stock as a full-width table under a `--rule-bar` ink rule: the code and the size in mono, the surface's name in Onest 500 at title size, family and finish in muted; a hovered or selected row takes `--color-accent-soft` and a rust code."
      },
      {
        "t": "材质用法 02",
        "d": "Figure on the ink band: the library's one big number in Syne at twice `--text-display`, paper on ink, with the families or the terms set beside it as a short ruled list."
      },
      {
        "t": "材质用法 03",
        "d": "Steps on rules: a real ordered list hung from hairlines, each numeral in Syne at section size, the stage in Onest 500 and one line beside it."
      },
      {
        "t": "材质用法 04",
        "d": "Form as a request card: the booking on a white card with its hard offset, inputs square on the plate colour, choices as square cells joined edge to edge, the checked cell ink with paper text."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a drawn chip, speck or confetti; a surface's colour comes from its photograph."
      },
      {
        "q": "禁忌 2",
        "a": "Never a photograph as a background or under type; it lives in a card."
      },
      {
        "q": "禁忌 3",
        "a": "Never a coloured primary on off-white paper; controls are ink."
      },
      {
        "q": "禁忌 4",
        "a": "Never a rounded corner, on a card, a control or a photograph."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "ultraviolet",
    "macroNo": 0,
    "macro": "Workbench, Stage hero, in the night colourway",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a music / audio / stems page, Ultraviolet",
    "brand": "Ultraviolet · 紫外",
    "discipline": "音频合成与夜场演出",
    "title": "Ultraviolet（紫外）材质样本",
    "standfirst": "深邃黑夜底配高纯度紫外光束与等宽参数，合成器与音视频工具。",
    "body": [
      "A producer's tool in one pigment: a paper tinted the same hue as the ink, one saturated violet in two strengths, Outfit set lowercase on every head and control, pills throughout, depth held to a hairline, photographs pulled into the violet. It reads quick, exact and young without raising its voice. It is not a purple-gradient startup page and not a neon club flyer.",
      "文案语气（Voice）：Lowercase, short, exact: the stem, the bar, the minute, the track count. It talks like a producer, not a label."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Outfit",
        "d": "几何无衬线 · weight 500"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=95%)",
        "d": "色相角 H=300°"
      },
      {
        "k": "摄影处理",
        "v": "tint accent con=10",
        "d": "官方实景示例：Workbench, Stage hero, in the night colourway"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Lanes as the picture: the product's own waveforms across ten or twelve columns, one stem to a row under hairlines, a bar ruler above in the label voice; the played part violet, the rest soft. It carries a section with no photograph and no frame."
      },
      {
        "t": "材质用法 02",
        "d": "Figures in light Outfit: the prompt's real numbers at display size in the 300, parted by hairlines, one of them in the violet, each unit lowercase beside it."
      },
      {
        "t": "材质用法 03",
        "d": "A table of uses: a full-width Table in lowercase, the use at title size, the stems it takes as small pills, one line of what you hear; a price list takes the same rows."
      },
      {
        "t": "材质用法 04",
        "d": "The record field: one band in the violet holding a working drop zone or a form, the white pill its only fill."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a capital in a head, a nav link or a button."
      },
      {
        "q": "禁忌 2",
        "a": "Never a second chromatic colour, in a photograph either; the violet is the only one."
      },
      {
        "q": "禁忌 3",
        "a": "Never a purple-to-pink gradient, a mesh behind text or a glow."
      },
      {
        "q": "禁忌 4",
        "a": "Never square controls or 4px radii; Ultraviolet is round."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "vantage",
    "macroNo": 0,
    "macro": "Feature Ledger, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "edge",
    "footer": "tabular",
    "prompt": "/hallmark build a lidar / scan / survey page, Vantage",
    "brand": "Vantage · 制高点",
    "discipline": "测绘扫描与工程 SaaS",
    "title": "Vantage（制高点）材质样本",
    "standfirst": "深空灰与测绘标线黄、激光点云坐标，工程勘测与三维扫描仪。",
    "body": [
      "Reality capture at night: the thing itself, a site, a ridge, an object, rendered as tens of thousands of measured points on a blue-black ground, turning slowly while a sweep passes through and lights them. Around it the page is instrument-quiet: Geologica with its corners sharpened, steel-grey ink, hairline frames that only mark their corners, figures with their units. One lime signal means found, measured, live. It is not a particle network, not a neon cyber page, not a dashboard of glowing tiles.",
      "文案语气（Voice）：Measured and exact: what was scanned, how big, how accurate, how soon."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: restrained"
      },
      {
        "k": "展示字体",
        "v": "Geologica",
        "d": "怪诞无衬线 · weight 300"
      },
      {
        "k": "纸色明度",
        "v": "深纸 (L=13.5%)",
        "d": "色相角 H=235°"
      },
      {
        "k": "摄影处理",
        "v": "muted con=6 sat=-20",
        "d": "官方实景示例：Feature Ledger, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A section cut: one thin slice through the cloud set across the full width as a profile of points, with two or three heights called out by leader and figure."
      },
      {
        "t": "材质用法 02",
        "d": "A scan log as a table: rows of captures with their date, area, points and accuracy in tabular figures, the live row marked by a lime dot."
      },
      {
        "t": "材质用法 03",
        "d": "Layers as working toggles: ground, structures, canopy and found items as a ruled list of switches that really recolour or hide the cloud beside them."
      },
      {
        "t": "材质用法 04",
        "d": "A figure measured: one number at statement size inside corner ticks, its tolerance under it in muted."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never lines joining points, never a glow or bloom, never a grid floor receding to a horizon."
      },
      {
        "q": "禁忌 2",
        "a": "Never more than one hue on the points besides lime for found."
      },
      {
        "q": "禁忌 3",
        "a": "Never the cloud under running text or behind a form."
      },
      {
        "q": "禁忌 4",
        "a": "Never a monospace label; figures are tabular Geologica."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "vellum",
    "macroNo": 0,
    "macro": "Trade Ledger, Poster hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a roastery / coffee / bakery page, Vellum",
    "brand": "Vellum · 牛皮纸",
    "discipline": "数字档案馆与手稿",
    "title": "Vellum（牛皮纸）材质样本",
    "standfirst": "半透明硫酸牛皮纸暖灰配古籍细衬线，档案馆文献阅览室。",
    "body": [
      "An old printing house: a parchment ground, umber ink, Grenze Gotisch for the heads, its roman sibling Grenze for a sentence set large, a plain Hanken Grotesk for everything read, hairlines and double rules, and ultramarine as the one pigment. The gothic face carries the age, so nothing else is ornamented: no tavern, no distressed pastiche, no cream-and-serif editorial page.",
      "文案语气（Voice）：Ledger-plain and dated: the item, the weight, the year, the town, as a clerk would enter them. Never *artisanal*, *curated*, or a story the prompt did not give."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "编辑体 (editorial)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Grenze Gotisch",
        "d": "哥特黑体 · weight 600"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=94%)",
        "d": "色相角 H=82°"
      },
      {
        "k": "摄影处理",
        "v": "warm con=6",
        "d": "官方实景示例：Trade Ledger, Poster hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Table as a day book: the week's list as a full-width ruled table under a double rule, pigment numerals indexing the rows, the name in Hanken 600 at title size, values in tabular figures; a hovered row takes `--color-accent-soft`."
      },
      {
        "t": "材质用法 02",
        "d": "Statement with figures: one sentence of the prompt in Grenze 400 across nine or ten columns on the fibre band, and beneath it, parted by a hairline, the prompt's own numbers in Grenze Gotisch at display size in pigment with a plain label under each."
      },
      {
        "t": "材质用法 03",
        "d": "Form on the field: the ultramarine band holding a working choice (a size, a frequency) as square cells joined edge to edge, the running answer in Grenze Gotisch at section size."
      },
      {
        "t": "材质用法 04",
        "d": "Rows as an index: three to five ruled rows, the title in Grenze Gotisch at section size, one line of Hanken beside it: terms, visits, ways to buy."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never clay, terracotta or oxblood as the pigment on parchment; oxblood is a ground only."
      },
      {
        "q": "禁忌 2",
        "a": "Never Grenze Gotisch below 30px, at paragraph length, or opening a head on a capital I, which reads as J."
      },
      {
        "q": "禁忌 3",
        "a": "Never a deckled edge, a vignette, a coffee ring, a burn or a second texture."
      },
      {
        "q": "禁忌 4",
        "a": "Never the founding year alone as the hero's head; it sits in a sentence, a row or a figure with its label."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "wayfind",
    "macroNo": 0,
    "macro": "Station Sequence, Stage hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a transit / metro / rail page, Wayfind",
    "brand": "Wayfind · 导视",
    "discipline": "城市导视与交通出行",
    "title": "Wayfind（导视）材质样本",
    "standfirst": "交通枢纽导视系统高对比黑黄牌与无衬线箭头，清晰公共空间识别。",
    "body": [
      "Public signage set as a page: cool grey paper, blue-black ink, every glyph in Chivo Mono (a sober grotesk cut to the fixed cell of a departure board), square 2px ink borders, ink plates that carry a sign, cobalt for what is live and amber for figures. The mono is the board's face and the borders mark the way. It reads in daylight, at a glance, from three metres; it is not a developer tool, not a dark terminal and not a retro departures pastiche.",
      "文案语气（Voice）：Signage: the platform, the exit, the minute, the carriage. Imperative and short; a head reads in one look."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "现代极简 (modern-minimal)",
        "d": "姿态 posture: committed"
      },
      {
        "k": "展示字体",
        "v": "Chivo Mono",
        "d": "等宽体 · weight 800"
      },
      {
        "k": "纸色明度",
        "v": "浅纸 (L=95.5%)",
        "d": "色相角 H=250°"
      },
      {
        "k": "摄影处理",
        "v": "natural sat=-12 con=10",
        "d": "官方实景示例：Station Sequence, Stage hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "A departure board as a Table on the ink band: destination in 500, the line as a small square in the network's own colour, minutes in 800 amber at title size or larger, a late row as an amber fill under ink text, a 2px paper head rule."
      },
      {
        "t": "材质用法 02",
        "d": "A route as Steps: the way out as three or four plates in a row, each a 2px bordered square holding one instruction (carriage, stairs, exit) and its figure, joined by a 2px ink rule like a corridor sign."
      },
      {
        "t": "材质用法 03",
        "d": "Status as Rows: each line or service a full-width row, its swatch, its name in 800, its ends in 400, its state at the right edge; one cobalt live dot on the row that just changed."
      },
      {
        "t": "材质用法 04",
        "d": "A figure as a sign: one number in 800 at display size inside a bordered plate, its unit beside it, and a station picker of square cells joined edge to edge that changes it."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a proportional face anywhere, not even for prose."
      },
      {
        "q": "禁忌 2",
        "a": "Never amber as a text colour on the paper; it belongs on ink or under ink text."
      },
      {
        "q": "禁忌 3",
        "a": "Never a third bright colour, except a network's own line colours as small squares beside their names."
      },
      {
        "q": "禁忌 4",
        "a": "Never rounded cards or soft shadows on cards; Wayfind is bordered."
      }
    ],
    "cta": "查看官方实景示例"
  },
  {
    "theme": "werkstatt",
    "macroNo": 0,
    "macro": "Catalogue, Settled hero",
    "macroZh": "v2 材质档案",
    "nav": "triple",
    "footer": "tabular",
    "prompt": "/hallmark build a school / programme / workshop page, Werkstatt",
    "brand": "Werkstatt · 工坊台",
    "discipline": "工业设计与道具工坊",
    "title": "Werkstatt（工坊台）材质样本",
    "standfirst": "包豪斯工业原色（红/黄/蓝配暖灰纸）与硬朗机械几何排版。",
    "body": [
      "A design school's printed prospectus: a warm putty ground, near-black ink, heavy Jost capitals over a plain Karla body, square 2px and 3px ink rules, and three flat primaries, blue, red and yellow, each with one job. Its photographs are black and white records of the shops at work. It reads taught and sure of itself, like a programme pinned to a workshop wall: facts boxed in ruled cells, dates and numbers set as large as heads. It is not a toy-box palette and not a pattern of confetti shapes.",
      "文案语气（Voice）：Plain school prose: the shop, the week, the tuition, the deadline, each said once and plainly."
    ],
    "items": [
      {
        "k": "体裁归属",
        "v": "轻快体 (playful)",
        "d": "姿态 posture: full-palette"
      },
      {
        "k": "展示字体",
        "v": "Jost",
        "d": "几何无衬线 · weight 700"
      },
      {
        "k": "纸色明度",
        "v": "中纸 (L=84%)",
        "d": "色相角 H=82°"
      },
      {
        "k": "摄影处理",
        "v": "mono",
        "d": "官方实景示例：Catalogue, Settled hero"
      }
    ],
    "planes": [
      {
        "t": "材质用法 01",
        "d": "Figures in boxed cells: the prompt's real numbers in Jost 700 at display size, each in its own `--rule-box` cell across the twelve columns, the label in Karla beneath; no primary, since a set of one kind takes no colour."
      },
      {
        "t": "材质用法 02",
        "d": "Dates as a ruled schedule: the deadline and the term set as rows of capitals as large as a section head, the day left, what happens right, a `--rule-bar` over the first row."
      },
      {
        "t": "材质用法 03",
        "d": "The categories as a coded grid: each shop, track or room in its primary cell, flush with its neighbours, with a black and white photograph or a list of what it covers above the fill."
      },
      {
        "t": "材质用法 04",
        "d": "Forms as a ruled sheet: fields boxed in a grid of cells like an entry form, the category choice in its primaries, the submit an ink block at the foot."
      }
    ],
    "qa": [
      {
        "q": "禁忌 1",
        "a": "Never a fourth colour, a tint of a primary, a primary used as type, or a photograph in colour."
      },
      {
        "q": "禁忌 2",
        "a": "Never a radius on a container, a button or an image; Werkstatt is square."
      },
      {
        "q": "禁忌 3",
        "a": "Never mixed-case display; Jost here is capitals."
      },
      {
        "q": "禁忌 4",
        "a": "Never the primaries as confetti or a pattern; each fill means a category."
      }
    ],
    "cta": "查看官方实景示例"
  }
]
