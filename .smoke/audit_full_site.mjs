import { chromium } from 'playwright-core'

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE ?? 'https://hallmark-cn.localhost'

const THEMES = [
  'almanac', 'arcade', 'atelier', 'bloom', 'blueprint', 'broadside', 'brutal',
  'carnival', 'cobalt', 'console', 'coral', 'darkroom', 'dose', 'dusk',
  'editorial', 'formwork', 'furrow', 'garden', 'grid', 'halftone', 'hedgerow',
  'hum', 'ink', 'kiln', 'loom', 'lumen', 'manifesto', 'midnight', 'newsprint',
  'overprint', 'pasteup', 'piste', 'refract', 'ribbon', 'rim', 'riso',
  'solstice', 'specimen', 'spore', 'sport', 'squeeze', 'sticker', 'studio',
  'terminal', 'terrazzo', 'ultraviolet', 'vantage', 'vellum', 'wayfind', 'werkstatt',
]

const ROUTES = [
  { path: '/', type: 'index' },
  { path: '/about', type: 'about' },
  { path: '/custom', type: 'custom' },
  ...THEMES.map((t) => ({ path: `/themes/${t}`, type: 'theme', theme: t })),
]

const VIEWPORTS = [
  { name: 'Mobile XS', width: 320, height: 640 },
  { name: 'Mobile Standard', width: 375, height: 812 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop Standard', width: 1280, height: 800 },
]

async function runFullSiteAudit() {
  console.log(`🌐 Initiating Full Site Comprehensive Audit on ${BASE}`)
  console.log(`📋 Total React routes: ${ROUTES.length} + ${THEMES.length} localized /themes-cn/ sites`)

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--ignore-certificate-errors', '--no-sandbox'],
  })

  const context = await browser.newContext({ ignoreHTTPSErrors: true })
  const page = await context.newPage()

  let totalFailures = 0

  // 1. Check all 53 React routes
  for (let i = 0; i < ROUTES.length; i++) {
    const route = ROUTES[i]
    const url = BASE + route.path
    process.stdout.write(`[${String(i + 1).padStart(2, '0')}/${ROUTES.length}] Route ${route.path.padEnd(22)} `)

    const consoleErrors = []
    const handleConsole = (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    }
    const handlePageError = (err) => consoleErrors.push(err.message)

    page.on('console', handleConsole)
    page.on('pageerror', handlePageError)

    const routeIssues = []

    try {
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.goto(url, { waitUntil: 'networkidle', timeout: 25000 })
      await page.waitForSelector('h1', { timeout: 8000 })

      const h1Count = await page.locator('h1').count()
      if (h1Count !== 1) {
        routeIssues.push(`h1 count is ${h1Count} (must be exactly 1)`)
      }

      if (route.type === 'theme') {
        const iframeSrc = await page.locator('iframe').getAttribute('src')
        if (!iframeSrc?.includes(`/themes-cn/${route.theme}/index.html`)) {
          routeIssues.push(`unexpected iframe src: ${iframeSrc}`)
        }
      }

      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height })
        await page.waitForTimeout(40)
        const overflow = await page.evaluate(() => {
          const el = document.documentElement
          return el.scrollWidth - el.clientWidth
        })
        if (overflow > 2) {
          routeIssues.push(`overflow ${overflow}px at ${vp.name} (${vp.width}px)`)
        }
      }

      if (consoleErrors.length > 0) {
        routeIssues.push(`console errors: ${consoleErrors[0].slice(0, 80)}`)
      }
    } catch (e) {
      routeIssues.push(`exception: ${e.message}`)
    } finally {
      page.off('console', handleConsole)
      page.off('pageerror', handlePageError)
    }

    if (routeIssues.length === 0) {
      console.log('✅ PASS')
    } else {
      console.log(`❌ FAIL: ${routeIssues.join('; ')}`)
      totalFailures++
    }
  }

  // 2. Directly audit all 50 localized /themes-cn/<slug>/index.html pages
  console.log('\n── Auditing 50 localized standalone theme sites ──')
  for (let i = 0; i < THEMES.length; i++) {
    const slug = THEMES[i]
    const url = `${BASE}/themes-cn/${slug}/index.html`
    process.stdout.write(`[${String(i + 1).padStart(2, '0')}/${THEMES.length}] Site /themes-cn/${slug.padEnd(13)} `)

    const consoleErrors = []
    const handleConsole = (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    }
    const handlePageError = (err) => consoleErrors.push(err.message)
    page.on('console', handleConsole)
    page.on('pageerror', handlePageError)

    const issues = []
    try {
      await page.setViewportSize({ width: 1440, height: 900 })
      const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 25000 })
      if (!resp || resp.status() >= 400) {
        issues.push(`HTTP ${resp?.status() ?? 'no response'}`)
      }
      await page.waitForTimeout(250)

      // Scroll through page to trigger lazy images
      await page.evaluate(async () => {
        const h = document.body.scrollHeight
        for (let y = 0; y < h; y += 600) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 25))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(300)

      const check = await page.evaluate(async () => {
        const imgs = [...document.querySelectorAll('img')]
        const broken = []
        for (const im of imgs) {
          const decoded = im.complete && im.naturalWidth > 0
          if (decoded) continue
          const isVisible =
            im.offsetParent !== null &&
            getComputedStyle(im).visibility !== 'hidden' &&
            im.getBoundingClientRect().width > 0 &&
            im.getBoundingClientRect().height > 0
          const src = im.currentSrc || im.getAttribute('src') || ''
          if (!src) {
            broken.push('(empty src)')
            continue
          }
          // Hidden tabs or offscreen horizontal rails with loading="lazy" may not trigger browser decode yet:
          // verify the asset returns HTTP 200 with an image/* content-type, and only allow deferred decode if hidden/lazy.
          let assetOk = false
          try {
            const res = await fetch(src)
            const ct = res.headers.get('content-type') || ''
            assetOk = res.ok && ct.startsWith('image/')
          } catch {
            assetOk = false
          }
          const isLazy = im.getAttribute('loading') === 'lazy'
          if (!assetOk || (isVisible && !isLazy)) {
            broken.push(im.getAttribute('src'))
          }
        }
        const text = document.body?.innerText ?? ''
        const zhCount = (text.match(/[\u4e00-\u9fff]/g) ?? []).length
        const overflow1440 = document.documentElement.scrollWidth - document.documentElement.clientWidth
        return {
          lang: document.documentElement.lang,
          imgTotal: imgs.length,
          broken,
          zhCount,
          overflow1440,
        }
      })

      if (check.lang !== 'zh-CN') issues.push(`lang=${check.lang}`)
      if (check.zhCount < 20) issues.push(`insufficient Chinese copy (${check.zhCount} chars)`)
      if (check.broken.length > 0) issues.push(`broken imgs: ${check.broken.join(', ')}`)
      if (check.overflow1440 > 2) issues.push(`overflow1440=${check.overflow1440}px`)

      await page.setViewportSize({ width: 375, height: 812 })
      await page.waitForTimeout(50)
      const overflow375 = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      if (overflow375 > 2) issues.push(`overflow375=${overflow375}px`)

      if (consoleErrors.length > 0) {
        issues.push(`console: ${consoleErrors[0].slice(0, 80)}`)
      }
    } catch (e) {
      issues.push(`exception: ${e.message}`)
    } finally {
      page.off('console', handleConsole)
      page.off('pageerror', handlePageError)
    }

    if (issues.length === 0) {
      console.log('✅ PASS')
    } else {
      console.log(`❌ FAIL: ${issues.join('; ')}`)
      totalFailures++
    }
  }

  await browser.close()

  console.log('\n═════════════════════════════════════════════')
  if (totalFailures > 0) {
    console.log(`❌ Total Failures: ${totalFailures}`)
    process.exit(1)
  } else {
    console.log(`🎉 100% OF ALL ${ROUTES.length} ROUTES AND ${THEMES.length} LOCALIZED SITES PASSED!`)
  }
}

runFullSiteAudit().catch((err) => {
  console.error('Fatal audit error:', err)
  process.exit(1)
})
