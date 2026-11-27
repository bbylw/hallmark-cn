import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GENRE_FILTERS, THEME_GALLERY } from '../../data/v2-home'
import type { GenreId } from '../../data/themes'

type GenreFilter = 'all' | GenreId
type PreviewSource = 'cn' | 'official'

export function V2ThemeGallery({
  externalOpenSlug,
  onClearExternalSlug,
}: {
  externalOpenSlug: string | null
  onClearExternalSlug: () => void
}) {
  const [genre, setGenre] = useState<GenreFilter>('all')
  const [showAll, setShowAll] = useState(false)
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [sourceMode, setSourceMode] = useState<PreviewSource>('cn')
  const [iframeLoading, setIframeLoading] = useState(false)

  const dlgRef = useRef<HTMLDialogElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const gridRef = useRef<HTMLUListElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const visibleItems = useMemo(
    () =>
      THEME_GALLERY.filter((item, idx) => {
        if (genre !== 'all') return item.genre === genre
        return showAll || idx < 10
      }),
    [genre, showAll],
  )

  const activeTheme = useMemo(
    () => THEME_GALLERY.find((t) => t.slug === activeSlug) ?? null,
    [activeSlug],
  )

  const fitFrame = useCallback(() => {
    const frame = frameRef.current
    const iframe = iframeRef.current
    if (!frame || !iframe) return
    const w = frame.clientWidth
    const h = frame.clientHeight
    if (!w || !h) return
    const k = w / 1440
    iframe.style.transform = `scale(${k})`
    iframe.style.height = `${h / k}px`
  }, [])

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || !('ResizeObserver' in window)) return
    const ro = new ResizeObserver(fitFrame)
    ro.observe(frame)
    return () => ro.disconnect()
  }, [fitFrame])

  const openDialogFor = useCallback(
    (slug: string, trigger?: HTMLElement | null) => {
      openerRef.current = trigger ?? (document.activeElement as HTMLElement | null)
      setActiveSlug(slug)
      setIframeLoading(true)
      const dlg = dlgRef.current
      if (dlg && !dlg.open && typeof dlg.showModal === 'function') {
        dlg.showModal()
        requestAnimationFrame(fitFrame)
      }
    },
    [fitFrame],
  )

  useEffect(() => {
    if (!externalOpenSlug) return
    openDialogFor(externalOpenSlug)
    onClearExternalSlug()
  }, [externalOpenSlug, openDialogFor, onClearExternalSlug])

  const stepTheme = useCallback(
    (delta: number) => {
      if (!activeSlug) return
      const pool = visibleItems.length ? visibleItems : THEME_GALLERY
      const curIdx = pool.findIndex((i) => i.slug === activeSlug)
      const baseIdx = curIdx >= 0 ? curIdx : 0
      const next = pool[(baseIdx + delta + pool.length) % pool.length]
      setIframeLoading(true)
      setActiveSlug(next.slug)
    },
    [activeSlug, visibleItems],
  )

  useEffect(() => {
    const dlg = dlgRef.current
    if (!dlg) return
    const onClose = () => {
      setActiveSlug(null)
      openerRef.current?.focus?.()
    }
    dlg.addEventListener('close', onClose)
    return () => dlg.removeEventListener('close', onClose)
  }, [])

  const iframeSrc = activeTheme
    ? sourceMode === 'cn'
      ? `/themes-cn/${activeTheme.slug}/index.html`
      : `https://www.usehallmark.com/themes/${activeTheme.slug}/`
    : undefined

  return (
    <section className="sec" id="themes" aria-labelledby="themes-title">
      <div className="wrap">
        <div className="head">
          <h2 id="themes-title">五十套材质，自由起笔</h2>
          <p className="head__sub">
            每套主题都是一份纸张、字体、色彩与摄影处理材质包；至于页面长成什么结构，完全交由每次构建现场决定。
          </p>
        </div>

        <div className="th-bar">
          <div className="seg" role="group" aria-label="按体裁筛选主题">
            {GENRE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="pill"
                aria-pressed={genre === f.id}
                onClick={() => {
                  setGenre(f.id)
                  if (f.id !== 'all') setShowAll(true)
                }}
              >
                <span>{f.label}</span>
                <span className="pill__n">{f.count}</span>
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={gridRef}
          className={`th-grid${showAll || genre !== 'all' ? ' is-all' : ''}`}
        >
          {THEME_GALLERY.map((item) => {
            const hidden = genre !== 'all' && item.genre !== genre
            return (
              <li
                key={item.slug}
                className="th"
                hidden={hidden}
                data-genre={item.genre}
              >
                <a
                  className="th__link"
                  href={`/themes/${item.slug}`}
                  data-slug={item.slug}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                    e.preventDefault()
                    openDialogFor(item.slug, e.currentTarget)
                  }}
                >
                  <span className="th__shot">
                    <img
                      src={`/v2/assets/themes/${item.slug}.webp`}
                      width={400}
                      height={250}
                      alt={`${item.name}（${item.zh}）主题实景预览`}
                      loading="lazy"
                    />
                  </span>
                  <span className="th__meta">
                    <span className="th__name">{item.name}</span>
                    <span className="th__zh">{item.zh}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        {!showAll && genre === 'all' ? (
          <button
            className="btn btn--line th-more"
            type="button"
            onClick={() => {
              setShowAll(true)
              window.setTimeout(() => {
                const eleventh = gridRef.current?.querySelector<HTMLElement>(
                  '.th:nth-child(11) .th__link',
                )
                eleventh?.focus()
              }, 30)
            }}
          >
            展开全部 50 套主题
          </button>
        ) : null}
      </div>

      <dialog
        ref={dlgRef}
        className="th-dlg"
        aria-labelledby="th-dlg-name"
        onClick={(e) => {
          if (e.target === dlgRef.current) dlgRef.current?.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            stepTheme(-1)
          } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            stepTheme(1)
          }
        }}
      >
        <div className="th-dlg__in" tabIndex={-1}>
          <div className="th-dlg__head">
            <div className="th-dlg__title">
              <h3 className="th-dlg__name" id="th-dlg-name">
                {activeTheme ? `${activeTheme.name} · ${activeTheme.zh}` : '主题预览'}
              </h3>
              <p className="th-dlg__mat">{activeTheme?.mat ?? ''}</p>
            </div>
            <div className="th-dlg__ctl">
              <div className="seg" role="group" aria-label="预览来源切换">
                <button
                  type="button"
                  className="pill"
                  aria-pressed={sourceMode === 'cn'}
                  onClick={() => {
                    if (sourceMode !== 'cn') {
                      setIframeLoading(true)
                      setSourceMode('cn')
                    }
                  }}
                >
                  中文实景页
                </button>
                <button
                  type="button"
                  className="pill"
                  aria-pressed={sourceMode === 'official'}
                  onClick={() => {
                    if (sourceMode !== 'official') {
                      setIframeLoading(true)
                      setSourceMode('official')
                    }
                  }}
                >
                  官方英文原版
                </button>
              </div>
              <a
                className="btn btn--line"
                href={activeTheme ? `/themes/${activeTheme.slug}` : '/'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>打开中文整页</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M6 4h6v6M12 4l-7.5 7.5" />
                </svg>
              </a>
              <button
                className="btn btn--icon"
                type="button"
                aria-label="上一个主题"
                onClick={() => stepTheme(-1)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3.5 5.5 8l4.5 4.5" />
                </svg>
              </button>
              <button
                className="btn btn--icon"
                type="button"
                aria-label="下一个主题"
                onClick={() => stepTheme(1)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </button>
              <button
                className="btn btn--icon"
                type="button"
                aria-label="关闭弹窗"
                onClick={() => dlgRef.current?.close()}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
          </div>

          <div className="th-dlg__body">
            <div
              ref={frameRef}
              className={`th-dlg__frame${iframeLoading ? ' is-loading' : ''}`}
            >
              {iframeSrc ? (
                <iframe
                  ref={iframeRef}
                  src={iframeSrc}
                  title={
                    activeTheme
                      ? `${activeTheme.name}（${activeTheme.zh}）实景预览`
                      : '主题实景预览'
                  }
                  onLoad={() => {
                    setIframeLoading(false)
                    fitFrame()
                  }}
                />
              ) : null}
            </div>
          </div>
        </div>
      </dialog>
    </section>
  )
}
