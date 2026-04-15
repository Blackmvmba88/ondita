export function renderGlowBars(ctx, data, width, height, hueBase, pulse = 0) {
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  ctx.fillRect(0, 0, width, height)

  ctx.save()
  ctx.shadowBlur = 28 + pulse * 24

  const bars = data.length
  const barWidth = width / bars

  for (let i = 0; i < bars; i++) {
    const val = data[i]
    const barHeight = Math.max(8, val * 2.0)
    const hue = (hueBase + i * 2) % 360
    const x = i * barWidth
    const y = height - barHeight

    ctx.shadowColor = `hsla(${hue}, 100%, 60%, 0.9)`
    ctx.fillStyle = `hsl(${hue}, 100%, ${48 + pulse * 12}%)`
    ctx.fillRect(x, y, Math.max(2, barWidth - 2), barHeight)
  }

  ctx.shadowBlur = 0
  ctx.restore()
}

export function renderPulseOverlay(ctx, width, height, pulse) {
  if (pulse <= 0.02) return
  ctx.save()
  ctx.fillStyle = `rgba(255,255,255,${Math.min(0.22, pulse * 0.18)})`
  ctx.fillRect(0, 0, width, height)
  ctx.restore()
}
