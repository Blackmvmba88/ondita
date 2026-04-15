const startBtn = document.getElementById('startBtn')
const stopBtn = document.getElementById('stopBtn')
const modeSelect = document.getElementById('modeSelect')
const recordBtn = document.getElementById('recordBtn')
const stopRecordBtn = document.getElementById('stopRecordBtn')
const statusEl = document.getElementById('status')

const setStatus = (text) => {
  if (statusEl) statusEl.textContent = text
}

startBtn.onclick = async () => {
  try {
    await visualizer.start()
    setStatus('Mic on')
  } catch (error) {
    console.error(error)
    setStatus('Mic blocked')
  }
}

stopBtn.onclick = () => {
  visualizer.stop()
  setStatus('Stopped')
}

modeSelect.onchange = (event) => {
  visualizer.mode = event.target.value
}

recordBtn.onclick = () => {
  if (!visualizer.recorder || !visualizer.stream) return
  visualizer.recorder.start(visualizer.stream)
  setStatus('Recording')
}

stopRecordBtn.onclick = () => {
  visualizer.recorder?.stop()
  setStatus('Saved video')
}
