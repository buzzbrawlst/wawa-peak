# WAWA SNOW — Modular Build 0.5

A browser-based 3D snowboarding freeplay game built with Three.js.

## Project layout
- `index.html` — main menu, HUD, pause screen, controls and wardrobe UI
- `src/main.js` — application startup and UI actions
- `src/game.js` — renderer, camera, input and game loop
- `src/maps/MapBase.js` — shared procedural mountain builder
- `src/maps/AlpineMap.js` — Alpine Resort map configuration
- `src/maps/PolarMap.js` — Polar Peaks map configuration
- `src/maps/MapFactory.js` — selects and creates maps
- `src/player/` — WaWa character and board physics
- `src/systems/` — save data and wardrobe

## Run
Serve this folder over HTTP (ES modules do not run reliably from file://):
```bash
python -m http.server 8000
```
Open http://localhost:8000. Three.js loads from jsDelivr, so an internet connection is needed.

## Controls
W/S accelerate and brake · A/D carve · Space jump · Q/E spin · Shift grab · R reset · Esc pause · Mouse drag orbit · Wheel zoom.

## Maps
Alpine Resort is the mellow home mountain. Polar Peaks is a higher freestyle mountain with extra rails. Each map has its own file and is created through MapFactory.

## Scope
Single-player freeplay. Progress saves locally in the browser. Online multiplayer, audio, authored character animation and gamepad support are not included in this build.