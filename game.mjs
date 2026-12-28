export class Game {
 constructor(random=Math.random){this.random=random;this.reset()}
 reset(){this.lane=1;this.traffic=[];this.time=0;this.score=0;this.speed=180;this.spawn=.7;this.over=false}
 move(d){if(!this.over)this.lane=Math.max(0,Math.min(2,this.lane+Math.sign(d)))}
 step(dt){if(this.over||!Number.isFinite(dt)||dt<=0)return;this.time+=dt;this.score=Math.floor(this.time*10);this.speed=Math.min(420,180+this.time*4);this.spawn-=dt;if(this.spawn<=0){this.traffic.push({lane:Math.floor(this.random()*3),y:-66});this.spawn=Math.max(.65,1.3-this.time*.012)}for(const c of this.traffic){c.y+=this.speed*dt;if(c.lane===this.lane&&c.y+60>430&&c.y+6<484)this.over=true}this.traffic=this.traffic.filter(c=>c.y<520)}
}