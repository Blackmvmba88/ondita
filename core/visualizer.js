import { DJMode } from '../features/djMode.js'
import { Recorder } from '../features/recorder.js'

export class Visualizer {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.mode = 'dj'
    this.audioCtx = null
    this.analyser = null
    this.stream = null
    this.djMode = null
    this.recorder = null
    this.rafId = 0
    this.running = false
    this.resize = this.resize.bind(this)
    this.draw = this.draw.bind(this)
  }

  resize() {
    const dpr = window.devicePixelRatio || 1
    const width = window.innerWidth
    const height = window.innerHeight
    this.canvas.width = Math.floor(width * dpr)
    this.canvas.height = Math.floor(height * dpr)
    this.canvas.style.width = `${width}px`
    this.canvas.style.height = `${height}px`
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  async start() {
    if (this.running) return

    this.resize()
    window.addEventListener('resize', this.resize)

    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    this.audioCtx = new AudioContext()
    const source = this.audioCtx.createMediaStreamSource(this.stream)

    this.analyser = this.audioCtx.createAnalyser()
    this.analyser.fftSize = 1024
    this.analyser.smoothingTimeConstant = 0.84

    source.connect(this.analyser)
    this.recorder = new Recorder(this.canvas, this.audioCtx)
    this.djMode = new DJMode(this.analyser, this.canvas)

    this.running = true
    this.draw()
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.rafId)
    window.removeEventListener('resize', this.resize)

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop())
      this.stream = null
    }

    if (this.audioCtx) {
      this.audioCtx.close()
      this.audioCtx = null
    }
  }

  draw() {
    if (!this.running) return

    this.rafId = requestAnimationFrame(this.draw)

    if (this.mode === 'dj' && this.djMode) {
      this.djMode.update(this.ctx)
    }
  }
}
