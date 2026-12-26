R.setup=(start=R.prefs.done?2:1)=>{const box=R.$('setup');box.hidden=false;let tested=0,timer;
const close=()=>{clearInterval(timer);box.hidden=true;R.step=0};
const show=n=>{clearInterval(timer);R.step=n;const titles=['Welcome to Crawler Burst.','Customise your crawler','Movement','Try acceleration','Ready'];
const bodies=[`<p>Choose a username.</p><input id="name" maxlength="14" value="${R.prefs.name}" aria-label="Username"><p id="err" class="dim">3 to 14 letters, numbers, spaces or _</p>`,'<div id="pick"></div>',
'<p>Your crawler never stops. Steer it with these keys, the arrow keys, or the joystick on touch screens.</p><p><kbd data-key="w">W Up</kbd><br><kbd data-key="a">A Left</kbd><kbd data-key="s">S Down</kbd><kbd data-key="d">D Right</kbd></p>',
'<p>Hold the button (or Space) until the bar fills. Boosting costs a little score and size. It also uses energy, which refills when you let go.</p><button id="try">Hold to boost</button><div class="progress"><i id="fill" style="width:0"></i></div>',`<p>Eat to grow. Don't let your head touch another crawler or the wall. All opponents are bots.</p>`];
box.innerHTML=`<div class="card"><div class="progress"><i style="width:${n*20}%"></i></div><h2>${titles[n-1]}</h2>${bodies[n-1]}<div class="row"><button class="btn" id="next">${n===5||(R.prefs.done&&n===2)?'Enter Arena':'Continue'}</button>${R.prefs.done&&n!==2?'<button id="skip">Skip tutorial</button>':''}<button id="cancel">Return Home</button></div></div>`;
R.$('cancel').onclick=()=>{close();R.home()};if(R.$('skip'))R.$('skip').onclick=()=>{close();R.start()};
if(n===2)R.picker(R.$('pick'));
if(n===4){const b=R.$('try'),next=R.$('next');next.disabled=tested<100;let held=false;const set=v=>e=>{e.preventDefault();held=v};b.onpointerdown=set(true);b.onpointerup=b.onpointerleave=b.onpointercancel=set(false);b.onkeydown=e=>{if(e.key==='Enter')held=true};b.onkeyup=()=>held=false;
timer=setInterval(()=>{if(held||R.keys.has(' ')){tested=Math.min(100,tested+5);R.$('fill').style.width=tested+'%';next.disabled=tested<100}},50)}
R.$('next').onclick=()=>{if(n===1){const v=R.$('name').value.trim();if(!/^[\w ]{3,14}$/.test(v)){R.$('err').textContent='Use 3 to 14 letters, numbers, spaces or _';return}R.prefs.name=v;R.savePrefs()}
if(n===5||(R.prefs.done&&n===2)){R.prefs.done=true;R.savePrefs();close();R.start()}else show(n+1)}};
show(R.prefs.name?start:1)};
