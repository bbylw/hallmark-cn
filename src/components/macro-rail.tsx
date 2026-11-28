import { ArrowRight, Shuffle } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { macrostructures } from '../data/macrostructures'

interface WireBlock {
  x: number
  y: number
  w: number
  h: number
  kind: 'nav' | 'ink' | 'accent' | 'media' | 'muted' | 'line'
}

interface BlueprintMeta {
  useCase: string
  sampleSlug: string
  sampleLabel: string
  blocks: WireBlock[]
}

const BLUEPRINTS: Record<number, BlueprintMeta> = {
  1: {
    useCase: 'SaaS 能力矩阵 · 硬件规格总览',
    sampleSlug: 'console',
    sampleLabel: 'Console · 控制台',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 48, h: 9, kind: 'ink' },
      { x: 6, y: 28, w: 34, h: 4, kind: 'muted' },
      { x: 6, y: 38, w: 50, h: 28, kind: 'media' },
      { x: 59, y: 38, w: 35, h: 28, kind: 'accent' },
      { x: 6, y: 70, w: 28, h: 22, kind: 'line' },
      { x: 37, y: 70, w: 27, h: 22, kind: 'media' },
      { x: 67, y: 70, w: 27, h: 22, kind: 'line' },
    ],
  },
  2: {
    useCase: '开源历书 · 技术备忘 · 长文叙事',
    sampleSlug: 'almanac',
    sampleLabel: 'Almanac · 年鉴',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 24, y: 18, w: 52, h: 10, kind: 'ink' },
      { x: 24, y: 31, w: 22, h: 3, kind: 'accent' },
      { x: 24, y: 40, w: 52, h: 5, kind: 'muted' },
      { x: 24, y: 48, w: 52, h: 5, kind: 'muted' },
      { x: 24, y: 56, w: 46, h: 5, kind: 'muted' },
      { x: 24, y: 67, w: 52, h: 1, kind: 'line' },
      { x: 24, y: 73, w: 36, h: 6, kind: 'ink' },
      { x: 24, y: 82, w: 52, h: 5, kind: 'muted' },
      { x: 24, y: 90, w: 44, h: 5, kind: 'muted' },
    ],
  },
  3: {
    useCase: '品牌发布页 · 活动宣告 · 视觉首发',
    sampleSlug: 'manifesto',
    sampleLabel: 'Manifesto · 宣言',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 8, y: 25, w: 84, h: 16, kind: 'ink' },
      { x: 18, y: 45, w: 64, h: 16, kind: 'ink' },
      { x: 36, y: 67, w: 28, h: 6, kind: 'accent' },
      { x: 6, y: 82, w: 88, h: 10, kind: 'line' },
    ],
  },
  4: {
    useCase: '跑道配速 · 年报数字 · 核心指标领衔',
    sampleSlug: 'sport',
    sampleLabel: 'Sport · 竞技',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 54, h: 32, kind: 'accent' },
      { x: 64, y: 18, w: 30, h: 10, kind: 'ink' },
      { x: 64, y: 32, w: 30, h: 18, kind: 'muted' },
      { x: 6, y: 57, w: 88, h: 1, kind: 'line' },
      { x: 6, y: 64, w: 27, h: 26, kind: 'media' },
      { x: 36.5, y: 64, w: 27, h: 26, kind: 'media' },
      { x: 67, y: 64, w: 27, h: 26, kind: 'media' },
    ],
  },
  5: {
    useCase: '开发工具 · API 控制台 · 数据客户端',
    sampleSlug: 'cobalt',
    sampleLabel: 'Cobalt · 钴蓝',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 42, h: 10, kind: 'ink' },
      { x: 6, y: 31, w: 36, h: 5, kind: 'muted' },
      { x: 6, y: 40, w: 18, h: 7, kind: 'accent' },
      { x: 52, y: 18, w: 42, h: 74, kind: 'media' },
      { x: 56, y: 24, w: 34, h: 6, kind: 'nav' },
      { x: 56, y: 35, w: 34, h: 12, kind: 'line' },
      { x: 56, y: 51, w: 26, h: 8, kind: 'accent' },
      { x: 6, y: 56, w: 42, h: 36, kind: 'line' },
    ],
  },
  6: {
    useCase: '自由职业收款 · 工具类产品说明',
    sampleSlug: 'coral',
    sampleLabel: 'Coral · 珊瑚',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 32, h: 12, kind: 'ink' },
      { x: 6, y: 34, w: 28, h: 5, kind: 'muted' },
      { x: 6, y: 44, w: 18, h: 7, kind: 'accent' },
      { x: 44, y: 18, w: 50, h: 14, kind: 'media' },
      { x: 44, y: 36, w: 50, h: 14, kind: 'line' },
      { x: 44, y: 54, w: 50, h: 14, kind: 'media' },
      { x: 44, y: 72, w: 50, h: 14, kind: 'line' },
    ],
  },
  7: {
    useCase: '演出厂牌 · 公共倡议 · 观点发声',
    sampleSlug: 'brutal',
    sampleLabel: 'Brutal · 粗野',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 88, h: 14, kind: 'accent' },
      { x: 6, y: 36, w: 58, h: 12, kind: 'ink' },
      { x: 6, y: 53, w: 42, h: 38, kind: 'line' },
      { x: 52, y: 53, w: 42, h: 38, kind: 'media' },
    ],
  },
  8: {
    useCase: '银盐摄影展 · 建筑事务所 · 空间现场',
    sampleSlug: 'darkroom',
    sampleLabel: 'Darkroom · 暗房',
    blocks: [
      { x: 0, y: 0, w: 100, h: 62, kind: 'media' },
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 40, w: 48, h: 10, kind: 'ink' },
      { x: 6, y: 52, w: 18, h: 6, kind: 'accent' },
      { x: 6, y: 69, w: 42, h: 24, kind: 'line' },
      { x: 52, y: 69, w: 42, h: 24, kind: 'line' },
    ],
  },
  9: {
    useCase: '独立刊物 · 书评选读 · 长评论集',
    sampleSlug: 'editorial',
    sampleLabel: 'Editorial · 编辑',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 14, y: 20, w: 4, h: 24, kind: 'accent' },
      { x: 22, y: 20, w: 66, h: 10, kind: 'ink' },
      { x: 22, y: 34, w: 56, h: 10, kind: 'ink' },
      { x: 22, y: 49, w: 28, h: 4, kind: 'muted' },
      { x: 6, y: 62, w: 88, h: 1, kind: 'line' },
      { x: 6, y: 69, w: 42, h: 23, kind: 'media' },
      { x: 52, y: 69, w: 42, h: 23, kind: 'line' },
    ],
  },
  10: {
    useCase: '字体发布样本 · 古籍数字阅览室',
    sampleSlug: 'specimen',
    sampleLabel: 'Specimen · 字样',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 10, h: 68, kind: 'line' },
      { x: 20, y: 18, w: 74, h: 24, kind: 'ink' },
      { x: 20, y: 48, w: 74, h: 1, kind: 'line' },
      { x: 20, y: 54, w: 35, h: 32, kind: 'media' },
      { x: 59, y: 54, w: 35, h: 14, kind: 'muted' },
      { x: 59, y: 74, w: 22, h: 8, kind: 'accent' },
    ],
  },
  11: {
    useCase: '植物种苗目录 · 精酿酒单 · SKU 货架',
    sampleSlug: 'garden',
    sampleLabel: 'Garden · 植物园',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 56, h: 8, kind: 'ink' },
      { x: 6, y: 31, w: 20, h: 28, kind: 'media' },
      { x: 29, y: 31, w: 20, h: 28, kind: 'media' },
      { x: 51, y: 31, w: 20, h: 28, kind: 'accent' },
      { x: 74, y: 31, w: 20, h: 28, kind: 'media' },
      { x: 6, y: 63, w: 20, h: 28, kind: 'line' },
      { x: 29, y: 63, w: 20, h: 28, kind: 'line' },
      { x: 51, y: 63, w: 20, h: 28, kind: 'line' },
      { x: 74, y: 63, w: 20, h: 28, kind: 'line' },
    ],
  },
  12: {
    useCase: '创始人公开信 · 舒缓芳疗 · 个人声明',
    sampleSlug: 'bloom',
    sampleLabel: 'Bloom · 绽放',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 20, y: 20, w: 22, h: 5, kind: 'accent' },
      { x: 20, y: 30, w: 60, h: 8, kind: 'ink' },
      { x: 20, y: 44, w: 60, h: 4, kind: 'muted' },
      { x: 20, y: 52, w: 60, h: 4, kind: 'muted' },
      { x: 20, y: 60, w: 54, h: 4, kind: 'muted' },
      { x: 20, y: 68, w: 60, h: 4, kind: 'muted' },
      { x: 20, y: 79, w: 24, h: 8, kind: 'line' },
    ],
  },
  13: {
    useCase: '交通时刻导视 · 公共设施索引 · 链接目录',
    sampleSlug: 'wayfind',
    sampleLabel: 'Wayfind · 导视',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 40, h: 8, kind: 'ink' },
      { x: 6, y: 31, w: 88, h: 11, kind: 'accent' },
      { x: 6, y: 45, w: 88, h: 11, kind: 'line' },
      { x: 6, y: 59, w: 88, h: 11, kind: 'media' },
      { x: 6, y: 73, w: 88, h: 11, kind: 'line' },
      { x: 6, y: 87, w: 88, h: 7, kind: 'muted' },
    ],
  },
  14: {
    useCase: '夜间自动对账 · 分阶段引导流程',
    sampleSlug: 'dusk',
    sampleLabel: 'Dusk · 暮色',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 50, h: 9, kind: 'ink' },
      { x: 6, y: 33, w: 12, h: 10, kind: 'accent' },
      { x: 22, y: 33, w: 72, h: 10, kind: 'media' },
      { x: 6, y: 49, w: 12, h: 10, kind: 'line' },
      { x: 22, y: 49, w: 72, h: 10, kind: 'media' },
      { x: 6, y: 65, w: 12, h: 10, kind: 'line' },
      { x: 22, y: 65, w: 72, h: 10, kind: 'media' },
      { x: 6, y: 81, w: 12, h: 10, kind: 'line' },
      { x: 22, y: 81, w: 72, h: 10, kind: 'media' },
    ],
  },
  15: {
    useCase: '香氛工坊 · 建筑事务 · 叙事与证据对开',
    sampleSlug: 'atelier',
    sampleLabel: 'Atelier · 工坊',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 42, h: 34, kind: 'ink' },
      { x: 52, y: 18, w: 42, h: 34, kind: 'media' },
      { x: 6, y: 57, w: 42, h: 34, kind: 'media' },
      { x: 52, y: 57, w: 42, h: 34, kind: 'accent' },
    ],
  },
  16: {
    useCase: '家庭健康协作 · 固定说明配滚动界面',
    sampleSlug: 'dose',
    sampleLabel: 'Dose · 剂量',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 19, w: 34, h: 11, kind: 'ink' },
      { x: 6, y: 34, w: 30, h: 6, kind: 'muted' },
      { x: 6, y: 46, w: 22, h: 7, kind: 'accent' },
      { x: 46, y: 18, w: 48, h: 35, kind: 'media' },
      { x: 46, y: 57, w: 48, h: 35, kind: 'media' },
    ],
  },
  17: {
    useCase: '设计事务所 · 字标工程图版 · 字体官网',
    sampleSlug: 'studio',
    sampleLabel: 'Studio · 工作室',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 18, w: 88, h: 32, kind: 'ink' },
      { x: 74, y: 20, w: 18, h: 6, kind: 'accent' },
      { x: 6, y: 56, w: 28, h: 34, kind: 'line' },
      { x: 37, y: 56, w: 57, h: 14, kind: 'muted' },
      { x: 37, y: 74, w: 26, h: 16, kind: 'media' },
      { x: 67, y: 74, w: 27, h: 16, kind: 'media' },
    ],
  },
  18: {
    useCase: '室内建材展厅 · 可筛选作品网格',
    sampleSlug: 'terrazzo',
    sampleLabel: 'Terrazzo · 水磨石',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 16, h: 6, kind: 'accent' },
      { x: 25, y: 17, w: 16, h: 6, kind: 'line' },
      { x: 44, y: 17, w: 16, h: 6, kind: 'line' },
      { x: 6, y: 29, w: 27, h: 28, kind: 'media' },
      { x: 36.5, y: 29, w: 27, h: 28, kind: 'media' },
      { x: 67, y: 29, w: 27, h: 28, kind: 'media' },
      { x: 6, y: 62, w: 27, h: 28, kind: 'line' },
      { x: 36.5, y: 62, w: 27, h: 28, kind: 'line' },
      { x: 67, y: 62, w: 27, h: 28, kind: 'line' },
    ],
  },
  19: {
    useCase: '农场田间测绘 · 空间平面图 · 系统拓扑',
    sampleSlug: 'furrow',
    sampleLabel: 'Furrow · 犁沟',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 88, h: 52, kind: 'line' },
      { x: 14, y: 26, w: 24, h: 18, kind: 'media' },
      { x: 42, y: 24, w: 20, h: 22, kind: 'accent' },
      { x: 66, y: 30, w: 20, h: 26, kind: 'media' },
      { x: 18, y: 49, w: 30, h: 14, kind: 'muted' },
      { x: 6, y: 74, w: 42, h: 17, kind: 'ink' },
      { x: 52, y: 74, w: 42, h: 17, kind: 'media' },
    ],
  },
  20: {
    useCase: '独立活动广场 · 精选与分类多入口浏览',
    sampleSlug: 'carnival',
    sampleLabel: 'Carnival · 狂欢节',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 58, h: 28, kind: 'accent' },
      { x: 68, y: 17, w: 26, h: 28, kind: 'media' },
      { x: 6, y: 50, w: 88, h: 7, kind: 'line' },
      { x: 6, y: 62, w: 28, h: 28, kind: 'ink' },
      { x: 37, y: 62, w: 27, h: 28, kind: 'media' },
      { x: 67, y: 62, w: 27, h: 28, kind: 'muted' },
    ],
  },
  21: {
    useCase: '命令行工具 · 交互沙盒与实时代码试验场',
    sampleSlug: 'terminal',
    sampleLabel: 'Terminal · 终端',
    blocks: [
      { x: 6, y: 6, w: 88, h: 6, kind: 'nav' },
      { x: 6, y: 17, w: 42, h: 74, kind: 'line' },
      { x: 11, y: 24, w: 32, h: 6, kind: 'ink' },
      { x: 11, y: 34, w: 28, h: 5, kind: 'muted' },
      { x: 11, y: 43, w: 32, h: 5, kind: 'muted' },
      { x: 11, y: 52, w: 20, h: 8, kind: 'accent' },
      { x: 52, y: 17, w: 42, h: 74, kind: 'media' },
      { x: 58, y: 28, w: 30, h: 22, kind: 'ink' },
      { x: 58, y: 56, w: 24, h: 8, kind: 'accent' },
    ],
  },
}

/**
 * 21 种宏观结构交互蓝图台：
 * 在深黑展区内呈现左侧实景骨架线框舞台与右侧 21 格矩阵，
 * 点击任意骨架或按「随机抽一个骨架」实时切换空间构图与代表中文主题直达链接。
 */
export function MacroRail() {
  const [activeIndex, setActiveIndex] = useState(0)

  const current = macrostructures[activeIndex] ?? macrostructures[0]
  const bp = BLUEPRINTS[current.no] ?? BLUEPRINTS[1]

  function drawRandom() {
    let next = activeIndex
    if (macrostructures.length > 1) {
      while (next === activeIndex) {
        next = Math.floor(Math.random() * macrostructures.length)
      }
    }
    setActiveIndex(next)
  }

  return (
    <section className="ab-dark" id="shapes" aria-labelledby="shapes-title">
      <div className="wrap">
        <div className="head head--on-ink">
          <h2 id="shapes-title">21 种宏观结构骨架</h2>
          <div className="head__sub">
            <p>
              Hallmark 不从千篇一律的居中卡片流出发。每次构筑都会依据内容使命抽选或匹配专属版式骨架，决定标题位置、证据节奏与图文关系，再套上 50 套纸墨字体材质之一。
            </p>
            <button
              type="button"
              onClick={drawRandom}
              className="btn btn--on-ink mt-4"
              aria-label="随机抽取一种宏观结构骨架"
            >
              <Shuffle size={15} weight="bold" aria-hidden />
              <span>随机抽一个骨架</span>
            </button>
          </div>
        </div>

        <div className="ab-bp">
          {/* 左侧：实时蓝图线框舞台 */}
          <div className="ab-bp__stage" aria-live="polite">
            <div className="ab-bp__top">
              <span className="ab-bp__badge">
                No. {String(current.no).padStart(2, '0')} · {current.zh}
              </span>
              <span className="ab-bp__en">{current.name}</span>
            </div>

            <div className="ab-wire" role="img" aria-label={`${current.zh}（${current.name}）空间构图线框示意`}>
              {bp.blocks.map((blk, idx) => (
                <span
                  key={`${current.no}-${idx}`}
                  className={`ab-wire__block ab-wire__block--${blk.kind}`}
                  style={{
                    left: `${blk.x}%`,
                    top: `${blk.y}%`,
                    width: `${blk.w}%`,
                    height: `${blk.h}%`,
                  }}
                />
              ))}
            </div>

            <h3 className="ab-bp__title">
              {current.zh}（{current.name}）
            </h3>
            <p className="ab-bp__desc">{current.desc}</p>

            <div className="ab-bp__foot">
              <span className="ab-bp__use">适用：{bp.useCase}</span>
              <Link to={`/themes/${bp.sampleSlug}`} className="ab-bp__cta">
                <span>代表主题站：{bp.sampleLabel}</span>
                <ArrowRight size={14} weight="bold" aria-hidden />
              </Link>
            </div>
          </div>

          {/* 右侧：21 种结构可选矩阵 */}
          <ul className="ab-bp__grid" aria-label="21 种宏观结构列表">
            {macrostructures.map((m, i) => {
              const active = i === activeIndex
              return (
                <li key={m.name}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-pressed={active}
                    className="ab-bp__cell"
                  >
                    <span className="ab-bp__cell-top">
                      <span>{String(m.no).padStart(2, '0')}</span>
                      <span>{active ? '当前' : '预览'}</span>
                    </span>
                    <span className="ab-bp__cell-zh">{m.zh}</span>
                    <span className="ab-bp__cell-en">{m.name}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
