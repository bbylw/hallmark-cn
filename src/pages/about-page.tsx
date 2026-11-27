import { Link } from 'react-router'
import { ExampleGallery } from '../components/example-gallery'
import { Footer } from '../components/footer'
import { GateScale } from '../components/gate-scale'
import { MacroRail } from '../components/macro-rail'
import { SiteNav } from '../components/site-nav'
import { Reveal } from '../components/ui/reveal'
import { GENRE_FILTERS } from '../data/v2-home'
import { useThemeAttr } from '../theme-attr'

const SPEC = [
  [
    '上游版本',
    'Nutlope/hallmark v2.7.0',
    '50 套材质主题 · 4 大体裁 · 先设计后写码四步工作流',
  ],
  [
    '中文主题站',
    'public/themes-cn/<slug>/',
    '50 套全屏独立中文交互站，1:1 承接上游结构、实拍摄影与交互装置，支持原版对照',
  ],
  [
    '宏观结构',
    '21 种宏观结构骨架',
    '先依内容使命定版式骨架与叙事节奏，再匹配材质皮肤与字体矩阵',
  ],
  [
    '质量关卡',
    '三层关卡 + sloplint',
    'Floor 16 条硬底线 + Reflex 反射门 + Finish 检查，8 宽度真机验证与独立上下文终审',
  ],
  [
    '真实案例库',
    'public/made/ · 21 套样站',
    '14 套真实商业与独立项目案例 + 7 套核心主题样板 + 3 组裸奔对比',
  ],
  [
    '自定义分支',
    'Custom · 4 套本地实景样站',
    '需求超出 50 套目录时从零定制骨架、字体与色彩（可在下方案例库直接打开 Ours、whenshot、深夜拉面台等样本）',
  ],
  [
    '技术栈',
    'Vite 8 · React 19 · TS 7 · Tailwind 4',
    'React Router 8 · Motion 14 · Bun 驱动构建与 Playwright 全站审计',
  ],
]

const WORKFLOW_STEPS = [
  ['01', '先向你索要真实素材', '向用户索取真实产品截图、经营数字或开源实拍，拒绝编造假数据、假客户 Logo 墙或空洞渐变占位。'],
  ['02', '50 套主题发牌或 Custom 定制', '按体裁与气质从 50 套纸墨字体配方中抽取三套不重复候选；若超出目录范围，则进入 Custom 从零计算色相。'],
  ['03', '每次从零编排宏观骨架', '材质只决定纸张、墨色与字体，页面区块顺序、Hero 构图、导航与页脚形态均根据内容使命重新抽取。'],
  ['04', '真机检验与独立上下文终审', '通过 sloplint --render 跑遍 8 个常见视口宽度排查溢出与对比度问题，再交由新上下文子代理冷静终审。'],
]

const GENRE_SAMPLES: Record<string, Array<{ id: string; label: string }>> = {
  editorial: [
    { id: 'editorial', label: 'Editorial · 编辑' },
    { id: 'studio', label: 'Studio · 工作室' },
    { id: 'atelier', label: 'Atelier · 工坊' },
  ],
  'modern-minimal': [
    { id: 'cobalt', label: 'Cobalt · 钴蓝' },
    { id: 'dusk', label: 'Dusk · 暮色' },
    { id: 'dose', label: 'Dose · 剂量' },
  ],
  atmospheric: [
    { id: 'refract', label: 'Refract · 折射' },
    { id: 'ribbon', label: 'Ribbon · 丝带' },
    { id: 'kiln', label: 'Kiln · 窑火' },
  ],
  playful: [
    { id: 'hum', label: 'Hum · 嗡鸣' },
    { id: 'arcade', label: 'Arcade · 街机' },
    { id: 'sticker', label: 'Sticker · 贴纸' },
  ],
}

/**
 * 关于与结构页（Colophon / Architecture）：
 * 同步至 Hallmark v2.7.0，完整呈现设计理念、四步工作流、7 项核心规格、
 * 三层关卡刻度尺（GateScale）、21 种宏观结构导轨（MacroRail）及 21 套本地实景案例（ExampleGallery）。
 */
export function AboutPage() {
  useThemeAttr('almanac')

  return (
    <div className="min-h-dvh bg-paper">
      <SiteNav />
      <main
        id="main"
        className="mx-auto px-(--page-gutter) py-16 sm:py-24"
        style={{ maxWidth: 'var(--page-max)' }}
      >
        <Reveal>
          <div className="meta text-accent-line">Colophon · v2.7.0 架构档案与技术规格</div>
          <h1
            className="display mt-2 text-ink"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              lineHeight: 1.08,
              letterSpacing: 'var(--hm-tracking-display)',
            }}
          >
            关于与结构
          </h1>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左栏：理念、四步工作流与验收底线 */}
          <div
            className="lg:col-span-6 lg:border-r lg:pr-12"
            style={{ borderColor: 'var(--hm-rule)' }}
          >
            <Reveal>
              <p
                className="text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                这是同步自 <strong>Nutlope/hallmark v2.7.0</strong> 的中文展示站。我们没有把 50 套主题做成千篇一律的说明卡片，
                而是将上游 50 个真实独立的主题站点完整引入 <code className="rounded bg-paper-3 px-1.5 py-0.5 font-mono text-xs text-ink">/themes/:id</code>，
                在保留原本结构骨架、实拍摄影与全部交互装置的前提下，完成逐页中文排印与交互脚本汉化。
              </p>
              <p
                className="mt-5 text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                每一页换掉的不止是皮肤：比如 Closewise 夜间银行对账控制台（<Link to="/themes/dusk" className="underline decoration-rule underline-offset-4 hover:text-accent-line">Dusk</Link>）、
                Relay Webhook 类型流与事件重放面板（<Link to="/themes/cobalt" className="underline decoration-rule underline-offset-4 hover:text-accent-line">Cobalt</Link>）、
                Tandem 可拨动 3D 周药盒（<Link to="/themes/dose" className="underline decoration-rule underline-offset-4 hover:text-accent-line">Dose</Link>）、
                Lull 三路雨夜白噪音推子（<Link to="/themes/ribbon" className="underline decoration-rule underline-offset-4 hover:text-accent-line">Ribbon</Link>）、
                Sprout 中文朗读拼词花园（<Link to="/themes/hum" className="underline decoration-rule underline-offset-4 hover:text-accent-line">Hum</Link>）
                以及 Fieldbook 农场测绘账本（<Link to="/themes/furrow" className="underline decoration-rule underline-offset-4 hover:text-accent-line">Furrow</Link>），
                右上与底部浮条还可随时对照官网英文原版。
              </p>
            </Reveal>

            <Reveal className="mt-12" delay={0.05}>
              <h2
                className="display text-ink"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                为什么先定骨架、再谈皮肤
              </h2>
              <p
                className="mt-4 text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                只换颜色和字体的「换肤切换器」无法体现 Hallmark 的本质。同样套用 Kiln 窑火主题，陶艺夜校与器皿商店会长出截然不同的信息顺序；
                同样用 Midnight 午夜，AI 视频切片工具与地下爵士俱乐部也是完全不同的网站形态。
              </p>
              <ol className="mt-6 space-y-4">
                {WORKFLOW_STEPS.map(([no, title, desc]) => (
                  <li key={no} className="hairline flex gap-4 pt-4">
                    <span className="font-mono text-xs font-bold text-accent-line shrink-0 pt-0.5">
                      {no}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-ink">{title}</div>
                      <p
                        className="mt-1 text-xs text-ink-2"
                        style={{ lineHeight: 'var(--lh-relaxed)' }}
                      >
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-12" delay={0.08}>
              <h2
                className="display text-ink"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                验收与品质底线
              </h2>
              <p
                className="mt-4 text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                每次构建后都会执行{' '}
                <code className="rounded bg-paper-3 px-1.5 py-0.5 font-mono text-xs text-ink">
                  bun run build
                </code>{' '}
                与{' '}
                <code className="rounded bg-paper-3 px-1.5 py-0.5 font-mono text-xs text-ink">
                  node .smoke/audit_full_site.mjs
                </code>
                ：在真实浏览器与四个视口宽度（320 / 375 / 768 / 1280px）下遍历全部 52 条站内路由，
                并对全部 50 个独立中文主题站校验 <code className="rounded bg-paper-3 px-1 py-0.5 font-mono text-xs text-ink">zh-CN</code> 文本完整度、图片可用性、横向零溢出与零控制台报错。
              </p>
            </Reveal>
          </div>

          {/* 右栏：技术规格表、规模与四大体裁 */}
          <div className="lg:col-span-6">
            <Reveal delay={0.05}>
              <div className="meta text-muted">技术规格 · Spec Matrix</div>
              <dl className="mt-4">
                {SPEC.map(([k, v, d]) => (
                  <div
                    key={k}
                    className="hairline grid gap-x-4 py-4 sm:grid-cols-[7.5rem_1fr]"
                  >
                    <dt className="font-mono text-xs font-semibold text-accent-line">
                      {k}
                    </dt>
                    <dd>
                      <span className="block text-sm text-ink">{v}</span>
                      <span
                        className="mt-1 block text-xs text-muted"
                        style={{ lineHeight: 'var(--lh-relaxed)' }}
                      >
                        {d}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12" delay={0.08}>
              <div className="meta text-muted">全站资源规模 · v2.7.0</div>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {[
                  ['50', '独立中文主题站'],
                  ['21', '本地案例 (/made/)'],
                  ['21', '宏观结构骨架'],
                  ['4', '核心体裁分类'],
                ].map(([n, label]) => (
                  <div key={label} className="flex flex-col">
                    <span className="display text-3xl font-semibold text-ink">
                      {n}
                    </span>
                    <span className="mt-1 text-xs text-muted">{label}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-12" delay={0.1}>
              <div className="meta text-muted">四大体裁分布 · 按内容语境直达</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {GENRE_FILTERS.filter((g) => g.id !== 'all').map((g) => (
                  <div
                    key={g.id}
                    className="rounded-lg p-3.5"
                    style={{
                      backgroundColor: 'var(--hm-paper-2)',
                      border: 'var(--hm-rule-card) solid var(--hm-rule)',
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-ink">{g.label}</span>
                      <span className="font-mono text-xs text-accent-line">{g.count} 套</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {(GENRE_SAMPLES[g.id] ?? []).map((item) => (
                        <Link
                          key={item.id}
                          to={`/themes/${item.id}`}
                          className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-2 transition-colors hover:border-accent-line hover:text-ink"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* 三层关卡刻度尺 */}
        <div className="hairline mt-20 pt-20 sm:pt-24">
          <div className="mb-8">
            <div className="meta text-accent-line">Quality Gates · 三层防线与硬底线</div>
            <h2
              className="display mt-1 text-ink"
              style={{ fontSize: 'var(--text-2xl)' }}
            >
              不依赖主观感觉的交付标准
            </h2>
          </div>
          <GateScale />
        </div>

        <div className="hairline mt-20">
          <MacroRail />
        </div>
        <div className="hairline">
          <ExampleGallery />
        </div>
      </main>
      <Footer />
    </div>
  )
}
