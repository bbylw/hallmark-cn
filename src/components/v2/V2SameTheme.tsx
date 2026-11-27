import { SAME_THEME_PAIRS } from '../../data/v2-home'

export function V2SameTheme() {
  return (
    <section className="sec" id="same" aria-labelledby="same-title">
      <div className="wrap">
        <div className="head">
          <h2 id="same-title">同一套主题，迥异的页面</h2>
          <p className="head__sub">
            Kiln 与 Midnight 各自接下两个截然不同的需求，每一次构建都自主选择了完全不同的页面骨架。
          </p>
        </div>

        <div className="pairs">
          {SAME_THEME_PAIRS.map((pair) => (
            <div key={pair.theme} className="pair">
              <h3 className="pair__name">
                {pair.theme}
                <span className="block text-sm font-sans text-muted mt-1">
                  {pair.themeZh}
                </span>
              </h3>
              {pair.items.map((item) => (
                <a
                  key={item.href}
                  className="pair__page"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="shot">
                    <img
                      src={item.img}
                      width={1440}
                      height={900}
                      alt={item.alt}
                      loading="lazy"
                    />
                  </span>
                  <span className="pair__biz">{item.biz}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
