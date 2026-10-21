<script setup>
/**
 * Gráfico de área leve (SVG puro, responsivo): até 2 séries, cada uma normalizada
 * pela própria escala (a 2ª funciona como eixo secundário). Tooltip com dd/mm e valores.
 */
import { computed, ref } from 'vue'

const props = defineProps({
  dates: { type: Array, default: () => [] },
  // [{ label, color, values: number[], dashed?: boolean }]
  series: { type: Array, default: () => [] },
  height: { type: Number, default: 150 },
  emptyText: { type: String, default: 'Sem dados no período' },
})

const W = 600
const H = computed(() => props.height)
const PAD_T = 10
const PAD_B = 6
const uid = `ac${Math.random().toString(36).slice(2, 8)}`
const hover = ref(-1)
const fmt = new Intl.NumberFormat('pt-BR')

const count = computed(() => props.dates.length)
const empty = computed(() => props.series.every((s) => !s.values.some((v) => v > 0)))
const x = (i) => (count.value <= 1 ? W / 2 : (i / (count.value - 1)) * W)

function niceMax(v) {
  if (v <= 0) return 1
  const p = 10 ** Math.floor(Math.log10(v))
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((m) => m >= v)
}

// Curva suave (monotone-ish via Catmull-Rom com tensão baixa e y limitado).
function smooth(pts) {
  if (!pts.length) return ''
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const t = 0.18
    const lo = Math.min(p1[1], p2[1])
    const hi = Math.max(p1[1], p2[1])
    const c1y = Math.min(hi, Math.max(lo, p1[1] + (p2[1] - p0[1]) * t))
    const c2y = Math.min(hi, Math.max(lo, p2[1] - (p3[1] - p1[1]) * t))
    d += ` C${p1[0] + (p2[0] - p0[0]) * t},${c1y} ${p2[0] - (p3[0] - p1[0]) * t},${c2y} ${p2[0]},${p2[1]}`
  }
  return d
}

const paths = computed(() =>
  props.series.map((s) => {
    const max = niceMax(Math.max(0, ...s.values))
    const base = H.value - PAD_B
    const pts = s.values.map((v, i) => [x(i), base - (v / max) * (base - PAD_T)])
    const line = smooth(pts)
    const area = pts.length ? `${line} L${x(pts.length - 1)},${base} L${x(0)},${base} Z` : ''
    return { ...s, max, pts, line, area }
  }),
)

const grid = computed(() => [0.25, 0.5, 0.75].map((f) => PAD_T + f * (H.value - PAD_B - PAD_T)))

const ddmm = (iso) => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : '')
const ticks = computed(() => {
  const n = count.value
  if (!n) return []
  const idx = n <= 7 ? [...Array(n).keys()] : [0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1]
  return idx.map((i) => ({ i, left: `${(x(i) / W) * 100}%`, label: ddmm(props.dates[i]) }))
})

function onMove(e) {
  const r = e.currentTarget.getBoundingClientRect()
  const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
  hover.value = count.value ? Math.round(f * (count.value - 1)) : -1
}
const tipLeft = computed(() => `${(x(hover.value) / W) * 100}%`)
const tipAlign = computed(() => (hover.value > count.value * 0.6 ? 'right' : 'left'))
</script>

<template>
  <div class="ac" :class="{ 'ac--empty': empty }">
    <div class="ac__plot" :style="{ height: `${H}px` }" @mousemove="onMove" @mouseleave="hover = -1">
      <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none" class="ac__svg" aria-hidden="true">
        <defs>
          <linearGradient v-for="(p, k) in paths" :id="`${uid}-g${k}`" :key="k" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" :stop-color="p.color" :stop-opacity="k === 0 ? 0.35 : 0.18" />
            <stop offset="100%" :stop-color="p.color" stop-opacity="0" />
          </linearGradient>
        </defs>
        <line v-for="y in grid" :key="y" x1="0" :y1="y" :x2="W" :y2="y" class="ac__grid" />
        <line x1="0" :y1="H - PAD_B" :x2="W" :y2="H - PAD_B" class="ac__base" />
        <template v-for="(p, k) in [...paths].reverse()" :key="p.label">
          <path :d="p.area" :fill="`url(#${uid}-g${paths.length - 1 - k})`" />
          <path :d="p.line" fill="none" :stroke="p.color" stroke-width="2.2" stroke-linecap="round"
            stroke-linejoin="round" vector-effect="non-scaling-stroke" :stroke-dasharray="p.dashed ? '5 4' : null" />
        </template>
        <line v-if="hover >= 0" :x1="x(hover)" :x2="x(hover)" :y1="PAD_T" :y2="H - PAD_B" class="ac__cursor" vector-effect="non-scaling-stroke" />
      </svg>
      <template v-if="hover >= 0">
        <span v-for="p in paths" :key="p.label" class="ac__dot"
          :style="{ left: tipLeft, top: `${(p.pts[hover]?.[1] / H) * 100}%`, borderColor: p.color }" />
        <div class="ac__tip" :class="`ac__tip--${tipAlign}`" :style="{ left: tipLeft }">
          <b>{{ ddmm(dates[hover]) }}</b>
          <span v-for="p in paths" :key="p.label"><i :style="{ background: p.color }" />{{ p.label }}: {{ fmt.format(p.values[hover] || 0) }}</span>
        </div>
      </template>
      <p v-if="empty" class="ac__empty mono">{{ emptyText }}</p>
    </div>
    <div class="ac__axis">
      <span v-for="t in ticks" :key="t.i" :style="{ left: t.left }">{{ t.label }}</span>
    </div>
    <div v-if="series.length > 1" class="ac__legend">
      <span v-for="p in paths" :key="p.label"><i :style="{ background: p.color }" :class="{ dashed: p.dashed }" />{{ p.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.ac { position: relative; margin: 6px 0 10px; }
.ac__plot { position: relative; width: 100%; cursor: crosshair; }
.ac__svg { display: block; width: 100%; height: 100%; overflow: visible; }
.ac__grid { stroke: var(--dx-line); stroke-dasharray: 3 5; stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.7; }
.ac__base { stroke: var(--dx-line); stroke-width: 1; vector-effect: non-scaling-stroke; }
.ac__cursor { stroke: var(--dx-text-muted); stroke-width: 1; stroke-dasharray: 2 3; }
.ac__dot {
  position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; border: 2px solid; border-radius: 50%;
  background: var(--dx-field-bg); pointer-events: none;
}
.ac__tip {
  position: absolute; top: 0; z-index: 2; display: flex; flex-direction: column; gap: 2px; padding: 6px 9px;
  border: 1px solid var(--dx-line); border-radius: 8px; background: var(--dx-field-bg); color: var(--dx-text-hi);
  font-size: 0.75rem; white-space: nowrap; pointer-events: none; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
}
.ac__tip--left { transform: translateX(10px); }
.ac__tip--right { transform: translateX(calc(-100% - 10px)); }
.ac__tip b { color: var(--dx-text-strong); font-weight: 600; }
.ac__tip i, .ac__legend i { display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; }
.ac__legend i.dashed { border-radius: 2px; height: 3px; width: 12px; vertical-align: middle; }
.ac__axis { position: relative; height: 18px; margin-top: 4px; color: var(--dx-text-soft); font-size: 0.7rem; }
.ac__axis span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
.ac__axis span:first-child { transform: none; }
.ac__axis span:last-child { transform: translateX(-100%); }
.ac__legend { display: flex; gap: 14px; margin-top: 4px; color: var(--dx-text-muted); font-size: 0.75rem; }
.ac__empty {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; margin: 0;
  color: var(--dx-text-soft); font-size: 0.78rem; pointer-events: none;
}
.ac--empty .ac__empty { padding-bottom: 20px; }
</style>
