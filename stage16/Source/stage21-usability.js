/* Owner-reported Stage 21 bugs: stable identities, real door exit,
   truthful title state, first-adventure-only interactive tutorial. */
const aq21Core=['ethan','maya','leo','ari'];
const aq21PoseMap={8:0,9:0,10:0,11:1,12:3,13:4,14:4,15:7};
for(const who of aq21Core)for(const [dest,source] of Object.entries(aq21PoseMap)){
 const a=who+'_'+String(dest).padStart(2,'0'),b=who+'_'+String(source).padStart(2,'0');
 if(art[b]){art[a]=art[b];ASSET_URLS[a]=ASSET_URLS[b]}
}
function aq21Title(){
 const earned=progress.completed?.[LEVELS[0].id]?.complete===true&&progress.unlocked>1;
 const b=$('#home-play');if(!b)return;
 b.textContent=earned?'▶  Continue':'▶  Play';
 b.setAttribute('aria-label',earned?'Continue to the world map':'Play — open the world map');
 b.title='Open the world map';
}
const aq21Counter=updateHomeCounter;
updateHomeCounter=function(){aq21Counter();aq21Title()};
function aq21GuideAllowed(){
 return gameMode==='playing'&&loadedLevel===0&&!!world?.state&&!world.state.winning&&
  (!!training||(!tutorialSeen()&&world.state.done.size===0));
}
function aq21GuideState(){
 const b=$('#help-button');if(b){b.hidden=!aq21GuideAllowed();b.disabled=!aq21GuideAllowed();b.setAttribute('aria-label','First-adventure interactive guide')}
}
const aq21Tutorial=openTutorial;
openTutorial=function(){
 if(!aq21GuideAllowed())return;
 if(training){closeOverlay();paused=false;focusGame();return}
 aq21Tutorial();aq21GuideState();
};
const aq21Pause=showPause;
showPause=function(){aq21Pause();const b=$('[data-guide]');if(b&&!aq21GuideAllowed())b.remove()};
const aq21Start=startLevel;
startLevel=function(...args){const v=aq21Start(...args);aq21GuideState();return v};
const aq21Mark=markDone;
markDone=function(...args){const v=aq21Mark(...args);aq21GuideState();return v};
const aq21FinishGuide=finishTutorial;
finishTutorial=function(...args){const v=aq21FinishGuide(...args);aq21GuideState();return v};
const aq21Exit={id:'exit',wx:90,wz:35,label:'Exit door'};
function aq21KeyboardExit(){
 if(!room||roomBusy)return false;
 const emergency=compiledPack.rooms[room.task.id]?.education?.emergency;
 return Math.hypot(room.x-90,room.z-35)<=78&&!(emergency&&!graphFor(room)?.nodes[room.trace?.graph?.node]?.complete);
}
const aq21Nearest=roomNearest;
roomNearest=function(){if(aq21KeyboardExit())return aq21Exit;return aq21Nearest()};
const aq21Use=roomUse;
roomUse=function(o){if(room&&o?.id==='exit'){if(!roomBusy)leaveRoom();return}return aq21Use(o)};
const aq21HUD=roomHUD;
roomHUD=function(){
 aq21HUD();const r=room;if(!r)return;
 const g=graphFor(r),n=g?.nodes[r.trace.graph?.node],goal=$('#aq-room-goal'),meter=$('#aq-room-meter');
 const exit=$('#aq-room-exit'),action=$('#aq-room-action');
 if(n?.complete||(!g&&r.step===r.plan.steps.length)){
  goal.textContent='All done! Leave through the exit door.';
 }else if(g&&n){
  const emergency=compiledPack.rooms[r.task.id]?.education?.emergency;
  if(emergency){goal.textContent='Get adult help now. Press E or tap the adult.'}
  else if(r.carry&&r.graphCarry?.to){goal.textContent='Carry '+roomObject(r.carry)?.label+' to '+roomObject(r.graphCarry.to)?.label+'.'}
  else if(n.edges.length===1){
   const e=n.edges[0],name=roomObject(e.id)?.label||e.label;
   if(e.kind==='consult')goal.textContent='Talk to '+name+'.';
   else if(e.kind==='move')goal.textContent='Pick up '+name+'.';
   else if(e.kind==='gesture')goal.textContent=(r.task.id==='w05-01'||r.task.id==='w09-01')&&n===g.nodes['flagship-setup']?'Practice at '+name+'.':'Use '+name+' ('+Math.min(e.n,r.gesture||0)+'/'+e.n+').';
   else if(e.id==='label')goal.textContent='Inspect the ingredients.';
   else goal.textContent='Use '+name+'.';
  }
  meter.textContent=n.complete?'Complete':String(r.trace.graph.history.length)+' steps done';
 }
 exit.textContent='Leave room';
 if(aq21KeyboardExit())action.textContent='E · LEAVE';
 else if(r.carry)action.textContent='E · PLACE';
 const tip=$('#aq21-room-tip');
 if(tip)tip.textContent=aq21KeyboardExit()?'E at the door to leave · click highlighted objects to move':n?.complete?'Walk to the exit, then press E · or tap Leave room':'Click a highlighted object, or walk to it and press E.';
};
const aq21RoomFrame=roomFrame;
roomFrame=function(now,dt){
 aq21RoomFrame(now,dt);if(!room)return;
 const at=aq21KeyboardExit();
 if(at!==room.aq21ExitNear){room.aq21ExitNear=at;roomHUD()}
};
const aq21ExitDrawing=drawExit;
drawExit=function(theme){aq21ExitDrawing(theme);const x=sx(90,0),y=FLOOR-240;rrect(x-42,y,84,22,'#356453',4);spText('E · EXIT',x,y+15,12,'#fff4d8',80)};
$('#aq-room-exit').onclick=()=>leaveRoom();
const aq21RoomTip=document.createElement('div');aq21RoomTip.id='aq21-room-tip';aq21RoomTip.textContent='Click a highlighted object, or walk to it and press E.';
$('#aq-room-goal').insertAdjacentElement('afterend',aq21RoomTip);
const aq21Mission=updateMission;
updateMission=function(){
 aq21Mission();if(!world||!world.state)return;
 const t=world.tasks.find(x=>!world.state.done.has(x.id));
 if(!t){$('#goal-text').textContent='All tasks done! Follow the path to the finish.';return}
 const label=t.title||t.id;
 $('#goal-text').textContent=t.kind==='npc'?'Next: talk to '+(t.speaker||npcName(t))+'. Walk up and press E.':isDoor(t)?'Next: enter '+(ROOM_META[t.id]?.[0]||label)+'. Press E at the door.':'Next: '+label+'. Walk up and press E.';
};
const aq21Prompt=updatePrompt;
updatePrompt=function(){
 aq21Prompt();if(!world||!player||dialog||paused||gameMode!=='playing')return;
 if(nearTask&&!world.state.done.has(nearTask.id)&&nearTask.kind==='npc')$('#hud-prompt').textContent='E · Talk to '+(nearTask.speaker||npcName(nearTask));
};
const aq21Wrong=roomMessage;
roomMessage=function(message){
 if(message==='Walk closer to an object.'||message==='Move closer to the marked item.')message='Click the highlighted object, or walk closer and press E.';
 return aq21Wrong(message);
};
const aq21FixCSS=document.createElement('style');
aq21FixCSS.textContent='#help-button[hidden]{display:none!important}#aq21-room-tip{font:600 11px/1.25 system-ui;color:#305b58;padding-top:3px;overflow-wrap:anywhere}@media(max-width:500px){#aq21-room-tip{font-size:10px;line-height:1.1}}';
document.head.append(aq21FixCSS);
function finishBoot21(){
 aq21Title();aq21GuideState();
 const image=new Image();image.src=AQ_SCENIC_ART.title;
 const reveal=()=>requestAnimationFrame(()=>document.documentElement.classList.remove('aq-booting'));
 if(image.complete&&image.naturalWidth)reveal();
 else if(image.decode)image.decode().then(reveal,reveal);
 else{image.onload=reveal;image.onerror=reveal}
}
if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE21_FIX_QA={
 guide:()=>aq21GuideAllowed(),nearExit:()=>aq21KeyboardExit(),
 identity:()=>aq21Core.every(who=>Object.entries(aq21PoseMap).every(([a,b])=>art[who+'_'+String(a).padStart(2,'0')]===art[who+'_'+String(b).padStart(2,'0')])),
 returnPosition:()=>room?{x:room.returnX,y:room.returnY}:null
};
