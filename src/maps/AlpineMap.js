import {MapBase} from './MapBase.js';
export class AlpineMap extends MapBase{
 constructor(scene){super(scene,{kind:'alpine',sky:'#9dcbe3',snow:'#e3f1f5',baseHeight:8,trees:'#315d62',peaks:['#d9e8ee','#aec9d7']});}
}