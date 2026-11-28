/* Stage 22A — fail-closed input transactions, safe continuation and recovery.
   The graph, collision solids, original title, art, and completion criteria
   remain authoritative. No new remote dependencies or progression shortcuts. */
const aq22Modal=()=>!!document.querySelector('dialog[open]');
function aq22CancelMotion(cancelPath=true){
 clearInputs();roomKeys.clear();roomPointer=null;
 if(room&&cancelPath){room.path=[];room.target=null;room.pending=null;room.afterPick=null}
}
const aq22Clear=clearInputs;
clearInputs=function(){aq22Clear();roomKeys.clear();roomPointer=null};
for(const event of ['blur','pagehide'])window.addEventListener(event,()=>aq22CancelMotion());
document.addEventListener('visibilitychange',()=>{if(document.hidden)aq22CancelMotion()});
window.addEventListener('resize',()=>{roomPointer=null;roomKeys.clear();if(room)room.afterPick=null});
const aq22Frame=roomFrame;
roomFrame=function(now,dt){
 if(!room)return;
 if(aq22Modal()||roomBusy){roomKeys.clear();roomPointer=null;room.path=[];room.pending=null;room.afterPick=null;room.target=null;dt=0}
 return aq22Frame(now,dt);
};
// A room click that cannot reach the closest approach should try other
// collision-free edges of the same object instead of leaving a stale action.
const aq22Go=roomGo;
roomGo=function(o){
 if(!room||roomBusy||aq22Modal()||!o)return;
 const r=room;
 // First let the proven room controller plan its ordinary shortest path.
 aq22Go(o);
 if(room!==r||roomBusy||aq22Modal()||r.path?.length||r.pending||nearSpatial(o))return;
 const p=objWorld(o),f=o.surface,b=f?{x1:f.x-f.w/2,x2:f.x+f.w/2,z1:f.z-f.d/2,z2:f.z+f.d/2}:r.plan.solids.find(x=>x.ref===o);
 const candidates=b?[
  {x:Math.max(b.x1,Math.min(b.x2,p.x)),z:b.z2+pad+10},
  {x:Math.max(b.x1,Math.min(b.x2,p.x)),z:b.z1-pad-10},
  {x:b.x1-pad-10,z:Math.max(b.z1,Math.min(b.z2,p.z))},
  {x:b.x2+pad+10,z:Math.max(b.z1,Math.min(b.z2,p.z))}
 ]:[{x:p.x+45,z:p.z},{x:p.x-45,z:p.z},{x:p.x,z:p.z-45}];
 let best=null,bestCost=Infinity;
 for(const q of candidates){
  if(!spatialFree(q.x,q.z)||f&&!o.fixture&&Math.abs(q.x-p.x)>=140)continue;
  const path=spatialPath(q);if(!path.length)continue;
  let cost=0,a={x:r.x,z:r.z};for(const v of path){cost+=Math.hypot(v.x-a.x,v.z-a.z);a=v}
  if(cost<bestCost){bestCost=cost;best=path}
 }
 if(best){r.path=best;r.pending=o;r.target=best.at(-1).x;roomMessage('Walking to '+(o.label||'the object')+'.')}
 else{r.afterPick=null;r.pending=null;r.target=null;roomMessage('Try walking around the furniture, or use Objects.')}
};
const aq22Use=roomUse;
roomUse=function(o){if(!room||roomBusy||aq22Modal()||!o)return;return aq22Use(o)};
const aq22Leave=leaveRoom;
leaveRoom=function(...args){
 if(!room||roomBusy||aq22Modal())return;
 aq22CancelMotion();return aq22Leave(...args);
};
$('#aq-room-exit').onclick=()=>leaveRoom();
const aq22Settings=showSettings;
showSettings=function(...args){
 aq22Settings(...args);
 if(aq22SaveFailed){const panel=$('#overlay .panel');if(panel&&!panel.querySelector('.aq22-save-warning')){
 const n=el('p','aq22-save-warning','Browser storage could not be written. Keep a progress backup before closing the game.');n.setAttribute('role','status');panel.querySelector('.panel-buttons')?.before(n);
 }}
};
// Keep old legitimate records, but prevent malformed optional fields from
// crashing stars/badge rendering and replay completion. Never fabricate a
// completion or erase valid historical metadata.
let aq22Changed=false;
for(const l of LEVELS){
 const old=progress.completed[l.id];
 if(old===undefined)continue;
 if(!old||typeof old!=='object'||Array.isArray(old)){delete progress.completed[l.id];aq22Changed=true;continue}
 const next={...old};
 if(!Number.isInteger(next.stars)||next.stars<0||next.stars>5)next.stars=0;
 if(next.bestTime!==undefined&&(!Number.isFinite(next.bestTime)||next.bestTime<0))delete next.bestTime;
 if(next.plays!==undefined&&(!Number.isSafeInteger(next.plays)||next.plays<0))delete next.plays;
 if(next.badges!==undefined&&(!Array.isArray(next.badges)||next.badges.some(v=>typeof v!=='string'||v.length>80)))delete next.badges;
 if(JSON.stringify(next)!==JSON.stringify(old)){progress.completed[l.id]=next;aq22Changed=true}
}
let aq22Prefix=0;while(aq22Prefix<LEVELS.length&&progress.completed[LEVELS[aq22Prefix].id]?.complete===true)aq22Prefix++;
const aq22Unlocked=Math.min(LEVELS.length,aq22Prefix+1);
if(progress.unlocked!==aq22Unlocked){progress.unlocked=aq22Unlocked;aq22Changed=true}
if(progress.totalStars!==starsTotal()){progress.totalStars=starsTotal();aq22Changed=true}
if(aq22Changed)persist();
const aq22Win=winLevel;
winLevel=function(){
 const was=world?.state?.winning;aq22Win();
 if(was||!world?.state?.winning)return;
 if(aq22SaveFailed){const n=el('p','aq22-save-warning','Progress is available in this session, but the browser could not save it. Back up in Settings.');n.setAttribute('role','status');$('#overlay .panel')?.append(n)}
};
// Dialog close events are queued by the browser. A new room pointer-down can
// already be in progress when that event arrives. Never cancel a newer input
// transaction or steal focus from a selected control in a delayed close event.
// Motion is cleared synchronously on opening a practice/inspection, and while
// the native modal owns input. Native focus restoration normally suffices.
for(const d of document.querySelectorAll('dialog')){
 d.addEventListener('close',()=>{
  if(aq22Modal()||!room||roomBusy||roomPointer||roomKeys.size)return;
  const active=document.activeElement;
  if(!active||active===document.body||d.contains(active))rc.focus({preventScroll:true});
 })
}
const aq22CSS=document.createElement('style');
aq22CSS.textContent='.aq22-save-warning{color:#734524!important;background:#fff2ce!important;border:1px solid #c7a46b;padding:8px 10px;border-radius:7px;font:650 13px/1.35 system-ui!important}@media(max-width:900px){#map.aqj:not(.cin-adventures) .map-top{position:relative!important;inset:auto!important;flex:none!important;padding:7px 9px!important;gap:5px!important;background:#3f3b2f!important;box-shadow:0 2px 6px #211e1955!important;pointer-events:auto!important}#map.aqj:not(.cin-adventures) .map-actions{max-width:none!important;gap:5px!important;width:100%!important;justify-content:flex-start!important}#map.aqj:not(.cin-adventures) .map-actions button{min-height:44px!important;min-width:44px!important}#map.aqj:not(.cin-adventures) #map-cards{height:auto!important;min-height:0!important;flex:1 1 0!important}#map.aqj:not(.cin-adventures) .aq19-scenic-route{inset:0 0 56px!important}#map.aqj:not(.cin-adventures) #cin-destinations{bottom:6px!important;min-height:44px!important}}';
document.head.append(aq22CSS);
if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE22_QA={
 input:()=>({room:!!room,keys:roomKeys.size,held:heldKeys.size,pointer:!!roomPointer,moving:!!room?.path?.length,busy:roomBusy,modal:aq22Modal()}),
 storageFailed:()=>aq22SaveFailed,
 position:()=>room?{x:room.x,z:room.z}:null
};
