(()=>{const cv=R.$('arena'),g=cv.getContext('2d'),modal=R.$('modal');let w,raf=0,last=0,acc=0,paused=false,ui=0,audio;R.keys=new Set();R.touch=null;R.btn=false;
const beep=f=>{if(!R.prefs.sound)return;try{audio??=new AudioContext();const o=audio.createOscillator(),v=audio.createGain();o.frequency.value=f;v.gain.value=.04;o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+.07)}catch{}};
const food=(x=20+Math.random()*2360,y=20+Math.random()*2360,v=1)=>({x,y,v,c:['#ff1744','#ffea00','#00b8ff','#ff00d4','#39ff14','#ff7a00'][Math.random()*6|0]});
const burst=(p,c,n)=>{if(!R.calm)for(let i=0;i<n;i++){const a=Math.random()*7,v=.5+Math.random()*2;w.fx.push({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c,life:1})}};
R.start=()=>{const theme=R.pickTheme();R.session=R.uid();w={size:2400,snakes:[],food:Array.from({length:420},()=>food()),theme,time:0,queue:[],collisions:0,fx:[],zoom:1};
w.me=R.crawler(R.prefs.name,R.colors[R.prefs.color],R.prefs.hat,1200,1200,0);w.snakes.push(w.me);for(let i=0;i<9;i++)w.snakes.push(R.bot(w,i));w.pattern=g.createPattern(R.tile(theme),'repeat');
R.$('site').hidden=true;R.$('game').hidden=false;modal.hidden=true;paused=false;R.keys.clear();R.track('session_start',{username:R.prefs.name,color:R.prefs.color,hat:R.prefs.hat,environment:theme});
cancelAnimationFrame(raf);last=performance.now();acc=0;raf=requestAnimationFrame(loop)};
R.home=()=>{cancelAnimationFrame(raf);w=null;R.$('game').hidden=true;R.$('site').hidden=false};
function step(dt){w.time+=dt;const me=w.me,k=R.keys,x=(k.has('d')||k.has('arrowright'))-(k.has('a')||k.has('arrowleft')),y=(k.has('s')||k.has('arrowdown'))-(k.has('w')||k.has('arrowup'));
if(R.touch!==null)me.want=R.touch;else if(x||y)me.want=Math.atan2(y,x);me.boost=R.btn||k.has(' ')||k.has('shift');
for(const s of w.snakes){if(s!==me)R.think(w,s,dt);R.move(s,dt);const h=s.seg[0];for(let i=w.food.length;i--;){const f=w.food[i];if((f.x-h.x)**2+(f.y-h.y)**2<484){R.grow(s,f.v);burst(f,f.c,4);w.food.splice(i,1);if(s===me)beep(520)}}}
const dead=R.deaths(w);for(const[s,killer]of dead){s.alive=false;for(let i=0;i<s.seg.length;i+=4)burst(s.seg[i],s.color,6);if(killer){w.collisions++;killer.kills++}for(let i=0;i<s.seg.length;i+=6)w.food.push(food(s.seg[i].x,s.seg[i].y,2));
if(s!==me){R.track('bot_end',{personality:s.type,score:s.score,survival:+s.age.toFixed(1),eliminations:s.kills,behaviour:s.modes,boosts:s.boosts});w.queue.push({at:w.time+3,type:R.types.indexOf(s.type)})}}
w.fx=w.fx.filter(p=>{p.x+=p.vx;p.y+=p.vy;return(p.life-=.03)>0});if(dead.has(me))return over(dead);w.snakes=w.snakes.filter(s=>s.alive);
while(w.queue[0]?.at<w.time)w.snakes.push(R.bot(w,w.queue.shift().type));while(w.food.length<420)w.food.push(food())}
function over(dead){const me=w.me,rank=w.snakes.filter(s=>s!==me&&s.score>me.score&&(s.alive||dead.has(s))).length+1,t=Math.round(me.age);paused=true;beep(120);
R.track('session_end',{environment:w.theme,duration:t,score:me.score,food:me.food,eliminations:me.kills,boosts:me.boosts,collisions:dead.get(me)?1:0,cause:dead.get(me)?'crawler':'wall',rank});
panel('Game over',`<p>Score ${me.score}<br>Survived ${t} s<br>Food collected ${me.food}<br>Eliminations ${me.kills}<br>Final rank ${rank}</p><div class="row"><button class="btn" id="again">Play Again</button><button id="custom">Customize</button><button id="quit">Return Home</button></div>`);
R.$('again').onclick=R.start;R.$('custom').onclick=()=>{R.home();R.setup(2)};R.$('quit').onclick=R.home}
function panel(t,h){modal.innerHTML=`<div class="card"><h2>${t}</h2>${h}</div>`;modal.hidden=false}
function hold(id,fn){const b=R.$(id);let t;const go=()=>{b.classList.add('holding');clearTimeout(t);t=setTimeout(()=>{if(b.isConnected&&!modal.hidden)fn()},1000)},stop=()=>{clearTimeout(t);b.classList.remove('holding')};
b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat)go()};b.onkeyup=stop}
R.pause=()=>{if(!w||!w.me.alive)return;if(paused){paused=false;modal.hidden=true;R.$('pause').textContent='Pause';return}paused=true;R.keys.clear();R.$('pause').textContent='Resume';
panel('Paused','<div class="row"><button class="btn" id="resume">Resume</button><button class="hold" id="re">Hold to restart</button><button class="hold" id="quit">Hold to quit</button></div>');R.$('resume').onclick=R.pause;hold('re',()=>{R.$('pause').textContent='Pause';R.start()});hold('quit',()=>{R.$('pause').textContent='Pause';R.home()})};
function render(){const d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
const h=w.me.seg[0],z=(w.zoom+=(Math.max(.75,1-w.me.seg.length/1200)-w.zoom)*.04)*Math.max(.65,Math.min(1,W/900)),vw=W/z,vh=H/z,cx=h.x-vw/2,cy=h.y-vh/2;g.setTransform(d*z,0,0,d*z,0,0);g.fillStyle='#0b0c0e';g.fillRect(0,0,vw,vh);g.translate(-cx,-cy);g.fillStyle=w.pattern;g.fillRect(0,0,w.size,w.size);g.strokeStyle='#e2a63b';g.lineWidth=6;g.strokeRect(0,0,w.size,w.size);
for(const f of w.food){if(f.x<cx-20||f.x>cx+vw+20||f.y<cy-20||f.y>cy+vh+20)continue;const r=(5+f.v*2)*(R.calm?1:1+.1*Math.sin(performance.now()/220+f.x));g.globalAlpha=.35;g.drawImage(R.sprite(f.c,'glow'),f.x-r*2,f.y-r*2,r*4,r*4);g.globalAlpha=1;g.drawImage(R.sprite(f.c,'ball'),f.x-r,f.y-r,r*2,r*2)}
for(const p of w.fx){g.globalAlpha=Math.max(0,p.life);g.drawImage(R.sprite(p.c==='#1b1b1f'?'#8888aa':p.c,'glow'),p.x-7,p.y-7,14,14)}g.globalAlpha=1;for(const s of w.snakes)if(s.alive){R.draw(g,s);g.font='700 15px Fredoka,sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#0008';g.strokeText(s.name,s.seg[0].x,s.seg[0].y-34);g.fillStyle='#fff';g.fillText(s.name,s.seg[0].x,s.seg[0].y-34)}
const top=R.ranking(w)[0];if(top&&top!==w.me){const a=Math.atan2(top.seg[0].y-h.y,top.seg[0].x-h.x);g.setTransform(d,0,0,d,0,0);g.fillStyle='#fff';g.strokeStyle='#0007';g.lineWidth=3;g.font='30px sans-serif';g.strokeText('♛',W/2,H-90);g.fillText('♛',W/2,H-90);g.translate(W/2,H-55);g.rotate(a);g.beginPath();g.moveTo(20,0);g.lineTo(-12,-12);g.lineTo(-5,0);g.lineTo(-12,12);g.closePath();g.stroke();g.fill()}}
function loop(now){raf=requestAnimationFrame(loop);acc+=Math.min(.1,(now-last)/1000);last=now;while(acc>=1/60){acc-=1/60;if(!paused)step(1/60);if(!w)return}render();
if(now-ui>150){ui=now;R.board(w);R.$('score').textContent=w.me.score;R.$('len').textContent='Length '+Math.ceil(w.me.seg.length/2);R.$('energy').style.width=w.me.energy+'%';R.$('boost').classList.toggle('on',!!w.me.boosting)}}
})();
