#!/usr/bin/env node
// Growth Tactics — ICE scorer. Zero dependencies, Node 18+.
//
// Ranks candidate tactics with the ICE model so you test the highest-leverage
// few instead of arguing about all of them. Score each 1-10:
//
//   impact       how much it could move your goal metric if it works
//   confidence   how sure you are it will work for YOUR business (evidence, fit)
//   ease         how quickly and cheaply you can run a real test (10 = trivial)
//
// The combined score favours cheap, high-confidence bets you can learn from fast,
// which is what you want when growth has stalled and budget is finite.
//
// Usage:
//   node score-tactics.mjs tactics.csv
//   CSV header: tactic,impact,confidence,ease
//
// Output: ranked tactics with a 0-100 score and a tier (Test now / Backlog / Skip).

import { readFileSync } from 'node:fs'

const path = process.argv[2]
if (!path) {
  console.error('Usage: node score-tactics.mjs tactics.csv')
  console.error('CSV columns: tactic,impact,confidence,ease  (each 1-10)')
  process.exit(2)
}

const DIMS = ['impact', 'confidence', 'ease']

function parseCSV(text) {
  const rows = []
  let row = [], f = '', q = false
  const s = text.replace(/\r\n/g, '\n')
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++ } else q = false } else f += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(f); f = '' }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = '' }
    else f += c
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row) }
  return rows.filter(r => r.some(v => v.trim() !== ''))
}

const rows = parseCSV(readFileSync(path, 'utf8'))
if (rows.length < 2) { console.error('CSV has no data rows'); process.exit(2) }
const header = rows[0].map(h => h.trim().toLowerCase())
const col = (n) => header.indexOf(n)
const tacticCol = col('tactic') === -1 ? 0 : col('tactic')
for (const d of DIMS) if (col(d) === -1) { console.error(`CSV missing column: ${d}`); process.exit(2) }

const clamp = (n) => Math.max(1, Math.min(10, Number(n) || 1))
const scored = []
for (const r of rows.slice(1)) {
  const tactic = (r[tacticCol] || '').trim()
  if (!tactic) continue
  const i = clamp(r[col('impact')]), c = clamp(r[col('confidence')]), e = clamp(r[col('ease')])
  // ICE combined, scaled to 0-100. Average keeps one weak dimension from
  // sinking an otherwise strong bet, while still penalising it.
  const score = Math.round(((i + c + e) / 3) * 10)
  scored.push({ tactic, i, c, e, score })
}
scored.sort((a, b) => b.score - a.score)

const tier = (s) => (s >= 70 ? 'TEST NOW' : s >= 50 ? 'BACKLOG ' : 'SKIP    ')
console.log(`Tactic scoring (ICE) — ${scored.length} tactic(s)\n`)
console.log(`  score  tier      I/C/E    tactic`)
console.log(`  -----  --------  -------  ------------------------------`)
for (const t of scored) {
  console.log(`  ${String(t.score).padStart(3)}    ${tier(t.score)}  ${t.i}/${t.c}/${t.e}    ${t.tactic}`)
}
console.log('')
const now = scored.filter(t => t.score >= 70).length
console.log(`${now} to test now. Run 2-3 at once, give each a metric and a deadline, and kill what does not move it.`)
console.log('A high score is a reason to test, not proof it works. Confidence is a guess until a small test replaces it with data.')
