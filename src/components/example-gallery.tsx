import { ArrowUpRight } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { examples } from '../data/examples'
import { Reveal } from './ui/reveal'

type FilterKind = 'all' | 'made' | 'theme'

const FILTERS: Array<{ id: FilterKind; label: string; count: number }> = [
  { id: 'all', label: '全部', count: examples.length },
  {
    id: 'made',
    label: '真实案例 /made/',
    count: examples.filter((e) => e.kind === 'made').length,
  },
  {
    id: 'theme',
    label: '中文主题站',
    count: examples.filter((e) => e.kind === 'theme').length,
  },
]

/**
 * 案例展示画廊：
 * 呈现 21 个 Hallmark v2.7.0 本地可交互实例（14 套 /made/ 实景生成站 + 7 套中文化核心主题站），
 * 包含同一主题下截然不同的版式对照组（如 Kiln 与 Midnight）及 Custom 定制分支。
 */
export function ExampleGallery() {
  const [filter, setFilter] = useState<FilterKind>('all')
  const visible =
    filter === 'all' ? examples : examples.filter((e) => e.kind === filter)

  return (
    <section
      id="work"
      className="mx-auto px-(--page-gutter) py-20 sm:py-24"
      style={{ maxWidth: 'var(--page-max)' }}
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="meta text-accent-line">Case Studies · 21 套本地实景案例库</div>
          <h2
            className="display mt-1 text-ink"
            style={{ fontSize: 'var(--text-2xl)' }}
          >
            不同需求，不同形态
          </h2>
          <p
            className="mt-3 max-w-[58ch] text-md text-ink-2"
            style={{ lineHeight: 'var(--lh-relaxed)' }}
          >
            这里收录了 14 套由真实需求生成的本地静态站点（/made/）与 7 套代表性中文化主题交互页，
            其中包括同用 Kiln、Midnight 材质却长出迥异骨架的对照组，以及跳出 50 套目录的 Custom 定制作品——点击即可打开浏览。
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="案例类型筛选">
          {FILTERS.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className="tap rounded px-3 py-1.5 font-mono text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus"
                style={{
                  backgroundColor: active ? 'var(--hm-ink)' : 'var(--hm-paper-2)',
                  color: active ? 'var(--hm-paper)' : 'var(--hm-ink-2)',
                  border: '1px solid var(--hm-rule)',
                }}
              >
                {f.label} ({f.count})
              </button>
            )
          })}
        </div>
      </Reveal>

      <div
        className="mt-10 grid gap-x-5 gap-y-8"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 17rem), 1fr))',
        }}
      >
        {visible.map((e, i) => {
          const cardInner = (
            <img
              src={e.img}
              alt={`${e.name}（${e.category}）首页实景缩略图，采用 ${e.theme}`}
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-16/10 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )

          const boxClass =
            'block overflow-hidden transition-all duration-300 group-hover:shadow-md focus-visible:outline-2 focus-visible:outline-focus'
          const boxStyle = {
            borderRadius: 'var(--hm-radius-card)',
            border: 'var(--hm-rule-card) solid var(--hm-rule)',
            backgroundColor: 'var(--hm-paper-2)',
          }

          return (
            <Reveal key={e.slug} delay={Math.min(i * 0.02, 0.2)}>
              <figure className="group">
                {e.internal ? (
                  <Link
                    to={e.url}
                    className={boxClass}
                    style={boxStyle}
                    aria-label={`进入 ${e.name} 中文主题交互页（${e.category}）`}
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noreferrer"
                    className={boxClass}
                    style={boxStyle}
                    aria-label={`在新窗口打开 ${e.name} 本地实景案例（${e.category}）`}
                  >
                    {cardInner}
                  </a>
                )}
                <figcaption className="mt-3 flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-line">
                      {e.name}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {e.category}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="meta text-muted">{e.theme}</span>
                    <ArrowUpRight
                      size={13}
                      weight="bold"
                      className="text-muted transition-colors group-hover:text-ink"
                      aria-hidden
                    />
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
