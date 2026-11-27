import { useCallback, useEffect, useState } from 'react'
import { V2Compare } from '../components/v2/V2Compare'
import { V2Faq } from '../components/v2/V2Faq'
import { V2Footer } from '../components/v2/V2Footer'
import { V2Hero } from '../components/v2/V2Hero'
import { V2HowItWorks } from '../components/v2/V2HowItWorks'
import { V2Nav } from '../components/v2/V2Nav'
import { V2SameTheme } from '../components/v2/V2SameTheme'
import { V2ThemeGallery } from '../components/v2/V2ThemeGallery'
import { V2Wheel } from '../components/v2/V2Wheel'
import { useThemeAttr } from '../theme-attr'

/**
 * 首页（v2.7.0 官网级体验）：
 * 1:1 复刻 Nutlope/hallmark usehallmark.com 的品牌系统与全部 8 大互动板块并全面中文化：
 * Hero 校对划改 + 9 卡弧形手牌洗牌 → 滚动吸顶双页对比 → 4 步微动画工艺 →
 * 50 套实景网格与 1440px 缩放弹窗 → 同主题双结构对比 → 常见问题 → 17 页 3D 透视轮盘 → 暗色安装页脚。
 */
export function IndexPage() {
  useThemeAttr('hallmark-v2')
  const [dialogSlug, setDialogSlug] = useState<string | null>(null)

  const handleOpenTheme = useCallback((slug: string) => {
    setDialogSlug(slug)
  }, [])

  const handleClearSlug = useCallback(() => {
    setDialogSlug(null)
  }, [])

  // 各章节入屏上浮渐入（与上游 core.js 一致）
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    const blocks = [
      ...document.querySelectorAll<HTMLElement>(
        '.hm-v2 .sec > .wrap, .hm-v2 .made > .wrap',
      ),
    ].filter((b) => b.getBoundingClientRect().top > window.innerHeight)

    blocks.forEach((b) => b.classList.add('reveal'))
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    blocks.forEach((b) => io.observe(b))
    return () => io.disconnect()
  }, [])

  return (
    <div className="hm-v2 min-h-dvh">
      <V2Nav />
      <main id="main">
        <V2Hero onOpenTheme={handleOpenTheme} />
        <V2Compare />
        <V2HowItWorks />
        <V2ThemeGallery
          externalOpenSlug={dialogSlug}
          onClearExternalSlug={handleClearSlug}
        />
        <V2SameTheme />
        <V2Faq />
        <V2Wheel />
      </main>
      <V2Footer />
    </div>
  )
}
