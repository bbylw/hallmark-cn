import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'

export function V2Nav() {
  const navRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isAbout = pathname.startsWith('/about')
  const [stuck, setStuck] = useState(false)
  const [dark, setDark] = useState(false)
  const [starText, setStarText] = useState<string | null>(null)
  const [rawStars, setRawStars] = useState<number | null>(null)
  const [odoReady, setOdoReady] = useState(false)

  useEffect(() => {
    const update = () => {
      setStuck(window.scrollY > 8)
      const navH = navRef.current?.offsetHeight ?? 72
      const y = navH - 1
      const darkSections = document.querySelectorAll('.hm-v2 .made, .hm-v2 .ab-dark, .hm-v2 .foot')
      let inDark = false
      darkSections.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y) inDark = true
      })
      setDark(inDark)
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('https://api.github.com/repos/Nutlope/hallmark', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        if (cancelled) return
        const n = d?.stargazers_count
        if (typeof n !== 'number') return
        const txt =
          n >= 1000
            ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k'
            : String(n)
        setRawStars(n)
        setStarText(txt)
        requestAnimationFrame(() => requestAnimationFrame(() => setOdoReady(true)))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <header
      ref={navRef}
      className={`nav${stuck ? ' is-stuck' : ''}${dark ? ' is-dark' : ''}`}
      data-nav
    >
      <div className="wrap nav__in">
        {isHome ? (
          <a className="brand" href="#top" aria-label="Hallmark，回到顶部">
            <span className="brand__slash" aria-hidden="true">
              /
            </span>
            <span className="brand__name" aria-hidden="true">
              hallmark
            </span>
          </a>
        ) : (
          <Link className="brand" to="/" aria-label="Hallmark，返回首页">
            <span className="brand__slash" aria-hidden="true">
              /
            </span>
            <span className="brand__name" aria-hidden="true">
              hallmark
            </span>
          </Link>
        )}
        <div className="nav__right">
          {isAbout ? (
            <>
              <Link to="/" className="nav__pill-link">
                首页
              </Link>
              <Link
                to="/about"
                aria-current="page"
                className="nav__pill-link nav__pill-link--active nav__pill-link--hide-xs"
              >
                关于与结构
              </Link>
            </>
          ) : (
            <Link to="/about" className="nav__pill-link nav__pill-link--hide-xs">
              关于与结构
            </Link>
          )}
          <a
            className="gh"
            href="https://github.com/Nutlope/hallmark"
            target="_blank"
            rel="noreferrer"
            aria-label={
              rawStars !== null
                ? `GitHub 上的 Hallmark，${rawStars.toLocaleString('zh-CN')} 颗星`
                : 'GitHub 上的 Hallmark'
            }
          >
            <svg className="gh__mark" viewBox="0 0 16 16" aria-hidden="true">
              <path
                fill="currentColor"
                d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
              />
            </svg>
            <span className="gh__label">GitHub</span>
            {starText ? (
              <span className="gh__count">
                <svg className="gh__star" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 1.6l1.95 3.95 4.36.63-3.15 3.08.74 4.34L8 11.55l-3.9 2.05.74-4.34L1.69 6.18l4.36-.63z" />
                </svg>
                <span className="gh__n">
                  {[...starText].map((ch, k) =>
                    /\d/.test(ch) ? (
                      <span className="odo" key={`${k}-${ch}`}>
                        <span
                          className="odo__col"
                          style={{
                            transitionDelay: reduceMotion ? '0ms' : `${k * 90}ms`,
                            transform:
                              odoReady || reduceMotion
                                ? `translateY(${-Number(ch) * 1.2}em)`
                                : 'translateY(0em)',
                          }}
                        >
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                            <span key={d}>{d}</span>
                          ))}
                        </span>
                      </span>
                    ) : (
                      <span key={`${k}-${ch}`}>{ch}</span>
                    ),
                  )}
                </span>
              </span>
            ) : null}
          </a>
        </div>
      </div>
    </header>
  )
}
