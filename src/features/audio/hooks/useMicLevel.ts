import { useEffect, useRef, useState } from 'react'

type MicState = 'idle' | 'requesting' | 'active' | 'error'

export function useMicLevel() {
  const [state, setState] = useState<MicState>('idle')
  const [level, setLevel] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    return () => {
      cleanupRef.current?.()
    }
  }, [])

  const stop = () => {
    cleanupRef.current?.()
    cleanupRef.current = null
    setState('idle')
    setLevel(0)
    setError(null)
  }

  const start = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setState('error')
      setError('Este navegador no soporta acceso al micrófono.')
      return
    }

    stop()
    setState('requesting')
    setError(null)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

      if (!AudioContextCtor) {
        throw new Error('Web Audio API no disponible.')
      }

      const audioContext = new AudioContextCtor()
      const source = audioContext.createMediaStreamSource(stream)
      const analyser = audioContext.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.8
      source.connect(analyser)

      const data = new Uint8Array(analyser.frequencyBinCount)
      let frame = 0
      let active = true

      const tick = () => {
        if (!active) {
          return
        }

        analyser.getByteFrequencyData(data)
        const sum = data.reduce((acc, value) => acc + value, 0)
        const nextLevel = Math.min(1, sum / (data.length * 255))
        setLevel(nextLevel)
        frame = window.requestAnimationFrame(tick)
      }

      frame = window.requestAnimationFrame(tick)
      setState('active')

      cleanupRef.current = () => {
        active = false
        window.cancelAnimationFrame(frame)
        stream.getTracks().forEach((track) => track.stop())
        void audioContext.close()
        setLevel(0)
      }
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'No se pudo iniciar el micrófono.'
      setState('error')
      setError(message)
    }
  }

  return {
    error,
    level,
    start,
    state,
    stop,
  }
}
