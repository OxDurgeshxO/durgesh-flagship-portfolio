/** Card pictures drawn in code. Each one shows what the project works on, so the card says something true. */
import type { ArtKind } from '@/lib/case-studies'
export type { ArtKind }

export function drawProjectArt(g: CanvasRenderingContext2D, kind: ArtKind, accent: string) {
  const ink = 'rgba(242,245,247,0.9)', dim = 'rgba(242,245,247,0.28)'
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'
  if (kind === 'roc') {
    // A ROC curve whose area is exactly the model's 0.870, above the coin-toss diagonal
    const x0 = 300, y0 = 410, w = 424, h = 340, k = (1 - 0.87) / 0.87
    const at = (x: number): [number, number] => [x0 + x * w, y0 - x ** k * h]
    g.beginPath(); g.moveTo(x0, y0)
    for (let i = 0; i <= 120; i++) g.lineTo(...at((i / 120) ** 3))
    g.lineTo(x0 + w, y0); g.closePath()
    const fill = g.createLinearGradient(0, y0 - h, 0, y0)
    fill.addColorStop(0, 'rgba(242,245,247,0.24)'); fill.addColorStop(1, 'rgba(242,245,247,0.03)')
    g.fillStyle = fill; g.fill()
    g.strokeStyle = dim; g.lineWidth = 3; g.setLineDash([10, 12]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w, y0 - h); g.stroke(); g.setLineDash([])
    g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0 - h); g.lineTo(x0, y0); g.lineTo(x0 + w, y0); g.stroke()
    g.strokeStyle = accent; g.lineWidth = 9; g.beginPath(); g.moveTo(x0, y0)
    for (let i = 1; i <= 120; i++) g.lineTo(...at((i / 120) ** 3))
    g.stroke()
  } else if (kind === 'match') {
    // Skills a role asks for (outline) and the ones a résumé has (filled)
    const have = [0.92, 0.55, 0.8, 0.3, 0.68]
    have.forEach((v, i) => {
      const y = 96 + i * 58
      g.fillStyle = 'rgba(242,245,247,0.12)'; g.beginPath(); g.roundRect(58, y, 900, 22, 11); g.fill()
      g.fillStyle = v < 0.4 ? accent : ink; g.beginPath(); g.roundRect(58, y, 900 * v, 22, 11); g.fill()
    })
  } else if (kind === 'voice') {
    g.lineWidth = 9
    for (let i = 0; i < 46; i++) {
      const e = Math.exp(-(((i - 23) / 12) ** 2)), a = (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))) * e * 150 + 6
      g.strokeStyle = i > 18 && i < 27 ? accent : ink; g.beginPath(); g.moveTo(66 + i * 19.6, 240 - a); g.lineTo(66 + i * 19.6, 240 + a); g.stroke()
    }
  } else if (kind === 'cluster') {
    const centres = [[190, 170], [400, 320], [560, 140], [760, 300], [890, 150]]
    let s = 9
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    centres.forEach(([cx, cy], k) => {
      g.fillStyle = k === 2 ? accent : ink
      for (let i = 0; i < 58; i++) { const a = r() * 6.28, d = Math.sqrt(-Math.log(1 - r())) * 40; g.globalAlpha = 0.35 + r() * 0.6; g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 5, 0, 7); g.fill() }
      g.globalAlpha = 1
    })
  } else if (kind === 'pixels') {
    // A shirt on a coarse grid: what the classifier actually receives
    const rows = ['..XX......XX..', '.XXXXX..XXXXX.', 'XXXXXXXXXXXXXX', 'XXXXXXXXXXXXXX', 'XXX.XXXXXX.XXX', '....XXXXXX....', '....XXXXXX....', '....XXXXXX....', '....XXXXXX....', '....XXXXXX....']
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      g.fillStyle = c === 'X' ? `rgba(242,245,247,${0.45 + ((x * 7 + y * 13) % 10) / 20})` : 'rgba(242,245,247,0.07)'
      g.fillRect(300 + x * 30, 74 + y * 33, 27, 30)
    }))
    g.strokeStyle = accent; g.lineWidth = 5; g.strokeRect(300 + 5 * 30 - 4, 74 + 2 * 33 - 4, 3 * 30 + 4, 3 * 33 + 4)
  } else {
    const pts = [[250, 360], [470, 330], [560, 130], [770, 96]] as const
    g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke()
    g.strokeStyle = accent; g.lineWidth = 7; g.beginPath(); g.arc(470, 330, 86, Math.PI * 0.957, Math.PI * 1.635); g.stroke()
    pts.forEach(([x, y]) => { g.fillStyle = '#0a0b0e'; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 7; g.stroke() })
  }
  g.strokeStyle = dim; g.lineWidth = 2; g.beginPath(); g.moveTo(56, 440); g.lineTo(968, 440); g.stroke()
  g.restore()
}
