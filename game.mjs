export class Game {
 constructor(random=Math.random){this.random=random;this.reset()}
 reset(difficulty='easy'){this.difficulty=['easy','normal','hard'].includes(difficulty)?difficulty:'easy';this.lane=1;this.traffic=[];this.items=[];this.time=0;this.streak=0;this.score=0;this.coins=0;this.totalCoins=0;this.turbo=0;this.lives=3;this.shield=false;this.invincible=0;this.speed=this.baseSpeed;this.spawn=.9;this.itemSpawn=2;this.itemCount=0;this.over=false}
 get baseSpeed(){return {easy:135,normal:180,hard:230}[this.difficulty]}
 activateTurbo(){if(this.over||this.coins<5||this.turbo>0)return false;this.coins-=5;this.turbo=5;return true}
 move(d){if(!this.over&&Number.isFinite(d))this.lane=Math.max(0,Math.min(2,this.lane+Math.sign(d)))}
 step(dt){if(this.over||!Number.isFinite(dt)||dt<=0)return;this.time+=dt;this.streak+=dt;this.invincible=Math.max(0,this.invincible-dt);this.turbo=Math.max(0,this.turbo-dt);this.speed=Math.min(this.baseSpeed*2.2,this.baseSpeed+this.time*(this.difficulty==='easy'?2:4))*(this.turbo>0?1.5:1);this.spawn-=dt;this.itemSpawn-=dt;
 if(this.spawn<=0){this.traffic.push({lane:Math.min(2,Math.floor(this.random()*3)),y:-66});this.spawn=Math.max(this.difficulty==='easy'?1.05:.68,(this.difficulty==='easy'?1.9:1.3)-this.time*.008)}
 if(this.itemSpawn<=0){this.itemCount++;const blocked=this.traffic.filter(c=>c.y<30&&c.y>-130).map(c=>c.lane);const lanes=[0,1,2].filter(l=>!blocked.includes(l));if(lanes.length)this.items.push({lane:lanes[Math.min(lanes.length-1,Math.floor(this.random()*lanes.length))],y:-25,type:this.itemCount%5===0?'shield':'coin'});this.itemSpawn=2.4}
 for(const i of this.items){i.y+=this.speed*dt;if(i.lane===this.lane&&i.y+15>424&&i.y-15<490){i.taken=true;if(i.type==='coin'){this.coins++;this.totalCoins++}else this.shield=true}}
 for(const c of this.traffic){c.y+=this.speed*dt;if(!c.hit&&c.lane===this.lane&&c.y+60>430&&c.y+6<484){c.hit=true;this.streak=0;if(this.invincible<=0){if(this.shield)this.shield=false;else this.lives--;this.invincible=2;if(this.lives<=0){this.over=true;break}}}}
 this.traffic=this.traffic.filter(c=>!c.hit&&c.y<520);this.items=this.items.filter(i=>!i.taken&&i.y<540);this.score=Math.floor(this.time*10)+this.totalCoins*50;
 }
}