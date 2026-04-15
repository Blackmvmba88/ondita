# ONDA

Visualizador audiovisual en tiempo real con Web Audio API y Canvas.

## Stack

- Vanilla JavaScript
- Web Audio API
- Canvas 2D
- MediaRecorder
- Vite

## Requisitos

- Node.js 22+
- npm
- Permiso de micrófono en el navegador

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Estructura

```text
index.html
style.css
core/
  visualizer.js
  beatDetector.js
  renderer.js
features/
  djMode.js
  recorder.js
ui/
  controls.js
docs/index.html
assets/demo.gif
```

## Características

- Mic input con `getUserMedia`
- `AnalyserNode` para FFT
- Detección de beat con energía histórica y threshold dinámico
- Modo DJ con physics de color y pulse effect
- Glow rendering con `shadowBlur`
- Exportación sincronizada de video + audio a `webm`

## Deploy GitHub Pages

`docs/index.html` apunta a la app principal para publicación estática.
