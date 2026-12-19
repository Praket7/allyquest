/* Stage 23 production pass: local backup, independent sound controls,
   concise objectives, optional outdoor exploration, accessible input.
   No medical decision or campaign gate is modified. */
const aq23Version=1, aq23BackupKey='allyquest.progress.recovery.v1';
const aq23ClubKey='allyquest.clubhouse.22.v1';
const aq23Clamp=(v,f=100)=>Number.isFinite(v)?Math.max(0,Math.min(100,Math.round(v))):f;
preferences.musicVolume=aq23Clamp(preferences.musicVolume);
preferences.effectsVolume=aq23Clamp(preferences.effectsVolume);
const aq23CSS=document.createElement('style');
aq23CSS.textContent=[
 '#aq23-save{width:min(92vw,560px);max-height:90dvh;overflow:auto;border:2px solid #c9b78f;border-radius:14px;background:#fbf4e3;color:#294e4c;padding:18px;font:600 15px/1.4 system-ui;box-sizing:border-box}',
 '#aq23-save .save-head{position:sticky;top:0;z-index:3;background:#fbf4e3;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 0 7px}#aq23-save .save-head h2{margin:0}#aq23-save .save-head button{flex:0 0 44px;padding:5px}#aq23-save details{font-size:13px;color:#4b6b5d;margin:9px 0}#aq23-save summary{cursor:pointer;min-height:34px;padding-top:8px}#aq23-save #aq23-file{display:block;margin:6px 0}#aq23-save #aq23-file::file-selector-button{min-height:44px;border:1px solid #9eaf9e;border-radius:7px;background:#f4e7c7;color:#2b554e;font:700 13px system-ui;padding:7px 9px}',
 '#overlay .panel.aq23-settings{background:#f6edda!important;color:#284f4d!important;border:1px solid #cbb994!important;box-shadow:0 18px 70px #132b3466!important}#overlay .panel.aq23-settings:before,#overlay .panel.aq23-settings:after{display:none!important}#overlay .aq23-settings h2,#overlay .aq23-settings .panel-kicker{color:#315b50!important}#overlay .aq23-settings p,#overlay .aq23-settings .setting span,#overlay .aq23-settings .setting small{color:#3a5b54!important}#overlay .aq23-settings .setting{background:#fbf6e8!important;border:1px solid #b5c3b1!important;box-shadow:none!important;border-radius:8px!important}#overlay .aq23-settings .pill-button{background:#356f61!important;border:1px solid #2b6154!important;box-shadow:none!important;color:#fff6dd!important;text-shadow:none!important;font-size:15px!important;min-height:44px}#overlay .aq23-settings .pill-button.secondary{background:#f1e2bc!important;border:1px solid #bba67b!important;color:#31594e!important}#overlay .aq23-settings input[type=checkbox]{accent-color:#367368}',
 '#aq23-chapter-settings{position:fixed;top:3.1%;right:2.05%;z-index:30;width:49px;height:49px;border-radius:50%;background:#382b2b9c;color:#fff2d2;border:1px solid #ffeac7;font:700 23px system-ui;cursor:pointer}#aq23-chapter-settings:focus-visible{outline:3px solid #fff2c7;outline-offset:3px}',
 '#aq23-save::backdrop{background:#183737a8}#aq23-save h2{margin:0 0 8px;font:800 25px/1.15 system-ui}#aq23-save p{margin:8px 0}#aq23-save textarea{display:block;width:100%;height:95px;box-sizing:border-box;background:#fffdf4;border:1px solid #a3b4a5;border-radius:7px;color:#294e4c;font:12px monospace;padding:8px;resize:vertical}',
 '#aq23-save button,#aq23-save input[type=file]{min-height:44px;font:700 14px system-ui;max-width:100%;color:#294e4c}#aq23-save button{background:#f8eed5;border:1px solid #93a99a;border-radius:8px;padding:7px 12px;cursor:pointer}#aq23-save button:focus-visible,#aq23-save textarea:focus-visible,.aq23-volume input:focus-visible,#aq23-trail-button:focus-visible{outline:3px solid #286e61;outline-offset:3px}#aq23-save .save-actions{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}#aq23-save #aq23-import{background:#396e61;color:#fff9e8}',
 '.aq23-volume{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(95px,1fr) 36px;gap:7px;align-items:center}.aq23-volume input{width:100%;min-height:44px;accent-color:#376d5f}.aq23-volume output{font-size:12px}.aq23-save-open{min-height:44px!important}',
 '#aq23-trail-button{position:fixed;z-index:21;right:12px;bottom:105px;min-height:44px;max-width:160px;padding:7px 12px;background:#fbefcf;color:#2d574f;border:2px solid #b09e75;border-radius:10px;font:750 13px/1.2 system-ui;box-shadow:0 3px 8px #2b40304d;cursor:pointer}',
 '#aq23-trail-button[hidden],#aq23-trail-note[hidden]{display:none!important}#aq23-trail-note{position:fixed;z-index:20;bottom:165px;right:12px;max-width:min(205px,45vw);padding:7px 10px;border-radius:8px;color:#fff5dc;background:#294f4be8;font:700 13px/1.25 system-ui;pointer-events:none}',
 '@media(max-width:600px){#aq23-trail-button{bottom:148px;right:9px;max-width:120px;font-size:12px}#aq23-trail-note{bottom:200px;right:9px;font-size:11px;max-width:140px}#aq23-save{padding:12px}.aq23-volume{grid-template-columns:minmax(0,1fr) minmax(85px,1fr) 31px}}',
 '@media(max-height:450px) and (orientation:landscape){#aq23-trail-button{bottom:85px}#aq23-trail-note{bottom:136px}}'
].join('\n');document.head.append(aq23CSS);
const aq23Obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function aq23Records(value){
 if(!aq23Obj(value))throw Error('This backup has no valid progress.');
 const out={};
 for(const l of LEVELS){
  const v=value[l.id];if(v===undefined)continue;
  if(!aq23Obj(v)||v.complete!==true)continue;
  const n={complete:true,stars:Number.isInteger(v.stars)&&v.stars>=0&&v.stars<=5?v.stars:0};
  for(const k of ['plays','attempts'])if(Number.isSafeInteger(v[k])&&v[k]>=0)n[k]=v[k];
  if(Number.isFinite(v.bestTime)&&v.bestTime>=0)n.bestTime=v.bestTime;
  if(Array.isArray(v.badges))n.badges=[...new Set(v.badges.filter(x=>typeof x==='string'&&x.length<=80))].slice(0,20);
  out[l.id]=n;
 }
 return out;
}
function aq23Prefix(records){let i=0;while(i<LEVELS.length&&records[LEVELS[i].id]?.complete===true)i++;return i}
function aq23Merge(a,b){
 const out={...a};
 for(const [id,v] of Object.entries(b)){const old=out[id];if(!old){out[id]=v;continue}
  const n={...old,...v,complete:true,stars:Math.max(old.stars||0,v.stars||0),plays:Math.max(old.plays||0,v.plays||0),badges:[...new Set([...(old.badges||[]),...(v.badges||[])])].slice(0,20)};
  const times=[old.bestTime,v.bestTime].filter(Number.isFinite);if(times.length)n.bestTime=Math.min(...times);out[id]=n;
 }
 return out;
}
function aq23Read(k,f){try{const v=JSON.parse(localStorage.getItem(k)||'null');return aq23Obj(v)?v:f}catch{return f}}
function aq23Snapshot(){
 return {app:'AllyQuest',version:aq23Version,progress:{...progress,completed:aq23Records(progress.completed)},
  preferences:{mute:!!preferences.mute,reducedMotion:!!preferences.reducedMotion,largeControls:!!preferences.largeControls,touchButtons:!!preferences.touchButtons,directions:preferences.directions!==false,musicVolume:preferences.musicVolume,effectsVolume:preferences.effectsVolume},
  clubhouse:aq23Read(aq23ClubKey,{finish:0,placed:[],projects:[]}),fieldNotes:festival.rooms};
}
function aq23Validate(raw){
 if(typeof raw!=='string'||raw.length>524288)throw Error('Choose an Ally Quest backup smaller than 512 KB.');
 let b;try{b=JSON.parse(raw)}catch{throw Error('That is not a readable backup.')}
 if(!aq23Obj(b)||b.app!=='AllyQuest'||b.version!==aq23Version||!aq23Obj(b.progress))throw Error('This is not an Ally Quest backup.');
 const records=aq23Records(b.progress.completed);
 // A local backup is not a signed achievement record. Reject gaps rather
 // than trust a claimed unlock count, and never remove existing progress.
 if(Object.keys(records).length!==aq23Prefix(records))throw Error('The backup is missing earlier adventures.');
 const p=aq23Obj(b.preferences)?b.preferences:{},c=aq23Obj(b.clubhouse)?b.clubhouse:{},notes=aq23Obj(b.fieldNotes)?b.fieldNotes:{};
 return {records,p,c,notes,selected:b.progress.selected};
}
function aq23Apply(raw){
 const {records,p,c,notes,selected}=aq23Validate(raw);
 const existing=aq23Records(progress.completed),merged=aq23Merge(existing,records),prefix=aq23Prefix(merged);
 // Restore only from map/home so an active quest cannot be replaced.
 if(!['home','map'].includes(gameMode))throw Error('Return to the map before restoring a backup.');
 progress.completed={...progress.completed,...merged};
 progress.unlocked=Math.min(LEVELS.length,prefix+1);progress.totalStars=starsTotal();
 if(typeof selected==='string'&&art[selected+'_00']&&(!progress.selected||progress.selected===selected))progress.selected=selected;
 for(const k of ['mute','reducedMotion','largeControls','touchButtons','directions'])if(typeof p[k]==='boolean')preferences[k]=p[k];
 for(const k of ['musicVolume','effectsVolume'])if(Number.isFinite(p[k]))preferences[k]=aq23Clamp(p[k]);
 const old=aq23Read(aq23ClubKey,{finish:0,placed:[],projects:[]});
 const unique=(xs)=>[...new Set(xs)];
 const placements=unique([...(Array.isArray(old.placed)?old.placed:[]),...(Array.isArray(c.placed)?c.placed:[])]).filter(i=>Number.isInteger(i)&&i>=0&&i<Math.floor(prefix/25)).slice(-6);
 const projects=unique([...(Array.isArray(old.projects)?old.projects:[]),...(Array.isArray(c.projects)?c.projects:[])]).filter(k=>['build','delivery','trail','sport','coop'].indexOf(k)>=0&&['build','delivery','trail','sport','coop'].indexOf(k)<=prefix);
 const club={finish:Number.isInteger(c.finish)&&c.finish>=0&&c.finish<3?c.finish:Number.isInteger(old.finish)&&old.finish>=0&&old.finish<3?old.finish:0,placed:placements,projects};
 // Field notes are non-gating; only known completed room records are imported.
 const knownRooms=new Set(Object.keys(compiledPack.rooms));
 for(const [id,n] of Object.entries(notes))if(knownRooms.has(id)&&aq23Obj(n)&&n.completed===true&&!festival.rooms[id]?.completed){festival.rooms[id]={completed:true,independent:n.independent===true,peer:n.peer===true,corrections:Number.isSafeInteger(n.corrections)&&n.corrections>=0?n.corrections:0}}
 saveFestival();
 persist();persistPrefs();
 try{localStorage.setItem(aq23ClubKey,JSON.stringify(club));document.dispatchEvent(new CustomEvent('aq23-club-restore',{detail:club}))}catch{aq22SaveFailed=true}
 $('#sound-button').textContent=preferences.mute?'♪̸':'♫';$('#touch-controls').classList.toggle('large',preferences.largeControls);
 updateHomeCounter();if(gameMode==='map')renderMap();
 return {prefix,saved:!aq22SaveFailed};
}
const aq23Save=document.createElement('dialog');aq23Save.id='aq23-save';aq23Save.setAttribute('aria-labelledby','aq23-save-title');
aq23Save.innerHTML='<div class="save-head"><h2 id="aq23-save-title">Save your game</h2><button id="aq23-close" aria-label="Close backup settings">✕</button></div><p>Keep a copy of your adventures and clubhouse.</p><div class="save-actions"><button id="aq23-export">Download backup</button></div><p><strong>Restore from a file</strong></p><p>Your current adventures stay.</p><label for="aq23-file">Choose an Ally Quest backup</label><input id="aq23-file" type="file" accept=".json,application/json"><div class="save-actions"><button id="aq23-import">Restore backup</button></div><p id="aq23-save-status" role="status"></p><details id="aq23-advanced"><summary>Copy or paste backup text</summary><label for="aq23-backup-text">Backup text</label><textarea id="aq23-backup-text" spellcheck="false" autocomplete="off"></textarea><button id="aq23-copy">Copy backup text</button></details>';
document.body.append(aq23Save);
const aq23Text=aq23Save.querySelector('textarea'),aq23Status=$('#aq23-save-status');
let aq23Caller=null;
function aq23Open(){aq23Caller=document.activeElement;aq23Text.value=JSON.stringify(aq23Snapshot());$('#aq23-advanced').open=false;aq23Status.textContent=['home','map'].includes(gameMode)?'':'Return to the map to restore a backup.';$('#aq23-file').value='';$('#aq23-import').disabled=!['home','map'].includes(gameMode);aq23Save.showModal();$('#aq23-export').focus()}
$('#aq23-close').onclick=()=>aq23Save.close();
aq23Save.addEventListener('close',()=>{if(aq23Caller?.isConnected)aq23Caller.focus({preventScroll:true})});
$('#aq23-export').onclick=()=>{const blob=new Blob([JSON.stringify(aq23Snapshot(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='AllyQuest-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);aq23Status.textContent='Backup created. Keep the file somewhere safe.'};
$('#aq23-copy').onclick=async()=>{aq23Text.value=JSON.stringify(aq23Snapshot());aq23Text.focus();aq23Text.select();try{await navigator.clipboard.writeText(aq23Text.value);aq23Status.textContent='Backup copied.'}catch{aq23Status.textContent='Backup selected. Use your device’s Copy command.'}};
$('#aq23-file').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>524288){aq23Status.textContent='That file is too large.';return}try{aq23Text.value=await f.text();aq23Status.textContent='File ready. Select Restore backup.'}catch{aq23Status.textContent='Could not read that file.'}};
$('#aq23-import').onclick=()=>{try{const r=aq23Apply(aq23Text.value);aq23Status.textContent=r.prefix+' adventures restored. '+(r.saved?'Progress saved.':'Browser storage unavailable; keep your backup.')}catch(e){aq23Status.textContent=e.message}};
const aq23Settings=showSettings;
showSettings=function(...args){
 aq23Settings(...args);const panel=$('#overlay .panel'),grid=panel?.querySelector('.settings-grid');if(!grid||grid.querySelector('.aq23-volume'))return;
 panel.querySelector('.aq20-save')?.remove();panel.classList.add('aq23-settings');
 const h=panel.querySelector('h2');if(h)h.textContent='Settings';const intro=panel.querySelector('p');if(intro)intro.textContent='Make the game work for you.';const kicker=panel.querySelector('.panel-kicker');if(kicker)kicker.textContent='ALLY QUEST';
 const close=panel.querySelector('[data-close]');if(close)close.textContent='Back';const map=panel.querySelector('[data-map]');if(map)map.textContent='Level map';
 const mute=grid.querySelector('[data-pref=mute]')?.closest('label');if(mute){const span=mute.querySelector('span');if(span)span.textContent='Sound on'}
 for(const [key,title] of [['musicVolume','Music'],['effectsVolume','Sound effects']]){
  const label=el('label','setting aq23-volume'),name=el('span','',title),input=document.createElement('input'),out=el('output','',preferences[key]+'%');
  input.type='range';input.min='0';input.max='100';input.step='5';input.value=String(preferences[key]);input.id='aq23-'+key;input.setAttribute('aria-label',title+' volume');out.htmlFor=input.id;
  input.oninput=()=>{preferences[key]=aq23Clamp(Number(input.value));out.textContent=preferences[key]+'%';persistPrefs()};label.append(name,input,out);grid.append(label);
 }
 const backup=el('button','pill-button secondary aq23-save-open','Back up / restore');backup.id='aq23-save-open';backup.type='button';backup.onclick=aq23Open;panel.querySelector('.panel-buttons')?.before(backup);
};
// The chapter book intentionally hides the overview toolbar. A native
// settings button makes recovery accessible there too.
const aq23RenderMap=renderMap;
renderMap=function(...args){const v=aq23RenderMap(...args);const screen=$('#map .aqj-adventure');if(screen&&!screen.querySelector('#aq23-chapter-settings')){const b=el('button','','⚙');b.id='aq23-chapter-settings';b.setAttribute('aria-label','Settings');b.onclick=()=>showSettings();screen.append(b)}return v};
const aq23Sound=sound;
sound=function(kind='pick'){if(preferences.mute||preferences.effectsVolume===0||document.hidden)return;return aq23Sound(kind)};
const aq23Foley=foley,aq23StationTone=stationTone;
foley=function(...args){if(preferences.mute||preferences.effectsVolume===0||document.hidden)return;return aq23Foley(...args)};
stationTone=function(...args){if(preferences.mute||preferences.effectsVolume===0||document.hidden)return;return aq23StationTone(...args)};
/* Shorten only reviewed ordinary-language phrases; never paraphrase ingredient
   strings, case choices or emergency instructions, and never drop a sentence. */
function aq23Plain(s){return String(s).replace(/\bthe responsible adult\b/gi,'the adult in charge').replace(/\bindividual plan\b/gi,'personal allergy plan').replace(/\bnon-food activity\b/gi,'activity without food').replace(/\bdesignated equipment rack\b/gi,'marked equipment rack').replace(/\badult-issued unused kit\b/gi,'unused kit from the adult').replace(/\bprior to\b/gi,'before').replace(/\bin order to\b/gi,'to').replace(/\bverify the label\b/gi,'check the label').replace(/\bcommunicate your needs\b/gi,'say what you need').replace(/\bparticipate in\b/gi,'join').replace(/\badditional information\b/gi,'more information')}
const aq23Comic=renderComic;
renderComic=function(){aq23Comic();if(!dialog||compiledPack.rooms[world?.id]?.education?.emergency||dialog.state!=='lines')return;const text=$('#comic-text');if(text)text.textContent=aq23Plain(text.textContent)};
const aq23HUD=roomHUD;
roomHUD=function(){aq23HUD();if(!room||compiledPack.rooms[room.task.id]?.education?.emergency)return;const goal=$('#aq-room-goal');if(goal)goal.textContent=aq23Plain(goal.textContent)};
/* Approved atlas only: carrying keeps the torso upright; grounded work moves
   into a small bend and returns to neutral. No independent or detached limbs.
   All existing object rendering and character collision remain authoritative. */
const aq23PriorRoomSprite=roomSprite;
function aq23RoomPose(pose,carry,remaining,reduced){
 if(pose===13&&carry)return 0;
 if(pose===13&&remaining>0&&!reduced)return remaining>.52||remaining<.10?0:4;
 return pose;
}
roomSprite=function(who,x,y,h,pose=0,face=1){
 const r=room;
 if(!r||who!==r.hero||!aq21Core.includes(who)||document.querySelector('dialog[open]'))return aq23PriorRoomSprite(who,x,y,h,pose,face);
 const p=aq23RoomPose(pose,!!r.carry,r.actionTime||0,preferences.reducedMotion);
 const im=art[who+'_'+String(p).padStart(2,'0')]||art[who+'_00'];
 if(!im?.complete||!im.naturalWidth)return aq23PriorRoomSprite(who,x,y,h,p,face);
 const active=!preferences.reducedMotion&&p===4&&pose===13&&!r.carry;
 const bend=active?Math.min(1,(r.actionTime||0)/.15,Math.max(0,(.60-r.actionTime)/.15)):0;
 const phase=(r.walk||0)/116*Math.PI*2,lift=!preferences.reducedMotion&&p>=1&&p<=3?Math.abs(Math.sin(phase))*2.1:0;
 rell(x,y+1,h*.18,6,'#14252a55');
 rx.save();rx.translate(x,y-lift);rx.scale(face,1);rx.rotate(bend*.025);rx.drawImage(im,-h/2,-h*247/256,h,h);rx.restore();
};
/* Optional outdoor surprises, only after the required educational task is
   done, using existing safe ground. Three mechanics: free collection,
   ordered trail and return-to-station delivery. No new stars or unlocks. */
const aq23TrailButton=el('button','','Explore');aq23TrailButton.id='aq23-trail-button';aq23TrailButton.hidden=true;document.body.append(aq23TrailButton);
const aq23TrailNote=el('div','','');aq23TrailNote.id='aq23-trail-note';aq23TrailNote.hidden=true;aq23TrailNote.setAttribute('role','status');document.body.append(aq23TrailNote);
let aq23Trail=null,aq23LastPaint=0;
function aq23Allowed(){return gameMode==='playing'&&loadedLevel>=25&&world&&player&&!training&&!paused&&!dialog&&!roomBusy&&!world.state.winning&&!compiledPack.rooms[world.id]?.education?.emergency&&world.tasks.every(t=>world.state.done.has(t.id))}
function aq23Spots(){
 const door=world.tasks.find(isDoor),lo=(door?.x||world.width*.45)+155,hi=world.finishX-135;
 if(hi-lo<240)return [];
 const pts=[lo,lo+(hi-lo)*.48,hi].map(x=>Math.round(x));
 return pts.filter(x=>!(world.gaps||[]).some(g=>x>g.x-65&&x<g.x+g.w+65));
}
function aq23Begin(){
 if(!aq23Allowed())return;
 const p=aq23Spots();if(p.length!==3)return;
 const mode=(loadedLevel%25)%3;
 aq23Trail={id:world.id,mode,points:p,found:new Set(),step:0,carrying:false,station:p[1]-85,done:false};
 aq23TrailButton.textContent='Stop exploring';aq23TrailNote.textContent=mode===0?'Find 3 keepsakes.':mode===1?'Visit signs 1, 2, 3.':'Carry each pennant to the stand.';
 $('#goal-text').textContent=aq23TrailNote.textContent;
 aq23TrailNote.hidden=true;
}
aq23TrailButton.onclick=()=>{if(aq23Trail&&!aq23Trail.done){aq23Trail=null;aq23TrailButton.textContent='Explore';aq23TrailNote.hidden=true;updateMission()}else aq23Begin();focusGame()};
function aq23TrailUpdate(){
 if(!aq23Trail||aq23Trail.id!==world?.id||aq23Trail.done||!aq23Allowed())return;
 const a=aq23Trail,near=x=>Math.abs(player.x-x)<32&&Math.abs(player.y-567)<60;
 if(a.mode===0){for(let i=0;i<3;i++)if(!a.found.has(i)&&near(a.points[i])){a.found.add(i);sound('pick')}}
 else if(a.mode===1){if(near(a.points[a.step])){a.found.add(a.step++);sound('pick')}}
 else{
  const src=a.points[a.step];if(!a.carrying&&near(src)){a.carrying=true;sound('pick')}
  if(a.carrying&&near(a.station)){a.carrying=false;a.found.add(a.step++);sound('click')}
 }
 a.done=a.found.size===3;
 const msg=a.done?'Nice work! Keep exploring or finish.':a.mode===2?(a.carrying?'Take the pennant to the stand.':'Find the next pennant.')+' '+a.found.size+'/3':(a.mode===1?'Follow the numbered signs. ':'Find the keepsakes. ')+a.found.size+'/3';
 if(aq23TrailNote.textContent!==msg){aq23TrailNote.textContent=msg;$('#goal-text').textContent=msg;$('#goal-progress').textContent=a.found.size+' / 3 discoveries'}
 if(a.done){aq23TrailButton.textContent='Explore again';sound('win')}
}
function aq23TrailGuidance(){
 const a=aq23Trail;if(!a||a.done||!aq23Allowed())return null;let x,name;
 if(a.mode===0){const candidates=a.points.filter((_,i)=>!a.found.has(i));x=candidates.sort((x,y)=>Math.abs(x-player.x)-Math.abs(y-player.x))[0];name='Keepsake'}else if(a.mode===2&&a.carrying){x=a.station;name='Pennant stand'}else{x=a.points[a.step];name=a.mode===1?'Sign '+(a.step+1):'Pennant'}
 if(!Number.isFinite(x))return null;const rect=c.getBoundingClientRect();return {key:'extra:'+a.id+':'+a.found.size+':'+x,id:'outdoor-discovery',name,x:rect.left+(x-cam)*scale,y:rect.top+(verticalPad+480)*scale,rect,near:Math.abs(x-player.x)<70,room:false};
}
function aq23TrailDraw(){
 const a=aq23Trail;if(!a||!aq23Allowed())return;
 ctx.save();ctx.setTransform(scale*dpr,0,0,scale*dpr,0,verticalPad*scale*dpr);
 for(let i=0;i<3;i++){const x=a.points[i]-cam;if(x<-70||x>cw+70)continue;const done=a.found.has(i),active=a.mode===0||i===a.step;
  ctx.save();ctx.translate(x,559);ctx.globalAlpha=done?.42:1;ctx.fillStyle='#294e4d55';ctx.beginPath();ctx.ellipse(0,3,23,5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#a88257';ctx.fillRect(-3,-35,6,35);ctx.fillStyle=done?'#8bae91':active?'#f4d28b':'#d8d6b4';ctx.strokeStyle='#6c8b70';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(-22,-57,44,30,6);ctx.fill();ctx.stroke();
  ctx.fillStyle='#315d53';ctx.font='800 18px system-ui';ctx.textAlign='center';ctx.fillText(done?'✓':a.mode===1?String(i+1):a.mode===2?'⚑':['✿','✦','❋'][i],0,-36);
  ctx.restore();
 }
 if(a.mode===2){const x=a.station-cam;ctx.fillStyle='#426b58';ctx.fillRect(x-25,465,50,7);ctx.fillStyle='#f8e8bc';ctx.fillRect(x-24,439,48,26);ctx.font='800 11px system-ui';ctx.textAlign='center';ctx.fillStyle='#31574c';ctx.fillText('STAND',x,456);if(a.carrying){ctx.fillStyle='#d6a065';ctx.fillRect(player.x-cam+14,player.y-92,17,13)}}
 ctx.restore();
}
const aq23Update=update;update=function(dt){aq23Update(dt);aq23TrailUpdate()};
const aq23WorldObjects=drawStarsAndTasks;drawStarsAndTasks=function(){aq23WorldObjects();aq23TrailDraw()};
const aq23Draw=draw;draw=function(t,dt){aq23Draw(t,dt);if(performance.now()-aq23LastPaint>120){aq23LastPaint=performance.now();const show=aq23Allowed()&&aq23Spots().length===3;aq23TrailButton.hidden=!show;aq23TrailNote.hidden=true}};
const aq23Start=startLevel;startLevel=function(...args){const old=world?.state,v=aq23Start(...args);if(world?.state!==old){aq23Trail=null;aq23TrailButton.textContent='Explore';aq23TrailNote.hidden=true;aq23TrailButton.hidden=true}return v};
const aq23Show=show;show=function(id){aq23TrailButton.hidden=true;aq23TrailNote.hidden=true;return aq23Show(id)};
if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE23_QA={backup:()=>aq23Snapshot(),validate:raw=>{try{return aq23Prefix(aq23Validate(raw).records)}catch{return -1}},audio:()=>[preferences.musicVolume,preferences.effectsVolume],trail:()=>aq23Trail&&({mode:aq23Trail.mode,points:aq23Trail.points,station:aq23Trail.station,found:aq23Trail.found.size,step:aq23Trail.step,carrying:aq23Trail.carrying,done:aq23Trail.done}),audioReady:async()=>{initAudio();if(sounds&&sounds.state==='suspended')await sounds.resume();return sounds?.state==='running'},probeEffects:()=>{sound('click');foley('complete');stationTone('bell')},pose:(p,c,t,m)=>aq23RoomPose(p,c,t,m),identity:()=>aq21Core.every(who=>Object.entries(aq21PoseMap).every(([a,b])=>art[who+'_'+String(a).padStart(2,'0')]===art[who+'_'+String(b).padStart(2,'0')]))};
