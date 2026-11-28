"""Stage 22A compiler-level fixes for the integrated 300-adventure build."""
def apply_stability(s):
 def replace(old,new):
  nonlocal s
  assert s.count(old)==1,(old[:100],s.count(old))
  s=s.replace(old,new,1)
 # The legacy document capture listener must not intercept a native dialog.
 replace("document.addEventListener('keydown',e=>{if(!room)return;", "document.addEventListener('keydown',e=>{if(!room||roomBusy||document.querySelector('dialog[open]'))return;")
 replace("document.addEventListener('keydown',e=>{const key=e.code,modal=", "document.addEventListener('keydown',e=>{if(roomBusy||document.querySelector('dialog[open]'))return;const key=e.code,modal=")
 replace("if(gameMode==='home'&&key==='Enter'){e.preventDefault();startLevel(0)}", "if(gameMode==='home'&&key==='Enter'&&!e.repeat){e.preventDefault();$('#home-play').click()}")
 # Commit room actions only on release; an interrupted press never advances a graph.
 start=s.index("rc.addEventListener('pointerdown',e=>{if(!room||roomBusy||e.button!==0)")
 end=s.index("document.addEventListener('keydown',e=>{if(!room||roomBusy",start)
 s=s[:start]+"""rc.addEventListener('pointerdown',e=>{
  if(!room||roomBusy||roomPointer||e.button!==0||!e.isPrimary||document.querySelector('dialog[open]'))return;
  e.preventDefault();rc.focus();const p=roomCoord(e),o=roomFind(p);
  try{rc.setPointerCapture(e.pointerId)}catch{}
  roomPointer={id:e.pointerId,p,start:p,dist:0,o,room};
 });
 rc.addEventListener('pointermove',e=>{
  if(!roomPointer||roomPointer.id!==e.pointerId)return;
  const p=roomCoord(e);roomPointer.dist+=Math.hypot(p.x-roomPointer.p.x,p.y-roomPointer.p.y);roomPointer.p=p;
 });
 rc.addEventListener('pointerup',e=>{
  const press=roomPointer;if(!press||press.id!==e.pointerId)return;roomPointer=null;
  if(!room||room!==press.room||roomBusy||document.querySelector('dialog[open]'))return;
  const p=roomCoord(e),dest=roomFind(p),src=press.o,step=room.plan.steps[room.step];
  const allowed=step?.group&&!room.carry?room.plan.steps.slice(room.step).find(s=>s.group===step.group&&s.id===src?.id):step;
  room.afterPick=null;
  if(allowed?.kind==='move'&&src?.id===allowed.id&&dest?.id===allowed.to){
   if(room.carry===src.id)roomGo(dest);else{room.afterPick=dest;roomGo(src)}return;
  }
  // A stationary tap retains its initial target even if a moving sprite\n  // or its depth-sorted hit box changes before pointerup. A drag released\n  // outside its allowed destination is still cancelled.\n  if(src&&(dest?.id===src.id||(press.dist<12&&Math.hypot(p.x-press.start.x,p.y-press.start.y)<12))){roomGo(src);return}
  if(!src&&!dest&&press.dist<22){spatialWalkTo(p.x,unprojectZ(p.y));return}
  if(src&&step?.kind==='gesture'&&src.id===step.id&&nearSpatial(src)&&gestureAt(src,p)){roomUse(src);return}
  roomMessage('Action cancelled. Tap an object or try again.');
 });
 for(const event of ['pointercancel','lostpointercapture'])rc.addEventListener(event,e=>{
  if(roomPointer?.id===e.pointerId){roomPointer=null;if(room)room.afterPick=null}
 });
 """+s[end:]
 # The old touch controls performed talk at pointerdown. Commit on release over
 # the same control; cancellation and multitouch do not invoke interaction.
 replace("if(k==='talk'){practiceKey('KeyE');attemptInteract()}", "")
 replace("activePointers.delete(e.pointerId);syncTouch();if(ev!=='pointerup'&&k==='jump'", "activePointers.delete(e.pointerId);syncTouch();if(ev==='pointerup'&&k==='talk'&&gameMode==='playing'&&!roomBusy){const b=btn.getBoundingClientRect();if(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom){practiceKey('KeyE');attemptInteract()}}if(ev!=='pointerup'&&k==='jump'")
 # A cancelled carry must not leave a hidden chained placement.
 replace("if(dx||dz){r.path=[];r.target=null;r.pending=null;", "if(dx||dz){r.path=[];r.target=null;r.pending=null;r.afterPick=null;")
 # Room arrow keys must not work through modals or a transition.
 replace("b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);roomKeys.add(key);rc.focus()})", "b.addEventListener('pointerdown',e=>{if(!room||roomBusy||e.button!==0||document.querySelector('dialog[open]'))return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}roomKeys.add(key);rc.focus()})")
 # Retain exact original save keys. Record a write failure instead of silently
 # advertising persisted progress where browser storage is unavailable.
 replace("const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(progress))}catch{}};const persistPrefs=()=>{try{localStorage.setItem(prefsKey,JSON.stringify(preferences))}catch{}};",
 "let aq22SaveFailed=false;const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(progress));aq22SaveFailed=false}catch{aq22SaveFailed=true}};const persistPrefs=()=>{try{localStorage.setItem(prefsKey,JSON.stringify(preferences))}catch{aq22SaveFailed=true}};")
 return s
