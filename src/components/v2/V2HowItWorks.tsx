import { useEffect, useRef, useState } from 'react'

const QUESTIONS = [
  '有蒸馏设备的实拍图吗？',
  '谁会买这瓶酒？',
  '访客最该点哪一个按钮？',
]

const LINT_ISSUES = [
  '标签使用了拉宽字距的大写字母',
  '照片上的文字对比度不足',
  '两个实心按钮紧挨在一起',
  '该放实拍照片的位置用了渐变',
]

export function V2HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null)
  const [armed, setArmed] = useState(false)
  const [dealt, setDealt] = useState(false)
  const [qOnCount, setQOnCount] = useState(0)
  const [fixedCount, setFixedCount] = useState(0)
  const [lintOk, setLintOk] = useState(false)
  const [wireLayout, setWireLayout] = useState(0)

  useEffect(() => {
    const el = listRef.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      setDealt(true)
      setQOnCount(QUESTIONS.length)
      setFixedCount(LINT_ISSUES.length)
      setLintOk(true)
      return
    }

    setArmed(true)
    const timers: number[] = []
    let wireTimer = 0
    let played = false

    const play = () => {
      played = true
      QUESTIONS.forEach((_, i) => {
        timers.push(window.setTimeout(() => setQOnCount(i + 1), 200 + i * 260))
      })
      timers.push(window.setTimeout(() => setDealt(true), 350))
      LINT_ISSUES.forEach((_, i) => {
        timers.push(window.setTimeout(() => setFixedCount(i + 1), 700 + i * 380))
      })
      timers.push(
        window.setTimeout(
          () => setLintOk(true),
          700 + LINT_ISSUES.length * 380,
        ),
      )
      window.clearInterval(wireTimer)
      wireTimer = window.setInterval(
        () => setWireLayout((prev) => (prev + 1) % 3),
        1900,
      )
    }

    const io = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) {
          if (!played) {
            play()
          } else {
            window.clearInterval(wireTimer)
            wireTimer = window.setInterval(
              () => setWireLayout((prev) => (prev + 1) % 3),
              1900,
            )
          }
        } else {
          window.clearInterval(wireTimer)
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      timers.forEach((t) => window.clearTimeout(t))
      window.clearInterval(wireTimer)
    }
  }, [])

  return (
    <section className="sec" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="head">
          <h2 id="how-title">先做设计，再写代码</h2>
          <p className="head__sub">
            从你敲下一句话到交付最终页面，中间究竟发生了什么。
          </p>
        </div>

        <ol
          ref={listRef}
          className={`how${armed ? ' is-armed' : ''}${dealt ? ' is-dealt' : ''}`}
        >
          <li className="how__step">
            <div className="how__art how__art--ask" aria-hidden="true">
              <p className="ask__me">
                <span className="ask__cmd">/hallmark</span> 给一家用野生植物酿酒的小型金酒厂
                Five Mile Gin 做个官网
              </p>
              <ul className="ask__qs">
                {QUESTIONS.map((q, i) => (
                  <li key={q} className={i < qOnCount ? 'is-on' : undefined}>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <h3>先向你索要真实素材</h3>
            <p>你的实拍照片、真实经营数字、正在运行的应用截图，它绝不凭空编造。</p>
          </li>

          <li className="how__step">
            <div
              className="how__art how__art--deal"
              aria-hidden="true"
              onPointerEnter={() => {
                setDealt(false)
                window.setTimeout(() => setDealt(true), 240)
              }}
            >
              <img
                className="deal__c deal__c--1"
                src="/v2/assets/phone/garden.webp"
                width={360}
                height={780}
                alt=""
                loading="lazy"
              />
              <img
                className="deal__c deal__c--3"
                src="/v2/assets/phone/solstice.webp"
                width={360}
                height={780}
                alt=""
                loading="lazy"
              />
              <img
                className="deal__c deal__c--2"
                src="/v2/assets/phone/hedgerow.webp"
                width={360}
                height={780}
                alt=""
                loading="lazy"
              />
              <span className="deal__tag">Hedgerow · 树篱</span>
            </div>
            <h3>从 50 套主题里发牌</h3>
            <p>
              自动抽取三套最贴合需求且不重复的材质。你也可以直接说 custom，完全从零定制。
            </p>
          </li>

          <li className="how__step">
            <div className="how__art how__art--draw" aria-hidden="true">
              <div className="wire" data-l={wireLayout}>
                <i className="w-nav" />
                <i className="w-h1" />
                <i className="w-p" />
                <i className="w-btn" />
                <i className="w-pic" />
                <i className="w-a" />
                <i className="w-b" />
                <i className="w-c" />
              </div>
            </div>
            <h3>每次从零编排骨架</h3>
            <p>
              主题只决定纸墨与字体，每次构建都会根据内容使命重新决定区块与排布顺序。
            </p>
          </li>

          <li className="how__step">
            <div className="how__art how__art--lint" aria-hidden="true">
              <p className="lint__cmd">$ sloplint index.html --render</p>
              <ul className="lint__list">
                {LINT_ISSUES.map((issue, i) => (
                  <li key={issue} className={i < fixedCount ? 'is-fixed' : undefined}>
                    {issue}
                  </li>
                ))}
              </ul>
              <p className={`lint__ok${lintOk ? ' is-on' : ''}`}>0 fail, 0 warn</p>
            </div>
            <h3>真机检验并自我复核</h3>
            <p>
              在无头浏览器里跑遍八个宽度排查坏味道，再由全新上下文的子代理冷眼终审。
            </p>
          </li>
        </ol>
      </div>
    </section>
  )
}
