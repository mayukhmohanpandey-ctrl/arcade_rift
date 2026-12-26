R.types=['aggressive','defensive','collector','opportunistic'];
R.bot=(w,i)=>{const used=w.snakes.map(s=>s.name),names='Vex Moro Pip Zuri Kato Nyx Bram Ilo Sable Tove Rook Juno Fenn Ozzy Lark Dax'.split(' ').filter(n=>!used.includes(n+' (bot)'));
let x,y,n=0;do{x=150+Math.random()*(w.size-300);y=150+Math.random()*(w.size-300)}while(n++<30&&w.snakes.some(s=>Math.hypot(s.seg[0].x-x,s.seg[0].y-y)<350));
const c=Object.values(R.colors),s=R.crawler(names[Math.random()*names.length|0]+' (bot)',c[Math.random()*c.length|0],'None',x,y,Math.random()*7);s.type=R.types[i%4];s.think=Math.random()*.1;s.modes={food:0,hunt:0};return s};
R.think=(w,s,dt)=>{if((s.think-=dt)>0)return;s.think=.1;const h=s.seg[0],dist=p=>Math.hypot(p.x-h.x,p.y-h.y),others=w.snakes.filter(o=>o!==s&&o.alive);
let goal,best=1e9;for(const f of w.food){const d=dist(f)/(s.type==='opportunistic'&&f.v>1?6:f.v);if(d<best){best=d;goal=f}}
let hunt=false;for(const o of others){const p=o.seg[0],d=dist(p),weak=Math.min(p.x,p.y,w.size-p.x,w.size-p.y)<160||o.seg.length<s.seg.length*.7;
if((s.type==='aggressive'&&d<380)||(s.type==='opportunistic'&&d<300&&weak)){goal={x:p.x+Math.cos(o.a)*90,y:p.y+Math.sin(o.a)*90};hunt=true;break}}
s.modes[hunt?'hunt':'food']++;
const near=[];for(const o of others)for(let i=0;i<o.seg.length;i+=2)if(dist(o.seg[i])<220)near.push(o.seg[i]);
const margin=s.type==='defensive'?42:s.type==='aggressive'?22:30,to=Math.atan2(goal.y-h.y,goal.x-h.x);let top=-1e9,risk=0;
for(let k=-5;k<=5;k++){const a=s.a+k*.3;let danger=0;for(const d of[30,65,110]){const x=h.x+Math.cos(a)*d,y=h.y+Math.sin(a)*d;if(x<30||y<30||x>w.size-30||y>w.size-30||near.some(p=>(p.x-x)**2+(p.y-y)**2<margin*margin))danger+=120/d}
const val=Math.cos(a-to)-danger*3-Math.abs(k)*.02;if(val>top){top=val;s.want=a;risk=danger}}
s.boost=hunt&&!risk&&s.energy>40};
