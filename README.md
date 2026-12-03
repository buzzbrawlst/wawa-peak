# WAWA SNOW

A browser-based 3D snowboarding freeplay game built with Three.js.

## Run it
Open `index.html` through a local web server (ES modules require HTTP):
```bash
python -m http.server 8000
```
Then visit http://localhost:8000. Internet access is required for the Three.js CDN and Google Fonts.

## Controls
- W / Up: accelerate
- S / Down: brake
- A / D: carve
- Space: jump (press once)
- Q / E: spin while airborne
- Shift: grab trick
- R: reset
- Esc: pause/resume
- Mouse drag: orbit camera
- Mouse wheel: zoom

## Mountains
- Alpine Resort
- Polar Peaks

## Notes
The mountains, trees, rails, ramps and WaWa character are procedurally generated. This is a single-player browser-game foundation; it does not include online multiplayer or authored character animations.

## GitHub Pages
In the repository, open Settings → Pages, choose **Deploy from a branch**, select **main** and **/(root)**, then Save. The game will be available at the Pages URL GitHub displays.
