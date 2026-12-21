# Remotion 3D Engine — first test

A 10-second vertical cinematic corridor built with Remotion + React Three Fiber + Three.js.

## Composition

- ID: `CorridorDemo`
- 1080 × 1920
- 30 fps
- 300 frames / 10 seconds
- All movement is driven by `useCurrentFrame()` and deterministic math.
- WebGL renderer is configured to use ANGLE for Chromium rendering.

## Render locally

```bash
npm install
npx remotion render src/index.ts CorridorDemo out/corridor-demo.mp4
```

The GitHub Actions workflow renders this composition in the cloud and uploads the MP4 as an artifact.
