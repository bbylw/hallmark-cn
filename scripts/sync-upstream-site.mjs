import { mkdir, writeFile, stat } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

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

async function downloadFile(remotePath, localPath, retries = 3) {
  if (await exists(localPath)) return 'skipped'
  await mkdir(dirname(localPath), { recursive: true })
  const url = RAW_BASE + remotePath
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      await writeFile(localPath, buf)
      return 'downloaded'
    } catch (err) {
      if (attempt === retries) throw new Error(`${remotePath}: ${err.message}`)
      await new Promise((r) => setTimeout(r, 400 * attempt))
    }
  }
}

async function main() {
  const res = await fetch(TREE_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`Tree fetch failed: ${res.status}`)
  const data = await res.json()

  const targets = []
  for (const item of data.tree) {
    if (item.type !== 'blob') continue
    if (item.path.startsWith('site/assets/')) {
      const rel = item.path.slice('site/assets/'.length)
      targets.push({ remote: item.path, local: resolve('public/v2/assets', rel) })
    } else if (item.path.startsWith('site/made/')) {
      const rel = item.path.slice('site/made/'.length)
      targets.push({ remote: item.path, local: resolve('public/made', rel) })
    } else if (
      item.path === 'site/favicon.svg' ||
      item.path === 'site/favicon.ico' ||
      item.path === 'site/apple-touch-icon.png' ||
      item.path === 'site/OG-hallmark.png'
    ) {
      const rel = item.path.slice('site/'.length)
      targets.push({ remote: item.path, local: resolve('public', rel) })
    }
  }

  console.log(`Found ${targets.length} upstream site assets & made files.`)

  let downloaded = 0
  let skipped = 0
  let failed = 0
  const CONCURRENCY = 12
  let idx = 0

  async function worker() {
    while (idx < targets.length) {
      const cur = targets[idx++]
      try {
        const status = await downloadFile(cur.remote, cur.local)
        if (status === 'downloaded') downloaded++
        else skipped++
      } catch (err) {
        failed++
        console.error('FAIL:', err.message)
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
