import { useEffect, useState } from 'react'
import { ArrowSquareOut } from '@phosphor-icons/react'
import { CopyButton } from '../../components/ui/copy-button'
import type { ThemePage } from '../../data/pages'
import { genres, themeById } from '../../data/themes'

const TOKEN_SWATCHES = [
  { key: 'paper', label: '纸基', varName: '--hm-paper' },
  { key: 'paper-2', label: '次纸', varName: '--hm-paper-2' },
  { key: 'paper-3', label: '槽底', varName: '--hm-paper-3' },
  { key: 'ink', label: '主墨', varName: '--hm-ink' },
  { key: 'ink-2', label: '次墨', varName: '--hm-ink-2' },
  { key: 'muted', label: '辅助墨', varName: '--hm-muted' },
  { key: 'rule', label: '细线', varName: '--hm-rule' },
  { key: 'accent', label: '强调信号', varName: '--hm-accent' },
  { key: 'cta', label: '按钮底色', varName: '--hm-cta-bg' },
] as const

export function MaterialShowcasePage({ page }: { page: ThemePage }) {
  const theme = themeById.get(page.theme)
  const genreObj = genres.find((g) => g.id === theme?.genre)
  const [sampleInput, setSampleInput] = useState('')
  const [clickedDemo, setClickedDemo] = useState(false)

  // 动态按需加载该 v2 主题的 Google Fonts 样式表
  useEffect(() => {
    const linkHref = theme?.fontLink
    if (!linkHref) return
    const linkId = `hm-v2-font-${page.theme}`
    if (document.getElementById(linkId)) return
    const link = document.createElement('link')
    link.id = linkId
    link.rel = 'stylesheet'
    link.href = linkHref
    document.head.appendChild(link)
  }, [page.theme, theme?.fontLink])

  const upstreamDemoUrl = `https://www.usehallmark.com/themes/${page.theme}/`
  const upstreamSpecUrl = `https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/themes/${page.theme}.md`

  const tokenCssSnippet = `/* Hallmark v2.0.0 · ${theme?.name ?? page.theme} */
[data-theme="${page.theme}"] {
  /* paper: ${theme?.band ?? ''} · display: ${theme?.displayFace ?? ''} */
  --hm-paper: var(--hm-paper);
  --hm-ink: var(--hm-ink);
  --hm-accent: var(--hm-accent);
}`

  return (
    <main
      id="main"
      className="mx-auto px-(--page-gutter) py-14 sm:py-20"
      style={{ maxWidth: 'var(--page-max)' }}
    >
      {/* 首屏：材质标题、姿态标签、调用指令与双出口按钮 */}
      <section className="grid gap-10 border-b border-rule pb-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span
              className="rounded px-2 py-0.5 font-mono text-ink"
              style={{
                backgroundColor: 'var(--hm-paper-2)',
                border: 'var(--hm-rule-card) solid var(--hm-rule)',
              }}
            >
              Hallmark v2.0.0 · {genreObj?.zh ?? theme?.genre}
            </span>
            <span className="font-mono">{theme?.band}纸</span>
            {theme?.posture ? (
              <span className="font-mono">posture: {theme.posture}</span>
            ) : null}
          </div>

          <h1
            className="display mt-5 text-ink text-balance"
            style={{
              fontSize: 'var(--text-display)',
              lineHeight: 1.06,
              letterSpacing: 'var(--hm-tracking-display)',
              overflowWrap: 'break-word',
              minWidth: 0,
            }}
          >
            {theme?.name ?? page.theme}
            <span className="ml-3 text-accent-line font-normal">
              {theme?.zh}
            </span>
          </h1>

          <p
            className="mt-5 max-w-[54ch] text-lg text-ink-2 text-pretty"
            style={{ lineHeight: 'var(--lh-relaxed)' }}
          >
            {page.standfirst}
          </p>

          {theme?.material ? (
            <p
              className="mt-4 max-w-[60ch] font-mono text-xs text-muted text-pretty"
              style={{ lineHeight: 1.75 }}
            >
              Material spec: {theme.material}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={upstreamDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-medium"
            >
              <span>访问官方 v2 实景页面</span>
              <ArrowSquareOut size={16} weight="bold" aria-hidden />
            </a>
            <a
              href={upstreamSpecUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-2 px-5 py-3 text-sm font-medium"
            >
              <span>查看上游材质源码 (.md)</span>
            </a>
          </div>
        </div>

        {/* 右侧：Prompt 与摄影参数卡 */}
        <div
          className="lg:col-span-4 p-5"
          style={{
            backgroundColor: 'var(--hm-paper-2)',
            border: 'var(--hm-rule-card) solid var(--hm-rule)',
            borderRadius: 'var(--hm-radius-card)',
            boxShadow: 'var(--hm-shadow-card)',
          }}
        >
          <div className="flex items-center justify-between gap-2 border-b border-rule pb-2.5">
            <span className="font-mono text-xs text-muted">示例 Prompt</span>
            <CopyButton
              value={page.prompt}
              ariaLabel="复制示例调用指令"
              className="btn-ghost px-2 py-1 font-mono text-xs"
            />
          </div>
          <code
            className="mt-3 block font-mono text-xs text-ink break-words"
            style={{ lineHeight: 1.7 }}
          >
            {page.prompt}
          </code>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-rule pt-4 text-xs">
            <div>
              <dt className="text-muted">展示字体</dt>
              <dd className="mt-0.5 font-medium text-ink">
                {theme?.displayFace}
              </dd>
            </div>
            <div>
              <dt className="text-muted">正文字体</dt>
              <dd className="mt-0.5 font-medium text-ink">
                {theme?.bodyFace}
              </dd>
            </div>
            <div>
              <dt className="text-muted">摄影处理</dt>
              <dd className="mt-0.5 font-mono text-ink">
                {theme?.photo || 'natural'}
              </dd>
            </div>
            <div>
              <dt className="text-muted">官方实景构图</dt>
              <dd className="mt-0.5 text-ink">
                {theme?.pictured || 'Material Specimen'}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 交互装置：OKLCH 材质色板与真实控件试验台 */}
      <section id="detail" className="py-14 border-b border-rule">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-accent-line">
              Material Lab · 材质令牌实验室
            </div>
            <h2
              className="display mt-1 text-2xl text-ink"
              style={{ letterSpacing: 'var(--hm-tracking-display)' }}
            >
              OKLCH 色阶、排印与控件表面
            </h2>
          </div>
          <CopyButton
            value={tokenCssSnippet}
            ariaLabel="复制当前主题令牌声明"
            className="btn-ghost px-3 py-1.5 font-mono text-xs"
          />
        </div>

        {/* 9 阶色板 */}
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {TOKEN_SWATCHES.map((sw) => (
            <div
              key={sw.key}
              className="flex flex-col overflow-hidden"
              style={{
                backgroundColor: 'var(--hm-paper-2)',
                border: 'var(--hm-rule-card) solid var(--hm-rule)',
                borderRadius: 'var(--hm-radius-card)',
              }}
            >
              <div
                className="h-14 w-full border-b border-rule"
                style={{ backgroundColor: `var(${sw.varName})` }}
                aria-hidden
              />
              <div className="p-2.5">
                <div className="text-xs font-medium text-ink">{sw.label}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-muted">
                  {sw.varName}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 排印样本 + 真实控件对 */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div
            className="p-6 lg:col-span-7"
            style={{
              backgroundColor: 'var(--hm-paper-2)',
              border: 'var(--hm-rule-card) solid var(--hm-rule)',
              borderRadius: 'var(--hm-radius-card)',
              boxShadow: 'var(--hm-shadow-card)',
            }}
          >
            <div className="font-mono text-xs text-muted">
              字体标本 · {theme?.displayFace} / {theme?.bodyFace}
            </div>
            <div
              className="display mt-4 text-3xl text-ink sm:text-4xl"
              style={{
                lineHeight: 1.1,
                letterSpacing: 'var(--hm-tracking-display)',
              }}
            >
              A theme is a material, not a plan.
            </div>
            <p
              className="mt-3 text-sm text-ink-2"
              style={{ lineHeight: 'var(--lh-relaxed)' }}
            >
              {page.body?.[0]}
            </p>
            {page.body?.[1] ? (
              <p
                className="mt-3 font-mono text-xs text-muted"
                style={{ lineHeight: 1.7 }}
              >
                {page.body[1]}
              </p>
            ) : null}
          </div>

          <div
            className="flex flex-col justify-between gap-5 p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--hm-paper-2)',
              border: 'var(--hm-rule-card) solid var(--hm-rule)',
              borderRadius: 'var(--hm-radius-card)',
              boxShadow: 'var(--hm-shadow-card)',
            }}
          >
            <div>
              <div className="font-mono text-xs text-muted">
                表面与控件对 · Control Pair
              </div>
              <label className="mt-4 block">
                <span className="block text-xs text-ink-2">
                  真实输入框（焦点环立即出现）
                </span>
                <input
                  type="text"
                  value={sampleInput}
                  onChange={(e) => setSampleInput(e.target.value)}
                  placeholder={`在 ${theme?.name} 纸面上输入测试…`}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-focus"
                  style={{
                    backgroundColor: 'var(--hm-paper)',
                    border: 'var(--hm-rule-card) solid var(--hm-rule-2)',
                    borderRadius: 'var(--hm-radius-input)',
                  }}
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setClickedDemo((v) => !v)}
                className="btn-primary px-4 py-2.5 text-sm font-medium"
              >
                {clickedDemo ? '已触发主信号状态 ✓' : '主按钮 · Primary'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setClickedDemo(false)
                  setSampleInput('')
                }}
                className="btn-ghost px-4 py-2.5 text-sm font-medium"
              >
                重置状态
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 材质用法范围（Range）与避坑禁忌（Do-nots） */}
      <section className="grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-xs text-accent-line">
            Range · 无照片时的排版构图能力
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {(page.planes ?? []).map((p) => (
              <div
                key={p.t}
                className="p-4"
                style={{
                  backgroundColor: 'var(--hm-paper-2)',
                  border: 'var(--hm-rule-card) solid var(--hm-rule)',
                  borderRadius: 'var(--hm-radius-card)',
                }}
              >
                <div className="font-mono text-xs text-accent-line">{p.t}</div>
                <p
                  className="mt-2 text-xs text-ink-2"
                  style={{ lineHeight: 1.75 }}
                >
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="font-mono text-xs text-accent-line">
            Do-nots &amp; Deal Keywords
          </div>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {(page.qa ?? []).map((item) => (
              <li key={item.q} className="py-3 text-xs text-ink-2">
                <span className="font-mono text-muted mr-2">{item.q}:</span>
                <span style={{ lineHeight: 1.7 }}>{item.a}</span>
              </li>
            ))}
          </ul>

          {theme?.keywords?.length ? (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {theme.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 font-mono text-xs text-muted"
                  style={{
                    backgroundColor: 'var(--hm-paper-2)',
                    border: 'var(--hm-rule-card) solid var(--hm-rule)',
                    borderRadius: 'var(--hm-radius-input)',
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  )
}
