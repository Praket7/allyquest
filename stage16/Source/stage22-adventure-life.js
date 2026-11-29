/* Stage 22B–G: adventure life. Offline, deterministic content; no accounts,
 * purchases, streaks, medical answers, or changes to campaign unlock gates.
 * Existing quest graph is the sole authority for required actions. */
{
 const arcs=[
 ['The missing banner',['Find the crew','A place for everyone','The supplies mystery','Make the decorations','Raise the banner'],'A ribbon for the clubhouse'],
 ['The school talent show',['Meet the makers','Plan the club','Find the shared supplies','Rehearse together','Open the school show'],'A painted school pennant'],
 ['The market mystery',['Meet the traders','Track the deliveries','Check changed records','Make a new display','Open market day'],'A miniature market crate'],
 ['The bakery exhibition',['Meet the bakers','Investigate the recipe book','Organize the workshop','Design the display','Open the exhibition'],'A wooden rolling pin ornament'],
 ['The friendship games',['Meet the teams','Prepare the court','Share the equipment','Practice together','Play the friendship games'],'A team medal'],
 ['The invention fair',['Meet the inventors','Gather materials','Build a model','Test the design','Show the inventions'],'A paper model rocket'],
 ['The neighborhood mural',['Meet the artists','Plan the colors','Make the art','Rehearse the performance','Reveal the mural'],'A framed paint palette'],
 ['The station adventure',['Meet the travelers','Read the map','Plan a meeting point','Prepare the journey','Welcome the travelers'],'A miniature station sign'],
 ['The park explorers',['Meet the explorers','Find the nature trail','Prepare the shelter','Create the nature display','Open the trail'],'A leaf-shaped ornament'],
 ['The community project',['Meet the volunteers','Listen to neighbors','Prepare a shared space','Help the crew','Celebrate the project'],'A tiny community house'],
 ['The lantern fair',['Meet the fair crew','Build the booths','Prepare the games','Hang the lanterns','Open the fair'],'A golden paper lantern'],
 ['The festival of friends',['Welcome old friends','Collect the world contributions','Connect the activities','Finish the preparations','Celebrate together'],'The festival banner']
 ];
 const opening=[
  'Our crew is making a banner for the festival. Let’s find a place to start.',
  'I love making things. I want our school show to have a place for everyone.',
  'I like solving mysteries. Let’s find out where these deliveries belong.',
  'I’m helping make a beautiful exhibition. Let’s get the workshop organized.',
  'I want our team to play together. There’s room for every teammate.',
  'I have an invention idea! Let’s find out what materials we can use.',
  'I’ve been dreaming up a mural. We can make something together.',
  'I love maps. Let’s make sure everyone knows where to meet.',
  'I’m collecting ideas for a nature trail. Come explore with me.',
  'Our neighbors have some wonderful ideas. Let’s hear what they need.',
  'I’m making a ring-toss booth! Let’s get the fair ready.',
  'Look how much our friends have made. Let’s bring it all together.'
 ];
 const chapterLines=[
  'Let’s get to know the place and our friends.',
  'We have a plan. Let’s find what we need.',
  'Something has changed. Let’s look carefully before we act.',
  'Our idea is coming together. Let’s help with the final details.',
  'This is the last part of our project. Everyone has a place here.'
 ];
 const idx=()=>Math.max(0,Math.min(11,Math.floor(Math.max(0,loadedLevel)/25)));
 const episode=()=>Math.max(0,loadedLevel)%25;
 const isEmergency=()=>!!(room&&compiledPack.rooms[room.task.id]?.education?.emergency)||!!compiledPack.rooms[world?.id]?.education?.emergency;
 const completed=(i)=>progress.completed?.[LEVELS[i]?.id]?.complete===true;
 const earnedWorld=w=>{for(let i=0;i<(w+1)*25;i++)if(!completed(i))return false;return true};
 const earnedCount=()=>LEVELS.reduce((n,l)=>n+(progress.completed?.[l.id]?.complete===true?1:0),0);
 const story=()=>arcs[idx()];
 // 22B: native scene anchors and progressive hints. Do not reveal ingredient
 // answers or choose a branch in an educational choice. No guidance timer
 // during emergencies: adult help is the immediate target.
 const css=document.createElement('style');
 css.textContent=[
 '#aq22-wayfinder{position:fixed;z-index:25;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:1px;color:#fff5d8;filter:drop-shadow(0 2px 3px #152e3db0);transform:translate(-50%,-50%)}',
 '#aq22-wayfinder[hidden],#aq22-help-hint[hidden],#aq22-bonus[hidden]{display:none!important}',
 '#aq22-wayfinder svg{width:34px;height:34px;overflow:visible}#aq22-wayfinder span{font:800 12px/1.2 system-ui;background:#244c4bdf;border:1px solid #fff0c79c;padding:4px 8px;border-radius:6px;white-space:nowrap;max-width:160px;overflow:hidden;text-overflow:ellipsis}',
 '#aq22-help-hint{font:600 12px/1.2 system-ui;color:#325c53;padding:2px 0}#aq22-bonus{font:700 13px system-ui;min-height:44px}',
 '#aq22-club-open{background:#f5e6bf!important;color:#315c56!important;font:800 13px system-ui!important;border:1px solid #e8d3a0!important;border-radius:20px!important;padding:7px 12px!important;min-height:36px!important;white-space:nowrap}',
 '#aq22-club{border:2px solid #dec89e;border-radius:16px;background:#f5edd7;color:#294f50;width:min(96vw,1050px,max(350px,calc((96dvh - 255px) * 1.8)));max-width:96vw;max-height:96dvh;padding:0;overflow:auto;box-shadow:0 25px 90px #172e3688;font:600 15px/1.3 system-ui;box-sizing:border-box}',
 '#aq22-club::backdrop{background:#183737a0;backdrop-filter:blur(2px)}#aq22-club *{box-sizing:border-box}#aq22-club header{display:flex;align-items:center;justify-content:space-between;padding:9px 15px;background:#eee2c3;gap:8px}#aq22-club header h2{font:800 23px/1.15 Georgia,serif;margin:0;color:#2b514f}#aq22-club header small{font-size:11px;color:#526d5e}',
 '#aq22-club button{border:1px solid #9db0a0;background:#fff9e8;border-radius:9px;color:#315953;min-height:44px;padding:7px 12px;font:750 14px/1.2 system-ui;cursor:pointer}#aq22-club button:focus-visible{outline:3px solid #327c72;outline-offset:2px}#aq22-club button:disabled{opacity:.55;cursor:default}',
 '#aq22-club canvas{display:block;width:100%;aspect-ratio:900/500;height:auto;margin:0 auto;background:#e1ddbf;touch-action:none;outline-offset:-4px}#aq22-club .club-control{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 10px;background:#efe5cd;border-top:1px solid #cbbb9a}#aq22-club .club-primary{background:#3d7766;color:#fff6da;min-width:130px}#aq22-club .club-objective{background:#fbf4df;padding:8px 12px;text-align:center;font:750 16px/1.25 system-ui;margin:0}#aq22-club .club-detail{font:600 12px/1.3 system-ui;text-align:center;margin:0;padding:4px 12px 8px;color:#507063}#aq22-club .club-select{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;padding:6px 10px}#aq22-club .club-select button{font-size:12px;min-height:36px}#aq22-club .club-select [aria-pressed=true]{background:#d7e8cd;border-color:#66917c}',
 '@media(max-width:600px){#aq22-club{width:calc(100vw - 10px);max-width:calc(100vw - 10px);border-radius:10px}#aq22-club header{padding:7px 9px}#aq22-club header h2{font-size:20px}#aq22-club .club-objective{font-size:14px;padding:7px}#aq22-club .club-control{padding:6px 5px;gap:4px}#aq22-club button{font-size:12px;padding:6px 9px}#aq22-club .club-detail{font-size:11px}#aq22-wayfinder span{font-size:10px;max-width:115px}#aq22-wayfinder svg{width:27px;height:27px}#aq22-club-open{font-size:11px!important;padding:5px 8px!important}}',
 '@media(max-height:480px) and (orientation:landscape){#aq22-club[open]{display:grid;grid-template-columns:minmax(0,1fr) minmax(210px,32%);grid-template-rows:auto auto auto auto 1fr;width:min(96vw,900px);max-height:96dvh;align-items:start}#aq22-club header{grid-column:1/-1;padding:4px 10px}#aq22-club header h2{font-size:17px}#aq22-club canvas{grid-column:1;grid-row:2/6;width:100%;height:auto;max-width:100%;align-self:center}#aq22-club .club-objective{grid-column:2;font-size:13px;padding:7px}#aq22-club .club-control{grid-column:2;padding:4px;gap:4px}#aq22-club .club-control button{font-size:12px;padding:5px 8px;min-height:38px}#aq22-club .club-detail{grid-column:2;font-size:11px;padding:4px}#aq22-club .club-select{grid-column:2;padding:3px;gap:3px}#aq22-club .club-select button{font-size:11px;min-height:34px;padding:4px 6px}}'
 ].join('\n');document.head.append(css);
 const marker=document.createElement('div');marker.id='aq22-wayfinder';marker.hidden=true;marker.setAttribute('aria-hidden','true');
 marker.innerHTML='<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" fill="#315f55" stroke="#ffe4a0" stroke-width="2.5"/><path d="M18 7 L27 19 L21.4 19 L21.4 28 L14.6 28 L14.6 19 L9 19 Z" fill="#fff0b9"/></svg><span></span>';
 document.body.append(marker);
 const hint=el('div','','');hint.id='aq22-help-hint';hint.hidden=true;$('#aq-room-goal').after(hint);
 let guidance={key:'',since:0,last:0,shown:false,target:null,position:null},lastGuidePaint=0;
 const blocked=()=>!!document.querySelector('dialog[open]')||roomBusy||!$('#overlay').classList.contains('hidden');
 function guideTarget(){
  if(gameMode==='room'&&room){
   const r=room,g=graphFor(r),n=g?.nodes[r.trace?.graph?.node];let id;
   if(n?.complete||!g&&r.step>=r.plan.steps.length)id='exit';
   else if(r.carry)id=r.graphCarry?.to||r.plan.steps[r.step]?.to;
   else if(isEmergency())id=n?.edges?.find(e=>e.id==='adult')?.id;
   else if(n?.edges?.length===1)id=n.edges[0].id;
   else if(!g)id=r.plan.steps[r.step]?.id;
   else id=n?.edges?.find(e=>e.kind==='consult'&&e.id==='adult')?.id;
   if(!id)return null;
   if(!isEmergency()&&(preferences.directions===false||festival.guided===false))return null;
   const hit=roomHit.find(h=>h.o.id===id);
   const obj=id==='exit'?{id:'exit',label:'Exit door',wx:90,wz:35}:roomObject(id);
   if(!obj&&!hit)return null;
   const rect=rc.getBoundingClientRect(),vs=roomLayout.vs||roomLayout.s;
   let x=hit?.x??sx(obj.wx,obj.wz),y=hit?hit.y-hit.h-16:sy(obj.wz)-50;
   if(id==='exit'){x=sx(90,0);y=FLOOR-257}
   const name=id==='exit'?'Exit door':hit?.o.label||obj?.label||'Next object';
   return {key:'r:'+r.task.id+':'+(r.trace?.graph?.node||r.step)+':'+id+':'+(r.carry||''),id,name,x:rect.left+roomLayout.x+(x-roomLayout.cam)*roomLayout.s,y:rect.top+roomLayout.y+y*vs,rect,near:id==='exit'?aq21KeyboardExit():nearSpatial(obj||hit.o),room:true};
  }
  if(gameMode==='playing'&&world&&player&&!training&&!paused&&!dialog&&preferences.directions!==false){
   const bonus=typeof aq23TrailGuidance==='function'&&aq23TrailGuidance();if(bonus)return bonus;
   let t=world.tasks.find(t=>!world.state.done.has(t.id));
   if(t?.requires&&!world.state.done.has(t.requires))t=world.tasks.find(q=>q.id===t.requires)||t;
   const x=t?.x??world.finishX,rect=c.getBoundingClientRect();
   const name=t?(t.kind==='npc'?(t.speaker||npcSpeaker(t)):isDoor(t)?ROOM_META[t.id]?.[0]:t.title)||'Next task':'Finish';
   return {key:'e:'+world.id+':'+(t?.id||'finish'),id:t?.id||'finish',name,x:rect.left+(x-cam)*scale,y:rect.top+(verticalPad+380)*scale,rect,near:Math.abs(player.x-x)<100,room:false};
  }
  return null;
 }
 function guide(now){
  if(now-lastGuidePaint<100)return;lastGuidePaint=now;
  const suspended=blocked()||gameMode==='playing'&&(paused||dialog||training)||document.hidden;
  const t=suspended?null:guideTarget();
  if(suspended){guidance.key='';guidance.position=null;guidance.since=now;marker.hidden=true;hint.hidden=true;guidance.target=null;return}
  const pos=room?{key:room.task.id,x:room.x,y:room.z}:gameMode==='playing'&&player?{key:world.id,x:player.x,y:player.y}:null;
  if(pos&&(!guidance.position||pos.key!==guidance.position.key||Math.hypot(pos.x-guidance.position.x,pos.y-guidance.position.y)>8)){guidance.position=pos;guidance.since=now}
  if(!t){marker.hidden=true;guidance.target=null;const r=room,n=r&&graphFor(r)?.nodes[r.trace?.graph?.node];if(!blocked()&&r&&n?.edges?.length>1&&festival.guided!==false&&preferences.directions!==false){const key='choice:'+r.task.id+':'+r.trace.graph.node;if(guidance.key!==key){guidance.key=key;guidance.since=now}hint.hidden=now-guidance.since<8000;if(!hint.hidden)hint.textContent='Start with a highlighted object, or ask the adult for help.'}else hint.hidden=true;return}
  if(t.key!==guidance.key){guidance.key=t.key;guidance.since=now;guidance.last=now}
  guidance.target=t.id;
  const b=t.rect,left=Math.max(38,b.left+35),right=Math.min(innerWidth-38,b.right-35);
  const off=t.x<left?'left':t.x>right?'right':null;
  const wait=now-guidance.since>=8000||isEmergency();
  const y=Math.max(b.top+76,Math.min(b.bottom-142,t.y));
  marker.hidden=t.near&&!wait&&!off;
  marker.style.left=Math.max(left,Math.min(right,t.x))+'px';marker.style.top=y+'px';
  marker.querySelector('svg').style.transform='rotate('+(off==='left'?-90:off==='right'?90:180)+'deg)';
  marker.querySelector('span').textContent=off||wait?t.name:'';
  marker.querySelector('span').hidden=!off&&!wait;
  hint.hidden=!t.room||!wait;
  if(!hint.hidden)hint.textContent=isEmergency()?'Go straight to the adult.':t.near?'Press E or tap the marked object.':off?'Follow the arrow to '+t.name+'.':'Walk to '+t.name+' or tap it.';
 }
 const oldDraw=draw;
 draw=function(t,dt){oldDraw(t,dt);if(gameMode==='playing')guide(performance.now())};
 const oldFrame=roomFrame;
 roomFrame=function(now,dt){oldFrame(now,dt);if(room)guide(now)};
 const oldShow=show;
 show=function(id){marker.hidden=true;hint.hidden=true;guidance.key='';return oldShow(id)};
 const oldSettings=showSettings;
 showSettings=function(...args){oldSettings(...args);const panel=$('#overlay .settings-grid');if(!panel||panel.querySelector('[data-aq22-directions]'))return;
  const label=el('label','setting'),copy=el('span','','Show directions'),input=document.createElement('input');
  input.type='checkbox';input.checked=preferences.directions!==false;input.dataset.aq22Directions='true';input.onchange=()=>{preferences.directions=input.checked;persistPrefs();marker.hidden=true};label.append(copy,input);panel.append(label);
 };
 // 22C: authored five-chapter arcs linked to the festival, a first-NPC
 // personality beat on chapter openings and an earned world keepsake.
 let spoken=null;
 const storyStart=startLevel;
 startLevel=function(...args){const before=loadedLevel,v=storyStart(...args);if(gameMode==='playing'&&loadedLevel===args[0]){spoken=null;guidance.key='';if(loadedLevel>=25&&!isEmergency()&&episode()%5===0)$('#hud-subtitle').textContent=story()[1][Math.floor(episode()/5)]+' · '+story()[0]}return v};
 const storyComic=openComic;
 openComic=function(info){if(info?.task?.kind==='npc'&&!isEmergency()&&loadedLevel>=25&&episode()%5===0&&spoken!==world.id){
  spoken=world.id;const chapter=Math.floor(episode()/5);info={...info,lines:[chapter===0?opening[idx()]:chapterLines[chapter],...(info.lines||[])]};
 }return storyComic(info)};
 const storyWin=winLevel;
 winLevel=function(...args){const was=world?.state?.winning;const v=storyWin(...args);if(!was&&world?.state?.winning&&episode()===24&&earnedWorld(idx())&&!isEmergency()){
  const panel=$('#overlay .panel');if(panel){const p=el('p','aq22-keepsake','Clubhouse keepsake: '+story()[2]+'.');p.style.cssText='font-weight:700;color:#426b55;font-size:13px';panel.querySelector('.panel-buttons')?.before(p)}
 }return v};
 // 22E: approved, identity-safe atlas only. Foot pivot stays at y. Motion
 // envelope is determined by actual action state, never a detached limb.
 const sprite22=roomSprite;
 roomSprite=function(who,x,y,h,pose=0,face=1){
  if(!room||preferences.reducedMotion||document.querySelector('dialog[open]'))return sprite22(who,x,y,h,pose,face);
  const r=room,actor=who===r.hero?r:who===r.peer?.who?r.peer:who===r.crew?.helper?.who?r.crew.helper:null;
  if(!actor)return sprite22(who,x,y,h,pose,face);
  const working=who===r.hero&&r.actionTime>0&&!r.carry;
  const phase=working?Math.max(0,Math.min(1,r.actionTime/.48)):0;
  const bend=working?Math.sin(phase*Math.PI)*.06:0;
  const rest=actor.intent==='rest'&&!(actor.path?.length);
  const tilt=working?face*Math.sin(phase*Math.PI)*.035:0;
  rx.save();rx.translate(x,y);rx.rotate(tilt);rx.scale(1+bend*.25,rest?.93:1-bend);rx.translate(-x,-y);
  try{return sprite22(who,x,y,h,pose,face)}finally{rx.restore()}
 };
 // 22F: original world motifs, layered low-gain instrumentation and physical
 // foley. Audio is cosmetic, honors existing mute, never supplies a clue.
 const scores=[
 [60,64,67,69,67,64,62,55],[62,65,69,72,69,65,64,57],[55,60,64,67,69,64,60,57],
 [60,64,65,67,72,67,64,60],[57,60,64,69,67,64,60,55],[62,69,66,74,71,66,69,62],
 [65,69,72,76,74,72,69,67],[60,67,64,69,67,62,64,55],[55,59,62,67,69,62,59,55],
 [57,60,65,69,72,65,60,57],[60,65,67,72,74,72,67,65],[60,64,67,72,76,74,67,60]
 ];
 let musicBeat=0,lastScore=-1,audioNext=0,footDistance=0,lastFoot=null,lastFoleyAt=0,noise=null;
 const freq=n=>440*Math.pow(2,(n-69)/12);
 const audioOK=()=>!preferences.mute&&sounds?.state==='running'&&!document.hidden;
 function tone(n,len,gain,type='sine',when=0,channel='effects'){
  const volume=channel==='music'?preferences.musicVolume:preferences.effectsVolume;if(!audioOK()||volume===0)return;gain*=Number.isFinite(volume)?volume/100:1;try{const t=sounds.currentTime+when,o=sounds.createOscillator(),g=sounds.createGain();o.type=type;o.frequency.value=freq(n);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(sounds.destination);o.start(t);o.stop(t+len+.02)}catch{}
 }
 function rustle(kind){
  if(!audioOK()||preferences.effectsVolume===0||performance.now()-lastFoleyAt<85)return;lastFoleyAt=performance.now();
  try{if(!noise){noise=sounds.createBuffer(1,Math.floor(sounds.sampleRate*.17),sounds.sampleRate);const a=noise.getChannelData(0);let seed=107;for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;a[i]=(seed/4294967296*2-1)*(1-i/a.length)}}
   const t=sounds.currentTime,b=sounds.createBufferSource(),f=sounds.createBiquadFilter(),g=sounds.createGain();b.buffer=noise;f.type='lowpass';f.frequency.value=kind==='water'?2200:kind==='wood'?680:kind==='grass'?1200:420;g.gain.value=(kind==='water'?.013:.011)*(Number.isFinite(preferences.effectsVolume)?preferences.effectsVolume/100:1);b.connect(f).connect(g).connect(sounds.destination);b.start(t);b.stop(t+.16);
  }catch{}
 }
 function music22(t){
  if(!audioOK()||blocked()||dialog||isEmergency()||gameMode==='playing'&&paused)return;
  if(!['playing','room'].includes(gameMode)&&!club.open)return;
  const w=idx();if(w!==lastScore){lastScore=w;musicBeat=0;audioNext=t}
  if(t<audioNext)return;
  const melody=scores[w],n=melody[musicBeat%melody.length],beat=musicBeat++;
  const speed=[.52,.46,.43,.58,.38,.49,.51,.44,.63,.59,.39,.51][w];
  audioNext=t+speed;
  tone(n,speed*.85,.009,w===4||w===10?'triangle':'sine',0,'music');
  if(beat%2===0)tone(melody[0]-12+(beat%4?7:0),speed*1.55,.004,'triangle',0,'music');
  if(beat%4===2)tone(n+12,speed*.72,.0028,'sine',0,'music');
 }
 playMusic=function(t){music22(t)};
 function foot22(){
  if(blocked()||isEmergency())return;
  const r=room,active=gameMode==='room'&&r?{x:r.x,y:r.z,key:r.task.id,surface:['w03','w04'].some(k=>r.task.id.startsWith(k))?'tile':'wood',ground:true}:gameMode==='playing'&&!paused&&player?{x:player.x,y:player.y,key:world.id,surface:[8,10].includes(idx())?'grass':'tile',ground:player.grounded}:null;
  if(!active){lastFoot=null;return}
  if(lastFoot?.key===active.key&&active.ground){const d=Math.hypot(active.x-lastFoot.x,active.y-lastFoot.y);if(d<65)footDistance+=d;if(footDistance>65){footDistance=0;rustle(active.surface)}}else footDistance=0;
  lastFoot=active;
 }
 const audioFrame=roomFrame;
 roomFrame=function(now,dt){audioFrame(now,dt);if(room){music22(now/1000);foot22()}};
 const audioDraw=draw;draw=function(t,dt){audioDraw(t,dt);foot22()};
 const audioEnter=openTaskRoom;
 openTaskRoom=function(...args){if(!room&&!roomBusy&&!isEmergency()){tone(60,.22,.013,'triangle');rustle('wood')}return audioEnter(...args)};
 const audioUse=roomUse;
 roomUse=function(o){if(room&&!blocked()&&!isEmergency()&&o?.id==='sink'&&nearSpatial(o))rustle('water');return audioUse(o)};
 // 22D/G: a walkable, persistent clubhouse and optional non-food workshops.
 // All rewards are derived from legitimately earned records. Cosmetic layout
 // is stored separately from unlock records and cannot unlock a world.
 const CLUBKEY='allyquest.clubhouse.22.v1';
 const finishes=['Honey oak','Sea glass','Lavender'];
 const colors=[['#b9cabc','#bb966d','#8c765b'],['#accbca','#92b8b0','#627f7b'],['#d3c5d8','#b6a2c2','#85718e']];
 let saved=loadJSON(CLUBKEY,{finish:0,placed:[],projects:[]});
 if(!Number.isInteger(saved.finish)||saved.finish<0||saved.finish>2)saved.finish=0;
 if(!Array.isArray(saved.placed))saved.placed=[];
 if(!Array.isArray(saved.projects))saved.projects=[];
 document.addEventListener('aq23-club-restore',e=>{saved={...e.detail}});
 const activities=[
 {id:'build',name:'Build the model',min:0,description:'Carry three pieces to the workbench.',items:['Base','Support','Roof'],dest:[445,242]},
 {id:'delivery',name:'Sort deliveries',min:1,description:'Carry the matching crate to its shelf.',items:['Blue crate','Green crate','Gold crate'],dest:null},
 {id:'trail',name:'Nature trail',min:2,description:'Explore the room and find three hidden leaves.',items:['Maple leaf','Fern','Oak leaf'],dest:null},
 {id:'sport',name:'Target practice',min:3,description:'Bring the ball to a practice target and kick it.',items:['Left target','Middle target','Right target'],dest:null},
 {id:'coop',name:'Hang the banner',min:4,description:'Bring three decorations to your friend.',items:['Ribbon','Paper star','Banner'],dest:[695,241]}
 ];
 const club=document.createElement('dialog');club.id='aq22-club';club.setAttribute('aria-labelledby','aq22-club-title');
 club.innerHTML='<header><div><small>ALLY CREW</small><h2 id="aq22-club-title">The clubhouse</h2></div><button id="aq22-club-close" aria-label="Leave clubhouse">Back to map</button></header><canvas width="1800" height="1000" tabindex="0" aria-label="Walkable clubhouse scene"></canvas><p class="club-objective" aria-live="polite"></p><div class="club-control"></div><p class="club-detail"></p><div class="club-select"></div>';
 document.body.append(club);const cv=club.querySelector('canvas'),cc=cv.getContext('2d'),objText=club.querySelector('.club-objective'),control=club.querySelector('.club-control'),detail=club.querySelector('.club-detail'),select=club.querySelector('.club-select');
 const button=(label,fn,cls='')=>{const b=el('button',cls,label);b.type='button';b.onclick=fn;return b};
 let visit=null,clubFrame=0,clubLast=0,clubCaller=null,clubFromRoom=false,clubPointer=null,clubKeys=new Set();
 const hasProject=a=>saved.projects.includes(a.id);
 const canPlay=a=>earnedCount()>=a.min;
 const earnedDecor=()=>arcs.map((a,i)=>({i,name:a[2]})).filter(a=>earnedWorld(a.i));
 const selectedDecor=()=>earnedDecor().filter(a=>saved.placed.includes(a.i)).slice(0,6);
 const saveClub=()=>{try{localStorage.setItem(CLUBKEY,JSON.stringify(saved));return true}catch{detail.textContent='This device could not save the decoration. It is available in this visit.';return false}};
 function round(x,y,w,h,color,r=6){cc.fillStyle=color;cc.beginPath();cc.roundRect(x,y,w,h,r);cc.fill()}
 function ellipse(x,y,a,b,color){cc.fillStyle=color;cc.beginPath();cc.ellipse(x,y,a,b,0,0,Math.PI*2);cc.fill()}
 function line(x,y,X,Y,color,w=1){cc.strokeStyle=color;cc.lineWidth=w;cc.lineCap='round';cc.beginPath();cc.moveTo(x,y);cc.lineTo(X,Y);cc.stroke()}
 function textAt(s,x,y,size=13,color='#315c55'){cc.font='750 '+size+'px system-ui';cc.textAlign='center';cc.fillStyle=color;cc.fillText(s,x,y)}
 function grad(y,h,top,bottom){const g=cc.createLinearGradient(0,y,0,y+h);g.addColorStop(0,top);g.addColorStop(1,bottom);return g}
 function poly(pts,color){cc.fillStyle=color;cc.beginPath();pts.forEach((p,i)=>i?cc.lineTo(...p):cc.moveTo(...p));cc.closePath();cc.fill()}
 function shade(x,y,rx,ry){ellipse(x,y,rx,ry,'#314b3d24')}
 function avatar(who,x,y,h,pose=0,face=1){
  const im=art[who+'_'+String(pose).padStart(2,'0')]||art[who+'_00']||art.ethan_00;
  shade(x,y+1,h*.19,5);
  if(im?.complete&&im.naturalWidth){cc.save();cc.translate(x,y);cc.scale(face,1);cc.drawImage(im,-h/2,-h*247/256,h,h);cc.restore()}
 }
 const grainCanvas=document.createElement('canvas');grainCanvas.width=grainCanvas.height=128;
 const gc=grainCanvas.getContext('2d'),grainData=gc.createImageData(128,128);let gs=2329;
 for(let i=0;i<128*128;i++){gs=(Math.imul(gs,1664525)+1013904223)>>>0;let v=gs>>>24;grainData.data[i*4]=v>127?255:53;grainData.data[i*4+1]=v>127?244:39;grainData.data[i*4+2]=v>127?219:22;grainData.data[i*4+3]=v%22}
 gc.putImageData(grainData,0,0);const grain=cc.createPattern(grainCanvas,'repeat');
 function woodLines(x,y,w,h){cc.save();cc.beginPath();cc.rect(x,y,w,h);cc.clip();cc.fillStyle=grain;cc.fillRect(x,y,w,h);for(let j=0;j<Math.max(4,h/5);j++){const Y=y+j*5+(j%3)*.8;cc.strokeStyle=j%2?'#55392024':'#fff2c329';cc.lineWidth=.75;cc.beginPath();cc.moveTo(x,Y);cc.bezierCurveTo(x+w*.25,Y+2*Math.sin(j),x+w*.72,Y+4*Math.sin(j*2),x+w,Y);cc.stroke()}cc.restore()}
 function tree(x,y,s=1){
  line(x,y,x,y-61*s,'#8a7855',8*s);
  for(const [dx,dy,w,h] of [[-14,-56,23,29],[15,-68,24,29],[0,-87,28,24]])ellipse(x+dx*s,y+dy*s,w*s,h*s,'#82ad79');
  ellipse(x-9*s,y-86*s,17*s,12*s,'#b6cd8a');
 }
 function shelf(x,y,w){
  shade(x+w/2,y+113,w*.55,11);round(x,y,w,110,grad(y,110,'#cfac7f','#997651'),7);round(x+7,y+8,w-14,92,'#6f644a',3);
  for(let k=0;k<3;k++){
  const yy=y+10+k*31;round(x+8,yy,w-16,25,grad(yy,25,'#7a694e','#a38a60'),2);round(x+6,yy+25,w-12,6,grad(yy+25,6,'#d2b383','#8b6d4e'),1);
  for(let j=0;j<Math.floor((w-18)/14);j++){const X=x+12+j*14,ht=13+(j*7+k*5)%10;round(X,yy+24-ht,10,ht,['#85a49c','#c9a285','#d7c38a','#b49eae','#8296a8'][(j+k)%5],2);line(X+2,yy+26-ht,X+8,yy+26-ht,'#eee4c9',1);line(X+2,yy+21,X+8,yy+21,'#e5d9b8',1)}
 }woodLines(x,y,7,110);woodLines(x+w-7,y,7,110);line(x+2,y+3,x+w-2,y+3,'#efdab7',1.5);
 }
 function crate(x,y,color,label){
  shade(x,y+7,29,7);poly([[x-24,y-32],[x+22,y-32],[x+31,y-40],[x-14,y-40]],'#e8c89b');
  round(x-24,y-32,46,39,color,3);poly([[x+22,y-32],[x+31,y-40],[x+31,y-1],[x+22,y+7]],'#846f56');
  round(x-9,y-31,13,37,'#ead7ad9c',1);line(x-20,y-20,x+17,y-20,'#f7e3b36e',1);if(label)textAt(label,x,y-42,10);
 }
 function leaf(x,y,col){
  cc.save();cc.translate(x,y);cc.rotate(-.48);ellipse(0,-8,12,20,col);line(0,11,0,-23,'#4f7850',1.8);line(0,-4,-9,-12,'#638e55',1.2);line(0,-9,9,-17,'#638e55',1.2);cc.restore();
 }
 function ornament(i,x,y){
  const cols=['#b798cf','#d6b16b','#8bb9aa','#d09a89'];const col=cols[i%4];
  if(i===8){leaf(x,y,'#8eb474');return}
  if(i===10){round(x-13,y-24,26,32,'#dbb363',9);line(x,y-31,x,y-24,'#856c49',3);line(x-7,y-21,x-7,y+3,'#efdaa0',2);return}
  if(i===5){poly([[x,y-30],[x-15,y-4],[x-9,y+8],[x+9,y+8],[x+15,y-4]],col);ellipse(x,y-12,5,6,'#f5ecd3');return}
  if(i===2){crate(x,y-3,col,'');return}
  if(i===4){ellipse(x,y-9,15,15,'#dab268');ellipse(x,y-9,10,10,'#f3d992');return}
  round(x-18,y-23,36,31,'#987b56',3);round(x-14,y-19,28,23,'#f2e7c7',2);
  poly([[x-10,y-14],[x+10,y-14],[x+5,y+1],[x-5,y+1]],col);
 }
 const sourceSpots=[[202,363],[455,405],[738,355]],shelfSpots=[[173,244],[445,244],[706,244]],leafSpots=[[112,430],[490,285],[788,420]],sportsSpots=[[205,244],[445,244],[710,244]];
 function currentTarget(){
  if(!visit)return null;const a=visit.activity,i=visit.step;
  if(!a)return null;
  if(i>=3)return null;
  if(a.id==='trail')return {x:leafSpots[i][0],y:leafSpots[i][1],name:a.items[i],kind:'find'};
  if(a.id==='sport')return visit.carry?{x:445,y:404,name:'Kick line',kind:'kick',aim:a.items[i],aimX:sportsSpots[i][0],aimY:sportsSpots[i][1]}:{x:sourceSpots[1][0],y:sourceSpots[1][1],name:'Ball',kind:'pick'};
  if(!visit.carry)return {x:sourceSpots[i][0],y:sourceSpots[i][1],name:a.items[i],kind:'pick'};
  const p=a.id==='delivery'?shelfSpots[i]:a.dest;return {x:p[0],y:p[1],name:a.id==='delivery'?'Matching shelf':a.id==='coop'?'Friend':'Workbench',kind:'place'};
 }
 const closeEnough=t=>!!t&&Math.hypot(visit.x-t.x,visit.y-t.y)<37;
 function showTargets(){
  const t=currentTarget();
  if(!visit.activity){objText.textContent=earnedCount()?'Explore your clubhouse. Choose an activity or decorate.':'Welcome to your clubhouse. Explore or build a paper model.';detail.textContent=earnedDecor().length+' world keepsakes · '+saved.projects.filter(k=>activities.some(a=>a.id===k&&canPlay(a))).length+' workshop memories';}
  else if(!t){objText.textContent='Wonderful! Your project is finished.';detail.textContent='This memory stays in your clubhouse.';}
  else {objText.textContent=t.kind==='pick'?'Pick up '+t.name+'.':t.kind==='find'?'Find the '+t.name+'.':t.kind==='kick'?'Aim at the '+t.aim+' from the kick line.':'Bring '+visit.carry+' to the '+t.name+'.';detail.textContent=(visit.step+1)+' of 3 · Walk or tap the target. Press E to act.'}
  control.replaceChildren();
  if(visit.activity){
   const b=button(t?(t.kind==='pick'?'Pick up':t.kind==='find'?'Collect':t.kind==='kick'?'Kick at '+t.aim:'Place'):'Return to clubhouse',()=>{if(!t){setActivity(null);return}if(visit.ballFlight)return;walkTo(t.x,t.y,true)},'club-primary');b.id='aq22-club-action';control.append(b,button('Stop activity',()=>setActivity(null)));
  }else{
   control.append(button('Talk to friend',()=>{walkTo(visit.friendX-38,visit.friendY,false);visit.chat=visit.friend==='maya'?'Maya: I love the art corner. Let’s make something!':visit.friend==='leo'?'Leo: I’m practicing my passes. Want to try?':'Ari: I’ve got an idea for a paper model!';detail.textContent=visit.chat}),button('Change room color',()=>{saved.finish=(saved.finish+1)%finishes.length;saveClub();detail.textContent=finishes[saved.finish];drawClub(performance.now())}));
   const dec=earnedDecor();
   if(dec.length){control.append(button('Show / hide keepsake',()=>{const i=dec[visit.decorCursor%dec.length].i;visit.decorCursor++;saved.placed=saved.placed.includes(i)?saved.placed.filter(n=>n!==i):[...saved.placed.filter(n=>earnedWorld(n)),i].slice(-6);saveClub();detail.textContent=(saved.placed.includes(i)?'Displayed: ':'Stored: ')+arcs[i][2];drawClub(performance.now())}))}
  }
 }
 function setActivity(a){
  if(a&&!canPlay(a))return;
  visit.activity=a;visit.step=0;visit.carry=null;visit.pending=null;visit.destination=null;visit.ballFlight=null;visit.chat='';
  select.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.activity===a?.id)));
  showTargets();drawClub(performance.now());
 }
 function walkTo(x,y,act=false){
  if(!visit||!club.open||visit.ballFlight&&act)return;
  visit.destination={x:Math.max(52,Math.min(848,x)),y:Math.max(248,Math.min(468,y))};visit.pending=act;
  if(preferences.reducedMotion||Math.hypot(x-visit.x,y-visit.y)<6){visit.x=visit.destination.x;visit.y=visit.destination.y;visit.destination=null;if(act){visit.pending=false;perform()}}
 }
 function perform(){
  const t=currentTarget();if(!t||!closeEnough(t)||visit.ballFlight)return;
  const a=visit.activity;
  if(t.kind==='pick'){visit.carry=t.name;rustle('wood');tone(67,.18,.013)}
  else{
   if(t.kind==='kick'){visit.ballFlight={x:visit.x,y:visit.y,tx:t.aimX,ty:t.aimY,start:performance.now()};tone(55,.2,.016,'triangle')}
   else tone(72,.24,.012,'triangle');
   visit.carry=null;visit.step++;
   if(visit.step===3&&!hasProject(a)){saved.projects=[...saved.projects.filter(k=>activities.some(q=>q.id===k)),a.id];saveClub()}
  }
  showTargets();
 }
 let aq23ClubBackdrop=null,aq23ClubBG=null,aq23BackdropKey='',aq23CacheBuilds=0,aq23CacheHits=0;
 function drawClub(now){
  if(!visit)return;
  if(!aq23ClubBackdrop){aq23ClubBackdrop=document.createElement('canvas');aq23ClubBackdrop.width=cv.width;aq23ClubBackdrop.height=cv.height;aq23ClubBG=aq23ClubBackdrop.getContext('2d');aq23BackdropKey='';}
  cc.setTransform(2,0,0,2,0,0);cc.clearRect(0,0,900,500);
  const [wall,wood,trim]=colors[saved.finish];const cacheKey=JSON.stringify([saved.finish,selectedDecor().map(d=>d.i),earnedDecor().length]);if(cacheKey===aq23BackdropKey){aq23CacheHits++;cc.drawImage(aq23ClubBackdrop,0,0,900,500)}else{aq23CacheBuilds++;round(0,0,900,500,grad(0,500,wall,'#f3e8cb'),0);
  // Architectural room: timber beams, inset windows, garden beyond, oak
  // floor boards, soft shadows, bookshelves, workbench and a display alcove.
  round(0,0,900,19,trim,0);line(0,20,900,20,'#fdf0ce',2);
  round(0,24,900,175,grad(24,175,wall,'#ddd7b7'),0);
  for(const X of [18,287,613,879]){round(X-7,20,14,181,grad(20,181,'#d2b68e',trim),1);line(X-4,21,X-4,199,'#f3dfbc',2)}
  for(const X of [45,645]){
   round(X,38,210,125,'#967d5c',6);round(X+6,44,198,113,grad(44,113,'#a1d1d4','#d7e3ba'),2);
   cc.save();cc.beginPath();cc.rect(X+7,44,196,112);cc.clip();for(let i=0;i<5;i++)tree(X+12+i*44,162,.58+(i%3)*.12);cc.restore();
   line(X+105,45,X+105,156,'#f0e0b8',5);line(X+7,98,X+203,98,'#f0e0b8',5);round(X-4,158,218,10,wood,2);
  }
  round(0,182,900,19,trim,0);line(0,183,900,183,'#e9d6ad',2);
  round(0,201,900,299,grad(201,299,'#d4b991','#a68a6b'),0);woodLines(0,201,900,299);
  for(let j=0;j<9;j++){const y=204+j*34;line(0,y,900,y,'#8c73504f',1.3);line(0,y+2,900,y+2,'#f5e0b067',1);for(let i=0;i<7;i++){const x=(i*148+j%2*74)-30;line(x,y,x-20,y+34,'#876f5448',1)}}
  poly([[45,168],[246,168],[525,470],[291,470]],'#fff5d62a');
  // Display shelf and earned memories. Only legitimate completion records
  // can make the ornament available; no time or number-of-replay incentive.
  shade(450,162,155,10);round(308,35,284,125,grad(35,125,'#bd9b72','#7e654b'),5);round(315,42,270,111,grad(42,111,'#f0e5c6','#d4c49c'),4);line(319,45,580,45,'#fff5d0',2);
  textAt('CREW MEMORIES',450,61,13,'#776447');
  line(327,115,573,115,'#876d4c',7);line(327,112,573,112,'#e6cda0',2);for(let j=0;j<6;j++){round(323+j*44,93,34,14,'#a7a58a33',3);line(326+j*44,103,354+j*44,103,'#b9a9857c',1)}
  selectedDecor().forEach((d,i)=>ornament(d.i,340+i*44,110));
  const count=earnedDecor().length;textAt(count?count+' world keepsakes earned':'A place for your memories',450,142,12);
  shelf(32,91,116);shelf(751,91,116);
 for(const X of [265,635]){shade(X,211,32,7);round(X-17,187,34,24,grad(187,24,'#d1a777','#98765b'),5);ellipse(X,187,18,4,'#765d47');for(let j=0;j<5;j++){cc.save();cc.translate(X,188);cc.rotate((j-2)*.46);line(0,0,0,-42,'#648360',2);ellipse(0,-35,8,18,['#8caa76','#679271','#9bb184'][j%3]);cc.restore()}}
 for(const X of [153,747]){line(X,20,X,34,'#8d785a',2);ellipse(X,36,25,8,'#a99b77');ellipse(X,39,19,4,'#fff3c9')}
 for(const X of [185,715]){round(X-36,176,72,20,grad(176,20,'#cbab85','#8e765d'),4);round(X-32,170,64,10,grad(170,10,'#c9d7bd','#98b39b'),5);line(X-25,174,X+25,174,'#e9ead5',1)}
  aq23ClubBG.clearRect(0,0,cv.width,cv.height);aq23ClubBG.drawImage(cv,0,0);aq23BackdropKey=cacheKey;}
 const mode=visit.activity?.id;
  if(!mode||mode==='build'){
   shade(445,236,100,14);round(374,205,12,35,trim,3);round(504,205,12,35,trim,3);round(355,198,180,14,grad(198,14,'#d4b28a',wood),3);woodLines(357,201,176,9);line(360,200,530,200,'#f9e7b8',2);round(384,213,122,5,trim,2);
   if(mode==='build'){for(let i=0;i<visit.step;i++){if(i===0)round(403,188,84,10,'#9bbd9e',2);if(i===1){round(410,159,12,29,'#c7a675',2);round(469,159,12,29,'#c7a675',2)}if(i===2)poly([[394,158],[445,131],[496,158]],'#b27d74')}}
   else{round(407,177,76,19,'#e6d4a7',3);line(418,184,468,184,'#73938a',2);textAt('WORKBENCH',445,192,10)}
  }
  if(mode==='delivery'){shelf(126,130,94);shelf(398,130,94);shelf(660,130,94);for(let i=0;i<3;i++){const [x,y]=shelfSpots[i];round(x-28,y-15,56,20,['#a6c2d0','#a5c39e','#e0bd6f'][i],3);if(i<visit.step)crate(x,y-22,['#83a8bd','#8eb28a','#d4b268'][i],'')}}
  if(mode==='trail'){for(let i=0;i<3;i++){let [x,y]=leafSpots[i];if(i>=visit.step){ellipse(x,y+3,30,7,'#9aab6b88');leaf(x,y,['#a7b768','#7caa86','#c4a363'][i])}}}
  if(mode==='sport'){
   round(345,407,200,4,'#e9e1b9',2);textAt('KICK LINE',445,435,10);
   for(let i=0;i<3;i++){const [x,y]=sportsSpots[i];shade(x,y+4,33,8);round(x-35,y-35,70,38,'#6a8f87',5);round(x-29,y-30,58,29,i<visit.step?'#9dc7a5':'#eee6c7',3);textAt(i<visit.step?'✓':String(i+1),x,y-10,21)}
   if(!visit.carry&&!visit.ballFlight&&visit.step<3){const [x,y]=sourceSpots[1];ellipse(x,y+2,18,6,'#394d4427');ellipse(x,y-10,15,15,'#f4ebd4');ellipse(x,y-10,7,7,'#8eab9f')}
  }
  if(mode==='coop'){line(630,166,630,242,trim,6);line(760,166,760,242,trim,6);line(630,169,760,169,'#a38655',3);for(let i=0;i<visit.step;i++)poly([[637+i*40,169],[671+i*40,169],[654+i*40,195]],['#c78b96','#e4c475','#9dbba5'][i])}
  if(['build','delivery','coop'].includes(mode))for(let i=visit.step;i<3;i++){
   if(i===visit.step&&visit.carry)continue;const [x,y]=sourceSpots[i];if(mode==='delivery')crate(x,y-6,['#83a8bd','#8eb28a','#d4b268'][i],'');else{shade(x,y,26,6);round(x-25,y-20,50,17,['#e4c8a3','#a5c0a6','#cfa4a4'][i],3);line(x-20,y-17,x+20,y-17,'#fff4d6',2)}
   textAt(visit.activity.items[i],x,y+17,11)
  }
  // Warm, low-profile rug. It is floor art, not an invisible obstacle.
  if(!mode){ellipse(448,383,180,72,'#6d5c4429');ellipse(448,380,176,70,'#c5ad87');ellipse(448,380,164,62,'#e2d4ae');ellipse(448,380,148,53,'#9bb8a4');ellipse(448,380,138,46,'#d9d5b2');cc.save();cc.beginPath();cc.ellipse(448,380,138,46,0,0,2*Math.PI);cc.clip();cc.fillStyle=grain;cc.fillRect(307,332,282,96);for(let j=0;j<18;j++)line(315,337+j*5,585,337+j*5,'#798d6b23',.9);cc.restore();for(let j=0;j<16;j++){const a=j/16*Math.PI*2;ellipse(448+Math.cos(a)*155,380+Math.sin(a)*57,4,2,'#547e7355')}}
  const friendY=mode==='coop'?241:visit.friendY;
  const moving=!!visit.destination||visit.keyboardMoving;
  const heroPose=moving?[1,2,3,2][Math.floor(visit.stride/21)%4]:visit.carry?7:0;
  const fX=mode==='coop'?695:visit.friendX;
  const actors=[{who:visit.friend,x:fX,y:friendY,h:103,pose:visit.friendMoving?[1,2,3,2][Math.floor(visit.friendStride/21)%4]:0,face:visit.friendFace},{who:visit.hero,x:visit.x,y:visit.y,h:114,pose:heroPose,face:visit.face}].sort((a,b)=>a.y-b.y);
  for(const p of actors)avatar(p.who,p.x,p.y,p.h,p.pose,p.face);
  if(visit.carry){const X=visit.x+visit.face*25,Y=visit.y-42;if(mode==='sport'){ellipse(X,Y,13,13,'#eee6cb');ellipse(X-3,Y-4,6,5,'#8fa89a')}else if(mode==='delivery')crate(X,Y+10,['#83a8bd','#8eb28a','#d4b268'][visit.step],'');else if(mode==='build'){if(visit.step===1)poly([[X-15,Y+8],[X,Y-15],[X+15,Y+8]],'#b3c7ab');else if(visit.step===2)poly([[X-19,Y+7],[X,Y-13],[X+19,Y+7]],'#b27d74');else{round(X-18,Y-6,36,12,'#a6c2a1',3);line(X-15,Y-4,X+15,Y-4,'#e5edd1',1)}}else{round(X-16,Y-10,32,18,['#c78b96','#e4c475','#9dbba5'][visit.step],4);line(X-12,Y-5,X+12,Y-5,'#fff2c9',1)}}
  if(visit.ballFlight){const f=visit.ballFlight,u=preferences.reducedMotion?1:Math.min(1,(now-f.start)/620),x=f.x+(f.tx-f.x)*u,y=f.y+(f.ty-f.y)*u-Math.sin(Math.PI*u)*43;ellipse(x,y-8,11,11,'#f8eed4');if(u>=1)visit.ballFlight=null}
  const t=currentTarget();
  if(t?.kind==='kick'){cc.strokeStyle='#315f5570';cc.setLineDash([7,7]);line(t.x,t.y,t.aimX,t.aimY,'#315f5590',2);cc.setLineDash([]);ellipse(t.aimX,t.aimY-38,8,8,'#f3d583');}
  if(t){cc.strokeStyle='#f7e8a3';cc.lineWidth=4;cc.beginPath();cc.ellipse(t.x,t.y+2,32,13,0,0,Math.PI*2);cc.stroke();cc.strokeStyle='#3f7768';cc.lineWidth=1.5;cc.stroke();poly([[t.x,t.y-58],[t.x-9,t.y-72],[t.x+9,t.y-72]],'#3f7768');textAt(t.name,t.x,t.y-80,12)}
  else if(!mode){textAt(visit.friend[0].toUpperCase()+visit.friend.slice(1),fX,friendY+14,12)}
  if(!mode&&saved.projects.some(k=>activities.some(a=>a.id===k&&canPlay(a)))){round(157,47,98,21,'#e5d3a9',3);textAt('Workshop memories',206,61,10)}
 }
 function tick(now){
  if(!club.open||!visit)return;
  const dt=Math.min(.06,Math.max(0,(now-clubLast)/1000));clubLast=now;
  let dx=(clubKeys.has('ArrowRight')||clubKeys.has('KeyD')?1:0)-(clubKeys.has('ArrowLeft')||clubKeys.has('KeyA')?1:0),dy=(clubKeys.has('ArrowDown')||clubKeys.has('KeyS')?1:0)-(clubKeys.has('ArrowUp')||clubKeys.has('KeyW')?1:0);
  visit.keyboardMoving=!!(dx||dy);
  if(dx||dy){visit.destination=null;visit.pending=false;const n=Math.hypot(dx,dy);visit.x=Math.max(52,Math.min(848,visit.x+dx/n*260*dt));visit.y=Math.max(248,Math.min(468,visit.y+dy/n*260*dt));if(dx)visit.face=Math.sign(dx);visit.stride+=dt*260}
  else if(visit.destination){const d=visit.destination,x=d.x-visit.x,y=d.y-visit.y,n=Math.hypot(x,y),step=Math.min(n,300*dt);if(n>0){visit.x+=x/n*step;visit.y+=y/n*step;visit.stride+=step;if(Math.abs(x)>1)visit.face=Math.sign(x)}if(n<=step+.01){visit.destination=null;if(visit.pending){visit.pending=false;perform()}}}
  // Friendly visitor has independent destinations and an idle dwell.
  if(!preferences.reducedMotion&&!visit.activity&&!visit.chat){
   const route=[[705,300],[630,330],[710,380],[780,310]];
   const dest=route[visit.friendStop%route.length],dx=dest[0]-visit.friendX,dy=dest[1]-visit.friendY,n=Math.hypot(dx,dy);
   if(n>4){const step=Math.min(n,58*dt);visit.friendX+=dx/n*step;visit.friendY+=dy/n*step;visit.friendFace=dx<0?-1:1;visit.friendStride+=step;visit.friendMoving=true}
   else{visit.friendMoving=false;visit.friendDwell-=dt;if(visit.friendDwell<=0){visit.friendStop++;visit.friendDwell=3.6}}
  }else visit.friendMoving=false;
  drawClub(now);
  clubFrame=requestAnimationFrame(tick);
 }
 function openClub(fromRoom=false,project=null){
  if(club.open||isEmergency()&&fromRoom)return;
  if(!fromRoom&&gameMode!=='map')return;
  clubFromRoom=fromRoom;clubCaller=document.activeElement;clearInputs();roomKeys.clear();
  const hero=typeof progress.selected==='string'&&art[progress.selected+'_00']?progress.selected:art[selectedCharacter+'_00']?selectedCharacter:'ethan';
  const friend=['maya','leo','ari','ethan'].find(n=>n!==hero);
  visit={hero,friend,x:390,y:398,face:1,stride:0,decorCursor:0,activity:null,step:0,carry:null,destination:null,pending:false,friendX:705,friendY:300,friendStop:0,friendDwell:3.6,friendFace:-1,friendMoving:false,friendStride:0};
  select.replaceChildren();
  for(const a of activities){const b=button(a.name,()=>setActivity(a));b.dataset.activity=a.id;b.disabled=!canPlay(a);b.title=b.disabled?'Complete '+a.min+' adventures to unlock':a.description;b.setAttribute('aria-pressed','false');select.append(b)}
  club.querySelector('#aq22-club-close').textContent=fromRoom?'Return to room':'Back to map';
  club.showModal();if(project&&canPlay(project))setActivity(project);else showTargets();
  clubLast=performance.now();clubFrame=requestAnimationFrame(tick);cv.focus({preventScroll:true});
 }
 function closeClub(){if(club.open)club.close()}
 club.querySelector('#aq22-club-close').onclick=closeClub;
 club.addEventListener('close',()=>{cancelAnimationFrame(clubFrame);if(aq23ClubBackdrop){aq23ClubBackdrop.width=0;aq23ClubBackdrop.height=0;}aq23ClubBackdrop=null;aq23ClubBG=null;aq23BackdropKey='';visit=null;clubKeys.clear();clubPointer=null;clearInputs();if(clubCaller?.isConnected)clubCaller.focus({preventScroll:true})});
 club.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyA','KeyS','KeyD','KeyE'].includes(e.code)&&e.target===cv){e.preventDefault();e.stopPropagation();if(e.code==='KeyE'){if(!e.repeat)perform();return}clubKeys.add(e.code)}});
 club.addEventListener('keyup',e=>clubKeys.delete(e.code));
 const cancelClubInput=()=>{clubKeys.clear();clubPointer=null;if(visit){visit.destination=null;visit.pending=false;visit.keyboardMoving=false}};
 window.addEventListener('blur',cancelClubInput);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelClubInput()});
 cv.addEventListener('blur',()=>{clubKeys.clear();if(visit)visit.keyboardMoving=false});
 cv.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||clubPointer||!visit)return;clubPointer={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch{}});
 for(const ev of ['pointercancel','lostpointercapture'])cv.addEventListener(ev,e=>{if(clubPointer?.id===e.pointerId)clubPointer=null});
 cv.addEventListener('pointerup',e=>{const press=clubPointer;if(press?.id!==e.pointerId)return;clubPointer=null;if(!visit||!club.open)return;
  const b=cv.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom||Math.hypot(e.clientX-press.x,e.clientY-press.y)>18)return;
  const x=(e.clientX-b.left)*900/b.width,y=(e.clientY-b.top)*500/b.height,t=currentTarget();if(t?.kind==='kick'&&y<270){
   const aim=sportsSpots.findIndex(([X,Y])=>Math.hypot(x-X,y-Y)<65);
   if(aim===visit.step){walkTo(t.x,t.y,true)}
   else if(aim>=0){detail.textContent='Try the '+t.aim+'. No rush.'}
   else walkTo(x,y,false);
  }else if(t&&Math.hypot(x-t.x,y-t.y)<45)walkTo(t.x,t.y,true);else walkTo(x,y,false);cv.focus({preventScroll:true})});
 const mapButton=button('Clubhouse',()=>openClub());mapButton.id='aq22-club-open';
 function installMap(){const a=$('#map .map-actions');if(a&&!a.contains(mapButton))a.prepend(mapButton)}
 const map22=renderMap;renderMap=function(...args){const v=map22(...args);installMap();return v};installMap();
 const bonus=button('Bonus activity',()=>{if(!room||isEmergency())return;const a=activities[[0,0,1,1,3,0,4,1,2,4,3,4][idx()]];openClub(true,canPlay(a)?a:activities[0])});bonus.id='aq22-bonus';bonus.hidden=true;$('#aq-room .aq-room-head').append(bonus);
 const bonusHud=roomHUD;roomHUD=function(){bonusHud();if(!room){bonus.hidden=true;return}const n=graphFor(room)?.nodes[room.trace?.graph?.node];bonus.hidden=isEmergency()||!(n?.complete||!graphFor(room)&&room.step===room.plan.steps.length)};
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE22_LIFE_QA={
  arcs:()=>arcs.map(a=>({title:a[0],chapters:a[1].length})),target:()=>guidance.target,
  guideVisible:()=>!marker.hidden,club:()=>visit&&({activity:visit.activity?.id||null,step:visit.step,carry:visit.carry,x:visit.x,y:visit.y,target:currentTarget()}),
  earned:()=>earnedDecor().map(a=>a.i),decor:()=>selectedDecor().map(a=>a.i),projects:()=>saved.projects.slice(),finish:()=>saved.finish,
  probeMusic:()=>tone(60,.16,.009,'sine',0,'music'),cache:()=>({builds:aq23CacheBuilds,hits:aq23CacheHits,allocated:!!aq23ClubBackdrop,bytes:aq23ClubBackdrop?aq23ClubBackdrop.width*aq23ClubBackdrop.height*4:0}),music:()=>scores.map(a=>a.join(',')),emergencyBonus:()=>bonus.hidden
 };
}
