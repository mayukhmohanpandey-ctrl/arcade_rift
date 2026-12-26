const R={$:id=>document.getElementById(id)};
R.load=(k,d)=>{try{return JSON.parse(localStorage.getItem('rift_'+k))??d}catch{return d}};
R.save=(k,v)=>{try{localStorage.setItem('rift_'+k,JSON.stringify(v))}catch{}};
R.uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
R.prefs=Object.assign({id:R.uid(),name:'',color:'Green',hat:'None',done:false,sound:true},R.load('prefs',{}));
R.savePrefs=()=>R.save('prefs',R.prefs);R.savePrefs();
R.track=(type,data={})=>{const e=R.load('events',[]);e.push({type,time:new Date().toISOString(),playerId:R.prefs.id,sessionId:R.session,...data});R.save('events',e.slice(-1000))};
