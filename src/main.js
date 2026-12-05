import * as THREE from 'three';
import { Game } from './game/Game.js';
import { getWorld } from './maps/index.js';
import { SaveSystem } from './systems/SaveSystem.js';

const canvas=document.querySelector('#game-canvas');
const menu=document.querySelector('#menu'),hud=document.querySelector('#hud'),pauseScreen=document.querySelector('#pause-screen'),loading=document.querySelector('#loading');
const save=new SaveSystem();let game=null,selected='alpine',starting=false;
const notice=(message)=>{const el=document.querySelector('#notice');el.textContent=message;el.classList.add('show');clearTimeout(notice.timer);notice.timer=setTimeout(()=>el.classList.remove('show'),2600)};
async function start(){
 if(starting)return;starting=true;loading.classList.remove('hidden');
 try{
  if(game){game.dispose();game=null;}
  const world=getWorld(selected);
  game=new Game({canvas,world,save,onSpeed:v=>document.querySelector('#speed').textContent=Math.round(v*3.6)+' KM/H',onNotice:notice});
  document.querySelector('#world-name').textContent=world.name;
  await game.start();menu.classList.add('hidden');pauseScreen.classList.add('hidden');hud.classList.remove('hidden');
 }catch(error){console.error(error);notice('The mountain could not start. Check the console for details.');menu.classList.remove('hidden');hud.classList.add('hidden');if(game){game.dispose();game=null;}}
 finally{loading.classList.add('hidden');starting=false;}
}
function pause(){if(!game||game.paused)return;game.setPaused(true);pauseScreen.classList.remove('hidden')}
function resume(){if(!game)return;pauseScreen.classList.add('hidden');game.setPaused(false)}
document.querySelector('#map-select').addEventListener('change',e=>selected=e.target.value);
document.querySelector('#play').addEventListener('click',start);
document.querySelector('#pause').addEventListener('click',pause);
document.querySelector('#resume').addEventListener('click',resume);
document.querySelector('#main-menu').addEventListener('click',()=>{if(game){game.dispose();game=null}pauseScreen.classList.add('hidden');hud.classList.add('hidden');menu.classList.remove('hidden')});
window.addEventListener('keydown',e=>{if(e.code==='Escape'&&game){game.paused?resume():pause()}});
window.addEventListener('beforeunload',()=>save.flush());
window.addEventListener('error',e=>{if(String(e.message).includes('WebGL'))notice('Your browser could not initialise WebGL.')});
console.info('WAWA SNOW booted with Three.js',THREE.REVISION);