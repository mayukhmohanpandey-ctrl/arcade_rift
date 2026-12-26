R.themes={sand:'#f2b84b',grass:'#35c9c3',space:'#24146b'};
R.pickTheme=()=>{const last=R.load('theme'),o=Object.keys(R.themes).filter(t=>t!==last),t=last?o[Math.random()*o.length|0]:'grass';R.save('theme',t);return t};
R.tile=name=>{const c=document.createElement('canvas');c.width=384;c.height=336;const g=c.getContext('2d');g.fillStyle=R.themes[name];g.fillRect(0,0,384,336);
const shade=Array.from({length:48},()=>Math.random()*(name==='space'?.07:.14)+.03);
for(let i=0;i<=8;i++)for(let j=-1;j<=6;j++){const x=i*48,y=j*56+(i%2)*28;g.fillStyle=`rgba(255,255,255,${shade[(i%8)*6+(j+6)%6]})`;g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+28*Math.cos(k*Math.PI/3),y+28*Math.sin(k*Math.PI/3));g.fill()}return c};
