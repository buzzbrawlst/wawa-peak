# WAWA SNOW

A browser-based mountain freeplay prototype built with Three.js.

## Run

Open the repository with GitHub Pages, or run locally with a static server (for example, `npx vite --host`). Three.js is loaded from jsDelivr, so the first launch needs an internet connection.

## Project layout

- `index.html` — application shell and menu screens
- `styles/main.css` — interface styling
- `src/main.js` — app lifecycle and UI wiring
- `src/game/Game.js` — renderer, scene, loop and world lifecycle
- `src/player/WawaCharacter.js` — procedural humanoid Wawa dog character and animation rig
- `src/player/PlayerController.js` — movement, carving and jump physics
- `src/maps/WorldBase.js` — procedural large-scale mountain, terrain, forest and landmarks
- `src/maps/AlpineMap.js`, `PolarMap.js` — separate world definitions
- `src/systems` — input, camera and save helpers

## Controls

WASD / arrows to move, Space to jump, Shift to boost, drag the mouse to orbit the camera, Esc to pause. Q/E adjust camera orbit.

## Notes

The worlds are generated from code and use instanced trees to keep draw calls lower. The terrain is a large procedural playground, not a hand-authored commercial-scale simulation. Character animation is procedural and the model is built from Three.js geometry; replace it with a skinned GLB model and motion-captured clips for higher fidelity. No paid assets are required.
