R.ranking=w=>[...w.snakes].filter(s=>s.alive).sort((a,b)=>b.score-a.score);
R.board=w=>{const r=R.ranking(w),me=r.indexOf(w.me),rows=r.slice(0,10);if(me>9)rows.push(w.me);
R.$('board').innerHTML=`<li><b>Rank ${me+1} of ${r.length}</b></li>`+rows.map(s=>`<li class="${s===w.me?'me':''}"><span>${r.indexOf(s)?r.indexOf(s)+1+'.':'♛'} ${s.name}</span><span>${s.score}</span></li>`).join('')};
