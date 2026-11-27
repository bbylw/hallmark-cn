import { v2Themes } from './v2-themes'

export type GenreId = 'editorial' | 'atmospheric' | 'modern-minimal' | 'playful'

export interface Genre {
  id: GenreId
  name: string
  zh: string
  count: number
  blurb: string
}

/** 四个体裁。体裁先于主题确定，它决定主题可以在哪个簇里轮换（v2.0.0 共 50 套）。 */
export const genres: Genre[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    zh: '编辑体',
    count: 20,
    blurb: '默认体裁。论文、作品集、本地生意、品牌站与出版物。',
  },
  {
    id: 'modern-minimal',
    name: 'Modern minimal',
    zh: '现代极简',
    count: 12,
    blurb: 'SaaS、企业软件、API、金融对账与开发者基础设施。',
  },
  {
    id: 'atmospheric',
    name: 'Atmospheric',
    zh: '氛围体',
    count: 9,
    blurb: 'AI 工具、音乐、视频、暗房与深夜向产品。',
  },
  {
    id: 'playful',
    name: 'Playful',
    zh: '轻快体',
    count: 9,
    blurb: '消费级、社区、饮品、游戏与入门引导。',
  },
]

export interface Theme {
  id: string
  name: string
  zh: string
  genre: GenreId
  /** 纸色区间：深 L<30% / 中 30-85% / 浅 >85% */
  band: '深' | '中' | '浅'
  /** 展示字体类别 */
  displayStyle: string
  /** 强调色相：暖 10-60° / 冷 200-300° / 中性 / 其他 */
  hue: string
  displayFace: string
  bodyFace: string
  accentName: string
  note: string
  posture?: string
  material?: string
  pictured?: string
  keywords?: string[]
  photo?: string
  fontLink?: string
  isBespoke?: boolean
}

/** 原有 20 套深度交互页主题（v2 已移除 aurora）。 */
const bespokeThemes: Theme[] = [
  {
    id: 'grid',
    name: 'Grid',
    zh: '网格',
    genre: 'editorial',
    band: '浅',
    displayStyle: '几何无衬线',
    hue: '暖',
    displayFace: 'Archivo',
    bodyFace: 'Archivo',
    accentName: '信号红',
    note: '把网格线直接露在纸上，一条红做唯一的信号。',
  },
  {
    id: 'specimen',
    name: 'Specimen',
    zh: '样本',
    genre: 'editorial',
    band: '浅',
    displayStyle: '高对比衬线',
    hue: '暖',
    displayFace: 'Fraunces',
    bodyFace: 'Geist',
    accentName: '橙红',
    note: '暖燕麦纸配高对比衬线，字样样本页的标准语汇。',
  },
  {
    id: 'atelier',
    name: 'Atelier',
    zh: '工坊',
    genre: 'editorial',
    band: '浅',
    displayStyle: '高对比衬线',
    hue: '中性',
    displayFace: 'Playfair Display',
    bodyFace: 'Hanken Grotesk',
    accentName: '深褐',
    note: '画廊灰白，900 字重衬线，标注字距拉到 0.24em。',
  },
  {
    id: 'newsprint',
    name: 'Newsprint',
    zh: '报纸',
    genre: 'editorial',
    band: '浅',
    displayStyle: '罗马衬线',
    hue: '暖',
    displayFace: 'Playfair Display',
    bodyFace: 'Newsreader',
    accentName: '暗红褐',
    note: '标题与正文都是衬线，模拟新闻纸的连续阅读。',
  },
  {
    id: 'studio',
    name: 'Studio',
    zh: '工作室',
    genre: 'editorial',
    band: '浅',
    displayStyle: '高对比衬线',
    hue: '绿',
    displayFace: 'Fraunces',
    bodyFace: 'Geist',
    accentName: '叶绿',
    note: '冷白纸、400 字重衬线、6px 圆角与极淡投影。',
  },
  {
    id: 'garden',
    name: 'Garden',
    zh: '园圃',
    genre: 'editorial',
    band: '浅',
    displayStyle: '有机衬线',
    hue: '绿',
    displayFace: 'Young Serif',
    bodyFace: 'Hanken Grotesk',
    accentName: '叶绿',
    note: '标本册气质，有机衬线配 10px 圆角。',
  },
  {
    id: 'brutal',
    name: 'Brutal',
    zh: '粗野',
    genre: 'editorial',
    band: '浅',
    displayStyle: '重磅展示体',
    hue: '暖',
    displayFace: 'Albert Sans',
    bodyFace: 'Albert Sans',
    accentName: '亮红',
    note: '2px 黑描边、零圆角、纯白纸，结构就是装饰。',
  },
  {
    id: 'carnival',
    name: 'Carnival',
    zh: '嘉年华',
    genre: 'editorial',
    band: '浅',
    displayStyle: '重磅展示体',
    hue: '暖',
    displayFace: 'Big Shoulders Display',
    bodyFace: 'DM Sans',
    accentName: '芥末黄',
    note: '粉奶油纸、牛血色粗描边、芥末黄高光。',
  },
  {
    id: 'manifesto',
    name: 'Manifesto',
    zh: '宣言',
    genre: 'editorial',
    band: '深',
    displayStyle: '几何无衬线',
    hue: '暖',
    displayFace: 'Anton',
    bodyFace: 'Public Sans',
    accentName: '宣言红',
    note: '压缩无衬线加黑底红字，海报式的声明语气。',
  },
  {
    id: 'almanac',
    name: 'Almanac',
    zh: '年鉴',
    genre: 'editorial',
    band: '浅',
    displayStyle: '怪诞无衬线',
    hue: '冷',
    displayFace: 'Hanken Grotesk',
    bodyFace: 'Hanken Grotesk',
    accentName: '钢蓝',
    note: '冷灰纸配等宽标注，工具书式的克制。',
  },
  {
    id: 'sport',
    name: 'Sport',
    zh: '竞技',
    genre: 'editorial',
    band: '浅',
    displayStyle: '压缩展示体',
    hue: '暖',
    displayFace: 'Inter Tight',
    bodyFace: 'Albert Sans',
    accentName: '橙红',
    note: '记分牌：窄体大写、1.5px 描边、高饱和橙。',
  },
  {
    id: 'riso',
    name: 'Riso',
    zh: '孔版',
    genre: 'editorial',
    band: '浅',
    displayStyle: '孔版粗体',
    hue: '冷',
    displayFace: 'Public Sans',
    bodyFace: 'Newsreader',
    accentName: '孔版青',
    note: '粗无衬线标题配衬线正文，粉纸上套印青色。',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    zh: '编辑',
    genre: 'editorial',
    band: '浅',
    displayStyle: '怪诞无衬线',
    hue: '暖',
    displayFace: 'Inter Tight',
    bodyFace: 'Geist',
    accentName: '珊瑚',
    note: '0.5px 发丝线分隔，杂志栏式的标题节奏。',
  },
  {
    id: 'bloom',
    name: 'Bloom',
    zh: '绽放',
    genre: 'atmospheric',
    band: '浅',
    displayStyle: '怪诞无衬线',
    hue: '暖',
    displayFace: 'Geist',
    bodyFace: 'Geist',
    accentName: '陶土',
    note: '氛围簇里的浅色档，16px 大圆角。',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    zh: '午夜',
    genre: 'atmospheric',
    band: '深',
    displayStyle: '几何无衬线',
    hue: '冷',
    displayFace: 'Geist',
    bodyFace: 'Geist',
    accentName: '冰蓝',
    note: '冷调深炭、300 字重，强调色整页只出现一次。',
  },
  {
    id: 'terminal',
    name: 'Terminal',
    zh: '终端',
    genre: 'atmospheric',
    band: '深',
    displayStyle: '等宽',
    hue: '磷光绿',
    displayFace: 'JetBrains Mono',
    bodyFace: 'JetBrains Mono',
    accentName: '磷光绿',
    note: '全站等宽单色，纸色亮度只有 11%。',
  },
  {
    id: 'lumen',
    name: 'Lumen',
    zh: '流明',
    genre: 'atmospheric',
    band: '深',
    displayStyle: '古典衬线',
    hue: '暖',
    displayFace: 'Instrument Serif',
    bodyFace: 'Geist',
    accentName: '熔黄铜',
    note: '深夜工作室，唯一一套深底古典衬线。',
  },
  {
    id: 'coral',
    name: 'Coral',
    zh: '珊瑚',
    genre: 'modern-minimal',
    band: '浅',
    displayStyle: '怪诞无衬线',
    hue: '暖',
    displayFace: 'Geist',
    bodyFace: 'Geist',
    accentName: '珊瑚',
    note: '现代极简双档之一，胶囊按钮配 8px 卡片。',
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    zh: '钴蓝',
    genre: 'modern-minimal',
    band: '浅',
    displayStyle: '怪诞无衬线',
    hue: '冷',
    displayFace: 'Space Grotesk',
    bodyFace: 'Geist',
    accentName: '电钴蓝',
    note: '标题用 Space Grotesk 配等宽标注，一个信号蓝。',
  },
  {
    id: 'hum',
    name: 'Hum',
    zh: '嗡鸣',
    genre: 'playful',
    band: '浅',
    displayStyle: '圆润人文无衬线',
    hue: '暖',
    displayFace: 'Plus Jakarta Sans',
    bodyFace: 'Plus Jakarta Sans',
    accentName: '梨黄',
    note: '圆润人文体加 20px 圆角，轻快体裁唯一指定。',
  },
]

export const themes: Theme[] = [
  ...bespokeThemes.map((t) => ({ ...t, isBespoke: true })),
  ...v2Themes,
].sort((a, b) => a.name.localeCompare(b.name))

export const themeById = new Map(themes.map((t) => [t.id, t]))
export const defaultThemeId = 'grid'
