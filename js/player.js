R.colors={Red:'#ff1f3d',Blue:'#1a7cff',Green:'#12e052',Purple:'#a43dff',Yellow:'#ffe100',Orange:'#ff7a00',Pink:'#ff2fa8',Cyan:'#00eaff',White:'#f4f4f2',Black:'#1b1b1f'};
R.hats=['None','Crown','Cowboy Hat','Top Hat','Pirate Hat','Wizard Hat','Party Hat'];
R.crawler=(name,color,hat,x,y,a)=>({name,color,hat,a,want:a,score:0,food:0,kills:0,age:0,boosts:0,energy:100,boost:false,alive:true,seg:Array.from({length:14},(_,i)=>({x:x-Math.cos(a)*i*7,y:y-Math.sin(a)*i*7}))});
R.move=(s,dt)=>{s.age+=dt;const d=Math.atan2(Math.sin(s.want-s.a),Math.cos(s.want-s.a)),t=3.6*dt;s.a+=Math.max(-t,Math.min(t,d));
const on=s.boost&&s.energy>0&&(s.boosting||s.energy>20);if(on&&!s.boosting)s.boosts++;s.boosting=on;if(on&&(s.burn=(s.burn||0)+dt)>=.5){s.burn=0;if(s.seg.length>14){s.seg.pop();s.score=Math.max(0,s.score-5)}}s.energy=Math.max(0,Math.min(100,s.energy+(on?-38:14)*dt));
const v=(on?235:145)*dt,h=s.seg[0];h.x+=Math.cos(s.a)*v;h.y+=Math.sin(s.a)*v;
for(let i=1;i<s.seg.length;i++){const p=s.seg[i-1],q=s.seg[i],l=Math.hypot(q.x-p.x,q.y-p.y);if(l>7){q.x=p.x+(q.x-p.x)*7/l;q.y=p.y+(q.y-p.y)*7/l}}};
R.grow=(s,v)=>{s.food++;s.score+=v*10;for(let i=0;i<v*2;i++)s.seg.push({...s.seg[s.seg.length-1]})};
R.hat=(g,hat)=>{const P=(c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()},B=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
if(hat==='Crown')P('#ffcc33',[[-10,2],[-11,-13],[-5,-6],[0,-15],[5,-6],[11,-13],[10,2]]);
if(hat==='Cowboy Hat'){B('#8a5a2b',-16,-2,32,5);P('#a8713a',[[-8,-1],[-7,-12],[0,-8],[7,-12],[8,-1]])}
if(hat==='Top Hat'){B('#111',-12,-1,24,4);B('#111',-8,-17,16,17);B('#c33',-8,-5,16,3)}
if(hat==='Pirate Hat'){P('#161616',[[-17,2],[-9,-11],[0,-14],[9,-11],[17,2]]);B('#fff',-3,-8,6,5)}
if(hat==='Wizard Hat'){P('#4b3fb5',[[-13,2],[1,-24],[12,2]]);B('#ffd84d',-2,-9,4,4)}
if(hat==='Party Hat'){P('#ff5c8a',[[-8,1],[0,-18],[8,1]]);B('#fff',-3,-21,6,5);B('#3ee0d0',-5,-6,10,3)}};
R.calm=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const cache={};R.sprite=(color,kind)=>cache[color+kind]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(kind==='glow'?32:23,kind==='glow'?32:22,2,32,32,32);
if(kind==='glow'){r.addColorStop(0,color);r.addColorStop(1,color+'00')}else{g.fillStyle=color;g.beginPath();g.arc(32,32,31,0,7);g.fill();if(kind==='band'){g.fillStyle='#fff3';g.fill()}r.addColorStop(0,'#fffc');r.addColorStop(.5,'#fff0');r.addColorStop(.85,'#0000');r.addColorStop(1,'#0003')}
g.fillStyle=r;g.beginPath();g.arc(32,32,32,0,7);g.fill();return c})();
R.draw=(g,s)=>{const t=R.calm?0:performance.now()/1000,n=s.seg.length,put=(k,p,r,c=s.color)=>g.drawImage(R.sprite(c,k),p.x-r,p.y-r,r*2,r*2),light=s.color==='#1b1b1f'?'#8888aa':s.color;
const beads=[];for(let i=(n-1)&~1;i>0;i-=2)beads.push(i);
for(const i of beads){const p=s.seg[i];g.globalAlpha=.18;put('glow',{x:p.x+4,y:p.y+6},18,'#000000');if(s.boosting){g.globalAlpha=.4+.4*Math.sin(i*.5-t*14);put('glow',p,27,light)}}
g.globalAlpha=s.age<1.5?.55:1;for(const i of beads)put(i%4?'ball':'band',s.seg[i],13);put('ball',s.seg[0],16);g.globalAlpha=1;
const h=s.seg[0];g.save();g.translate(h.x,h.y);g.rotate(s.a+Math.PI/2);for(const x of[-9,9]){g.fillStyle='#222';g.beginPath();g.arc(x,-6,7.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,-6,6,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(x,-8,3.2,0,7);g.fill()}g.translate(0,3);R.hat(g,s.hat);g.restore()};
