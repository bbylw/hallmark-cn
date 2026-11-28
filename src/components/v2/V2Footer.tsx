import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AGENT_PANELS, type AgentPanel } from '../../data/v2-home'
import { V2CopyButton } from './V2CopyButton'

export function V2Footer() {
  const [activeAgent, setActiveAgent] = useState<AgentPanel['id']>('claude')
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <footer className="foot" id="install">
      <div className="wrap foot__top">
        <div className="foot__lead">
          {isHome ? (
            <a className="brand brand--lg" href="#top" aria-label="Hallmark，回到顶部">
              <span className="brand__slash" aria-hidden="true">
                /
              </span>
              <span className="brand__name" aria-hidden="true">
                hallmark
              </span>
            </a>
          ) : (
            <Link className="brand brand--lg" to="/" aria-label="Hallmark，返回首页">
              <span className="brand__slash" aria-hidden="true">
                /
              </span>
              <span className="brand__name" aria-hidden="true">
                hallmark
              </span>
            </Link>
          )}
          <p className="foot__line">免费开源 · MIT 许可协议 · Together AI 出品。</p>
        </div>

        <div className="foot__install">
          <div className="install install--ink">
            <span className="install__caret" aria-hidden="true">
              $
            </span>
            <code className="install__cmd">npx skills add nutlope/hallmark -g</code>
            <V2CopyButton
              text="npx skills add nutlope/hallmark -g"
              ariaLabel="复制全局安装命令"
            />
          </div>

          <div className="ag-tabs" role="tablist" aria-label="选择编码代理">
            {AGENT_PANELS.map((panel, idx) => (
              <button
                key={panel.id}
                className="pill pill--on-ink"
                role="tab"
                type="button"
                id={`ag-t-${panel.id}`}
                aria-selected={activeAgent === panel.id}
                aria-controls={`ag-${panel.id}`}
                tabIndex={activeAgent === panel.id ? 0 : -1}
                onClick={() => setActiveAgent(panel.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    setActiveAgent(AGENT_PANELS[(idx + 1) % AGENT_PANELS.length].id)
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    setActiveAgent(
                      AGENT_PANELS[
                        (idx - 1 + AGENT_PANELS.length) % AGENT_PANELS.length
                      ].id,
                    )
                  }
                }}
              >
                {panel.label}
              </button>
            ))}
          </div>

          {AGENT_PANELS.map((panel) => (
            <dl
              key={panel.id}
              className="ag"
              id={`ag-${panel.id}`}
              role="tabpanel"
              aria-labelledby={`ag-t-${panel.id}`}
              hidden={activeAgent !== panel.id}
            >
              {panel.rows.map((row) => (
                <div key={row.dt}>
                  <dt>{row.dt}</dt>
                  <dd>
                    {row.copyable ? (
                      <>
                        <code>{row.dd}</code>
                        <V2CopyButton
                          text={row.dd}
                          ariaLabel={`复制 ${panel.label} ${row.dt}`}
                        />
                      </>
                    ) : (
                      <span className="ag__plain">{row.dd}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>

      <div className="wrap foot__bottom">
        <nav className="foot__links" aria-label="页脚链接">
          <a
            href="https://github.com/Nutlope/hallmark"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://github.com/Nutlope/hallmark/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
          >
            MIT 协议
          </a>
          <Link to="/">返回首页</Link>
          <Link to="/about">关于与结构</Link>
        </nav>
        <p className="foot__by">
          原作由{' '}
          <a href="https://x.com/nutlope" target="_blank" rel="noreferrer">
            Hassan
          </a>{' '}
          与{' '}
          <a href="https://x.com/YoussefUIUX" target="_blank" rel="noreferrer">
            Youssef
          </a>{' '}
          打造 · 中文展示站同步至 v2.7.0
        </p>
      </div>
    </footer>
  )
}
