/* Owner-reported Stage 21 bugs: stable identities, real door exit,
   truthful title state, first-adventure-only interactive tutorial. */
const aq21Core=['ethan','maya','leo','ari'];
const aq21PoseMap={10:0,11:1,12:3,13:4,14:4,15:7};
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
  (!!training||world.state.done.size===0);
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
roomHUD=function(){aq21HUD();if(room&&aq21KeyboardExit())$('#aq-room-action').textContent='E · LEAVE'};
const aq21RoomFrame=roomFrame;
roomFrame=function(now,dt){
 aq21RoomFrame(now,dt);if(!room)return;
 const at=aq21KeyboardExit();
 if(at!==room.aq21ExitNear){room.aq21ExitNear=at;roomHUD()}
};
const aq21ExitDrawing=drawExit;
drawExit=function(theme){aq21ExitDrawing(theme);const x=sx(90,0),y=FLOOR-240;rrect(x-42,y,84,22,'#356453',4);spText('E · EXIT',x,y+15,12,'#fff4d8',80)};
$('#aq-room-exit').onclick=()=>leaveRoom();
const aq21FixCSS=document.createElement('style');
aq21FixCSS.textContent='#help-button[hidden]{display:none!important}';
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
