import { useCallback, useEffect, useRef, useState } from 'react'
import { WHEEL_ITEMS } from '../../data/v2-home'

export function V2Wheel() {
  const wheelRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLUListElement>(null)
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([])

  const [frontIdx, setFrontIdx] = useState(0)
  const [dragging, setDragging] = useState(false)

  const n = WHEEL_ITEMS.length
  const step = 360 / n

  const stateRef = useRef({
    turn: 0,
    vel: 0,
    target: null as number | null,
    drag: false,
    lastX: 0,
    lastT: 0,
    moved: 0,
    idle: true,
    front: -1,
    raf: 0,
    visible: false,
  })

  const frontOf = useCallback(
    (t: number) => (((Math.round(-t / step) % n) + n) % n),
    [n, step],
  )

  const paint = useCallback(() => {
    const ring = ringRef.current
    if (!ring) return
    const st = stateRef.current
    ring.style.setProperty('--turn', `${st.turn}deg`)
    cardRefs.current.forEach((c, k) => {
      if (!c) return
      const a = ((((k * step + st.turn) % 360) + 540) % 360) - 180
      const d = Math.min(1, Math.abs(a) / 80)
      c.style.filter = `brightness(${1 - d * 0.55}) saturate(${1 - d * 0.3})`
      c.style.setProperty(
        '--lift',
        `${(1 - Math.min(1, Math.abs(a) / step)) * 90}px`,
      )
      c.tabIndex = Math.abs(a) < step / 2 ? 0 : -1
    })
    const f = frontOf(st.turn)
    if (f !== st.front) {
      st.front = f
      setFrontIdx(f)
    }
  }, [frontOf, step])

  const go = useCallback(() => {
    const st = stateRef.current
    if (st.raf) return
    const loop = () => {
      st.raf = 0
      if (st.drag) {
        paint()
        st.raf = requestAnimationFrame(loop)
        return
      }
      if (st.target !== null) {
        const d = st.target - st.turn
        st.turn += d * 0.14
        if (Math.abs(d) < 0.05) {
          st.turn = st.target
          st.target = null
        }
      } else if (Math.abs(st.vel) > 0.02) {
        st.turn += st.vel
        st.vel *= 0.93
        if (Math.abs(st.vel) <= 0.02) {
          st.target = Math.round(st.turn / step) * step
        }
      } else if (st.idle && st.visible) {
        st.turn -= 0.06
      }
      paint()
      if (
        st.target !== null ||
        Math.abs(st.vel) > 0.02 ||
        (st.idle && st.visible)
      ) {
        st.raf = requestAnimationFrame(loop)
      }
    }
    st.raf = requestAnimationFrame(loop)
  }, [paint, step])

  const toIndex = useCallback(
    (k: number) => {
      const st = stateRef.current
      st.idle = false
      st.vel = 0
      const cur = Math.round(-st.turn / step)
      let d = ((k - cur) % n + n) % n
      if (d > n / 2) d -= n
      st.target = -(cur + d) * step
      go()
    },
    [go, n, step],
  )

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    stateRef.current.idle = !reduce

    const updateRadius = () => {
      const wheel = wheelRef.current
      const stage = stageRef.current
      if (!wheel || !stage) return
      const w = stage.getBoundingClientRect().width
      wheel.style.setProperty(
        '--r3d',
        `${(w / 2 + Math.max(16, w * 0.04)) / Math.tan(Math.PI / n)}px`,
      )
    }
    updateRadius()
    paint()
    window.addEventListener('resize', updateRadius)

    let io: IntersectionObserver | undefined
    if (wheelRef.current && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (es) => {
          stateRef.current.visible = Boolean(es[0]?.isIntersecting)
          if (stateRef.current.visible) go()
        },
        { threshold: 0.2 },
      )
      io.observe(wheelRef.current)
    }

    const wheelEl = wheelRef.current
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      stateRef.current.idle = false
      stateRef.current.target = null
      stateRef.current.vel = -e.deltaX * 0.02
      go()
    }
    wheelEl?.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      window.removeEventListener('resize', updateRadius)
      wheelEl?.removeEventListener('wheel', onWheel)
      io?.disconnect()
      if (stateRef.current.raf) cancelAnimationFrame(stateRef.current.raf)
    }
  }, [go, n, paint])

  const activeItem = WHEEL_ITEMS[frontIdx] ?? WHEEL_ITEMS[0]

  return (
    <section className="made" id="examples" aria-labelledby="ex-title">
      <div className="wrap">
        <div className="head head--on-ink">
          <h2 id="ex-title">由 Hallmark 打造</h2>
          <p className="head__sub">
            17 个真实独立站点与主题代表页，均源自一句简短提示词。左右拖动 3D 轮盘浏览每一件作品。
          </p>
        </div>
      </div>

      <div
        ref={wheelRef}
        className={`wheel${dragging ? ' is-drag' : ''}`}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Hallmark 作品 3D 轮盘，可用左右方向键或鼠标拖拽旋转"
        onPointerDown={(e) => {
          if (e.button !== 0) return
          const st = stateRef.current
          st.drag = true
          st.idle = false
          st.target = null
          st.vel = 0
          st.moved = 0
          st.lastX = e.clientX
          st.lastT = performance.now()
          setDragging(true)
          try {
            wheelRef.current?.setPointerCapture(e.pointerId)
          } catch {
            /* ignore */
          }
          go()
        }}
        onPointerMove={(e) => {
          const st = stateRef.current
          if (!st.drag) return
          const now = performance.now()
          const dx = e.clientX - st.lastX
          const cardW = cardRefs.current[0]?.offsetWidth || 400
          const deg = dx * (step / (cardW * 0.9))
          st.turn += deg
          st.moved += Math.abs(dx)
          st.vel = (deg / Math.max(1, now - st.lastT)) * 16
          st.lastX = e.clientX
          st.lastT = now
        }}
        onPointerUp={() => {
          const st = stateRef.current
          if (!st.drag) return
          st.drag = false
          setDragging(false)
          if (Math.abs(st.vel) < 0.3) {
            st.vel = 0
            st.target = Math.round(st.turn / step) * step
          }
          go()
        }}
        onPointerCancel={() => {
          const st = stateRef.current
          st.drag = false
          setDragging(false)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            toIndex(frontOf(stateRef.current.turn) + 1)
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            toIndex(frontOf(stateRef.current.turn) - 1)
          }
        }}
      >
        <div ref={stageRef} className="wheel__stage">
          <ul ref={ringRef} className="wheel__ring">
            {WHEEL_ITEMS.map((item, k) => (
              <li
                key={item.name}
                className="wheel__item"
                style={{ ['--k' as string]: k }}
              >
                <a
                  ref={(el) => {
                    cardRefs.current[k] = el
                  }}
                  className="wheel__card"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onFocus={() => {
                    if (k !== frontOf(stateRef.current.turn)) toIndex(k)
                  }}
                  onClick={(e) => {
                    if (stateRef.current.moved > 6) {
                      e.preventDefault()
                      return
                    }
                    if (k !== frontOf(stateRef.current.turn)) {
                      e.preventDefault()
                      toIndex(k)
                    }
                  }}
                >
                  <img
                    src={item.img}
                    width={1440}
                    height={900}
                    alt={item.alt}
                    loading={k < 4 || k > 13 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap wheel__bar">
        <button
          className="btn btn--icon btn--on-ink"
          type="button"
          aria-label="上一件作品"
          onClick={() => toIndex(frontOf(stateRef.current.turn) - 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3.5 5.5 8l4.5 4.5" />
          </svg>
        </button>
        <p className="wheel__cap" aria-live="polite">
          <a href={activeItem.href} target="_blank" rel="noopener noreferrer">
            <b>{activeItem.name}</b>
            <span>{activeItem.meta} ↗</span>
          </a>
        </p>
        <button
          className="btn btn--icon btn--on-ink"
          type="button"
          aria-label="下一件作品"
          onClick={() => toIndex(frontOf(stateRef.current.turn) + 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </button>
      </div>
    </section>
  )
}
