import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  FAN_DESK_INITIAL,
  FAN_PHONE_INITIAL,
  FAN_POOL,
  type FanCardItem,
} from '../../data/v2-home'
import { V2CopyButton } from './V2CopyButton'

function interleaveCards(desks: FanCardItem[], phones: FanCardItem[]): FanCardItem[] {
  const row: FanCardItem[] = []
  desks.forEach((d, i) => {
    row.push(d)
    if (phones[i]) row.push(phones[i])
  })
  return row
}

const TAIL_WORDS = [
  { text: '终结', spaceBefore: false },
  { text: 'AI', spaceBefore: true },
  { text: '模板味的设计', spaceBefore: true },
  { text: 'skill。', spaceBefore: true },
]

export function V2Hero({ onOpenTheme }: { onOpenTheme: (slug: string) => void }) {
  const heroRef = useRef<HTMLElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const handRef = useRef<HTMLDivElement>(null)

  const [heroIn, setHeroIn] = useState(false)
  const [cards, setCards] = useState<FanCardItem[]>(() =>
    interleaveCards(FAN_DESK_INITIAL, FAN_PHONE_INITIAL),
  )
  const [gathered, setGathered] = useState(true)
  const [upSlugKey, setUpSlugKey] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [hlMode, setHlMode] = useState<'a' | 'run' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduce && typeof HTMLElement !== 'undefined' && 'animate' in HTMLElement.prototype
      ? 'a'
      : 'done'
  })

  // 校对编辑动效：先呈「一个终结 AI 模板味的设计 skill。」，950ms 后橙线划去「一个」换入「真正」
  useEffect(() => {
    if (hlMode !== 'a') return
    const h = h1Ref.current
    if (!h) return

    const aEl = h.querySelector<HTMLElement>('.hl__a')
    const theEl = h.querySelector<HTMLElement>('.hl__the')
    const wordEls = [...h.querySelectorAll<HTMLElement>('.hl__w')].filter(
      (w) => w !== aEl && w !== theEl,
    )
    if (!aEl || !theEl) {
      setHlMode('done')
      return
    }

    const anims: Animation[] = []
    const ghosts: HTMLElement[] = []
    let finished = false
    let startTimer = 0
    let endTimer = 0

    const finish = (soft?: boolean) => {
      if (finished) return
      finished = true
      aEl.style.display = ''
      theEl.style.display = ''
      theEl.style.visibility = ''
      setHlMode('done')
      if (soft !== true) {
        anims.forEach((an) => an.cancel())
        ghosts.forEach((g) => g.remove())
        return
      }
      ghosts.forEach((g) => {
        const currentOp = getComputedStyle(g).opacity
        g.animate([{ opacity: currentOp }, { opacity: 0 }], {
          duration: 180,
          fill: 'forwards',
        }).finished.then(() => {
          g.remove()
          if (!ghosts.some((o) => o.isConnected)) {
            anims.forEach((an) => an.cancel())
          }
        })
      })
    }

    const runEdit = () => {
      if (finished) return
      const rect = h.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        finish()
        return
      }

      const rel = (r: DOMRect) => {
        const o = h.getBoundingClientRect()
        return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }
      }
      const box = (el: HTMLElement) => rel(el.getBoundingClientRect())
      const baseOf = (el: HTMLElement) => {
        const i = document.createElement('i')
        i.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
        el.append(i)
        const y = box(i).y
        i.remove()
        return y
      }
      const px = (x: number, y: number) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`
      const track = (
        el: Element,
        prop: string,
        pts: Array<[number, string | number, string?]>,
      ) => {
        const end = pts[pts.length - 1][0]
        const an = el.animate(
          pts.map(([t, v, e]) => ({
            offset: t / end,
            [prop]: v,
            easing: e || 'linear',
          })),
          { duration: end, fill: 'both' },
        )
        anims.push(an)
        return an
      }
      const makeGhost = (text: string, b: { x: number; y: number }) => {
        const g = document.createElement('span')
        g.className = 'hl__ghost'
        g.setAttribute('aria-hidden', 'true')
        g.innerHTML = `<span class="hl__t"><span>${text}</span></span>`
        g.style.left = `${b.x}px`
        g.style.top = `${b.y}px`
        h.append(g)
        ghosts.push(g)
        return g
      }

      const E = parseFloat(getComputedStyle(h).fontSize)
      const before = new Map(wordEls.map((w) => [w, box(w)]))
      const bA = box(aEl)
      const baseA = baseOf(aEl)

      // 切换 DOM 占位到目标态再测量最终位置
      aEl.style.display = 'none'
      theEl.style.display = 'inline-block'
      theEl.style.visibility = 'hidden'

      const after = new Map(wordEls.map((w) => [w, box(w)]))
      const fT = box(theEl)
      const bOff = baseOf(theEl) - fT.y

      const T = {
        hit: 240,
        write: 340,
        out: 800,
        go: 880,
        land: 1540,
        ink: 1660,
        inked: 2140,
      }
      const SET = 'cubic-bezier(.32,0,.12,1)'
      const HIT = 'cubic-bezier(.2,.7,.2,1)'
      const ACC =
        getComputedStyle(h.closest('.hm-v2') ?? document.documentElement)
          .getPropertyValue('--accent')
          .trim() || '#FC4C02'

      // 旧词「一个」受击划线并落出基线
      const gA = makeGhost('一个', bA)
      const gAi = gA.firstChild!.firstChild as HTMLElement
      const apex = baseA - 0.735 * E
      const ext = 0.12 * E
      const tan = 0.38
      const sw = 0.065 * E
      const y0 = baseA - bA.y + ext
      const y1 = apex - bA.y - ext
      const cx = bA.w / 2
      const runX = tan * (y0 - y1)
      const x0 = cx - runX / 2
      const x1 = cx + runX / 2
      const L = x0 - sw
      const Tp = y1 - sw
      const W = runX + 2 * sw
      const H = y0 - y1 + 2 * sw
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('class', 'hl__slash')
      svg.setAttribute('width', String(W))
      svg.setAttribute('height', String(H))
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
      svg.style.left = `${L}px`
      svg.style.top = `${Tp}px`
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute(
        'd',
        `M${(x0 - L).toFixed(2)} ${(y0 - Tp).toFixed(2)} L${(x1 - L).toFixed(2)} ${(y1 - Tp).toFixed(2)}`,
      )
      path.setAttribute('pathLength', '1')
      path.style.strokeWidth = `${sw}px`
      svg.append(path)
      gA.append(svg)

      gA.style.transformOrigin = `${bA.w / 2}px ${baseA - bA.y}px`
      track(path, 'strokeDashoffset', [
        [0, 1, 'cubic-bezier(.62,0,.24,1)'],
        [T.hit, 0],
      ])
      const k = T.hit * 0.55
      track(gAi, 'opacity', [
        [0, 1],
        [k, 1, HIT],
        [k + 260, 0.28],
      ])
      track(gAi, 'transform', [
        [0, 'none'],
        [k, 'none', HIT],
        [k + 70, px(-0.014 * E, 0.01 * E), 'cubic-bezier(.3,0,.2,1)'],
        [k + 260, 'none'],
      ])
      track(gA, 'transform', [
        [0, 'none'],
        [T.out - 60, 'none', 'cubic-bezier(.5,0,.75,0)'],
        [T.out + 300, `translateY(${0.5 * E}px) rotate(-6deg)`],
      ])
      track(gA, 'opacity', [
        [0, 1],
        [T.out - 60, 1, 'cubic-bezier(.3,0,.7,.4)'],
        [T.out + 200, 0],
      ])

      // 新词「真正」在上方以橙色写就，然后滑落入行并由橙转墨
      const gT = makeGhost('真正', fT)
      const gTm = gT.firstChild as HTMLElement
      const gTi = gTm.firstChild as HTMLElement
      gTi.style.color = ACC
      const sc = 0.36
      const tx = bA.x + bA.w / 2 - (sc * fT.w) / 2 - fT.x
      const ty = apex - 0.19 * E - fT.y - sc * bOff
      track(gT, 'transform', [
        [0, `translateX(${tx}px)`],
        [T.go, `translateX(${tx}px)`, SET],
        [T.land, 'none'],
      ])
      track(gTm, 'transform', [
        [0, `translateY(${ty}px) scale(${sc})`],
        [T.go, `translateY(${ty}px) scale(${sc})`, 'cubic-bezier(.5,0,.16,1)'],
        [T.land, 'none'],
      ])
      track(gTi, 'clipPath', [
        [0, 'inset(-40% 104% -40% -6%)'],
        [T.write, 'inset(-40% 104% -40% -6%)', 'cubic-bezier(.35,.4,.2,1)'],
        [T.write + 360, 'inset(-40% -6% -40% -6%)'],
      ])
      track(gTi, 'opacity', [
        [0, 0],
        [T.write, 0],
        [T.write + 80, 1],
        [T.inked - 1, 1],
        [T.inked, 0],
      ])
      const ink = document.createElement('span')
      ink.className = 'hl__ink'
      ink.textContent = '真正'
      gTm.append(ink)
      ;['maskPosition', 'webkitMaskPosition'].forEach((prop) =>
        track(ink, prop, [
          [0, '100% 0'],
          [T.ink, '100% 0', 'cubic-bezier(.45,0,.2,1)'],
          [T.inked, '0% 0'],
        ]),
      )

      wordEls.forEach((w, i) => {
        const b = before.get(w)!
        const f = after.get(w)!
        const dx = b.x - f.x
        const dy = b.y - f.y
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return
        track(w, 'transform', [
          [0, px(dx, dy)],
          [T.go + i * 16, px(dx, dy), SET],
          [T.land + i * 16, 'none'],
        ])
      })

      endTimer = window.setTimeout(() => finish(true), T.inked + 40)
    }

    const w0 = window.innerWidth
    const onResize = () => {
      if (window.innerWidth !== w0) finish()
    }
    window.addEventListener('resize', onResize)

    const waitFonts = document.fonts
      ? Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 1500)),
        ])
      : Promise.resolve()

    waitFonts.then(() => {
      if (finished) return
      startTimer = window.setTimeout(
        () => requestAnimationFrame(runEdit),
        950,
      )
    })

    return () => {
      finished = true
      aEl.style.display = ''
      theEl.style.display = ''
      theEl.style.visibility = ''
      window.clearTimeout(startTimer)
      window.clearTimeout(endTimer)
      window.removeEventListener('resize', onResize)
      anims.forEach((an) => an.cancel())
      ghosts.forEach((g) => g.remove())
    }
  }, [hlMode])

  // 计算 9 张手牌在弧线上的位置
  const layoutCards = useCallback(() => {
    const hand = handRef.current
    if (!hand) return
    const cardEls = [...hand.querySelectorAll<HTMLElement>('.card')]
    const desks = cardEls.filter((c) => c.dataset.kind === 'desk')
    const phones = cardEls.filter((c) => c.dataset.kind === 'phone')
    if (!desks.length) return

    const W = desks[0].offsetWidth || 400
    const P = phones[0] ? phones[0].offsetWidth : W * 0.3
    const gap = Math.max(14, W * 0.07)
    const mid = (cardEls.length - 1) / 2

    if (gathered) {
      cardEls.forEach((c, k) => {
        c.style.setProperty(
          '--t',
          `translate(${((k - mid) * 4).toFixed(1)}px, 170%) rotate(${((k - mid) * 1.2).toFixed(2)}deg)`,
        )
        c.style.zIndex = String(20 - Math.round(Math.abs(k - mid) * 2))
      })
      return
    }

    const xs: number[] = []
    let x = 0
    cardEls.forEach((c, k) => {
      const w = c.dataset.kind === 'desk' ? W : P
      if (k) x += gap
      xs.push(x + w / 2)
      x += w
    })
    const c0 = xs[Math.round(mid)]
    const ui = upSlugKey
      ? cardEls.findIndex((c) => c.dataset.key === upSlugKey)
      : -1

    cardEls.forEach((c, k) => {
      const dx = xs[k] - c0
      const u = dx / W
      let pxX = dx
      let pxY = u * u * W * 0.055
      let rot = u * 2.9
      if (ui >= 0) {
        if (k === ui) {
          pxY -= W * 0.1
          rot *= 0.4
        } else {
          pxX += Math.sign(k - ui) * W * (Math.abs(k - ui) === 1 ? 0.06 : 0.035)
        }
      }
      c.style.setProperty(
        '--t',
        `translate(${pxX.toFixed(1)}px, ${pxY.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`,
      )
      c.style.zIndex = String(20 - Math.round(Math.abs(k - mid) * 2))
    })
  }, [gathered, upSlugKey])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => requestAnimationFrame(() => setHeroIn(true)))
    if (reduce) {
      setGathered(false)
      return
    }
    const t = window.setTimeout(() => setGathered(false), 180)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    layoutCards()
    window.addEventListener('resize', layoutCards)
    const firstDesk = handRef.current?.querySelector<HTMLElement>('.card--desk')
    let ro: ResizeObserver | undefined
    if (firstDesk && 'ResizeObserver' in window) {
      ro = new ResizeObserver(layoutCards)
      ro.observe(firstDesk)
    }
    return () => {
      window.removeEventListener('resize', layoutCards)
      ro?.disconnect()
    }
  }, [layoutCards, cards])

  // 鼠标水平微视差
  useEffect(() => {
    const hero = heroRef.current
    const hand = handRef.current
    if (!hero || !hand) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onMove = (e: PointerEvent) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 2
      hand.style.transform = `translateX(${(dx * 10).toFixed(1)}px)`
    }
    hero.addEventListener('pointermove', onMove)
    return () => hero.removeEventListener('pointermove', onMove)
  }, [])

  async function handleDealAgain() {
    if (busy) return
    setBusy(true)
    setUpSlugKey(null)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const now = new Set(cards.map((c) => c.slug))
    const rest = FAN_POOL.filter((p) => !now.has(p.slug))
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[rest[i], rest[j]] = [rest[j], rest[i]]
    }
    const nextCards: FanCardItem[] = cards.map((c, k) => ({
      slug: rest[k].slug,
      name: rest[k].name,
      zh: rest[k].zh,
      kind: c.kind,
    }))

    const imgs = nextCards.map((p) => {
      const im = new Image()
      im.src = `/v2/assets/${p.kind}/${p.slug}.webp`
      return im
    })

    setGathered(true)
    await Promise.all([
      ...imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve())),
      new Promise((r) => setTimeout(r, reduce ? 0 : 480)),
    ])

    setCards(nextCards)
    requestAnimationFrame(() => requestAnimationFrame(() => setGathered(false)))
    window.setTimeout(() => setBusy(false), reduce ? 50 : 750)
  }

  const mid = useMemo(() => (cards.length - 1) / 2, [cards.length])

  return (
    <section
      ref={heroRef}
      className={`hero${heroIn ? ' is-in' : ''}`}
      id="top"
      aria-labelledby="hero-title"
    >
      <div className="bg" aria-hidden="true">
        <span className="guides guides--l" />
        <span className="guides guides--r" />
      </div>

      <div className="wrap hero__copy">
        <h1
          ref={h1Ref}
          id="hero-title"
          className={`hl${hlMode === 'a' ? ' is-a' : hlMode === 'run' ? ' is-run' : ''}`}
          aria-label="真正终结 AI 模板味的设计 skill。"
        >
          {hlMode === 'a' ? (
            <span className="hl__w hl__a" aria-hidden="true">
              一个
            </span>
          ) : null}
          <span className="hl__w hl__the">真正</span>
          {TAIL_WORDS.map((w) => (
            <span key={w.text} className="hl__w">
              {w.spaceBefore ? ' ' : ''}
              {w.text}
            </span>
          ))}
        </h1>
        <p className="hero__sub">
          支持 Claude Code、Codex、Cursor 与 OpenCode，一行命令即可安装。
        </p>
        <div className="install">
          <span className="install__caret" aria-hidden="true">
            $
          </span>
          <code className="install__cmd">npx skills add nutlope/hallmark -g</code>
          <V2CopyButton
            text="npx skills add nutlope/hallmark -g"
            ariaLabel="复制全局安装命令"
          />
        </div>
      </div>

      <div className="fan">
        <div ref={handRef} className="fan__hand">
          {cards.map((c, idx) => {
            const key = `${c.kind}-${idx}-${c.slug}`
            const isUp = upSlugKey === key
            const delay = gathered
              ? `${Math.round((mid - Math.abs(idx - mid)) * 28)}ms`
              : `${Math.round(120 + Math.abs(idx - mid) * 50)}ms`
            return (
              <a
                key={key}
                data-key={key}
                data-kind={c.kind}
                data-slug={c.slug}
                href={`/themes/${c.slug}`}
                className={`card card--${c.kind}${isUp ? ' is-up' : ''}`}
                style={{ transitionDelay: delay }}
                onPointerEnter={() => setUpSlugKey(key)}
                onPointerLeave={() => setUpSlugKey((cur) => (cur === key ? null : cur))}
                onFocus={() => setUpSlugKey(key)}
                onBlur={() => setUpSlugKey((cur) => (cur === key ? null : cur))}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                  e.preventDefault()
                  onOpenTheme(c.slug)
                }}
              >
                <img
                  src={`/v2/assets/${c.kind}/${c.slug}.webp`}
                  width={c.kind === 'desk' ? 960 : 360}
                  height={c.kind === 'desk' ? 600 : 780}
                  alt={`${c.name}（${c.zh}）主题${c.kind === 'desk' ? '桌面端' : '移动端'}实景页面`}
                  fetchPriority={c.slug === 'cobalt' && c.kind === 'desk' ? 'high' : undefined}
                />
                <span className="card__name">
                  {c.name} · {c.zh}
                </span>
              </a>
            )
          })}
        </div>
        <button
          className="fan__deal"
          type="button"
          aria-busy={busy ? 'true' : undefined}
          onClick={handleDealAgain}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2.5 5.5h7.5a3 3 0 0 1 0 6H6.5M2.5 5.5L5 3M2.5 5.5L5 8" />
          </svg>
          <span>重新发牌</span>
        </button>
      </div>
    </section>
  )
}
