(()=>{const $=R.$;$('menuBtn').onclick=()=>$('menuBtn').setAttribute('aria-expanded',$('links').classList.toggle('open'));$('links').onclick=()=>$('links').classList.remove('open');
$('searchBtn').onclick=()=>{if($('search').classList.toggle('open'))$('q').focus();else{$('q').value='';$('result').textContent=''}};
$('q').oninput=()=>{const q=$('q').value.trim().toLowerCase();$('result').innerHTML=!q?'':'crawler burst arcade survival'.includes(q)?'<a href="#games">Crawler Burst</a>':'No games match'};
$('dataBtn').onclick=()=>{const t=$('data');t.hidden=!t.hidden;t.value=JSON.stringify(R.load('events',[]),null,1)};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.magnet').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.x-r.width/2)*.15}px,${(e.clientY-r.y-r.height/2)*.25}px)`};b.onpointerleave=()=>b.style.transform=''})})();
