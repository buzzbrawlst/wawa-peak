import {AlpineMap} from './AlpineMap.js';
import {PolarMap} from './PolarMap.js';
export function createMap(scene,name){return name==='polar'?new PolarMap(scene):new AlpineMap(scene);}