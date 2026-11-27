import { useCallback, useEffect, useRef, useState } from 'react'
import { COMPARE_PAIRS } from '../../data/v2-home'

export function V2Compare() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [at, setAt] = useState(50)
  const [swapping, setSwapping] = useState(false)
  const [dragging, setDragging] = useState(false)

  const pinRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const spaceRef = useRef<HTMLDivElement>(null)
  const bareImgRef = useRef<HTMLImageElement>(null)
  const hmImgRef = useRef<HTMLImageElement>(null)
  const touchedRef = useRef(false)
  const travelRef = useRef(0)

  const pair = COMPARE_PAIRS[activeIdx]

  // 后台预加载其余两组高清全页长图
  useEffect(() => {
    const warm = () => {
      COMPARE_PAIRS.forEach((p) => {
        ;['bare', 'hallmark'].forEach((k) => {
          const im = new Image()
          im.src = `/v2/assets/cmp/${p.id}-${k}-full.webp`
        })
      })
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm, { timeout: 2500 })
      return () => window.cancelIdleCallback(id)
    }
    const t = window.setTimeout(warm, 1200)
    return () => window.clearTimeout(t)
  }, [])

  const move = useCallback(() => {
    const stage = stageRef.current
    const pin = pinRef.current
    const bareEl = bareImgRef.current
    const hmEl = hmImgRef.current
    if (!stage || !pin || !bareEl || !hmEl) return

    const W = stage.clientWidth
    const H = stage.clientHeight
    const r = pin.getBoundingClientRect()
    const top = parseFloat(getComputedStyle(stage).top) || 0
    const travel = travelRef.current
    const p = travel > 0 ? Math.min(1, Math.max(0, (top - r.top) / travel)) : 0
    bareEl.style.transform = `translateY(${(-p * Math.max(0, (W * pair.bareH) / 1440 - H)).toFixed(1)}px)`
    hmEl.style.transform = `translateY(${(-p * Math.max(0, (W * pair.hmH) / 1440 - H)).toFixed(1)}px)`
  }, [pair])

  const fit = useCallback(() => {
    const stage = stageRef.current
    const pin = pinRef.current
    const space = spaceRef.current
    if (!stage || !pin || !space) return

    const W = stage.clientWidth
    const H = stage.clientHeight
    stage.style.setProperty('--fh', `${H}px`)
    space.style.height = `${H}px`
    const over = Math.max((W * pair.bareH) / 1440, (W * pair.hmH) / 1440) - H
    const travel = Math.round(
      Math.min(Math.max(over * 0.55, window.innerHeight * 0.6), window.innerHeight * 1.6),
    )
    travelRef.current = travel
    pin.style.height = `${H + travel}px`
    stage.style.top = `${Math.max(84, (window.innerHeight - H) / 2 + 24)}px`
    move()
  }, [pair, move])

  useEffect(() => {
    fit()
    const onScroll = () => requestAnimationFrame(move)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', fit)
    let ro: ResizeObserver | undefined
    if (stageRef.current && 'ResizeObserver' in window) {
      ro = new ResizeObserver(fit)
      ro.observe(stageRef.current)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', fit)
      ro?.disconnect()
    }
  }, [fit, move])

  // 入屏自动左右轻扫一次（50 → 74 → 30 → 50），若用户已触摸过则中止
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let timeoutId = 0
    const runSweep = () => {
      if (touchedRef.current) return
      const keys: Array<[number, number]> = [
        [0, 50],
        [360, 74],
        [800, 30],
        [1100, 50],
      ]
      const ease = (x: number) =>
        x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2
      const t0 = performance.now()
      const tick = (now: number) => {
        if (touchedRef.current) return
        const t = now - t0
        let k = 1
        while (k < keys.length - 1 && t > keys[k][0]) k++
        const [ta, va] = keys[k - 1]
        const [tb, vb] = keys[k]
        const val =
          va + (vb - va) * ease(Math.min(1, Math.max(0, (t - ta) / (tb - ta))))
        setAt(val)
        if (t < keys[keys.length - 1][0]) {
          raf = requestAnimationFrame(tick)
        }
      }
      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect()
          timeoutId = window.setTimeout(runSweep, 150)
        }
      },
      { threshold: 0.55 },
    )
    io.observe(stage)
    return () => {
      io.disconnect()
      window.clearTimeout(timeoutId)
      cancelAnimationFrame(raf)
    }
  }, [])

  const updateAtFromClientX = (clientX: number) => {
    const stage = stageRef.current
    if (!stage) return
    const r = stage.getBoundingClientRect()
    const next = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100))
    setAt(next)
  }

  function handleSelectPair(idx: number) {
    if (idx === activeIdx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setActiveIdx(idx)
      return
    }
    setSwapping(true)
    window.setTimeout(() => {
      setActiveIdx(idx)
      window.setTimeout(() => setSwapping(false), 80)
    }, 160)
  }

  const issueLabel = (n: number) => `${n} 处问题`

  return (
    <section className="sec" id="compare" aria-labelledby="cmp-title">
      <div className="wrap">
        <div className="head">
          <h2 id="cmp-title">同一份需求，两种结果</h2>
          <p className="head__sub">
            左侧是只凭提示词直接写出的默认页面；右侧是同一句提示词经由 Hallmark 主题、结构与关卡打磨后的实景整页。
          </p>
        </div>

        <div className="cmp-tabs" role="tablist" aria-label="对比案例切换">
          {COMPARE_PAIRS.map((p, idx) => (
            <button
              key={p.id}
              className="pill"
              role="tab"
              type="button"
              aria-selected={activeIdx === idx}
              tabIndex={activeIdx === idx ? 0 : -1}
              aria-controls="cmp-stage"
              onClick={() => handleSelectPair(idx)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault()
                  handleSelectPair((idx + 1) % COMPARE_PAIRS.length)
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault()
                  handleSelectPair(
                    (idx - 1 + COMPARE_PAIRS.length) % COMPARE_PAIRS.length,
                  )
                }
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div ref={pinRef} className="cmp-pin">
          <div
            ref={stageRef}
            className={`cmp${dragging ? ' is-drag' : ''}${swapping ? ' is-swap' : ''}`}
            id="cmp-stage"
            role="tabpanel"
            style={{ ['--at' as string]: `${at}%` }}
            onPointerDown={(e) => {
              if (
                e.button !== 0 ||
                (e.pointerType === 'touch' &&
                  !(e.target as HTMLElement).closest('[data-cmp-handle]'))
              ) {
                return
              }
              e.preventDefault()
              touchedRef.current = true
              setDragging(true)
              try {
                stageRef.current?.setPointerCapture(e.pointerId)
              } catch {
                /* ignore */
              }
              updateAtFromClientX(e.clientX)
            }}
            onPointerMove={(e) => {
              if (dragging) updateAtFromClientX(e.clientX)
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            <div className="cmp__scroll">
              <div ref={spaceRef} className="cmp__space">
                <div className="cmp__view">
                  <img
                    ref={bareImgRef}
                    className="cmp__img"
                    src={`/v2/assets/cmp/${pair.id}-bare-full.webp`}
                    width={1440}
                    height={pair.bareH}
                    alt={`不用 Hallmark：模型仅凭「${pair.label}」提示词生成的默认页面`}
                    draggable={false}
                  />
                  <div className="cmp__top">
                    <img
                      ref={hmImgRef}
                      className="cmp__img"
                      src={`/v2/assets/cmp/${pair.id}-hallmark-full.webp`}
                      width={1440}
                      height={pair.hmH}
                      alt={`使用 Hallmark：同一句「${pair.label}」提示词经 Hallmark 生成的整页`}
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="chip chip--l" aria-hidden="true">
              无 Hallmark <b>{issueLabel(pair.bare)}</b>
            </p>
            <p className="chip chip--r" aria-hidden="true">
              用 Hallmark <b>{issueLabel(pair.hm)}</b>
            </p>
            <div className="cmp__line" aria-hidden="true" />
            <div
              className="cmp__handle"
              role="slider"
              tabIndex={0}
              data-cmp-handle
              aria-label="左右页面对比滑块"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(at)}
              aria-valuetext={`左侧 ${Math.round(at)}% 为无 Hallmark 默认页面`}
              onKeyDown={(e) => {
                const step = e.shiftKey ? 10 : 2
                let next: number | null = null
                if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = at - step
                else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = at + step
                else if (e.key === 'Home') next = 0
                else if (e.key === 'End') next = 100
                if (next !== null) {
                  e.preventDefault()
                  touchedRef.current = true
                  setAt(Math.max(0, Math.min(100, next)))
                }
              }}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M7.5 5.5 3 10l4.5 4.5M12.5 5.5 17 10l-4.5 4.5" />
              </svg>
            </div>
          </div>
        </div>

        <p className="cmp-note">
          上方问题计数来自 Hallmark 自带的 sloplint 检查器。继续向下滚动可同步浏览整页对比，或拖动中线滑块查看细节。
        </p>
      </div>
    </section>
  )
}
