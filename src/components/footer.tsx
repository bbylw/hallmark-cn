const links = [
  { label: '在线演示', href: 'https://www.usehallmark.com' },
  { label: 'GitHub', href: 'https://github.com/Nutlope/hallmark' },
  {
    label: '50 套主题目录',
    href: 'https://github.com/Nutlope/hallmark/tree/main/skills/hallmark/references/themes',
  },
]

export function Footer() {
  return (
    <footer className="hairline">
      <div
        className="mx-auto flex flex-wrap items-end justify-between gap-8 py-14 px-(--page-gutter)"
        style={{ maxWidth: 'var(--page-max)' }}
      >
        <div>
          <div className="display text-xl text-ink">Hallmark</div>
          <p
            className="mt-2 max-w-[46ch] text-sm text-muted"
            style={{ lineHeight: 'var(--lh-relaxed)' }}
          >
            一个专为 Claude Code、Codex、Cursor 和 OpenCode 打造的设计 skill。由
            Together AI 打造，MIT 协议，随意使用、fork、发布。
          </p>
        </div>

        <nav aria-label="站外链接" className="flex flex-wrap gap-6">
          {links.map((l) => (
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
                className="ml-1 inline-block text-xs opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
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
