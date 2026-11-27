import { FAQ_ITEMS } from '../../data/v2-home'

export function V2Faq() {
  return (
    <section className="sec sec--q" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <h2 id="faq-title">常见问题</h2>
        <div className="faq__list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q}>
              <summary>
                <span>{item.q}</span>
                <span className="faq__mark" aria-hidden="true" />
              </summary>
              <p>
                {item.a}
                {item.code ? (
                  <>
                    {' '}
                    <code>{item.code}</code>
                    。它会在不碰现有页面内容、链接与表单的前提下重构视觉；若未明确点名，它绝不会擅自改动既有站点。
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
