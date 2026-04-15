type HomeHeroProps = {
  level: number
  micState: 'idle' | 'requesting' | 'active' | 'error'
  error: string | null
  onStartMic: () => void
  onStopMic: () => void
}

export function HomeHero({ level, micState, error, onStartMic, onStopMic }: HomeHeroProps) {
  const scale = 1 + level * 0.12
  const pulse = 0.25 + level * 0.75
  const waveWidth = 720
  const waveHeight = 160
  const points = Array.from({ length: 42 }, (_, index) => {
    const x = (index / 41) * waveWidth
    const phase = index / 5.2
    const baseWave = Math.sin(phase + level * 6.5) * 0.35
    const ripple = Math.cos(phase * 1.7 + level * 10) * 0.18
    const noise = Math.sin(index * 0.9) * 0.06
    const y = waveHeight / 2 + (baseWave + ripple + noise) * (waveHeight * 0.34 + level * 32)

    return [x, y] as const
  })

  const path = points.reduce((acc, [x, y], index) => {
    const segment = `${x.toFixed(1)},${y.toFixed(1)}`
    return index === 0 ? `M ${segment}` : `${acc} L ${segment}`
  }, '')

  return (
    <section className="hero">
      <p className="eyebrow">Ondita</p>
      <h1>React + Vite + TypeScript, listo para escalar.</h1>
      <p className="lede">
        Base minimalista para construir producto real con una estructura limpia, tooling moderno y una reacción en
        tiempo real al micrófono.
      </p>
      <div className="mic-visual" aria-hidden="true">
        <svg className="wave-svg" viewBox={`0 0 ${waveWidth} ${waveHeight}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8fb4ff" stopOpacity="0.15" />
              <stop offset="45%" stopColor="#8fb4ff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#5b8cff" stopOpacity="0.2" />
            </linearGradient>
            <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path className="wave-trail" d={path} />
          <path className="wave-line" d={path} />
        </svg>
        <div className="mic-ring" style={{ transform: `scale(${scale})`, opacity: pulse }} />
        <div className={`mic-core mic-core--${micState}`} />
      </div>
      <div className="status-row">
        <span className="status-label">
          {micState === 'idle' && 'Micrófono inactivo'}
          {micState === 'requesting' && 'Pidiendo permiso'}
          {micState === 'active' && 'Audio detectado'}
          {micState === 'error' && 'Error de micrófono'}
        </span>
        <span className="status-value">{Math.round(level * 100)}%</span>
      </div>
      {error ? <p className="error-note">{error}</p> : null}
      <div className="actions">
        <button type="button" onClick={onStartMic} disabled={micState === 'requesting' || micState === 'active'}>
          Activar micrófono
        </button>
        <button type="button" onClick={onStopMic} disabled={micState !== 'active' && micState !== 'requesting'}>
          Detener
        </button>
        <a href="https://vite.dev/" target="_blank" rel="noreferrer">
          Vite
        </a>
        <a href="https://react.dev/" target="_blank" rel="noreferrer">
          React
        </a>
      </div>
    </section>
  )
}
