export class Recorder {
  constructor(canvas, audioCtx) {
    this.canvas = canvas
    this.audioCtx = audioCtx
    this.recorder = null
    this.chunks = []
    this.isRecording = false
  }

  start(stream) {
    if (this.isRecording) return

    const canvasStream = this.canvas.captureStream(60)
    const destination = this.audioCtx.createMediaStreamDestination()
    const source = this.audioCtx.createMediaStreamSource(stream)

    source.connect(destination)

    const combined = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...destination.stream.getAudioTracks(),
    ])

    this.chunks = []
    this.recorder = new MediaRecorder(combined, { mimeType: 'video/webm' })

    this.recorder.ondataavailable = (event) => {
      if (event.data.size > 0) this.chunks.push(event.data)
    }

    this.recorder.onstop = () => {
      const blob = new Blob(this.chunks, { type: 'video/webm' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'onda-pro.webm'
      link.click()
      URL.revokeObjectURL(url)
      this.isRecording = false
    }

    this.recorder.start()
    this.isRecording = true
  }

  stop() {
    if (!this.recorder || !this.isRecording) return
    this.recorder.stop()
  }
}
