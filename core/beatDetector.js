export class BeatDetector {
  constructor() {
    this.history = []
    this.threshold = 1.5
    this.lastBeat = 0
  }

  detect(freqData) {
    let energy = 0
    const sampleCount = Math.min(30, freqData.length)

    for (let i = 0; i < sampleCount; i++) {
      energy += freqData[i]
    }

    energy /= sampleCount || 1

    this.history.push(energy)
    if (this.history.length > 43) this.history.shift()

    const avg = this.history.reduce((sum, value) => sum + value, 0) / this.history.length
    const now = performance.now()
    const isBeat = energy > avg * this.threshold && now - this.lastBeat > 250

    if (isBeat) this.lastBeat = now

    return { isBeat, energy, avg }
  }
}
