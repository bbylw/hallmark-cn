import { ArrowUpRight } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { examples } from '../data/examples'

type FilterKind = 'all' | 'made' | 'theme' | 'custom'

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
  {
    id: 'custom',
    label: 'Custom 定制',
    count: examples.filter((e) => e.theme === 'Custom').length,
  },
]

/**
 * 21 套本地实景案例画廊：
 * 采用与首页 50 主题网格一致的 .hm-v2 摄影卡片语言，
 * 支持按 /made/ 实景案例、中文主题站与 Custom 定制实例即时筛选。
 */
export function ExampleGallery() {
  const [filter, setFilter] = useState<FilterKind>('all')

  const visible =
    filter === 'all'
      ? examples
      : filter === 'custom'
        ? examples.filter((e) => e.theme === 'Custom')
        : examples.filter((e) => e.kind === filter)

  return (
    <section
      className="ab-gallery-sec"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="wrap">
        <div className="head">
          <h2 id="work-title">21 套本地实景案例库</h2>
          <p className="head__sub">
            包含 14 套由真实业务需求生成的独立页面（涵盖 4 套完全脱离目录从零定制的 Custom 作品，以及 Kiln、Midnight 同皮不同骨对照组）与 7 套代表性中文主题站，点击即可直接打开体验。
          </p>
        </div>

        <div className="th-bar">
          <div className="seg" role="group" aria-label="案例类型筛选">
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className="pill"
                >
                  <span>{f.label}</span>
                  <span className="pill__n">{f.count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="ab-gallery">
          {visible.map((e) => {
            const inner = (
              <>
                <span className="ab-shot">
                  <img
                    src={e.img}
                    alt={`${e.name}（${e.category}）首页实景缩略图，采用 ${e.theme}`}
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div className="ab-case__meta">
                  <div className="min-w-0">
                    <div className="ab-case__name truncate">{e.name}</div>
                    <div className="ab-case__cat truncate">{e.category}</div>
                  </div>
                  <span className="ab-case__tag">
                    <span>{e.theme}</span>
                    <ArrowUpRight size={11} weight="bold" aria-hidden />
                  </span>
                </div>
              </>
            )

            return (
              <article key={e.slug} className="ab-case">
                {e.internal ? (
                  <Link
                    to={e.url}
                    className="ab-case__link"
                    aria-label={`进入 ${e.name} 中文主题交互页（${e.category}）`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ab-case__link"
                    aria-label={`在新窗口打开 ${e.name} 本地实景案例（${e.category}）`}
                  >
                    {inner}
                  </a>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
