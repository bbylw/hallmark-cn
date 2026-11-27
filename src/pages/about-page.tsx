import { ExampleGallery } from '../components/example-gallery'
import { Footer } from '../components/footer'
import { MacroRail } from '../components/macro-rail'
import { Reveal } from '../components/ui/reveal'
import { SiteNav } from '../components/site-nav'
import { useThemeAttr } from '../theme-attr'

const SPEC = [
  ['上游版本', 'Nutlope/hallmark v2.0.0', '50 套材质主题 · 三层关卡 · 755 张开源实拍'],
  ['主题色值', 'references/themes/*.md', '50 套 OKLCH 纸墨信号、字体与圆角逐条同步'],
  ['宏观结构', 'references/macrostructures.md', '21 种结构骨架 + 材质范围（Range）自由组合'],
  ['三层关卡', 'references/gates.md', 'Floor 16 条硬底线 + Reflex 反射门 + Finish 检查'],
  ['案例截图', 'docs/screenshots', '14 张高清样张，压成 webp 并留 jpg 兜底'],
  ['技术栈', 'Vite 8 · React 19 · TS 7 · Tailwind 4', 'Motion 13，Bun 驱动依赖'],
  ['字体矩阵', 'Fontsource + Google Fonts', '本地变量字体与 v2 主题按需字体并行加载'],
]

/**
 * 关于页（02/24）：
 * 宏观结构采用 Long Document / Colophon（出版物末尾技术规格与版权页）。
 * 左侧为设计哲学论述与验收规范，右侧为等宽技术矩阵与统计总览，中间贯穿发丝分割线。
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
          <div className="meta text-accent-line">Colophon · 出版版权页与技术规范</div>
          <h1
            className="display mt-2 text-ink"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              lineHeight: 1.06,
              letterSpacing: 'var(--hm-tracking-display)',
            }}
          >
            关于这个站
          </h1>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左栏：哲学与验收 */}
          <div
            className="lg:col-span-6 lg:border-r lg:pr-12"
            style={{ borderColor: 'var(--hm-rule)' }}
          >
            <Reveal>
              <p
                className="text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                这是一个用来展示 Hallmark v2 设计哲学的站。它没有把 50 套主题塞进一个下拉菜单里敷衍切换，
                而是给每套材质都开了独立 URL：其中 20 套保留了深度定制的专属交互装置页，另外 30 套 v2 新增材质配齐了 OKLCH 令牌实验室与排印档案页。
              </p>
              <p
                className="mt-5 text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                每页换的不只是颜色。标题放在哪、正文怎么组织、分隔线用什么语言、
                按钮怎么说话、导航和页脚长什么样，全都不同。每页还带一个只属于它的装置，
                比如种苗目录用的是一条耐寒温度轴，孔版印刷展可以拖着看套印错位，
                可变字体那一页拖滑块时字重和圆头半径会一起走。
              </p>
            </Reveal>

            <Reveal className="mt-12" delay={0.05}>
              <h2
                className="display text-ink"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                为什么不做简单配色切换器
              </h2>
              <p
                className="mt-4 text-md text-ink-2"
                style={{ lineHeight: 'var(--lh-relaxed)' }}
              >
                切换器换的只有配色，结构没动，看不出 Hallmark 真正在做的事。
                Hallmark 的区别是「两个需求长出两个完全不同的站点」，那就必须真的是两个站点。
              </p>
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
                <code className="rounded bg-paper-3 px-1.5 py-0.5 font-mono text-xs text-ink">
                  npm run verify
                </code>{' '}
                会启动真实环境将 53 条独立路由逐页跑一遍：WCAG 对比度、横向溢出、
                控件折行、图片加载、控制台报错、单一 h1 语义层级，以及 reduced-motion 下的可访问性。
              </p>
            </Reveal>
          </div>

          {/* 右栏：技术规格表 */}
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
                      <span className="mt-1 block text-xs text-muted" style={{ lineHeight: 'var(--lh-relaxed)' }}>
                        {d}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12" delay={0.08}>
              <div className="meta text-muted">全站页面规模</div>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-8 gap-y-4">
                {[
                  ['20', '深度交互主题页'],
                  ['30', 'v2 材质档案页'],
                  ['3', '索引 / 关于 / Custom'],
                ].map(([n, label]) => (
                  <span key={label} className="flex items-baseline gap-2.5">
                    <span className="display text-3xl font-semibold text-ink">
                      {n}
                    </span>
                    <span className="text-xs text-muted">{label}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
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
