import { Link } from 'react-router'
import { ExampleGallery } from '../components/example-gallery'
import { GateScale } from '../components/gate-scale'
import { MacroRail } from '../components/macro-rail'
import { V2Footer } from '../components/v2/V2Footer'
import { V2Nav } from '../components/v2/V2Nav'
import { GENRE_FILTERS } from '../data/v2-home'
import '../styles/v2-about.css'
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
    '68 道三层关卡 + sloplint',
    'Floor 16 条硬底线 + Reflex 35 条反射门 + Finish 17 条工艺检查，8 宽度真机扫描与独立子代理终审',
  ],
  [
    '真实案例库',
    'public/made/ · 21 套样站',
    '14 套真实商业与独立项目案例（含 4 套 Custom 从零定制）+ 7 套中文主题代表站',
  ],
  [
    '技术栈',
    'Vite 8.4 · React 19.3 · TS 7 · Tailwind 4.3',
    'React Router 8.5 · Motion 14.14 · pnpm 驱动构建与 Playwright 全站审计',
  ],
]

const WORKFLOW_STEPS = [
  [
    '01',
    '先向你索要真实素材',
    '优先索取产品真实截图、真实业务数字与开源实拍照片，绝不凭空编造指标、假客户评价或空洞渐变占位。',
  ],
  [
    '02',
    '50 套发牌或 Custom 从零定制',
    '依据内容语境从四大体裁、50 套纸墨字体配方中抽取三套不重复候选；若需求超出目录范围，则跳出目录进入 Custom 从零定制。',
  ],
  [
    '03',
    '每次从零编排宏观骨架',
    '主题只决定纸墨与字体材质，页面区块顺序、Hero 构图、导航与页脚形态都会按业务使命重新决定，杜绝「套模板」。',
  ],
  [
    '04',
    '8 宽度实机检查与冷眼终审',
    '生成后运行 sloplint --render 遍历 8 个常见视口宽度排查溢出与对比度问题，并由新上下文子代理进行独立终审。',
  ],
]

const GENRE_SWATCHES: Record<string, string> = {
  editorial: '#0F0F0E',
  'modern-minimal': '#FC4C02',
  atmospheric: '#3A3A37',
  playful: '#8E8E88',
}

/**
 * 关于与结构页（Hallmark v2.7.0 Architectural Manual）：
 * 与首页共用 .hm-v2 设计语言、自适应顶部导航（V2Nav）与深色安装页脚（V2Footer），
 * 集中呈现设计哲学、四步工作流、技术规格、21 种宏观结构蓝图台、68 道三层质量关卡与 21 套本地实景案例库。
 */
export function AboutPage() {
  useThemeAttr('hallmark-v2')

  return (
    <div className="hm-v2 ab-page min-h-dvh">
      <V2Nav />
      <main id="main">
        {/* 1. Colophon Hero + Architectural Telemetry Sheet */}
        <section className="ab-hero" id="top" aria-labelledby="about-title">
          <div className="bg" aria-hidden="true">
            <div className="guides guides--l" />
            <div className="guides guides--r" />
          </div>

          <div className="wrap ab-hero__grid">
            <div className="ab-hero__copy">
              <div className="ab-kicker">
                <span className="ab-kicker__dot" aria-hidden="true" />
                <span>COLOPHON · HALLMARK V2.7.0</span>
              </div>
              <h1 id="about-title">关于与结构</h1>
              <p className="ab-hero__lead">
                这是一个 1:1 同步并完整中文化的 <strong>Hallmark v2.7.0</strong> 架构说明与实景展览馆。
                它拒绝用千篇一律的「换肤卡片」敷衍展示，而是将全部 50 套上游独立主题站引入{' '}
                <code>/themes/:id</code>，保留每套作品独有的版式骨架、摄影语境与交互装置。
              </p>

              <nav className="ab-jumps" aria-label="页面章节跳转">
                <a className="ab-jump" href="#spec">
                  <span>01</span> 技术规格与工作流
                </a>
                <a className="ab-jump" href="#shapes">
                  <span>02</span> 21 种宏观骨架蓝图
                </a>
                <a className="ab-jump" href="#gates">
                  <span>03</span> 68 道三层质量关卡
                </a>
                <a className="ab-jump" href="#work">
                  <span>04</span> 21 套实景案例库
                </a>
              </nav>
            </div>

            <aside className="ab-telem" aria-label="全站资源规模总览">
              <div className="ab-telem__head">
                <span>HALLMARK CN · TELEMETRY</span>
                <span className="ab-telem__ver">v2.7.0</span>
              </div>

              <div className="ab-metrics">
                <div>
                  <div className="ab-metric__val">50</div>
                  <div className="ab-metric__label">全屏中文独立主题站</div>
                </div>
                <div>
                  <div className="ab-metric__val">21</div>
                  <div className="ab-metric__label">宏观结构版式骨架</div>
                </div>
                <div>
                  <div className="ab-metric__val">68</div>
                  <div className="ab-metric__label">三层自动化质量关卡</div>
                </div>
                <div>
                  <div className="ab-metric__val">21</div>
                  <div className="ab-metric__label">本地实景可交互案例</div>
                </div>
              </div>

              <div className="ab-genres">
                <div className="ab-genres__label">
                  <span>50 套主题体裁配比</span>
                  <span>100% 独立交互页面</span>
                </div>
                <div className="ab-bar" aria-hidden="true">
                  {GENRE_FILTERS.filter((g) => g.id !== 'all').map((g) => (
                    <span
                      key={g.id}
                      className="ab-bar__seg"
                      style={{
                        width: `${(g.count / 50) * 100}%`,
                        backgroundColor: GENRE_SWATCHES[g.id] ?? 'var(--muted)',
                      }}
                    />
                  ))}
                </div>
                <div className="ab-genre-list">
                  {GENRE_FILTERS.filter((g) => g.id !== 'all').map((g) => (
                    <Link
                      key={g.id}
                      to="/#themes"
                      className="ab-genre-item"
                      style={{ textDecoration: 'none' }}
                    >
                      <span className="ab-genre-item__name">
                        <span
                          className="ab-genre-item__swatch"
                          style={{
                            backgroundColor:
                              GENRE_SWATCHES[g.id] ?? 'var(--muted)',
                          }}
                          aria-hidden="true"
                        />
                        {g.label}
                      </span>
                      <span className="ab-genre-item__count">{g.count} 套</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Philosophy, 4-Step Workflow & Spec Matrix */}
        <section className="ab-sec" id="spec" aria-labelledby="philosophy-title">
          <div className="wrap ab-split">
            <div className="ab-split__left">
              <h2 className="ab-h2" id="philosophy-title">
                为什么先定骨架、再谈皮肤
              </h2>
              <p className="ab-prose">
                只换配色和字体的「换肤切换器」看不出 Hallmark 的本质。每一页真正不同的，是信息的叙事方式与专属装置：例如{' '}
                <Link to="/themes/dusk" className="ab-link-inline">
                  Dusk（Closewise 夜间对账控制台）
                </Link>
                、
                <Link to="/themes/cobalt" className="ab-link-inline">
                  Cobalt（Relay Webhook 事件流）
                </Link>
                、
                <Link to="/themes/dose" className="ab-link-inline">
                  Dose（Tandem 可拨动 3D 药盒）
                </Link>
                、
                <Link to="/themes/ribbon" className="ab-link-inline">
                  Ribbon（Lull 三路雨夜白噪音推子）
                </Link>
                、
                <Link to="/themes/hum" className="ab-link-inline">
                  Hum（Sprout 中文朗读拼词花园）
                </Link>
                与{' '}
                <Link to="/themes/furrow" className="ab-link-inline">
                  Furrow（Fieldbook 农场测绘账本）
                </Link>
                ——哪怕套用同一个材质，不同业务依然会长出截然不同的结构。
              </p>

              <ol className="ab-steps">
                {WORKFLOW_STEPS.map(([no, title, desc]) => (
                  <li key={no}>
                    <span className="ab-steps__no">{no}</span>
                    <div>
                      <div className="ab-steps__title">{title}</div>
                      <p className="ab-steps__desc">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="ab-split__right">
              <div className="ab-spec">
                <div className="ab-spec__head">
                  <span className="text-sm font-semibold text-ink">
                    技术规格 · Spec Matrix
                  </span>
                  <span className="ab-spec__label">v2.7.0 SYNCED</span>
                </div>

                <dl className="ab-spec__dl">
                  {SPEC.map(([k, v, d]) => (
                    <div key={k} className="ab-spec__row">
                      <dt>{k}</dt>
                      <dd>
                        <span className="ab-spec__v">{v}</span>
                        <span className="ab-spec__d">{d}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="ab-verify">
                <strong>全站验收纪律：</strong>每次发布前执行{' '}
                <code>pnpm run build</code> 与{' '}
                <code>node .smoke/audit_full_site.mjs</code>，在四个桌面与移动端视口（320 / 375 / 768 / 1280px）下遍历全部 52 条站内路由，并核查全部 50 个{' '}
                <code>/themes-cn/</code> 独立中文站点的 <code>zh-CN</code> 完整度、图片可用性、零横向溢出与零控制台报错。
              </div>
            </div>
          </div>
        </section>

        {/* 3. Dark Obsidian 21-Macrostructure Blueprint Studio */}
        <MacroRail />

        {/* 4. 68-Gate Precision Ruler */}
        <GateScale />

        {/* 5. 21 Local Playable Case Studies */}
        <ExampleGallery />
      </main>
      <V2Footer />
    </div>
  )
}
