import { AlpineMap } from './AlpineMap.js';
import { PolarMap } from './PolarMap.js';
export function getWorld(id){return id==='polar'?new PolarMap():new AlpineMap()}