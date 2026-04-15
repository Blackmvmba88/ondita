import { BeatDetector } from '../core/beatDetector.js'
import { renderGlowBars, renderPulseOverlay } from '../core/renderer.js'

export class DJMode {
  constructor(analyser, canvas) {
    this.analyser = analyser
    this.canvas = canvas
    this.data = new Uint8Array(analyser.frequencyBinCount)
    this.beatDetector = new BeatDetector()
    this.hue = 0
    this.hueSpeed = 0
    this.pulse = 0
  }

  update(ctx) {
    this.analyser.getByteFrequencyData(this.data)
    const { isBeat, energy, avg } = this.beatDetector.detect(this.data)

    if (isBeat) {
      this.hueSpeed = 90 + energy * 0.6
      this.pulse = 1
    } else {
      this.hueSpeed *= 0.94
      this.pulse *= 0.9
    }

    this.hue += this.hueSpeed * 0.012
    const drift = Math.max(0, energy - avg) / 255

    renderGlowBars(ctx, this.data, this.canvas.width, this.canvas.height, this.hue, this.pulse + drift)
    renderPulseOverlay(ctx, this.canvas.width, this.canvas.height, this.pulse)
  }
}
