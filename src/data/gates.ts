export type GateTier = 'Floor' | 'Reflex' | 'Finish'

export interface GateGroup {
  id: string
  name: string
  tier: GateTier
  count: number
  blurb: string
  /** no 为 Hallmark v2 references/gates.md 里的关卡编号 */
  samples: { no?: string; text: string }[]
}

/**
 * Hallmark v2.0.0 三层关卡体系：
 * - Floor（16 条硬底线）：任何环境绝不放行，不可豁免；
 * - Reflex（默认反射门）：模型最容易落入的 AI 套路，有充分理由可写入豁免记录；
 * - Finish（工艺检查）：手艺细节，逐条回应但永不阻塞交付。
 */
export const gateGroups: GateGroup[] = [
  {
    id: 'floor',
    name: 'Floor 硬底线',
    tier: 'Floor',
    count: 16,
    blurb: '十六条不可豁免的硬地板：令牌、溢出、对比度、诚实内容、首屏可见与印章齐全。',
    samples: [
      { no: '48', text: '所有颜色与字体必须走 :root 令牌，禁止绕过令牌即兴写死' },
      { no: '34', text: 'html 与 body 必须设 overflow-x: clip，禁止 hidden 或 100vw' },
      { no: '44b', text: '1280×800 首屏内必须同时看得见大标题、一句导语与主按钮' },
    ],
  },
  {
    id: 'color',
    name: '色彩与表面',
    tier: 'Reflex',
    count: 9,
    blurb: '杜绝紫蓝渐变与霓虹光晕，严控卡片嵌套与强调色泛滥。',
    samples: [
      { no: '2a', text: '禁止紫蓝渐变、暗色主题外发光晕或无理由的玻璃拟态堆叠' },
      { no: '4', text: '禁止卡片套卡片，容器层级靠留白、发丝线与纸阶区分' },
    ],
  },
  {
    id: 'type',
    name: '版式与字阶',
    tier: 'Reflex',
    count: 8,
    blurb: '禁止标题内单字斜体或变色强调，拒绝等宽字母拉宽大写标签。',
    samples: [
      { no: '38', text: '正体标题内禁止插入斜体词或单字染色，需要强调就整块换色或加粗' },
      { no: '67', text: '标签、表头、导航链接使用正文字体小一号、正常大小写，不拉大字距' },
    ],
  },
  {
    id: 'layout',
    name: '结构与布局',
    tier: 'Reflex',
    count: 10,
    blurb: '单屏控制在约 80 字以内，1920 宽屏只放留白边距不拉宽行长。',
    samples: [
      { no: '58', text: '单屏文字约 80 字；Hero 首屏只留大标题、一句话与行动按钮' },
      { no: '44d', text: '容器居中封顶：超宽屏幕增长的是两侧留白，正文测度与栅格不膨胀' },
    ],
  },
  {
    id: 'chrome',
    name: '壳层与文案',
    tier: 'Reflex',
    count: 8,
    blurb: '彻底清理悬挂眉题、中点拼串、粘连箭头与虚假状态圆点。',
    samples: [
      { no: '54', text: '禁止在每段标题上方挂小字眉题（eyebrow），直接让标题开口说话' },
      { no: '63', text: '禁止中点拼串元数据、链接末尾粘箭头，或放置无意义状态点' },
    ],
  },
  {
    id: 'motion',
    name: '动效与交互',
    tier: 'Finish',
    count: 9,
    blurb: '只动画 transform 与 opacity，焦点环秒现，弱动效偏好全量兜底。',
    samples: [
      { no: '10a', text: '禁用 transition: all，严禁动画 width、height、top 或 left' },
      { no: '27', text: '所有动效必须响应 prefers-reduced-motion: reduce，无 JS 时内容仍可见' },
    ],
  },
  {
    id: 'access',
    name: '素材与可访问',
    tier: 'Finish',
    count: 8,
    blurb: '真实截图与 755 张开源摄影按需署名，绝不用 emoji 充当功能图标。',
    samples: [
      { no: '46a', text: '严禁编造指标、客户评价、Logo 墙或未经核实的数据计数' },
      { no: '30a', text: '禁止用 emoji 代替界面图标，禁止手绘假浏览器或手机外框' },
    ],
  },
]

export const totalGates = gateGroups.reduce((sum, g) => sum + g.count, 0)

