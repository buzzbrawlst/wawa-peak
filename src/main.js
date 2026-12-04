import * as THREE from 'three';
import { Game } from './game/Game.js';
import { getWorld } from './maps/index.js';
import { SaveSystem } from './systems/SaveSystem.js';
const canvas=document.querySelector('#game-canvas'),menu=document.querySelector('#menu'),hud=document.querySelector('#hud'),pauseScreen=document.querySelector('#pause-screen'),loading=document.querySelector('#loading');
const save=new SaveSystem();let game=null,selected='alpine';
const showNotice=(message)=>{const el=document.querySelector('#notice');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)};
async function start(){loading.classList.remove('hidden');try{if(game)game.dispose();const world=getWorld(selected);game=new Game({canvas,world,save,onSpeed:v=>document.querySelector('#speed').textContent=Math.round(v*3.6)+' KM/H',onPause:pause,onNotice:showNotice});menu.classList.add('hidden');pauseScreen.classList.add('hidden');hud.classList.remove('hidden');document.querySelector('#world-name').textContent=world.name;await game.start();}catch(e){console.error(e);showNotice('Could not load the 3D world. Refresh and try again.');menu.classList.remove('hidden');hud.classList.add('hidden');}finally{loading.classList.add('hidden');}}
function pause(){if(!game)return;game.setPaused(true);pauseScreen.classList.remove('hidden');}
function resume(){if(!game)return;pauseScreen.classList.add('hidden');game.setPaused(false);}
document.querySelector('#map-select').addEventListener('change',e=>selected=e.target.value);
document.querySelector('#play').addEventListener('click',start);
document.querySelector('#pause').addEventListener('click',pause);
document.querySelector('#resume').addEventListener('click',resume);
document.querySelector('#main-menu').addEventListener('click',()=>{if(game){game.dispose();game=null;}pauseScreen.classList.add('hidden');hud.classList.add('hidden');menu.classList.remove('hidden');});
window.addEventListener('keydown',e=>{if(e.code==='Escape'&&game){if(game.paused)resume();else pause();}});
window.addEventListener('beforeunload',()=>save.flush());
