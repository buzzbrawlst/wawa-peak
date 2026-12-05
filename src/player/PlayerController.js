import * as THREE from 'three';

export class PlayerController {
  constructor(player, world, input) {
    this.player=player; this.world=world; this.input=input;
    this.velocity=new THREE.Vector3(); this.speed=0; this.yaw=Math.PI;
    this.air=false; this.airborne=false; this.vertical=0; this.turn=0; this.jumpReady=true;
  }
  update(dt) {
    const keys=this.input.keys;
    const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
    const steer=(keys.KeyA||keys.ArrowLeft?1:0)-(keys.KeyD||keys.ArrowRight?1:0);
    this.turn=THREE.MathUtils.damp(this.turn,steer,5,dt);
    const pos=this.player.root.position, downhill=this.world.downhillVector(pos.x,pos.z);
    this.velocity.x+=downhill.x*8.5*dt; this.velocity.z+=downhill.z*8.5*dt;
    const boost=(keys.ShiftLeft||keys.ShiftRight)?1.5:1;
    const heading=new THREE.Vector3(Math.sin(this.yaw),0,Math.cos(this.yaw));
    if(forward>0)this.velocity.addScaledVector(heading,14*dt*boost);
    if(forward<0)this.velocity.multiplyScalar(Math.max(0,1-2.1*dt));
    this.yaw+=steer*dt*(1.15+this.speed*.022);
    const max=boost>1?52:39;
    if(this.velocity.length()>max)this.velocity.setLength(max);
    this.velocity.multiplyScalar(Math.pow(.996,dt*60));
    pos.x=THREE.MathUtils.clamp(pos.x+this.velocity.x*dt,-this.world.bound,this.world.bound);
    pos.z=THREE.MathUtils.clamp(pos.z+this.velocity.z*dt,-this.world.bound,this.world.bound);
    const ground=this.world.heightAt(pos.x,pos.z)+.72;
    if(!this.air){
      pos.y=ground; this.vertical=0;
      if(keys.Space&&this.jumpReady){this.air=true;this.airborne=true;this.vertical=11.5;this.jumpReady=false;}
    } else {
      this.vertical-=23*dt; pos.y+=this.vertical*dt;
      if(pos.y<=ground){pos.y=ground;this.air=false;this.airborne=false;this.vertical=0;}
    }
    if(!keys.Space)this.jumpReady=true;
    this.speed=this.velocity.length();
    this.player.root.rotation.y=this.yaw;
  }
}