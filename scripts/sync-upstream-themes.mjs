import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const RAW_BASE = 'https://raw.githubusercontent.com/Nutlope/hallmark/main/skills/hallmark'

const EXISTING_20 = new Set([
  'grid', 'specimen', 'atelier', 'newsprint', 'studio', 'garden', 'brutal',
  'carnival', 'manifesto', 'almanac', 'sport', 'riso', 'editorial', 'bloom',
  'midnight', 'terminal', 'lumen', 'coral', 'cobalt', 'hum',
])

const ZH_META = {
  arcade: { zh: '街机', accentName: '电光品红', note: '深蓝底配电光品红与荧光青，复古街机面板与像素级硬边。', discipline: '互动游戏发行' },
  blueprint: { zh: '蓝图', accentName: '工程白', note: '普鲁士蓝晒图纸张配亮白线框与等宽坐标，建筑制图仪感。', discipline: '建筑工程工具' },
  broadside: { zh: '大报', accentName: '朱红', note: '旧新闻纸配超宽黑体与朱红版心线，大字号街头招贴气势。', discipline: '公民倡议与出版' },
  console: { zh: '控制台', accentName: '信号琥珀', note: '硬件面板深灰、物理拨杆圆角与信号琥珀，机架式仪器质感。', discipline: '硬件与系统监控' },
  darkroom: { zh: '暗房', accentName: '安全灯红', note: '银盐暗房纯黑与安全灯深红，高对比摄影冲印室气氛。', discipline: '胶片与摄影工作室' },
  dose: { zh: '剂量', accentName: '医疗钴蓝', note: '纯白医疗纸面配清晰分组胶囊与温和钴蓝，家庭健康档案秩序。', discipline: '医疗与健康应用' },
  dusk: { zh: '暮色', accentName: '长春花紫', note: '暮色地平线实景接石板灰底，烟熏玻璃承载产品，长春花紫与杏黄双信号。', discipline: '财务与对账软件' },
  formwork: { zh: '模板', accentName: '安全橙', note: '清水混凝土灰配粗黑结构线与安全橙，施工与工业制造台账。', discipline: '工业制造与土木' },
  furrow: { zh: '犁沟', accentName: '田野绿', note: '农田土壤与米白账本，手写笔记式的自然衬线与植物绿信号。', discipline: '农业记录与农场' },
  halftone: { zh: '网点', accentName: '洋红网点', note: '漫画铜版纸网点肌理配高饱和洋红，波普平面视觉节奏。', discipline: '视觉刊物与漫画展' },
  hedgerow: { zh: '树篱', accentName: '植物铜绿', note: '英国乡野树篱墨绿纸面与烫金铜色，蒸馏酒厂标贴雅致感。', discipline: '精酿蒸馏酒厂' },
  ink: { zh: '墨水', accentName: '朱砂印泥', note: '宣纸米白与浓墨书法衬线，一方朱砂红印鉴点睛。', discipline: '文献与文化出版' },
  kiln: { zh: '窑火', accentName: '釉青', note: '陶土暖胚纸配柴烧釉青与泥褐，手作器物工作室器皿质感。', discipline: '陶瓷与手作器物' },
  loom: { zh: '织机', accentName: '靛蓝纬线', note: '亚麻本色经纬底纹配植物靛蓝，纺织品样本册的纤维秩序。', discipline: '纺织与材料品牌' },
  overprint: { zh: '叠印', accentName: '荧光粉青', note: '叠印胶片透明叠层与高彩度专色撞色，实验印刷海报气质。', discipline: '平面设计与艺术节' },
  pasteup: { zh: '拼贴', accentName: '荧光黄胶', note: '独立杂志剪贴拼版与粗糙纸边、胶带黄高光，朋克 Zine 生命力。', discipline: '地下刊物与演出' },
  piste: { zh: '雪道', accentName: '救援橙', note: '高海拔雪地亮白配冷灰等高线与救援橙，高山运动路书感。', discipline: '滑雪与户外装备' },
  refract: { zh: '折射', accentName: '泳池水蓝', note: '阳光穿透水波的清澈浅蓝与池壁瓷砖格线，露天泳池夏日光感。', discipline: '露天泳池与水上场馆' },
  ribbon: { zh: '丝带', accentName: '夜空薰衣草', note: '柔雾深紫夜色配 Instrument Sans 直立标题，助眠声景舒缓秩序。', discipline: '助眠与冥想应用' },
  rim: { zh: '轮缘', accentName: '碳纤维红', note: '钛灰哑光金属配碳纤维细格与刹车卡钳红，精密机械工业感。', discipline: '单车与精密机械' },
  solstice: { zh: '至日', accentName: '日晷金', note: '太阳历暖沙金配深褐石刻线与天文数字，节气年历仪式感。', discipline: '天文馆与节气文化' },
  spore: { zh: '孢子', accentName: '菌丝青', note: '森林腐殖深褐配微光菌丝青，自然博物与真菌实验观察录。', discipline: '生物科研与自然馆' },
  squeeze: { zh: '鲜榨', accentName: '柑橘橙', note: '鲜艳果蔬海报色块、厚重粗体与饱满大圆角，街头饮品活力感。', discipline: '鲜榨饮品与快消' },
  sticker: { zh: '贴纸', accentName: '贴纸蓝', note: '纯白背纸配彩色贴纸描边与圆润手写感，轻快社区互动工具。', discipline: '社区工具与贴纸包' },
  terrazzo: { zh: '水磨石', accentName: '赭石碎彩', note: '暖石材底面嵌入矿物碎彩与几何衬线，建筑空间选材目录。', discipline: '室内建筑与展厅' },
  ultraviolet: { zh: '紫外', accentName: '紫外霓虹', note: '深邃黑夜底配高纯度紫外光束与等宽参数，合成器与音视频工具。', discipline: '音频合成与夜场演出' },
  vantage: { zh: '制高点', accentName: '测绘黄', note: '深空灰与测绘标线黄、激光点云坐标，工程勘测与三维扫描仪。', discipline: '测绘扫描与工程 SaaS' },
  vellum: { zh: '牛皮纸', accentName: '松烟墨青', note: '半透明硫酸牛皮纸暖灰配古籍细衬线，档案馆文献阅览室。', discipline: '数字档案馆与手稿' },
  wayfind: { zh: '导视', accentName: '机场黄', note: '交通枢纽导视系统高对比黑黄牌与无衬线箭头，清晰公共空间识别。', discipline: '城市导视与交通出行' },
  werkstatt: { zh: '工坊台', accentName: '包豪斯红', note: '包豪斯工业原色（红/黄/蓝配暖灰纸）与硬朗机械几何排版。', discipline: '工业设计与道具工坊' },
}

const GENRE_ZH = {
  editorial: '编辑体',
  'modern-minimal': '现代极简',
  atmospheric: '氛围体',
  playful: '轻快体',
}

const DISPLAY_CLASS_ZH = {
  'roman-serif': '罗马衬线',
  'high-contrast-serif': '高对比衬线',
  'slab-serif': '粗衬线',
  'grotesk-sans': '怪诞无衬线',
  'grotesk-heavy': '重磅无衬线',
  'geometric-sans': '几何无衬线',
  'rounded-sans': '圆润无衬线',
  'display-condensed': '压缩展示体',
  'display-heavy': '重磅展示体',
  'mono': '等宽体',
  'pixel': '像素体',
  'handwritten': '手写体',
  'blackletter': '哥特黑体',
}

function parseOklch(val) {
  if (!val) return null
  const m = val.match(/oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)/i)
  if (!m) return null
  return { l: Number(m[1]), c: Number(m[2]), h: Number(m[3]) }
}

function clampAccentLine(accentVal, paperL) {
  const p = parseOklch(accentVal)
  if (!p) return accentVal
  if (paperL >= 80) {
    const targetL = Math.min(p.l, 38)
    return `oklch(${targetL}% ${p.c} ${p.h})`
  }
  if (paperL >= 65) {
    const targetL = Math.min(p.l, 26)
    return `oklch(${targetL}% ${Math.min(p.c, 0.14)} ${p.h})`
  }
  if (paperL <= 35) {
    const targetL = Math.max(p.l, 74)
    return `oklch(${targetL}% ${p.c} ${p.h})`
  }
  const targetL = paperL > 50 ? Math.min(p.l, 22) : Math.max(p.l, 94)
  return `oklch(${targetL}% ${Math.min(p.c, 0.09)} ${p.h})`
}

function clampMuted(mutedVal, paperL) {
  const p = parseOklch(mutedVal)
  if (!p) return mutedVal
  if (paperL >= 80) {
    return `oklch(${Math.min(p.l, 46)}% ${p.c} ${p.h})`
  }
  if (paperL >= 65) {
    return `oklch(${Math.min(p.l, 36)}% ${p.c} ${p.h})`
  }
  if (paperL <= 30) {
    return `oklch(${Math.max(p.l, 68)}% ${p.c} ${p.h})`
  }
  return mutedVal
}

function deriveInk2(ink2Val, inkVal, paperL) {
  if (ink2Val) return ink2Val
  const p = parseOklch(inkVal)
  if (!p) return inkVal
  const l = paperL > 50 ? Math.min(p.l + 10, 32) : Math.max(p.l - 10, 78)
  return `oklch(${l}% ${p.c} ${p.h})`
}

function deriveRule2(ruleVal, paperL) {
  const p = parseOklch(ruleVal)
  if (!p) return ruleVal
  const l = paperL > 50 ? Math.max(p.l - 12, 45) : Math.min(p.l + 14, 65)
  return `oklch(${l}% ${p.c} ${p.h})`
}

function appendCjkFallback(fontExpr, isSerif) {
  if (!fontExpr) return isSerif ? 'var(--cjk-serif), Georgia, serif' : 'var(--cjk-sans), system-ui, sans-serif'
  const cjk = isSerif ? 'var(--cjk-serif)' : 'var(--cjk-sans)'
  const parts = fontExpr.split(',').map((s) => s.trim())
  if (parts.some((p) => p.includes('--cjk'))) return fontExpr
  return [parts[0], cjk, ...parts.slice(1)].join(', ')
}

function parseRootTokens(mdText) {
  const cssBlock = mdText.match(/##\s+Tokens[\s\S]*?```css\s*([\s\S]*?)```/i)
  if (!cssBlock) return {}
  const body = cssBlock[1]
  const map = {}
  const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi
  let m
  while ((m = re.exec(body)) !== null) {
    map[m[1]] = m[2].trim().replace(/\s+/g, ' ')
  }
  return map
}

function parseFontLink(mdText) {
  const m = mdText.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^"'\s)]+/)
  return m ? m[0].replace(/&amp;/g, '&') : undefined
}

function parseIntro(mdText) {
  // Remove YAML frontmatter
  const noFm = mdText.replace(/^---[\s\S]*?---\s*/, '')
  const lines = noFm.split(/\r?\n/)
  const paras = []
  let cur = []
  let started = false
  for (const line of lines) {
    const t = line.trim()
    if (!started) {
      if (t.startsWith('# ')) started = true
      continue
    }
    if (t.startsWith('## ')) break
    if (!t) {
      if (cur.length) {
        paras.push(cur.join(' '))
        cur = []
      }
    } else {
      cur.push(t)
    }
  }
  if (cur.length) paras.push(cur.join(' '))
  return paras.join(' ')
}

function parseSectionBullets(mdText, heading) {
  const re = new RegExp(`##\\s+${heading}\\s*\\r?\\n([\\s\\S]*?)(?:\\r?\\n##\\s|$)`, 'i')
  const m = mdText.match(re)
  if (!m) return []
  return m[1]
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).replace(/\*\*/g, '').trim())
}

function parseVoice(mdText) {
  const m = mdText.match(/##\s+Voice\s*\r?\n([\s\S]*?)(?:\r?\n##\s|$)/i)
  return m ? m[1].trim().replace(/\r?\n+/g, ' ') : ''
}

async function main() {
  const idxRes = await fetch(`${RAW_BASE}/references/themes/index.json`)
  if (!idxRes.ok) throw new Error(`Failed index.json: ${idxRes.status}`)
  const idxJson = await idxRes.json()
  const newEntries = idxJson.themes.filter((t) => !EXISTING_20.has(t.slug))

  console.log(`Total upstream: ${idxJson.themes.length}, new: ${newEntries.length}`)

  const cssBlocks = []
  const themeObjs = []
  const pageObjs = []

  for (const entry of newEntries) {
    const slug = entry.slug
    const mdRes = await fetch(`${RAW_BASE}/references/themes/${slug}.md`)
    if (!mdRes.ok) throw new Error(`Failed ${slug}.md: ${mdRes.status}`)
    const mdText = await mdRes.text()

    const tok = parseRootTokens(mdText)
    const fontLink = parseFontLink(mdText)
    const intro = parseIntro(mdText)
    const voice = parseVoice(mdText)
    const doNots = parseSectionBullets(mdText, 'Do-nots')
    const rangeBullets = parseSectionBullets(mdText, 'Range')
    const zhInfo = ZH_META[slug] || { zh: entry.name, accentName: entry.accent.band, note: entry.material, discipline: 'v2 材质档案' }

    const paperStr = tok['--color-paper'] || `oklch(${entry.paper.L}% 0.01 ${entry.paper.hue})`
    const paperParsed = parseOklch(paperStr) || { l: entry.paper.L, c: 0.01, h: entry.paper.hue }
    const isDark = paperParsed.l < 50
    const scheme = isDark ? 'dark' : 'light'

    const paper2 = tok['--color-paper-2'] || paperStr
    const paper3 = tok['--color-paper-3'] || paper2
    const ink = tok['--color-ink'] || (isDark ? 'oklch(95% 0.01 0)' : 'oklch(16% 0.01 0)')
    const ink2 = deriveInk2(tok['--color-ink-2'], ink, paperParsed.l)
    const muted = clampMuted(tok['--color-muted'] || (isDark ? 'oklch(70% 0.01 0)' : 'oklch(44% 0.01 0)'), paperParsed.l)
    const rule = tok['--color-rule'] || (isDark ? 'oklch(30% 0.01 0)' : 'oklch(84% 0.01 0)')
    const rule2 = deriveRule2(rule, paperParsed.l)
    const neutral = muted

    const accent = tok['--color-accent'] || `oklch(55% 0.16 ${entry.accent.hue})`
    const accentInk = tok['--color-accent-ink'] || (parseOklch(accent)?.l > 62 ? 'oklch(15% 0.02 0)' : 'oklch(98% 0.005 0)')
    const accentLine = clampAccentLine(accent, paperParsed.l)

    // Ensure CTA has >= 4.5:1 contrast between --hm-cta-bg and --hm-cta-fg
    const accentParsed = parseOklch(accent)
    let ctaBg = accent
    let ctaFg = accentInk
    if (accentParsed && accentParsed.l > 52 && accentParsed.l < 72) {
      // Mid-lightness accent: use dark/light safe contrast
      ctaBg = accentLine
      ctaFg = isDark ? 'oklch(14% 0.01 0)' : 'oklch(98% 0.005 0)'
    }

    const focus = tok['--color-focus'] || accent
    const isSerif = entry.display.class.includes('serif')
    const displayFont = appendCjkFallback(tok['--font-display'], isSerif)
    const bodyFont = appendCjkFallback(tok['--font-body'], false)
    const labelFont = entry.display.class === 'mono'
      ? '"JetBrains Mono Variable", var(--cjk-sans), ui-monospace, monospace'
      : bodyFont
    const monoFont = '"JetBrains Mono Variable", ui-monospace, monospace'

    const displayWeight = tok['--display-weight'] || '700'
    const trackingDisplay = tok['--tracking-display'] || '-0.025em'
    const radiusCard = tok['--radius-card'] || '6px'
    const radiusPill = tok['--radius-pill'] || '999px'
    const radiusInput = radiusCard === '0px' || radiusCard === '0' ? '0px' : '6px'
    const ruleCard = tok['--rule-hair'] || '1px'
    let shadowCard = tok['--shadow-card'] && tok['--shadow-card'] !== 'none' ? tok['--shadow-card'] : 'none'
    if (shadowCard !== 'none') {
      shadowCard = shadowCard
        .replace(/var\(--color-ink\)/g, 'var(--hm-ink)')
        .replace(/var\(--color-paper-3\)/g, 'var(--hm-paper-3)')
        .replace(/var\(--color-accent-2\)/g, tok['--color-accent-2'] || 'var(--hm-accent)')
        .replace(/var\(--color-accent\)/g, 'var(--hm-accent)')
        .replace(/var\(--color-rule\)/g, 'var(--hm-rule)')
    }

    const bandZh = entry.paper.band === 'dark' ? '深' : entry.paper.band === 'mid' ? '中' : '浅'
    const hueZh = entry.accent.band === 'warm' ? '暖' : entry.accent.band === 'cool' ? '冷' : entry.accent.band === 'neutral' ? '中性' : '高彩'

    cssBlocks.push(`/* ────────────────────────────────────────────────────────────
   ${entry.name.toUpperCase()} · ${zhInfo.zh}（v2 新增材质）
   轴：纸色 ${bandZh} · ${DISPLAY_CLASS_ZH[entry.display.class] || entry.display.class} · ${hueZh}
   ──────────────────────────────────────────────────────────── */
[data-theme="${slug}"] {
  color-scheme: ${scheme};
  --hm-scheme: ${scheme};

  --hm-paper: ${paperStr};
  --hm-paper-2: ${paper2};
  --hm-paper-3: ${paper3};
  --hm-rule: ${rule};
  --hm-rule-2: ${rule2};
  --hm-muted: ${muted};
  --hm-neutral: ${neutral};
  --hm-ink-2: ${ink2};
  --hm-ink: ${ink};

  --hm-accent: ${accent};
  --hm-accent-line: ${accentLine};
  --hm-accent-ink: ${accentInk};
  --hm-cta-bg: ${ctaBg};
  --hm-cta-fg: ${ctaFg};
  --hm-focus: ${focus};

  --hm-display: ${displayFont};
  --hm-body: ${bodyFont};
  --hm-label: ${labelFont};
  --hm-mono: ${monoFont};

  --hm-display-weight: ${displayWeight};
  --hm-tracking-display: ${trackingDisplay};
  --hm-tracking-label: 0.04em;

  --hm-radius-card: ${radiusCard};
  --hm-radius-pill: ${radiusPill};
  --hm-radius-input: ${radiusInput};
  --hm-rule-card: ${ruleCard};
  --hm-shadow-card: ${shadowCard};
  --hm-grain: 0;
}`)

    themeObjs.push({
      id: slug,
      name: entry.name,
      zh: zhInfo.zh,
      genre: entry.genre,
      band: bandZh,
      displayStyle: DISPLAY_CLASS_ZH[entry.display.class] || entry.display.class,
      hue: hueZh,
      displayFace: entry.display.face,
      bodyFace: (tok['--font-body'] || entry.display.face).split(',')[0].replace(/["']/g, '').trim(),
      accentName: zhInfo.accentName,
      note: zhInfo.note,
      posture: entry.posture,
      material: entry.material,
      pictured: entry.pictured,
      keywords: entry.keywords,
      photo: entry.photo,
      fontLink,
      isBespoke: false,
    })

    pageObjs.push({
      theme: slug,
      macroNo: 0,
      macro: entry.pictured || 'Material Specimen',
      macroZh: 'v2 材质档案',
      nav: isDark ? 'edge' : 'triple',
      footer: 'tabular',
      prompt: `/hallmark build a ${entry.keywords.slice(0, 3).join(' / ')} page, ${entry.name}`,
      brand: `${entry.name} · ${zhInfo.zh}`,
      discipline: zhInfo.discipline,
      title: `${entry.name}（${zhInfo.zh}）材质样本`,
      standfirst: zhInfo.note,
      body: [
        intro || entry.material,
        voice ? `文案语气（Voice）：${voice}` : '',
      ].filter(Boolean),
      items: [
        { k: '体裁归属', v: `${GENRE_ZH[entry.genre] || entry.genre} (${entry.genre})`, d: `姿态 posture: ${entry.posture}` },
        { k: '展示字体', v: entry.display.face, d: `${DISPLAY_CLASS_ZH[entry.display.class] || entry.display.class} · weight ${displayWeight}` },
        { k: '纸色明度', v: `${bandZh}纸 (L=${entry.paper.L}%)`, d: `色相角 H=${entry.paper.hue}°` },
        { k: '摄影处理', v: entry.photo || 'natural', d: entry.pictured ? `官方实景示例：${entry.pictured}` : '实景材质与照片联动' },
      ],
      planes: rangeBullets.slice(0, 4).map((b, i) => ({ t: `材质用法 0${i + 1}`, d: b })),
      qa: doNots.slice(0, 4).map((d, i) => ({ q: `禁忌 ${i + 1}`, a: d })),
      cta: '查看官方实景示例',
    })
  }

  writeFileSync(resolve('scripts/generated-v2-tokens.css'), cssBlocks.join('\n\n') + '\n', 'utf8')
  const tsOut = `// 由 scripts/sync-upstream-themes.mjs 自动生成，请勿手工改动结构
import type { Theme } from './themes'
import type { ThemePage } from './pages'

export const v2Themes: Theme[] = ${JSON.stringify(themeObjs, null, 2)}

export const v2ThemePages: ThemePage[] = ${JSON.stringify(pageObjs, null, 2)}
`
  writeFileSync(resolve('src/data/v2-themes.ts'), tsOut, 'utf8')
  console.log('Generated scripts/generated-v2-tokens.css and src/data/v2-themes.ts')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
