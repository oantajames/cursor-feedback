export const HEATMAP_COLS = 53
export const HEATMAP_ROWS = 7
export const CHART_POINTS = 48

export const heatmapLevel = (col: number, row: number, seedOffset = 0): number => {
  const seed = (((col * 7 + row) * 9301 + 49297 + seedOffset) % 233280)
  const r = seed / 233280
  if (col > 34) return 0
  if (col > 28) return r > 0.82 ? 1 : 0
  if (r < 0.22) return 0
  if (r < 0.45) return 1
  if (r < 0.68) return 2
  if (r < 0.86) return 3
  return 4
}

export const generateHeatmapData = (seedOffset = 0): number[] => {
  const cells: number[] = []
  for (let col = 0; col < HEATMAP_COLS; col += 1) {
    for (let row = 0; row < HEATMAP_ROWS; row += 1) {
      cells.push(heatmapLevel(col, row, seedOffset))
    }
  }
  return cells
}

export const generateTokensSeries = (): number[] => {
  const points: number[] = []
  for (let i = 0; i < CHART_POINTS; i += 1) {
    const t = i / (CHART_POINTS - 1)
    const wave = Math.sin(t * Math.PI * 3.2) * 0.18
    const spike = i === 12 || i === 28 || i === 40 ? 0.35 : 0
    const base = 0.25 + t * 0.35 + wave + spike
    points.push(Math.min(1, Math.max(0.08, base)))
  }
  return points
}

export const generateAgentsSeries = (): { cloud: number; local: number }[] => {
  const bars: { cloud: number; local: number }[] = []
  for (let i = 0; i < CHART_POINTS; i += 1) {
    const t = i / (CHART_POINTS - 1)
    const cloud = 0.12 + Math.sin(t * Math.PI * 2.5) * 0.06 + (i % 7 === 0 ? 0.08 : 0)
    const local = 0.35 + Math.cos(t * Math.PI * 1.8) * 0.12 + (i % 5 === 0 ? 0.1 : 0)
    bars.push({
      cloud: Math.min(0.45, Math.max(0.08, cloud)),
      local: Math.min(0.85, Math.max(0.2, local)),
    })
  }
  return bars
}

export const generateSparkline = (seed: number): number[] => {
  const points: number[] = []
  for (let i = 0; i < 12; i += 1) {
    const t = i / 11
    const wave = Math.sin(t * Math.PI * 2 + seed) * 0.15
    const base = 0.3 + t * 0.4 + wave
    points.push(Math.min(1, Math.max(0.1, base)))
  }
  return points
}

export const hashSeed = (id: string): number => {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 10000
  }
  return hash
}
