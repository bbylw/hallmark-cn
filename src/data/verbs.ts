export interface Verb {
  id: string
  cmd: string
  zh: string
  summary: string
  detail: string
  points: string[]
  output: string
}

/** Hallmark v2.0.0 四个核心入口：默认构建 + 三大显式能力。 */
export const verbs: Verb[] = [
  {
    id: 'build',
    cmd: 'hallmark <prompt>',
    zh: '构建',
    summary: '从需求出发，抽 3 套材质与页面解剖构建全新 UI。',
    detail:
      '默认流程。先做 Pre-flight 预扫描并询问素材（绝不凭空编造数字与截图），再用 theme.mjs deal 抽取 3 套适配材质主题、draw 抽取页面解剖结构，先独立做出首屏冷评再跑 sloplint --render 八宽度校验。',
    points: [
      'Pre-flight 预扫描：优先读根目录 design.md / 真实品牌规范，或直接抓取正在运行的产品截图',
      '先做 Hero 首屏并冷评通过，再展开其余章节，每屏控制约 80 字聚焦单一核心动作',
      '内置 755 张 Wikimedia 开源实拍照片库，按主题自动配图并落款署名',
    ],
    output: '自包含页面 + tokens.css + .hallmark/log.json',
  },
  {
    id: 'redesign',
    cmd: '/hallmark redesign <path>',
    zh: '重做',
    summary: '保留全部内容与交互接线，彻底换掉视觉与布局结构。',
    detail:
      '显式点名才触发。先用 sloplint --before 记录原有每一条链接、表单字段、事件处理与标题，重做完成后用 sloplint --kept 强制核对无一遗漏，最后交付改前/改后对比视图。',
    points: [
      '支持全量重做，或声明「keep the layout」仅换材质、或「polish」仅清除 AI 模板痕迹',
      'sloplint --before 与 --kept 双重护航，任何链接、按钮或表单字段丢失都会直接拦截',
      '默认绝不触碰未点名的现有页面，只按目标项目自身的规范改写',
    ],
    output: '同一份内容与接线 + 新视觉前后对比',
  },
  {
    id: 'audit',
    cmd: '/hallmark audit <path>',
    zh: '审计',
    summary: '对照 Floor / Reflex / Finish 三层关卡评分，只出报告。',
    detail:
      '读取目标页面并运行浏览器检查，对照不可豁免的 Floor 底线、可记录豁免的 Reflex 反射门与工艺级的 Finish 检查逐项排查，返回按严重度排序的整改清单。只审计，不改任何一行代码。',
    points: [
      '区分绝不放行的 Floor 阻塞项（对比度、溢出、假数据、紫蓝渐变）与可记录豁免的 Reflex 项',
      '联合 sloplint --render 在 8 个视口宽度下做真实渲染排查与独立上下文复核',
      '零侵入输出修复优先级清单，方便团队或代理逐条精准修补',
    ],
    output: '分级整改报告（Floor / Reflex / Finish）',
  },
  {
    id: 'custom',
    cmd: 'hallmark custom <prompt>',
    zh: '定制',
    summary: '脱离 50 套目录，仅守 Floor 与 direction.md 从零设计。',
    detail:
      '当用户明确要求 custom 或需求指向一套全新概念时，Hallmark 放下所有预设主题、组件与调色配方，只保留 Floor 底线、关卡与 direction.md 短指导，围绕这个客户独一无二的想法从零搭建。',
    points: [
      '无预设纸色、无预设组件、无预设字体组合，一切从需求的物理隐喻现算',
      '同样受 16 条 Floor 底线与 sloplint --render 实机八宽度校验约束',
      '完成后可将整套定制决策锁定并导出为可移植的 design.md',
    ],
    output: '独一无二的定制系统 + 可选 design.md',
  },
]
