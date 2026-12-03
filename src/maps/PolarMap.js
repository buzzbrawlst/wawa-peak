import {MapBase} from './MapBase.js';
export class PolarMap extends MapBase{
 constructor(scene){super(scene,{kind:'polar',sky:'#91b9d2',snow:'#e9f7ff',baseHeight:13,trees:'#54707a',peaks:['#d9eaf3','#b6d0df'],extraRails:[[-18,-55,32,-.12],[20,-67,35,.1],[0,-85,40,0]]});}
}