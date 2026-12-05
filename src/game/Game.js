import * as THREE from 'three';
import { WawaCharacter } from '../player/WawaCharacter.js';
import { PlayerController } from '../player/PlayerController.js';
import { Input } from '../systems/Input.js';
import { CameraRig } from '../systems/CameraRig.js';

export class Game{
 constructor({canvas,world,save,onSpeed,onNotice}){
  this.canvas=canvas;this.worldDef=world;this.save=save;this.onSpeed=onSpeed;this.onNotice=onNotice;this.paused=false;this.clock=new THREE.Clock();
  this.scene=new THREE.Scene();this.scene.background=new THREE.Color(world.sky);this.scene.fog=new THREE.Fog(world.fog,280,world.fogFar);
  this.camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,5000);
  this.renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));this.renderer.setSize(innerWidth,innerHeight);this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.08;
  this.scene.add(new THREE.HemisphereLight(0xd9f3ff,0x52616b,2.0));
  const sun=new THREE.DirectionalLight(0xfff2d8,3.1);sun.position.set(-350,520,240);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-650;sun.shadow.camera.right=650;sun.shadow.camera.top=650;sun.shadow.camera.bottom=-650;sun.shadow.bias=-.00025;this.scene.add(sun);
  this.world=world.create(this.scene);this.input=new Input(canvas);this.player=new WawaCharacter();this.scene.add(this.player.root);
  this.controller=new PlayerController(this.player,this.world,this.input);this.cameraRig=new CameraRig(this.camera,this.input);this.cameraRig.target=this.player.root;
  this.resize=()=>{this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight)};window.addEventListener('resize',this.resize);
  this.running=false;this.animate=this.animate.bind(this);
 }
 async start(){this.running=true;this.player.root.position.set(0,this.world.heightAt(0,0)+2,0);this.cameraRig.snap();this.renderer.setAnimationLoop(this.animate)}
 animate(){if(!this.running)return;const dt=Math.min(this.clock.getDelta(),.04);if(!this.paused){this.input.update();this.controller.update(dt);this.cameraRig.update(dt);this.player.animate(this.controller.speed,this.controller.airborne,this.controller.turn,dt);this.onSpeed(this.controller.speed)}this.renderer.render(this.scene,this.camera)}
 setPaused(v){this.paused=v;this.input.clear();this.clock.getDelta();this.renderer.setAnimationLoop(v?null:this.animate)}
 dispose(){this.running=false;this.renderer.setAnimationLoop(null);window.removeEventListener('resize',this.resize);this.input.dispose();this.world.dispose();this.scene.traverse(o=>{if(o.isMesh){o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()}});this.renderer.dispose()}
}