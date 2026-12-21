# Cloud rendering backend

The GitHub Actions render command explicitly passes `--gl=angle` so Chromium can create the WebGL context required by Three.js on a headless Linux runner.
