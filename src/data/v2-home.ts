import { themeById, type GenreId } from './themes'

export interface FanPoolItem {
  slug: string
  name: string
  zh: string
  /** [paper, ink, accent] OKLCH 三色条 */
  p: [string, string, string]
}

export interface FanCardItem {
  slug: string
  name: string
  zh: string
  kind: 'desk' | 'phone'
}

export const FAN_DESK_INITIAL: FanCardItem[] = [
  { slug: 'atelier', name: 'Atelier', zh: '工坊', kind: 'desk' },
  { slug: 'furrow', name: 'Furrow', zh: '犁沟', kind: 'desk' },
  { slug: 'cobalt', name: 'Cobalt', zh: '钴蓝', kind: 'desk' },
  { slug: 'studio', name: 'Studio', zh: '工作室', kind: 'desk' },
  { slug: 'ribbon', name: 'Ribbon', zh: '丝带', kind: 'desk' },
]

export const FAN_PHONE_INITIAL: FanCardItem[] = [
  { slug: 'dose', name: 'Dose', zh: '剂量', kind: 'phone' },
  { slug: 'coral', name: 'Coral', zh: '珊瑚', kind: 'phone' },
  { slug: 'bloom', name: 'Bloom', zh: '绽放', kind: 'phone' },
  { slug: 'furrow', name: 'Furrow', zh: '犁沟', kind: 'phone' },
]

const RAW_POOL: Array<{ slug: string; name: string; p: [string, string, string] }> = [
  { slug: 'almanac', name: 'Almanac', p: ['oklch(84% 0.012 245)', 'oklch(16% 0.020 245)', 'oklch(45% 0.180 350)'] },
  { slug: 'arcade', name: 'Arcade', p: ['oklch(14% 0.04 312)', 'oklch(95% 0.014 315)', 'oklch(66% 0.215 40)'] },
  { slug: 'atelier', name: 'Atelier', p: ['oklch(94.5% 0.010 76)', 'oklch(19% 0.024 52)', 'oklch(41% 0.075 248)'] },
  { slug: 'bloom', name: 'Bloom', p: ['oklch(97% 0.010 72)', 'oklch(21% 0.024 40)', 'oklch(53% 0.145 36)'] },
  { slug: 'blueprint', name: 'Blueprint', p: ['oklch(35% 0.105 256)', 'oklch(97% 0.012 240)', 'oklch(97% 0.012 240)'] },
  { slug: 'broadside', name: 'Broadside', p: ['oklch(92% 0.028 88)', 'oklch(18% 0.01 50)', 'oklch(53% 0.19 33)'] },
  { slug: 'brutal', name: 'Brutal', p: ['oklch(97.5% 0.006 95)', 'oklch(10% 0.006 95)', 'oklch(90% 0.19 105)'] },
  { slug: 'carnival', name: 'Carnival', p: ['oklch(92% 0.045 50)', 'oklch(18% 0.080 20)', 'oklch(86% 0.18 95)'] },
  { slug: 'cobalt', name: 'Cobalt', p: ['oklch(98.6% 0.005 250)', 'oklch(21% 0.028 262)', 'oklch(52% 0.19 258)'] },
  { slug: 'console', name: 'Console', p: ['oklch(17% 0.008 250)', 'oklch(95% 0.005 250)', 'oklch(82% 0.15 80)'] },
  { slug: 'coral', name: 'Coral', p: ['oklch(97% 0.006 55)', 'oklch(21% 0.012 38)', 'oklch(74% 0.125 30)'] },
  { slug: 'darkroom', name: 'Darkroom', p: ['oklch(12.5% 0.008 55)', 'oklch(92% 0.012 78)', 'oklch(73% 0.15 58)'] },
  { slug: 'dose', name: 'Dose', p: ['oklch(97.6% 0.011 88)', 'oklch(21% 0.025 170)', 'oklch(50% 0.13 160)'] },
  { slug: 'dusk', name: 'Dusk', p: ['oklch(17.5% 0.014 268)', 'oklch(96% 0.006 75)', 'oklch(77% 0.10 274)'] },
  { slug: 'editorial', name: 'Editorial', p: ['oklch(97% 0.007 86)', 'oklch(16% 0.012 280)', 'oklch(49% 0.130 152)'] },
  { slug: 'formwork', name: 'Formwork', p: ['oklch(74% 0.008 80)', 'oklch(18% 0.005 270)', 'oklch(66% 0.21 38)'] },
  { slug: 'furrow', name: 'Furrow', p: ['oklch(96% 0.011 85)', 'oklch(18% 0.006 60)', 'oklch(70% 0.19 40)'] },
  { slug: 'garden', name: 'Garden', p: ['oklch(95.8% 0.024 90)', 'oklch(23% 0.050 152)', 'oklch(46% 0.135 142)'] },
  { slug: 'grid', name: 'Grid', p: ['oklch(97.5% 0.005 90)', 'oklch(19% 0.022 266)', 'oklch(44% 0.2 266)'] },
  { slug: 'halftone', name: 'Halftone', p: ['oklch(96.2% 0.032 94)', 'oklch(23% 0.040 38)', 'oklch(54.5% 0.215 33)'] },
  { slug: 'hedgerow', name: 'Hedgerow', p: ['oklch(24% 0.052 158)', 'oklch(93% 0.022 88)', 'oklch(87% 0.19 118)'] },
  { slug: 'hum', name: 'Hum', p: ['oklch(97% 0.012 95)', 'oklch(20% 0.014 255)', 'oklch(87% 0.175 96)'] },
  { slug: 'ink', name: 'Ink', p: ['oklch(99.5% 0.003 100)', 'oklch(16% 0 0)', 'oklch(50% 0.095 188)'] },
  { slug: 'kiln', name: 'Kiln', p: ['oklch(13% 0.012 40)', 'oklch(94% 0.02 80)', 'oklch(70% 0.2 45)'] },
  { slug: 'loom', name: 'Loom', p: ['oklch(95.5% 0.014 85)', 'oklch(21% 0.012 60)', 'oklch(34% 0.115 267)'] },
  { slug: 'lumen', name: 'Lumen', p: ['oklch(12.5% 0.027 290)', 'oklch(96% 0.01 300)', 'oklch(80% 0.15 62)'] },
  { slug: 'manifesto', name: 'Manifesto', p: ['oklch(13% 0.01 60)', 'oklch(95% 0.014 85)', 'oklch(56% 0.228 28)'] },
  { slug: 'midnight', name: 'Midnight', p: ['oklch(14% 0.048 264)', 'oklch(95% 0.016 250)', 'oklch(80% 0.11 230)'] },
  { slug: 'newsprint', name: 'Newsprint', p: ['oklch(94% 0.011 92)', 'oklch(17% 0.012 60)', 'oklch(44% 0.13 32)'] },
  { slug: 'overprint', name: 'Overprint', p: ['oklch(91.5% 0.014 92)', 'oklch(17% 0.008 60)', 'oklch(65% 0.12 212)'] },
  { slug: 'pasteup', name: 'Paste-up', p: ['oklch(73% 0.068 70)', 'oklch(17% 0.01 60)', 'oklch(93% 0.2 112)'] },
  { slug: 'piste', name: 'Piste', p: ['oklch(98.5% 0.005 260)', 'oklch(16% 0.012 260)', 'oklch(52% 0.25 265)'] },
  { slug: 'refract', name: 'Refract', p: ['oklch(98.2% 0.006 95)', 'oklch(23% 0.035 245)', 'oklch(50% 0.12 234)'] },
  { slug: 'ribbon', name: 'Ribbon', p: ['oklch(98.2% 0.008 82)', 'oklch(18% 0.006 80)', 'oklch(44% 0.075 190)'] },
  { slug: 'rim', name: 'Rim', p: ['oklch(9% 0.008 75)', 'oklch(94% 0.010 80)', 'oklch(72% 0.17 45)'] },
  { slug: 'riso', name: 'Riso', p: ['oklch(97% 0.011 90)', 'oklch(40% 0.165 265)', 'oklch(68% 0.235 356)'] },
  { slug: 'solstice', name: 'Solstice', p: ['oklch(94% 0.03 80)', 'oklch(27% 0.05 50)', 'oklch(54% 0.20 24)'] },
  { slug: 'specimen', name: 'Specimen', p: ['oklch(96.5% 0.016 82)', 'oklch(17% 0.012 60)', 'oklch(45% 0.18 262)'] },
  { slug: 'spore', name: 'Spore', p: ['oklch(15% 0.012 60)', 'oklch(93% 0.022 85)', 'oklch(77% 0.09 30)'] },
  { slug: 'sport', name: 'Sport', p: ['oklch(98% 0.005 250)', 'oklch(16% 0.080 260)', 'oklch(88% 0.200 120)'] },
  { slug: 'squeeze', name: 'Squeeze', p: ['oklch(41% 0.100 154)', 'oklch(99% 0.005 90)', 'oklch(83% 0.115 56)'] },
  { slug: 'sticker', name: 'Sticker', p: ['oklch(95.7% 0.013 82)', 'oklch(21% 0.011 81)', 'oklch(56% 0.225 2)'] },
  { slug: 'studio', name: 'Studio', p: ['oklch(97.2% 0.006 215)', 'oklch(16% 0.032 250)', 'oklch(68% 0.172 50)'] },
  { slug: 'terminal', name: 'Terminal', p: ['oklch(12.5% 0.012 150)', 'oklch(94% 0.03 140)', 'oklch(87% 0.2 142)'] },
  { slug: 'terrazzo', name: 'Terrazzo', p: ['oklch(96% 0.009 82)', 'oklch(16% 0.006 60)', 'oklch(53% 0.15 38)'] },
  { slug: 'ultraviolet', name: 'Ultraviolet', p: ['oklch(95% 0.02 300)', 'oklch(18% 0.02 300)', 'oklch(50% 0.25 290)'] },
  { slug: 'vantage', name: 'Vantage', p: ['oklch(13.5% 0.012 235)', 'oklch(95% 0.006 230)', 'oklch(89% 0.19 126)'] },
  { slug: 'vellum', name: 'Vellum', p: ['oklch(94% 0.024 82)', 'oklch(23% 0.025 55)', 'oklch(43% 0.17 268)'] },
  { slug: 'wayfind', name: 'Wayfind', p: ['oklch(95.5% 0.006 250)', 'oklch(16% 0.014 262)', 'oklch(51% 0.22 264)'] },
  { slug: 'werkstatt', name: 'Werkstatt', p: ['oklch(84% 0.024 82)', 'oklch(18% 0.008 60)', 'oklch(46% 0.2 264)'] },
]

export const FAN_POOL: FanPoolItem[] = RAW_POOL.map((item) => ({
  ...item,
  zh: themeById.get(item.slug)?.zh ?? item.name,
}))

export interface ComparePair {
  id: string
  label: string
  bareH: number
  hmH: number
  bare: number
  hm: number
}

export const COMPARE_PAIRS: ComparePair[] = [
  { id: 'fieldbook', label: '农场记录', bareH: 3748, hmH: 5713, bare: 26, hm: 0 },
  { id: 'closewise', label: '银行对账', bareH: 4335, hmH: 4097, bare: 11, hm: 0 },
  { id: 'relay', label: 'Webhook API', bareH: 4049, hmH: 4984, bare: 18, hm: 0 },
]

export interface ThemeGalleryItem {
  slug: string
  name: string
  zh: string
  genre: GenreId
  genreZh: string
  mat: string
}

const RAW_GALLERY: Array<{ slug: string; name: string; genre: GenreId; mat: string }> = [
  { slug: 'refract', name: 'Refract', genre: 'atmospheric', mat: '日光掠过白石膏墙，水波光影在表面流动。' },
  { slug: 'cobalt', name: 'Cobalt', genre: 'modern-minimal', mat: '利落的开发者工具质感，整页只用一抹电钴蓝。' },
  { slug: 'dusk', name: 'Dusk', genre: 'modern-minimal', mat: '暮色雾景铺底，下方转为石板灰，产品浮在烟熏玻璃里。' },
  { slug: 'vantage', name: 'Vantage', genre: 'modern-minimal', mat: '夜间三维测绘扫描，每一个点云坐标都清晰测量落位。' },
  { slug: 'furrow', name: 'Furrow', genre: 'modern-minimal', mat: '暖调纸面上的务实农场账本，一点亮橘色作行动信号。' },
  { slug: 'studio', name: 'Studio', genre: 'editorial', mat: '设计工作室的白墙展陈，作品保留最真实准确的色彩。' },
  { slug: 'atelier', name: 'Atelier', genre: 'editorial', mat: '柔光漫射的静谧手工坊，石灰水洗墙配深褐字体。' },
  { slug: 'ribbon', name: 'Ribbon', genre: 'atmospheric', mat: '安静的夜色声景，精密推子面板与一颗点亮的胶囊键。' },
  { slug: 'dose', name: 'Dose', genre: 'modern-minimal', mat: '诊所级的洁净健康界面，带有柔和清透的薄荷绿。' },
  { slug: 'coral', name: 'Coral', genre: 'modern-minimal', mat: '沉稳暖灰底面上的现代 SaaS，以珊瑚红作唯一强调。' },
  { slug: 'almanac', name: 'Almanac', genre: 'editorial', mat: '冷灰纸张排出的工具参考书，精确到小数点后每一位。' },
  { slug: 'arcade', name: 'Arcade', genre: 'playful', mat: '深夜游戏厅机台面板，电光对比、像素边界与饱满高彩。' },
  { slug: 'bloom', name: 'Bloom', genre: 'atmospheric', mat: '柔和暖纸被两抹陶土暖光烘托，舒缓而有包裹感。' },
  { slug: 'blueprint', name: 'Blueprint', genre: 'modern-minimal', mat: '普鲁士蓝晒图工程纸，纯白细线标注尺寸与建筑网格。' },
  { slug: 'broadside', name: 'Broadside', genre: 'editorial', mat: '米黄糙纸印出的活字木刻招贴，高耸压缩大字压阵。' },
  { slug: 'brutal', name: 'Brutal', genre: 'editorial', mat: '纯黑硬边框、零圆角色块，与一记刺眼的酸性荧光黄。' },
  { slug: 'carnival', name: 'Carnival', genre: 'editorial', mat: '街头游乐场演出海报，双高彩主色直接正面交锋。' },
  { slug: 'console', name: 'Console', genre: 'modern-minimal', mat: '石墨深灰控制面板，为全天候运行的工业软件打造。' },
  { slug: 'darkroom', name: 'Darkroom', genre: 'atmospheric', mat: '近黑暗房墙面上悬垂的黑白银盐冲印样张与安全红灯。' },
  { slug: 'editorial', name: 'Editorial', genre: 'editorial', mat: '非涂布杂志内页上的纯黑油墨，发丝线切分严格栏律。' },
  { slug: 'formwork', name: 'Formwork', genre: 'editorial', mat: '现浇清水混凝土灰底、硬朗结构投影与黑白工程照片。' },
  { slug: 'garden', name: 'Garden', genre: 'editorial', mat: '燕麦纸张配深叶绿油墨，如同日光下翻开的植物标本册。' },
  { slug: 'grid', name: 'Grid', genre: 'editorial', mat: '瑞士国际主义多栏网格、群青色场域与一记信号红印记。' },
  { slug: 'halftone', name: 'Halftone', genre: 'playful', mat: '黄油色纸面上透过网点筛印出的复古漫画与波普排版。' },
  { slug: 'hedgerow', name: 'Hedgerow', genre: 'editorial', mat: '深邃树篱墨绿衬奶油白字体，搭一抹新芽亮黄绿。' },
  { slug: 'hum', name: 'Hum', genre: 'playful', mat: '轻快且有触感的设计，按钮按下时像真实的实体按键。' },
  { slug: 'ink', name: 'Ink', genre: 'editorial', mat: '极净白纸与纯粹浓墨，克制地只点入一处松烟青绿。' },
  { slug: 'kiln', name: 'Kiln', genre: 'atmospheric', mat: '漆黑的手作窑炉工坊，只有炽热器物自身在画面里发光。' },
  { slug: 'loom', name: 'Loom', genre: 'editorial', mat: '窗边自然光下展开的本色亚麻织布，经纬纤维清晰可辨。' },
  { slug: 'lumen', name: 'Lumen', genre: 'atmospheric', mat: '深邃紫夜工作室底色，搭配熔黄铜般的精密细节高光。' },
  { slug: 'manifesto', name: 'Manifesto', genre: 'editorial', mat: '暖黑背景上紧密排列的大写压缩字，配一记抗争宣言红。' },
  { slug: 'midnight', name: 'Midnight', genre: 'atmospheric', mat: '蔓延至画面每一条边缘的午夜深蓝，冷峻且有电影感。' },
  { slug: 'newsprint', name: 'Newsprint', genre: 'editorial', mat: '地方大报头版排印，粗衬线报头与细密的竖向分栏线。' },
  { slug: 'overprint', name: 'Overprint', genre: 'playful', mat: '新闻纸上的双色油墨叠印，两种油墨交叠处自然泛出苔绿。' },
  { slug: 'pasteup', name: 'Paste-up', genre: 'playful', mat: '牛皮纸板上剪贴拼版而成的独立 Zine 杂志，随性而直白。' },
  { slug: 'piste', name: 'Piste', genre: 'playful', mat: '高海拔雪地亮白与冷峻墨线，点缀一记醒目的钴蓝标志。' },
  { slug: 'rim', name: 'Rim', genre: 'modern-minimal', mat: '暖黑面板配精密刻度标尺，仿佛从高空俯瞰大地轮廓。' },
  { slug: 'riso', name: 'Riso', genre: 'editorial', mat: '双滚筒孔版印刷，群青与荧光粉在米纸上套印出微错位。' },
  { slug: 'solstice', name: 'Solstice', genre: 'editorial', mat: '低斜暮光里的奶油与砂金纸面，带有天文历书的温润仪式感。' },
  { slug: 'specimen', name: 'Specimen', genre: 'editorial', mat: '古典字样样本页，锋利纤细的高对比衬线撑起整版秩序。' },
  { slug: 'spore', name: 'Spore', genre: 'atmospheric', mat: '咖啡深褐黑夜底色，由桌灯与烛火般的微光照亮局部文字。' },
  { slug: 'sport', name: 'Sport', genre: 'editorial', mat: '混凝土底面上的赛事记分牌大写字，配高饱和荧光黄。' },
  { slug: 'squeeze', name: 'Squeeze', genre: 'playful', mat: '深森林绿衬托近景鲜活水果摄影，饱满圆角充满街头活力。' },
  { slug: 'sticker', name: 'Sticker', genre: 'playful', mat: '模切白边贴纸风，粉红与青柠撞出轻松愉快的社区感。' },
  { slug: 'terminal', name: 'Terminal', genre: 'atmospheric', mat: '整张网页就是一个命令行终端，用字符排版替代传统装饰。' },
  { slug: 'terrazzo', name: 'Terrazzo', genre: 'modern-minimal', mat: '米白石材底面上铺着纯白卡片，配宽阔字距标题与铁锈红。' },
  { slug: 'ultraviolet', name: 'Ultraviolet', genre: 'modern-minimal', mat: '淡薰衣草纸张被拉向一抹高饱和紫外紫，利落而不沉闷。' },
  { slug: 'vellum', name: 'Vellum', genre: 'editorial', mat: '古典印刷作坊的羊皮硫酸纸、哥特黑体点缀与群青专色。' },
  { slug: 'wayfind', name: 'Wayfind', genre: 'modern-minimal', mat: '等宽字体构筑的交通导视牌系统，钴蓝色专门标出实时状态。' },
  { slug: 'werkstatt', name: 'Werkstatt', genre: 'playful', mat: '包豪斯红黄蓝三原色工坊，硬朗几何块面清晰区隔功能区。' },
]

const GENRE_ZH_MAP: Record<GenreId, string> = {
  editorial: '编辑体',
  'modern-minimal': '现代极简',
  atmospheric: '氛围体',
  playful: '轻快体',
}

export const THEME_GALLERY: ThemeGalleryItem[] = RAW_GALLERY.map((g) => ({
  ...g,
  zh: themeById.get(g.slug)?.zh ?? g.name,
  genreZh: GENRE_ZH_MAP[g.genre],
}))

export const GENRE_FILTERS: Array<{ id: 'all' | GenreId; label: string; count: number }> = [
  { id: 'all', label: '全部', count: 50 },
  { id: 'editorial', label: '编辑体', count: 20 },
  { id: 'modern-minimal', label: '现代极简', count: 12 },
  { id: 'atmospheric', label: '氛围体', count: 9 },
  { id: 'playful', label: '轻快体', count: 9 },
]

export interface SameThemePair {
  theme: string
  themeZh: string
  items: Array<{
    href: string
    img: string
    alt: string
    biz: string
  }>
}

export const SAME_THEME_PAIRS: SameThemePair[] = [
  {
    theme: 'Kiln',
    themeZh: '窑火',
    items: [
      {
        href: '/made/kiln-pottery-school/index.html',
        img: '/v2/assets/ex/kiln-pottery-school.webp',
        alt: 'Wheel House 陶艺夜校：黑白陶轮拉坯照片配大字标题「Learn the wheel on a weeknight.」',
        biz: 'Wheel House · 工作日陶艺夜校',
      },
      {
        href: '/made/kiln-stoneware-shop/index.html',
        img: '/v2/assets/ex/kiln-stoneware-shop.webp',
        alt: 'Ashfield Stoneware 炻器工坊：工作台上的浅色高瓶配标题「Two pairs of hands, one gas kiln.」',
        biz: 'Ashfield Stoneware · 手作陶瓷器皿店',
      },
    ],
  },
  {
    theme: 'Midnight',
    themeZh: '午夜',
    items: [
      {
        href: '/made/midnight-video-tool/index.html',
        img: '/v2/assets/ex/midnight-video-tool.webp',
        alt: 'Reelcut AI 视频工具：访谈剪辑界面展示三条带字幕切片，配标题「One interview, a week of clips.」',
        biz: 'Reelcut · AI 访谈切片工具',
      },
      {
        href: '/made/midnight-jazz-club/index.html',
        img: '/v2/assets/ex/midnight-jazz-club.webp',
        alt: 'The Low Room 爵士俱乐部：幕布后乐手剪影配标题「Ninety seats under Glasgow.」',
        biz: 'The Low Room · 地下爵士乐现场',
      },
    ],
  },
]

export const FAQ_ITEMS: Array<{ q: string; a: string; code?: string }> = [
  {
    q: '它需要配置 API Key 吗？',
    a: '不需要。照片来自 Hallmark 自带的开源摄影图库。如果你需要 AI 生图，图像 API Key 仅作为可选项。',
  },
  {
    q: '它可以重做我已经写好的网站吗？',
    a: '可以，只需明确点名触发：',
    code: '/hallmark redesign ./site',
  },
  {
    q: '可以跳过预设主题，完全自由发挥吗？',
    a: '可以。在提示词里写上 custom，Hallmark 就会丢开 50 套目录配方，只依据你的描述配合 Floor 硬底线与关卡从零设计。',
  },
  {
    q: '它能直接展示我真实的开发中的应用吗？',
    a: '可以。把本地开发服务器地址或项目目录交给它，它会在本地拉起应用并自行抓取真实界面截图嵌进页面。',
  },
  {
    q: '它能遵循我项目现有的设计系统吗？',
    a: '可以。在设计任何东西之前，Pre-flight 阶段会优先读取你仓库里的令牌文件与 design.md 规范。',
  },
  {
    q: '页面里的摄影照片都来自哪里？',
    a: '全部来自 Wikimedia Commons 上带有开源许可的实拍照片，且每一张都会在用到它的页面上规范署名。',
  },
  {
    q: '两个人用同一个主题会生成长得一样的页面吗？',
    a: '不会。主题只是纸墨与字体材质，每次构建都会重新抽取页面形状、Hero 构图、导航与页脚原型。',
  },
]

export interface WheelItem {
  href: string
  img: string
  name: string
  meta: string
  alt: string
}

export const WHEEL_ITEMS: WheelItem[] = [
  {
    href: '/themes/cobalt',
    img: '/v2/assets/ex/theme-cobalt.webp',
    name: 'Relay',
    meta: 'Webhook API · Cobalt',
    alt: 'Relay：字符流汇入类型化事件列表与主标题',
  },
  {
    href: '/made/custom-couples-budget/index.html',
    img: '/v2/assets/ex/custom-couples-budget.webp',
    name: 'Ours',
    meta: '伴侣双人记账应用 · Custom',
    alt: 'Ours：万寿菊黄与天蓝左右分栏预算页面',
  },
  {
    href: '/made/hedgerow-dog-walking/index.html',
    img: '/v2/assets/ex/hedgerow-dog-walking.webp',
    name: 'Long Lane Walks',
    meta: '遛狗预约服务 · Hedgerow',
    alt: 'Long Lane Walks：溪流中涉水的狗与标题',
  },
  {
    href: '/themes/furrow',
    img: '/v2/assets/ex/theme-furrow.webp',
    name: 'Fieldbook',
    meta: '农场田间记录 · Furrow',
    alt: 'Fieldbook：农场测绘地图与当天农事条目',
  },
  {
    href: '/made/custom-photo-rename-cli/index.html',
    img: '/v2/assets/ex/custom-photo-rename-cli.webp',
    name: 'whenshot',
    meta: '照片日期重命名 CLI · Custom',
    alt: 'whenshot：橙色底上带时间戳的六张照片序列',
  },
  {
    href: '/made/ribbon-meditation-app/index.html',
    img: '/v2/assets/ex/ribbon-meditation-app.webp',
    name: 'Inlet',
    meta: '十分钟冥想应用 · Ribbon',
    alt: 'Inlet：设定十分钟的计时器卡片与斜体标题',
  },
  {
    href: '/themes/studio',
    img: '/v2/assets/ex/theme-studio.webp',
    name: 'Field Office',
    meta: '品牌识别工作室 · Studio',
    alt: 'Field Office：带有结构标线的超大字标展示',
  },
  {
    href: '/made/cobalt-database-client/index.html',
    img: '/v2/assets/ex/cobalt-database-client.webp',
    name: 'Rowan',
    meta: '数据库客户端 · Cobalt',
    alt: 'Rowan：带有暂存修改 diff 与 SQL 的数据表',
  },
  {
    href: '/made/custom-ramen-counter/index.html',
    img: '/v2/assets/ex/custom-ramen-counter.webp',
    name: '深夜拉面台',
    meta: '深夜拉面馆 · Custom',
    alt: '深夜拉面台：芥末黄双色调下的拉面厨师工作场景',
  },
  {
    href: '/themes/atelier',
    img: '/v2/assets/ex/theme-atelier.webp',
    name: 'Maison Orla',
    meta: '手工香氛工坊 · Atelier',
    alt: 'Maison Orla：四张试香纸扇形排开与玻璃香水瓶照片',
  },
  {
    href: '/made/atelier-architect/index.html',
    img: '/v2/assets/ex/atelier-architect.webp',
    name: 'Ward Hollis',
    meta: '小型建筑事务所 · Atelier',
    alt: 'Ward Hollis：砖房立面摄影与标题',
  },
  {
    href: '/made/custom-mobile-bike-repair/index.html',
    img: '/v2/assets/ex/custom-mobile-bike-repair.webp',
    name: '上门修车师傅',
    meta: '移动单车维修 · Custom',
    alt: '移动单车维修：绿色症状标签条与石墙前的黑色单车',
  },
  {
    href: '/themes/ribbon',
    img: '/v2/assets/ex/theme-ribbon.webp',
    name: 'Lull',
    meta: '助眠白噪音应用 · Ribbon',
    alt: 'Lull：雨夜远方列车地平线与三路推子混音器',
  },
  {
    href: '/made/hum-coding-camp/index.html',
    img: '/v2/assets/ex/hum-coding-camp.webp',
    name: 'Loop',
    meta: '青少年编程夏令营 · Hum',
    alt: 'Loop：带有一周课程项目计划的代码编辑器展示',
  },
  {
    href: '/made/darkroom-photographer/index.html',
    img: '/v2/assets/ex/darkroom-photographer.webp',
    name: 'Ines Calvo',
    meta: '纪实摄影师作品集 · Darkroom',
    alt: 'Ines Calvo：黑白摄影作品渔夫撒网瞬间',
  },
  {
    href: '/themes/dose',
    img: '/v2/assets/ex/theme-dose.webp',
    name: 'Tandem',
    meta: '家庭用药管理 · Dose',
    alt: 'Tandem：半透明每周药盒与药房处方标签',
  },
  {
    href: '/themes/hum',
    img: '/v2/assets/ex/theme-hum.webp',
    name: 'Sprout',
    meta: '儿童阅读拼字游戏 · Hum',
    alt: 'Sprout：字母拼出的剪纸花园与儿童阅读卡',
  },
]

export interface AgentPanel {
  id: 'claude' | 'codex' | 'opencode'
  label: string
  rows: Array<{
    dt: string
    dd: string
    copyable?: boolean
  }>
}

export const AGENT_PANELS: AgentPanel[] = [
  {
    id: 'claude',
    label: 'Claude Code',
    rows: [
      { dt: '安装位置', dd: '~/.claude/skills/hallmark', copyable: true },
      { dt: '新建页面', dd: '/hallmark <prompt>', copyable: true },
      { dt: '重做既有站', dd: '/hallmark redesign <path>', copyable: true },
      { dt: '仅装此工具', dd: 'npx skills add nutlope/hallmark -g --agent claude-code', copyable: true },
    ],
  },
  {
    id: 'codex',
    label: 'Codex',
    rows: [
      { dt: '安装位置', dd: '~/.agents/skills/hallmark', copyable: true },
      { dt: '新建页面', dd: '$hallmark <prompt>', copyable: true },
      { dt: '重做既有站', dd: '$hallmark redesign <path>', copyable: true },
      { dt: '仅装此工具', dd: 'npx skills add nutlope/hallmark -g --agent codex', copyable: true },
    ],
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    rows: [
      { dt: '安装位置', dd: '自动发现上述两个目录中的 skill', copyable: false },
      { dt: '新建页面', dd: '/hallmark <prompt>', copyable: true },
      { dt: '重做既有站', dd: '/hallmark redesign <path>', copyable: true },
      { dt: '仅装此工具', dd: 'npx skills add nutlope/hallmark -g --agent opencode', copyable: true },
    ],
  },
]
