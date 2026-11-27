import { Link } from 'react-router'

const externalLinks = [
  { label: '官方英文演示', href: 'https://www.usehallmark.com' },
  { label: 'GitHub', href: 'https://github.com/Nutlope/hallmark' },
  {
    label: 'MIT 协议',
    href: 'https://github.com/Nutlope/hallmark/blob/main/LICENSE',
  },
]

export function Footer() {
  return (
    <footer className="hairline">
      <div
        className="mx-auto flex flex-wrap items-end justify-between gap-8 px-(--page-gutter) py-14"
        style={{ maxWidth: 'var(--page-max)' }}
      >
        <div>
          <div className="display text-xl text-ink">Hallmark 中文展示站</div>
          <p
            className="mt-2 max-w-[48ch] text-sm text-muted"
            style={{ lineHeight: 'var(--lh-relaxed)' }}
          >
            一个专为 Claude Code、Codex 与 OpenCode 打造的设计 skill，已同步至
            Nutlope/hallmark v2.7.0（50 套全屏中文主题站 · 21 套本地实景案例）。
          </p>
        </div>

        <nav aria-label="站内与站外链接" className="flex flex-wrap gap-6">
          <Link
            to="/#themes"
            className="tap text-sm text-ink-2 transition-colors duration-200 hover:text-accent-line"
          >
            50 套主题画廊
          </Link>
          <Link
            to="/custom"
            className="tap text-sm text-ink-2 transition-colors duration-200 hover:text-accent-line"
          >
            Custom 调色台
          </Link>
          {externalLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="tap group text-sm text-ink-2 transition-colors duration-200 hover:text-accent-line"
            >
              {l.label}
              <span
                aria-hidden
                className="ml-1 inline-block text-xs opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              >
                ↗
              </span>
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
