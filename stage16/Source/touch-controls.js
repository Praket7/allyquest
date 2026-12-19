/* Stage 24 touch: preserve the authoritative movement, room pathfinding,
   quest graph and progress. One pointer owns each thumbstick, while another
   can jump or use an object. All controls are local and optional on desktop. */
{
 const root=document.documentElement, media=matchMedia('(any-pointer: coarse)');
 let seenTouch=false;
 const out=$('#touch-controls'),inside=roomEl.querySelector('.aq-room-controls');
 const oldLeft=out.querySelector('.touch-group'),roomAction=$('#aq-room-action');
 const css=document.createElement('style');
 css.textContent=[
 'html.aq24-touch{--aq24-stick:104px;--aq24-action:66px;--aq24-edge:16px;--aq24-bottom:max(14px,env(safe-area-inset-bottom,0px))}',
 'html.aq24-touch #touch-controls:not(.hidden){display:flex!important;left:max(var(--aq24-edge),env(safe-area-inset-left,0px))!important;right:max(var(--aq24-edge),env(safe-area-inset-right,0px))!important;bottom:var(--aq24-bottom)!important;gap:8px;align-items:flex-end}',
 'html.aq24-touch #touch-controls .touch-group{align-items:flex-end;gap:9px}',
 'html.aq24-touch #touch-controls .touch-button{width:var(--aq24-action);height:var(--aq24-action);min-width:var(--aq24-action);min-height:var(--aq24-action);padding:4px;white-space:normal;font:800 15px/1.1 system-ui;border-radius:50%;border:2px solid #f6efd2c9;background:#284f56d9;color:#fff9e5;box-shadow:0 3px 10px #162e4155;touch-action:none}',
 'html.aq24-touch #touch-controls .touch-button.jump{width:calc(var(--aq24-action) + 10px);height:calc(var(--aq24-action) + 10px);background:#f6db96ed;color:#25434c;border-color:#fff1ce}',
 'html.aq24-touch #touch-controls .touch-button.pressed{background:#476f68;transform:scale(.94);box-shadow:none}html.aq24-touch #touch-controls .touch-button.jump.pressed{background:#e8bb68}',
 '.aq24-stick{display:none;position:relative;box-sizing:border-box;flex:0 0 var(--aq24-stick);width:var(--aq24-stick);height:var(--aq24-stick);padding:0!important;border-radius:50%!important;border:2px solid #f4ead0b8!important;background:#294c50a6!important;box-shadow:inset 0 0 0 6px #fff4d018,0 3px 12px #19333d44!important;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;pointer-events:auto;cursor:grab;color:#fff3d9}',
 'html.aq24-touch:not(.aq24-buttons) .aq24-stick{display:block}html.aq24-touch:not(.aq24-buttons) #touch-controls [data-control=left],html.aq24-touch:not(.aq24-buttons) #touch-controls [data-control=right],html.aq24-touch:not(.aq24-buttons) #aq-room [data-room-key]{display:none!important}',
 '.aq24-stick .aq24-thumb{position:absolute;width:48%;height:48%;left:26%;top:26%;border:2px solid #fff5d6cf;border-radius:50%;background:linear-gradient(#a9c4a8e6,#547b75f2);box-shadow:0 4px 9px #102f3d65;transform:translate(var(--dx,0px),var(--dy,0px));pointer-events:none}',
 '.aq24-stick .aq24-arrow{position:absolute;color:#fff4d8c9;font:800 12px/1 system-ui;pointer-events:none}.aq24-arrow.w{left:8px;top:calc(50% - 6px)}.aq24-arrow.e{right:8px;top:calc(50% - 6px)}.aq24-arrow.n{top:7px;left:calc(50% - 6px)}.aq24-arrow.s{bottom:7px;left:calc(50% - 6px)}',
 '.aq24-stick:focus-visible{outline:3px solid #fff7cb;outline-offset:3px}.aq24-stick.aq24-held{background:#315f5dcf!important;cursor:grabbing}',
 'html.aq24-touch #aq-room .aq-room-controls{display:flex!important;align-items:flex-end;justify-content:space-between;left:max(var(--aq24-edge),env(safe-area-inset-left,0px))!important;right:max(var(--aq24-edge),env(safe-area-inset-right,0px))!important;bottom:var(--aq24-bottom)!important;pointer-events:none;gap:5px!important}',
 'html.aq24-touch #aq-room .aq-room-controls button{pointer-events:auto;touch-action:none}html.aq24-touch #aq-room .aq-room-controls #aq-room-action{margin-left:auto;min-width:76px;min-height:60px;max-width:116px;padding:6px 10px;border-radius:18px;background:#28565be8;color:#fff8dd;border:2px solid #f6efd2c9;font:800 14px/1.1 system-ui!important}',
 'html.aq24-touch.aq24-buttons #aq-room .aq-room-controls{flex-wrap:wrap;justify-content:flex-start}html.aq24-touch.aq24-buttons #aq-room [data-room-key]{min-width:44px;min-height:44px}',
 'html.aq24-touch #level-meter:not(.hidden){bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 9px)!important}html.aq24-touch #aq-room .aq-room-goal{bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 10px)!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:min(710px,calc(100% - 24px))!important;max-width:calc(100% - 24px)!important}',
 'html.aq24-touch .training:not(.hidden){bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 62px)!important}html.aq24-touch #aq23-trail-button{bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 12px)!important}',
 'html.aq24-touch #touch-controls.aq24-suspended,html.aq24-touch #aq-room .aq-room-controls.aq24-suspended{visibility:hidden!important;pointer-events:none!important}',
 'html.aq24-touch #scene,html.aq24-touch #aq-room-canvas{touch-action:none;-webkit-touch-callout:none}',
 'html.aq24-touch #aq-room .aq-room-head button,html.aq24-touch #comic-actions button{min-height:44px}',
 '@media(orientation:landscape) and (min-width:540px){html.aq24-touch #level-meter:not(.hidden){bottom:var(--aq24-bottom)!important}html.aq24-touch #aq-room .aq-room-goal{bottom:var(--aq24-bottom)!important;width:min(710px,calc(100% - 280px))!important;max-width:calc(100% - 280px)!important}html.aq24-touch #aq23-trail-button{bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 12px)!important}}',
 '@media(max-width:600px) and (orientation:portrait){html.aq24-touch{--aq24-stick:94px;--aq24-action:57px;--aq24-edge:10px}html.aq24-touch #aq-room .aq-room-goal{padding:8px 10px!important}html.aq24-touch #aq23-trail-button{right:8px;bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 58px)!important}}',
 '@media(max-height:480px) and (orientation:landscape){html.aq24-touch{--aq24-stick:84px;--aq24-action:51px;--aq24-edge:12px;--aq24-bottom:max(9px,env(safe-area-inset-bottom,0px))}html.aq24-touch #aq-room .aq-room-controls #aq-room-action{min-height:52px}html.aq24-touch .training:not(.hidden){bottom:calc(var(--aq24-bottom) + var(--aq24-stick) + 8px)!important}}',
 'html.aq24-touch.aq24-large{--aq24-stick:120px;--aq24-action:75px}@media(max-height:480px){html.aq24-touch.aq24-large{--aq24-stick:98px;--aq24-action:61px}}@media(max-width:390px){html.aq24-touch.aq24-buttons.aq24-large{--aq24-action:61px}html.aq24-touch.aq24-buttons #touch-controls .touch-group{gap:6px}}',
 ].join('\n');document.head.append(css);
 function touchCapable(){return seenTouch||navigator.maxTouchPoints>0||media.matches}
 function refresh(){root.classList.toggle('aq24-touch',touchCapable());root.classList.toggle('aq24-buttons',preferences.touchButtons===true);root.classList.toggle('aq24-large',preferences.largeControls===true);
  const talk=out.querySelector('[data-control=talk]');if(touchCapable()&&talk.textContent!=='Use')talk.textContent='Use';}
 refresh();
 function makeStick(id,host,axis){
  const node=el('button','aq24-stick');node.type='button';node.id=id;
  node.setAttribute('aria-label',axis==='x'?'Movement joystick, left and right':'Movement joystick, all directions');
  node.innerHTML='<span class="aq24-arrow w" aria-hidden="true">◀</span><span class="aq24-arrow e" aria-hidden="true">▶</span>'+(axis==='xy'?'<span class="aq24-arrow n" aria-hidden="true">▲</span><span class="aq24-arrow s" aria-hidden="true">▼</span>':'')+'<span class="aq24-thumb" aria-hidden="true"></span>';
  host.prepend(node);return {node,id:null,axis,x:0,y:0};
 }
 const sticks=[makeStick('aq24-outdoor-stick',oldLeft,'x'),makeStick('aq24-room-stick',inside,'xy')];
 const [outStick,roomStick]=sticks;
 function enabled(s){return touchCapable()&&!preferences.touchButtons&&!document.hidden&&!aq22Modal()&&!roomBusy&&$('#overlay').classList.contains('hidden')&&(s===outStick?gameMode==='playing'&&!paused&&!dialog&&!world?.state?.winning:gameMode==='room'&&!!room)}
 function reset(s){
  const id=s.id;s.id=null;s.x=s.y=0;s.node.style.setProperty('--dx','0px');s.node.style.setProperty('--dy','0px');s.node.classList.remove('aq24-held');
  if(s===outStick&&id!==null){activePointers.delete(id);syncTouch()}
  if(id!==null)try{if(s.node.hasPointerCapture(id))s.node.releasePointerCapture(id)}catch{}
 }
 function resetAll(){for(const s of sticks)reset(s)}
 function move(s,e){
  if(s.id!==e.pointerId)return;
  if(!enabled(s)){reset(s);return}
  const b=s.node.getBoundingClientRect(),r=b.width*.29;
  let x=(e.clientX-b.left-b.width/2)/r,y=s.axis==='xy'?(e.clientY-b.top-b.height/2)/r:0;
  const mag=Math.hypot(x,y);if(mag>1){x/=mag;y/=mag}
  s.x=Math.abs(x)>=.23?x:0;s.y=Math.abs(y)>=.23?y:0;
  s.node.style.setProperty('--dx',x*r+'px');s.node.style.setProperty('--dy',y*r+'px');
  if(s===outStick){if(s.x)activePointers.set(s.id,s.x<0?'left':'right');else activePointers.delete(s.id);syncTouch()}
 }
 for(const s of sticks){
  s.node.addEventListener('pointerdown',e=>{
   if(e.button!==0||s.id!==null||!enabled(s))return;e.preventDefault();e.stopPropagation();initAudio();s.id=e.pointerId;
   s.node.classList.add('aq24-held');try{s.node.setPointerCapture(e.pointerId)}catch{}
   move(s,e);
  });
  s.node.addEventListener('pointermove',e=>{if(s.id===e.pointerId){e.preventDefault();move(s,e)}});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])s.node.addEventListener(ev,e=>{if(s.id===e.pointerId)reset(s)});
 }
 const priorClear=clearInputs;clearInputs=function(){resetAll();return priorClear()};
 // Room directional keys are injected only for the duration of a frame;
 // keyboard ownership is independent, and the normal collision logic runs.
 const priorRoomFrame=roomFrame;
 roomFrame=function(now,dt){
  const inserted=[];
  if(roomStick.id!==null&&enabled(roomStick)){
   for(const [v,k] of [[roomStick.x<0,'left'],[roomStick.x>0,'right'],[roomStick.y<0,'up'],[roomStick.y>0,'down']])if(v&&!roomKeys.has(k)){roomKeys.add(k);inserted.push(k)}
  }
  try{return priorRoomFrame(now,dt)}finally{for(const k of inserted)roomKeys.delete(k)}
 };
 // Tapping a real interior object cancels thumb steering and gives its
 // existing pathfinder authority. A second finger may be the object pointer.
 rc.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&roomStick.id!==null)reset(roomStick)},true);
 const priorGo=roomGo;roomGo=function(o){reset(roomStick);return priorGo(o)};
 const priorWalk=spatialWalkTo;spatialWalkTo=function(...a){reset(roomStick);return priorWalk(...a)};
 // Outdoor object tapping uses scene coordinates and the existing interaction
 // rules, never teleports the player, and never collects an elevated pickup.
 let scenePress=null,lastSceneTap=0;
 const outdoorReady=()=>gameMode==='playing'&&!!world&&!!player&&!paused&&!dialog&&!roomBusy&&!aq22Modal()&&$('#overlay').classList.contains('hidden')&&!world.state.winning;
 function outdoorTarget(e){
  const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/scale+cam,y=(e.clientY-b.top)/scale-verticalPad;
  return world.tasks.filter(t=>!world.state.done.has(t.id)&&t.kind!=='pickup'&&Math.abs(t.x-x)<(isDoor(t)?86:t.kind==='npc'?54:65)&&y>=(isDoor(t)?342:(t.y??567)-150)&&y<=(t.y??567)+16).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;
 }
 c.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!outdoorReady()||scenePress)return;
  scenePress={id:e.pointerId,x:e.clientX,y:e.clientY,world,task:outdoorTarget(e)};try{c.setPointerCapture(e.pointerId)}catch{}
 },true);
 c.addEventListener('pointerup',e=>{
  const p=scenePress;if(p?.id!==e.pointerId)return;scenePress=null;lastSceneTap=performance.now();
  if(!outdoorReady()||p.world!==world||Math.hypot(e.clientX-p.x,e.clientY-p.y)>18)return;
  const b=c.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)return;
  // Keep the target the finger initially touched, not a different object
  // moving beneath the contact as the camera follows the hero.
  const t=p.task;if(!t||world.state.done.has(t.id))return;
  if(Math.abs(player.x-t.x)<(isDoor(t)?140:120)&&Math.abs(player.y-(t.y??567))<120){reset(outStick);initAudio();interactTask(t)}
  else setPrompt('Move closer, then tap '+(t.kind==='npc'?(t.speaker||npcName(t)):'the object')+'.',2);
 },true);
 for(const ev of ['pointercancel','lostpointercapture'])c.addEventListener(ev,e=>{if(scenePress?.id===e.pointerId){scenePress=null;lastSceneTap=performance.now()}},true);
 // Suppress the synthetic click from a handled/cancelled touch so the
 // older door listener cannot open twice. Mouse clicks remain unchanged.
 c.addEventListener('click',e=>{if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||lastSceneTap>0&&performance.now()-lastSceneTap<500&&e.pointerType!=='mouse'){e.stopImmediatePropagation();e.preventDefault()}},true);
 const clearScene=clearInputs;clearInputs=function(){scenePress=null;return clearScene()};
 // Keyboard/assistive activation of the touch action buttons, without
 // duplicating the existing real-pointer pointerup or pointerdown route.
 out.querySelector('[data-control=talk]').addEventListener('click',e=>{if(e.detail===0&&outdoorReady())attemptInteract()});
 out.querySelector('[data-control=jump]').addEventListener('click',e=>{if(e.detail===0&&outdoorReady()){touch.jumpTap=true;practiceKey('Space')}});
 const priorSettings=showSettings;showSettings=function(...a){
  const v=priorSettings(...a),grid=$('#overlay .settings-grid');
  if(grid&&!grid.querySelector('#aq24-touch-buttons')){
   const label=el('label','setting'),span=el('span','','Arrow buttons instead of joystick'),input=document.createElement('input');
   input.type='checkbox';input.id='aq24-touch-buttons';input.checked=preferences.touchButtons===true;
   input.onchange=()=>{resetAll();preferences.touchButtons=input.checked;persistPrefs();refresh()};label.append(span,input);grid.append(label);
  }return v
 };
 const oldTraining=trainingCopy;trainingCopy=function(){oldTraining();if(training&&touchCapable()){const copy=$('#training-copy');if(training.index===0)copy.textContent=preferences.touchButtons?'Hold an arrow to move.':'Drag the joystick left or right.';if(training.index===1)copy.textContent='Tap Jump to hop over obstacles.';if(training.index===2)copy.textContent='Tap Maya or Use when you are close.'}};
 const oldPrompt=updatePrompt;updatePrompt=function(){oldPrompt();if(touchCapable()){const n=$('#hud-prompt'),text=n.textContent.replace(/^E\s*[· ]+\s*/,'Tap · ');if(text!==n.textContent)n.textContent=text}};
 const oldMission=updateMission;updateMission=function(){oldMission();if(touchCapable()){const n=$('#goal-text');n.textContent=n.textContent.replace(/Walk up and press E\.|Press E at the door\./g,'Move close, then tap.')}};
 const oldHud=roomHUD;roomHUD=function(){oldHud();if(room&&touchCapable()){const n=$('#aq-room-goal');n.textContent=n.textContent.replace('Press E or tap the adult.','Tap the adult or Use.');roomAction.textContent=roomAction.textContent.replace(/^E\s*·\s*/,'');if(roomAction.textContent==='INTERACT')roomAction.textContent='Use';const tip=$('#aq21-room-tip');if(tip)tip.textContent=preferences.touchButtons?'Hold an arrow to move. Tap an object to use it.':'Move with the joystick. Tap an object to use it.'}};
 // Dynamic tablet input, modal safety and rotation. Avoid continuous
 // layout writes: toggle only when state actually changes.
 const check=()=>{refresh();const a=!outdoorReady(),b=gameMode!=='room'||roomBusy||aq22Modal();out.classList.toggle('aq24-suspended',a);inside.classList.toggle('aq24-suspended',b);if(a&&outStick.id!==null)reset(outStick);if(b&&roomStick.id!==null)reset(roomStick)};
 const prevLoop=loop; // existing requestAnimationFrame is installed after this module
 loop=function(now){check();return prevLoop(now)};
 document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!seenTouch){seenTouch=true;refresh()}},true);
 for(const e of ['resize','orientationchange','blur','pagehide'])window.addEventListener(e,()=>{resetAll();scenePress=null});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){resetAll();scenePress=null}});
 if(media.addEventListener)media.addEventListener('change',()=>{resetAll();refresh()});
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_TOUCH_QA={capable:touchCapable,stick:()=>sticks.map(s=>({id:s.id,x:s.x,y:s.y})),buttons:()=>!!preferences.touchButtons,scenePress:()=>!!scenePress};
}
