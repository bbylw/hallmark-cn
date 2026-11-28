import { useState } from 'react'
import { gateGroups, totalGates, type GateTier } from '../data/gates'

const TIER_META: Record<GateTier, { label: string; color: string; policy: string }> = {
  Floor: {
    label: 'Floor · 硬底线',
    color: 'var(--accent)',
    policy: '16 条不可豁免，任何交付绝不放行',
  },
  Reflex: {
    label: 'Reflex · 反射门',
    color: 'var(--ink)',
    policy: '35 条默认拦截 AI 套路，放行需书面理由',
  },
  Finish: {
    label: 'Finish · 工艺检查',
    color: 'var(--muted)',
    policy: '17 条动效、无障碍与实拍规范，逐条响应',
  },
}

const TICK_OWNERS: Array<{ idx: number; groupId: string; tier: GateTier }> = []
let cursor = 0
for (const g of gateGroups) {
  for (let i = 0; i < g.count; i++) {
    TICK_OWNERS.push({ idx: cursor + 1, groupId: g.id, tier: g.tier })
    cursor++
  }
}

/**
 * Hallmark v2.7.0 68 道三层质量关卡精密刻度尺：
 * - Floor（16）/ Reflex（35）/ Finish（17）按色区分；
 * - 点击任意刻度或域筛选胶囊，即时展开对应防线细则。
 */
export function GateScale() {
  const [selectedId, setSelectedId] = useState<string>('floor')
  const currentGroup = gateGroups.find((g) => g.id === selectedId) ?? gateGroups[0]
  const tierInfo = TIER_META[currentGroup.tier]

  return (
    <section className="sec" id="gates" aria-labelledby="gates-title">
      <div className="wrap">
        <div className="head">
          <h2 id="gates-title">{totalGates} 道三层质量关卡</h2>
          <p className="head__sub">
            交付品质不靠主观「看着还行」。每套页面都经过 Floor 硬底线、Reflex 反套路反射门与 Finish 工艺检查的逐条核验。
          </p>
        </div>

        {/* 三层防线摘要卡片 */}
        <div className="ab-tiers">
          {(['Floor', 'Reflex', 'Finish'] as GateTier[]).map((tier) => {
            const count = gateGroups
              .filter((g) => g.tier === tier)
              .reduce((sum, g) => sum + g.count, 0)
            const info = TIER_META[tier]
            return (
              <div key={tier} className="ab-tier">
                <div className="ab-tier__top">
                  <span className="ab-tier__name">
                    <span
                      className="ab-tier__dot"
                      style={{ backgroundColor: info.color }}
                      aria-hidden
                    />
                    {info.label}
                  </span>
                  <span className="ab-tier__count">{count} 道</span>
                </div>
                <p className="ab-tier__desc">{info.policy}</p>
              </div>
            )
          })}
        </div>

        {/* 68 刻度交互标尺 + 检查面板 */}
        <div className="ab-ruler-wrap">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="seg" role="group" aria-label="选择校验域">
              {gateGroups.map((g) => {
                const active = g.id === selectedId
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedId(g.id)}
                    aria-pressed={active}
                    className="pill"
                  >
                    <span>{g.name}</span>
                    <span className="pill__n">{g.count}</span>
                  </button>
                )
              })}
            </div>
            <span className="font-mono text-xs text-muted">
              点击刻度或上方标签切换检验域
            </span>
          </div>

          <div
            className="ab-ruler"
            role="group"
            aria-label={`${totalGates} 道质量关卡刻度标尺`}
          >
            {TICK_OWNERS.map((tick) => {
              const isSelected = tick.groupId === selectedId
              const color = TIER_META[tick.tier].color
              const heightPct = isSelected ? '100%' : tick.idx % 5 === 0 ? '62%' : '38%'
              return (
                <button
                  key={tick.idx}
                  type="button"
                  onClick={() => setSelectedId(tick.groupId)}
                  title={`Gate ${tick.idx} · ${tick.tier}`}
                  aria-label={`选择关卡 ${tick.idx} 所属校验域`}
                  className="ab-tick"
                  style={{
                    height: heightPct,
                    backgroundColor: color,
                    opacity: isSelected ? 1 : 0.28,
                  }}
                />
              )
            })}
          </div>

          <div className="ab-gate-sheet" aria-live="polite">
            <div className="ab-gate-sheet__head">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="ab-gate-badge"
                    style={{
                      backgroundColor:
                        currentGroup.tier === 'Floor'
                          ? 'var(--accent-soft)'
                          : 'var(--paper-2)',
                      color:
                        currentGroup.tier === 'Floor'
                          ? '#b43600'
                          : 'var(--ink)',
                      boxShadow: 'inset 0 0 0 1px var(--line)',
                    }}
                  >
                    {tierInfo.label}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {currentGroup.name}（{currentGroup.count} 条）
                  </h3>
                </div>
                <p className="mt-2 text-sm text-ink-2">{currentGroup.blurb}</p>
              </div>
            </div>

            <ul className="ab-gate-rules">
              {currentGroup.samples.map((s, idx) => (
                <li key={idx} className="ab-gate-rule">
                  <div className="ab-gate-rule__no">
                    {s.no ? `GATE ${s.no.toUpperCase()}` : `RULE 0${idx + 1}`}
                  </div>
                  <p className="ab-gate-rule__txt">{s.text}</p>
                </li>
              ))}
            </ul>

            <p className="mt-4 font-mono text-xs text-muted">
              实机验收：每次生成均运行 sloplint --render 遍历 8 个视口宽度排查溢出与对比度，并由独立上下文子代理冷眼终审。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
