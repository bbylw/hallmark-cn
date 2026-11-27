import { ArrowLeft, ArrowSquareOut, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { Link, Navigate, useParams } from 'react-router'
import { themePageByTheme } from '../data/pages'
import { themeById, themes } from '../data/themes'
import { useThemeAttr } from '../theme-attr'

export function ThemePage() {
  const { id = '' } = useParams()
  const page = themePageByTheme.get(id)
  const theme = themeById.get(id)
  useThemeAttr(id || 'hallmark-v2')

  if (!page || !theme) return <Navigate to="/" replace />

  const idx = themes.findIndex((t) => t.id === id)
  const prevTheme = themes[(idx - 1 + themes.length) % themes.length]
  const nextTheme = themes[(idx + 1) % themes.length]

  return (
    <main id="main" className="relative h-dvh w-full overflow-hidden bg-paper">
      <h1 className="sr-only">
        {theme.name}（{theme.zh}）· 中文实景交互页
      </h1>

      <iframe
        key={theme.id}
        src={`/themes-cn/${theme.id}/index.html`}
        title={`${theme.name}（${theme.zh}）中文实景交互页面`}
        className="block h-full w-full border-0"
      />

      {/* 右下角克制悬浮切换胶囊：不侵占主题自身导航与页脚，支持按 T 键切换 */}
      <aside
        aria-label="主题切换控制条"
        className="fixed right-4 bottom-4 z-50 flex items-center gap-1 rounded-full border border-black/15 bg-white/88 px-2 py-1.5 text-xs text-neutral-900 shadow-lg backdrop-blur-md"
      >
        <Link
          to="/"
          className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 font-medium transition-colors hover:bg-black/8"
          title="返回 Hallmark 首页"
        >
          <ArrowLeft size={13} weight="bold" aria-hidden />
          <span className="hidden sm:inline">首页</span>
        </Link>

        <span className="h-3.5 w-px bg-black/15" aria-hidden />

        <Link
          to={`/themes/${prevTheme.id}`}
          aria-label={`上一套：${prevTheme.name} ${prevTheme.zh}`}
          title={`上一套：${prevTheme.name} · ${prevTheme.zh}`}
          className="inline-flex size-7 items-center justify-center rounded-full transition-colors hover:bg-black/8"
        >
          <CaretLeft size={14} weight="bold" aria-hidden />
        </Link>

        <span className="px-1.5 font-mono text-[11px] font-semibold tracking-tight whitespace-nowrap">
          {theme.name} · {theme.zh}
        </span>

        <Link
          to={`/themes/${nextTheme.id}`}
          aria-label={`下一套：${nextTheme.name} ${nextTheme.zh}（或按 T 键）`}
          title={`下一套：${nextTheme.name} · ${nextTheme.zh}（快捷键 T）`}
          className="inline-flex size-7 items-center justify-center rounded-full transition-colors hover:bg-black/8"
        >
          <CaretRight size={14} weight="bold" aria-hidden />
        </Link>

        <span className="h-3.5 w-px bg-black/15" aria-hidden />

        <a
          href={`https://www.usehallmark.com/themes/${theme.id}/`}
          target="_blank"
          rel="noopener noreferrer"
          title="新标签对照官方英文原版"
          className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] text-neutral-600 transition-colors hover:bg-black/8 hover:text-neutral-950"
        >
          <span className="hidden md:inline">原版</span>
          <ArrowSquareOut size={13} weight="bold" aria-hidden />
        </a>
      </aside>
    </main>
  )
}
