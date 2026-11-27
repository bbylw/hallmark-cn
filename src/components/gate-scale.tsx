import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { gateGroups, totalGates } from '../data/gates'

const CITED = [15, 19, 34, 41, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57]

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

/**
 * Hallmark v2.0.0 三层关卡刻度尺（Floor / Reflex / Finish）：
 * 1. 刻度尺高亮不可豁免的 Floor 硬底线；
 * 2. 支持切换 7 大校验域，显示所属层级（Floor / Reflex / Finish）与核心判据；
 * 3. 严格满足触控安全与交互状态纪律。
 */
export function GateScale() {
  const [selectedId, setSelectedId] = useState<string>('floor')
  const reduce = useReducedMotion()
  const currentGroup = gateGroups.find((g) => g.id === selectedId) ?? gateGroups[0]

  return (
    <div>
      <div className="meta flex items-baseline justify-between text-muted">
        <span>检验关卡 · v2.7.0 三层体系</span>
        <span>Floor 16 + Reflex / Finish ({totalGates})</span>
      </div>

      {/* 58 道刻度尺 */}
      <div
        className="mt-4 flex h-10 items-end gap-0.75 rounded p-1.5"
        role="img"
        aria-label={`${totalGates} 道关卡的刻度，其中 ${CITED.length} 道为重点检查项`}
        style={{ backgroundColor: 'var(--hm-paper-2)' }}
      >
        {Array.from({ length: totalGates }, (_, i) => {
          const n = i + 1
          const on = CITED.includes(n)
          return (
            <span
              key={n}
              title={`Gate ${n}${on ? ' (核心关注)' : ''}`}
              className="flex-1 origin-bottom cursor-help transition-transform duration-200 hover:scale-y-110"
              style={{
                height: on ? '100%' : n % 10 === 0 ? '70%' : '38%',
                backgroundColor: on
                  ? 'var(--hm-accent)'
                  : 'var(--hm-rule-2)',
                borderRadius: '1px',
              }}
            />
          )
        })}
      </div>

      {/* 族群标签行：水平滑动或折行 */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {gateGroups.map((g) => {
          const isCurrent = g.id === selectedId
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              aria-pressed={isCurrent}
              className="tap flex items-center gap-1.5 rounded px-2.5 py-1 text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus"
              style={{
                backgroundColor: isCurrent ? 'var(--hm-paper-3)' : 'transparent',
                color: isCurrent ? 'var(--hm-ink)' : 'var(--hm-muted)',
                fontWeight: isCurrent ? 600 : 400,
                border: isCurrent
                  ? 'var(--hm-rule-card) solid var(--hm-accent-line)'
                  : 'var(--hm-rule-card) solid transparent',
              }}
            >
              <span>{g.name}</span>
              <span className="font-mono text-[10px] opacity-70">
                {g.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* 当前选中族群的判据卡片：切换时轻微上浮过渡 */}
      <motion.div
        key={currentGroup.id}
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: EASE }}
        className="mt-3 rounded-lg p-3.5"
        style={{
          backgroundColor: 'var(--hm-paper-2)',
          border: 'var(--hm-rule-card) solid var(--hm-rule)',
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-paper border border-rule text-accent-line">
            Tier: {currentGroup.tier}
          </span>
          <span className="font-mono text-[10px] text-muted">
            {currentGroup.tier === 'Floor'
              ? '不可豁免硬底线'
              : currentGroup.tier === 'Reflex'
                ? '默认反射门（可记录豁免）'
                : '工艺细节点（不阻塞交付）'}
          </span>
        </div>
        <div className="font-medium text-ink-2 text-[13px] text-pretty" style={{ lineHeight: 1.75 }}>
          {currentGroup.blurb}
        </div>
        <ul className="mt-1.5 flex flex-col divide-y divide-rule/50">
          {currentGroup.samples.slice(0, 2).map((s, idx) => (
            <li key={idx} className="flex items-start gap-2.5 py-2.5 text-muted">
              {s.no ? (
                <span className="font-mono text-xs font-bold text-accent-line shrink-0 mt-0.5">
                  gate {s.no}
                </span>
              ) : (
                <span className="size-1 rounded-full shrink-0 mt-2" style={{ backgroundColor: 'var(--hm-rule-2)' }} />
              )}
              <span className="text-xs text-pretty" style={{ lineHeight: 1.75 }}>{s.text}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <p
        className="mt-2.5 text-xs text-muted font-mono"
        style={{ lineHeight: 1.75 }}
      >
        v2.7.0 将关卡分为 Floor（不可豁免）、Reflex（需说明理由才可放行）与 Finish 三层，通过 sloplint --render 八宽度实机验证。
      </p>
    </div>
  )
}
