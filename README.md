# WAWA SNOW — Mountain Freeplay

A browser-based 3D snowboard exploration game built with Three.js and Vite.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite. Production build: `npm run build`.

## Controls
- W / S — accelerate / brake
- A / D — carve
- Space — jump
- Shift — boost
- Mouse drag — orbit camera
- Mouse wheel — camera distance
- Esc — pause

## Project layout
- `src/main.js` — menu, HUD and game boot
- `src/game/Game.js` — renderer and game loop
- `src/player/` — Wawa character and movement
- `src/maps/` — separate Alpine and Polar worlds
- `src/systems/` — input, camera and save systems
- `styles/main.css` — interface styling

Three.js is a declared production dependency in `package.json`. Run `npm install` before `npm run dev` or `npm run build`; this resolves Vite's bare-module import for `three`.

The worlds use procedural geometry, instanced forest props, directional lighting, fog and shadow maps. Map scale is intentionally expansive; actual frame rate depends on the player's GPU and browser.