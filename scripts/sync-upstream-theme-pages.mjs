import { mkdir, writeFile, stat } from 'node:fs/promises'
import { dirname, extname, resolve } from 'node:path'
import sharp from 'sharp'

const TREE_URL = 'https://api.github.com/repos/Nutlope/hallmark/git/trees/main?recursive=1'
const RAW_BASE = 'https://raw.githubusercontent.com/Nutlope/hallmark/main/'

async function exists(filePath) {
  try {
    const s = await stat(filePath)
    return s.size > 0
  } catch {
    return false
  }
}

async function fetchBuffer(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return Buffer.from(await res.arrayBuffer())
    } catch (err) {
      if (attempt === retries) throw err
      await new Promise((r) => setTimeout(r, 400 * attempt))
    }
  }
}

function injectCjkHtml(html) {
  let out = html.replace(/<html\b([^>]*)\blang=["']en["']/i, '<html$1lang="zh-CN"')
  if (!out.includes('/themes-cn/_cjk.css')) {
    out = out.replace(/<\/head>/i, '<link rel="stylesheet" href="/themes-cn/_cjk.css">\n</head>')
  }
  return out
}

function appendCjkFonts(cssText) {
  return cssText.replace(
    /(--font-(?:display|body|serif|sans|label|head|ui|mono)\s*:\s*)([^;]+)(;)/gi,
    (full, prefix, value, semi) => {
      if (value.includes('--cjk-')) return full
      const lowerName = prefix.toLowerCase()
      const lowerVal = value.toLowerCase()
      const isSerif =
        lowerName.includes('serif') ||
        (!lowerName.includes('mono') &&
          (lowerVal.includes('serif') ||
            lowerVal.includes('fraunces') ||
            lowerVal.includes('newsreader') ||
            lowerVal.includes('playfair') ||
            lowerVal.includes('instrument') ||
            lowerVal.includes('garamond') ||
            lowerVal.includes('bodoni') ||
            lowerVal.includes('young serif') ||
            lowerVal.includes('baskerville') ||
            lowerVal.includes('lora') ||
            lowerVal.includes('eb garamond') ||
            lowerVal.includes('cormorant') ||
            lowerVal.includes('spectral') ||
            lowerVal.includes('crimson')))
      const cjk = isSerif ? 'var(--cjk-serif)' : 'var(--cjk-sans)'
      const parts = value.split(',').map((s) => s.trim())
      if (parts.length <= 1) return `${prefix}${parts[0]}, ${cjk}${semi}`
      return `${prefix}${parts[0]}, ${cjk}, ${parts.slice(1).join(', ')}${semi}`
    },
  )
}

async function optimizePhoto(buf, filePath) {
  const ext = extname(filePath).toLowerCase()
  try {
    if (ext === '.jpg' || ext === '.jpeg') {
      return await sharp(buf)
        .rotate()
        .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toBuffer()
    }
    if (ext === '.png') {
      return await sharp(buf)
        .rotate()
        .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
        .png({ compressionLevel: 9 })
        .toBuffer()
    }
    if (ext === '.webp') {
      return await sharp(buf)
        .rotate()
        .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer()
    }
  } catch {
    // Fallback to raw buffer if sharp fails on exotic image
  }
  return buf
}

async function main() {
  const res = await fetch(TREE_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`Tree fetch failed: ${res.status}`)
  const data = await res.json()

  const targets = data.tree.filter(
    (item) => item.type === 'blob' && item.path.startsWith('site/themes/'),
  )
  console.log(`Found ${targets.length} upstream files under site/themes/`)

  let downloaded = 0
  let skipped = 0
  let failed = 0
  let idx = 0
  const CONCURRENCY = 12

  async function worker() {
    while (idx < targets.length) {
      const item = targets[idx++]
      const rel = item.path.slice('site/themes/'.length)
      const localPath = resolve('public/themes-cn', rel)

      try {
        if (await exists(localPath)) {
          skipped++
          continue
        }
        await mkdir(dirname(localPath), { recursive: true })
        let buf = await fetchBuffer(RAW_BASE + item.path)
        const ext = extname(localPath).toLowerCase()

        if (ext === '.html') {
          buf = Buffer.from(injectCjkHtml(buf.toString('utf8')), 'utf8')
        } else if (ext === '.css') {
          buf = Buffer.from(appendCjkFonts(buf.toString('utf8')), 'utf8')
        } else if (rel.includes('/photos/') && ['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
          buf = await optimizePhoto(buf, localPath)
        }

        await writeFile(localPath, buf)
        downloaded++
      } catch (err) {
        failed++
        console.error('FAIL:', item.path, err.message)
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
  console.log(`Done: downloaded=${downloaded}, skipped=${skipped}, failed=${failed}`)
  if (failed > 0) process.exit(1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
