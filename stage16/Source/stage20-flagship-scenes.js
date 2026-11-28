/* Stage 20 flagship environmental storytelling.
 * The eleven first adventures of Worlds 2–12 gain unique in-world art and
 * reactive physical outcomes. Geometry, hit regions and adult review remain authoritative. */
if(compiledPack.worlds?.length===12){
 const palettes={
  'w02-01':['#b1cfb8','#f6e8bb','#638873','CLASS ACTIVITY'],
  'w03-01':['#b9cad0','#f5d3a2','#496a77','RECEIVING'],
  'w04-01':['#d7b68f','#fff0c5','#8e6048','BAKERY WORKS'],
  'w05-01':['#bdd7d5','#fce5a8','#44798d','TEAM PLAY'],
  'w06-01':['#bbd8e4','#d9f4e1','#426e84','DISCOVERY'],
  'w07-01':['#e7cbd6','#fbe6a9','#80567f','ARTS STUDIO'],
  'w08-01':['#bfd9da','#eff2cc','#3f657d','TRIP BOARD'],
  'w09-01':['#d5dec0','#f7e5b2','#557960','SHELTER'],
  'w10-01':['#e3d2c7','#fff0c5','#7d6478','HELPING HANDS'],
  'w11-01':['#e9d1a3','#fff0c2','#95634d','FAIR BOOTH'],
  'w12-01':['#c9d9c0','#ffedb4','#59867b','FRIENDSHIP FEST']
 };
 const current=()=>room&&(compiledPack.rooms[room.task.id]?.flagship||compiledPack.rooms[room.task.id]?.remaster);
 const box=(x,y,w,h,c,r=3)=>rrect(x,y,w,h,c,r);
 const stroke=(x,y,X,Y,c,w=1)=>rline(x,y,X,Y,c,w);
 const oval=(x,y,w,h,c)=>rell(x,y,w,h,c);
 const words=(str,x,y,w=230,size=12,c='#264854')=>spText(str,x,y,size,c,w);
 const star=(x,y,r,c)=>{rx.save();rx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.43:r;const X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q;if(k)rx.lineTo(X,Y);else rx.moveTo(X,Y)}rx.closePath();rx.fillStyle=c;rx.fill();rx.restore()};
 const sign=(x,y,w,h,fill,border)=>{rx.save();rx.shadowColor='#1d374b47';rx.shadowBlur=9;rx.shadowOffsetY=5;box(x-5,y-5,w+10,h+10,border,6);rx.restore();box(x,y,w,h,fill,4);box(x+7,y+7,w-14,h-14,'#fff9eb24',2);stroke(x+8,y+8,x+w-8,y+8,'#ffffffa9',1.5)};
 function bespokeWall(id,p){
  // Small purposeful environmental details, positioned against the existing
  // real wall sets. Do not cover the original board, hoop, oven or windows.
  rx.save();rx.globalAlpha=.93;
  switch(id){
   case 'w02-01':{
    // Three school-day choice cards fixed to the existing chalkboard edge.
    for(let i=0;i<3;i++){let x=690+i*35;box(x,169,29,23,['#f0dab1','#e3e5d1','#d6dfe8'][i],2);stroke(x+5,177,x+24,177,'#71847d',1);stroke(x+6,183,x+22,183,'#71847d',1);oval(x+14,171,2.5,2.5,'#ae8069');}
    break;}
   case 'w03-01':{
    // Receiving scanners and an actual series of lot indicators, not a poster.
    for(let i=0;i<5;i++){let x=560+i*60;box(x,81,37,6,'#bed3d4',1);oval(x+18,88,3,3,i<3?'#8fbcaa':'#e5c17d');}
    break;}
   case 'w04-01':{
    // Warm bakery equipment highlights on the existing order shelf.
    for(let i=0;i<4;i++){let x=585+i*62;oval(x,195,17,5,'#d4ba8f');oval(x,189,14,10,'#efdbad');stroke(x-9,185,x+5,184,'#fff3d0',1.4);}
    break;}
   case 'w05-01':{
    // Weave an actual net beneath the already-rendered basketball hoop.
    for(let i=0;i<6;i++){let x=613+i*11;stroke(x,176,x+(i-2.5)*2,204,'#f5ebd8a9',1.4);stroke(608+i*12,185,622+i*9,195,'#f5ebd8a0',1);}
    break;}
   case 'w06-01':{
    // Extra glassware on the rear lab shelf.
    for(let i=0;i<4;i++){let x=781+i*29;box(x-8,178,16,31,'#d4e9e5b6',3);box(x-6,194,12,11,['#9fd5cd','#b1c9db','#d8bbd7','#a7d1d6'][i],2);box(x-3,173,6,8,'#b7d1d3',1)}
    break;}
   case 'w07-01':{
    // Framed student artwork and a real brush tray below the existing gallery.
    for(let i=0;i<4;i++){let x=505+i*69;box(x-9,173,18,4,'#b08b70',1);stroke(x,170,x+3,155,['#bb8b86','#86aaa0','#b4a4ca','#d3b67c'][i],3);}
    break;}
   case 'w08-01':{
    // Station route markers align to the existing route diagram.
    for(let i=0;i<5;i++){let x=715+i*54;oval(x,105,7,7,'#f6e1ab');oval(x,105,3,3,'#50778a');}
    break;}
   case 'w09-01':{
    // Planters on the sheltered back ledge.
    for(let i=0;i<4;i++){let x=725+i*43;box(x-12,201,24,19,'#b98e68',3);for(let j=0;j<4;j++)oval(x-13+j*9,195-j%2*6,7,10,'#78a786');}
    break;}
   case 'w10-01':{
    // Pinboards with discreet private contact markers.
    for(let i=0;i<3;i++){let x=745+i*41;box(x,174,31,25,'#f1dfbf',3);oval(x+15,176,2,2,'#be877a');stroke(x+6,185,x+24,185,'#8d968b',1.3);}
    break;}
   case 'w11-01':{
    // Non-food prize rosettes hanging from the fair stall.
    for(let i=0;i<4;i++){let x=664+i*43;star(x,151,9,['#f1d18c','#a1cbb5','#d9a7af','#acb1dc'][i]);stroke(x,158,x,171,'#916f57',1);}
    break;}
   case 'w12-01':{
    // A continuous fabric pennant string across the final celebration.
    stroke(455,75,847,79,'#a78c6d',2);
    for(let i=0;i<9;i++){let x=480+i*41;poly([[x,77],[x+29,77],[x+14,101]],['#f0c981','#a5c5a0','#d9aab0','#aeb7df'][i%4]);}
    break;}
  }
  rx.restore();
 }
 const wall20=architecturalDetail;
 architecturalDetail=function(t,kind){wall20(t,kind);const id=room?.task.id;if(palettes[id]&&current())bespokeWall(id,t)};
 // The physical room changes after the player completes its flagship action.
 // This is painted behind people/items, never as a floating completion dialog.
 const detail20=drawDetailedItem;
 drawDetailedItem=function(o){
  detail20(o);
  const r=room,flag=current();
  if(!r||!flag||o.id!==flag.object||!['flagship-review','remaster-review','done'].includes(r.trace?.graph?.node))return;
  // The action visibly changes the object itself: a filled paper plan on
  // the existing easel, or a reviewed notice on the actual workstation.
  rx.save();
  rx.shadowColor='#29453c44';rx.shadowBlur=6;
  if(o.type==='board'){
   const captions={'w02-01':'NON-FOOD CHOICES','w03-01':'HOLD FOR STAFF','w04-01':'RECIPE CHANGED',
    'w07-01':'PAPER ART FOR ALL','w10-01':'LISTEN + REPORT','w12-01':'PLAN + REVIEW'};
   box(-52,-120,104,80,'#fff9ec',3);
   box(-46,-113,92,23,'#4f7a74',2);
   const name=compiledPack.rooms[r.task.id]?.venueDesign?.title||'Team plan';
   words(captions[r.task.id]||name.toUpperCase().slice(0,23),0,-98,86,10,'#fff8e4');
   for(let i=0;i<3;i++){
    oval(-35,-78+i*17,5,5,['#6a987b','#8da6ab','#c2a677'][i]);
    stroke(-25,-78+i*17,37,-78+i*17,'#8aa09a',2);
    stroke(-25,-74+i*17,28,-74+i*17,'#b3b8a6',1);
   }
   oval(42,-111,2.5,2.5,'#cb9472');
  }else if(o.type==='paper'){
   box(-31,-56,62,36,'#e9f3df',3);box(-29,-54,58,12,'#477a6d',2);
   words('MEET STAFF',0,-45,55,8,'#fff7e2');
   stroke(-23,-34,23,-34,'#829d91',2);
   stroke(-23,-26,15,-26,'#829d91',2);
  }else{
   oval(24,-67,15,15,'#457c66');oval(24,-67,11,11,'#dff4d5');
   stroke(18,-67,23,-62,'#356d58',3);stroke(23,-62,31,-73,'#356d58',3);
  }
  rx.restore();
 };
 // Existing bounded crew AI retains its independent routes and collision checks.
 // During flagship beats it occasionally visits the physical activity or adult,
 // rather than remaining a decorative loop. No NPC can complete a safety step.
 const assign20=crewAssign;
 crewAssign=function(r,p,mode){
  assign20(r,p,mode);
  const flag=r&&(compiledPack.rooms[r.task.id]?.flagship||compiledPack.rooms[r.task.id]?.remaster);
  const phase=r?.trace?.graph?.node;
  if(!flag||!p||!r.crew||r.crew.phase==='emergency'||preferences.reducedMotion
     ||(!['flagship-setup','flagship-review','remaster-action','remaster-review'].includes(phase)))return;
  // Only the peer changes intention. The helper remains autonomous and separate.
  if(p!==r.peer)return;
  const target=roomObject(['flagship-setup','remaster-action'].includes(phase)?flag.object:'adult');
  const place=target&&crewApproachTarget(r,target,p);
  if(!place||!spatialFree(place.x,place.z))return;
  const route=crewGoal(p,place);if(!route?.length)return;
  p.path=route;p.goal=place;p.workTarget=target;
  p.intent=['flagship-setup','remaster-action'].includes(phase)?'observe the activity':'check with staff';
  p.dwell=1;
  // Preserve the bounded 24-item AI history; do not forge interactions.
  p.history.push(p.intent);if(p.history.length>24)p.history.shift();
 };
 // Gesture tasks are attached to architectural fixtures rather than carried
 // items. Reflect the change on the actual sink/table surface after the player
 // completes the required action. Existing collision footprints are untouched.
 const fixture20=drawFixture;
 drawFixture=function(f,t){
  fixture20(f,t);
  const flag=current(),r=room;
  if(!flag||!r||!['flagship-review','remaster-review','done'].includes(r.trace?.graph?.node))return;
  const object=roomObject(flag.object);
  if(object?.surface!==f)return;
  const X=sx(f.x,f.z),Y=sy(f.z)-fixtureHeight(f);
  rx.save();
  if(object.type==='sink'){
   for(let j=0;j<6;j++){
    const x=X-25+j*10,y=Y-7-(j%3)*7;
    oval(x,y,2.5,3.3,'#a6dfe5');
    stroke(x-3,y-5,x-1,y-10,'#e9f9f0',1.2);
   }
   box(X-26,Y-15,52,5,'#e9f1e2',2);
  }else if(object.type==='table'){
   if(r.task.id==='w11-01'){
    // Three physical ring-toss pegs and rings on the already-collidable booth table.
    for(let j=0;j<3;j++){
     const x=X-39+j*38;
     oval(x,Y-3,17,5,'#c39765');
     stroke(x,Y-7,x,Y-35,'#936c51',5);
     stroke(x-1,Y-36,x-1,Y-20,'#f7dfaa',1.5);
     rx.save();rx.strokeStyle=['#b96567','#578f91','#b5915c'][j];rx.lineWidth=5;
     rx.beginPath();rx.ellipse(x,Y-18,16,7,0,0,Math.PI*2);rx.stroke();rx.restore();
    }
   }else{
    // A simple constructed paper model; never pretend craft food is safe.
    for(let j=0;j<3;j++){
     const x=X-42+j*36;
     box(x,Y-23,26,21,['#f2cd94','#b2ced8','#d6bbd0'][j],3);
     stroke(x+5,Y-15,x+20,Y-15,'#66857f',1.5);
     stroke(x+5,Y-10,x+18,Y-10,'#66857f',1);
    }
   }
  }
  rx.restore();
 };
 // Venue-specific material accents on existing fixtures, never new collision geometry.
 const materials20=drawFixture;
 drawFixture=function(f,t){
  materials20(f,t);
  const d=room&&compiledPack.rooms[room.task.id]?.venueDesign;
  if(!d)return;
  const X=sx(f.x,f.z),Y=sy(f.z),h=fixtureHeight(f);
  rx.save();
  // Restrained reflected light along the existing front edge.
  const width=Math.min(120,f.w*.38);
  stroke(X-width,Y-h+5,X+width,Y-h+5,'#fff5dc55',1.5);
  const m=current(),node=room.trace?.graph?.node;
  const o=m&&roomObject(m.object);
  if(o?.surface===f&&['remaster-action','flagship-setup'].includes(node)&&!preferences.reducedMotion){
   const q=performance.now()/420;
   if(o.type==='sink'){
    for(let i=0;i<4;i++){const y=Y-h-12+(q*8+i*7)%24;oval(X-9+i*6,y,1.8,3,'#a8dce6a0')}
   }
  }
  rx.restore();
 };
 const hud20=roomHUD;
 roomHUD=function(){
  hud20();if(!room||!current())return;
  if(['flagship-setup','remaster-action'].includes(room.trace?.graph?.node)){
   const goal=$('#aq-room-goal');goal.dataset.aq20Flagship='true';goal.setAttribute('aria-label',goal.textContent);
  }else $('#aq-room-goal')?.removeAttribute('data-aq20-flagship');
 };
 const css20=document.createElement('style');css20.id='aq20-gameplay-polish';css20.textContent=`
 #aq-room button:focus-visible{outline:3px solid #ffe3a5;outline-offset:3px}
 #aq-room .aq-room-goal{width:min(760px,calc(100% - 32px));padding:12px 18px;border:1px solid #fff7e1b0;border-radius:11px;background:#f7f2e7f4;backdrop-filter:blur(9px);box-shadow:0 6px 25px #152d3540;box-sizing:border-box}
 #aq-room-goal{font-weight:750;line-height:1.35;letter-spacing:-.009em;text-wrap:balance;color:#194554!important}
 #aq-room-goal[data-aq20-flagship]{color:#305b58!important}
 #aq-room-feedback{color:#35585f!important;line-height:1.35}
 #aq-room .aq-room-head>div:first-child{background:#183e4ce0;border:1px solid #fff3d45c;backdrop-filter:blur(8px);box-shadow:0 3px 18px #16313a3a}
 #aq-room .aq-room-meter{background:#183e4ce0;backdrop-filter:blur(8px);border-color:#fff0cf52}
 @media(max-width:600px) and (orientation:portrait){#aq-room .aq-room-head{top:7px;left:8px;right:8px}#aq-room .aq-room-goal{bottom:77px;left:50%;transform:translateX(-50%);width:calc(100% - 18px);padding:9px 12px;min-height:42px}#aq-room-goal{font-size:clamp(13px,3.8vw,17px)}#aq-room-feedback{font-size:12px}#aq-room .aq-room-controls{left:7px;right:7px;bottom:6px;gap:5px}#aq-room .aq-room-controls button{min-height:48px;min-width:40px}}
 @media(max-height:450px) and (orientation:landscape){#aq-room .aq-room-goal{width:47%;max-width:440px;bottom:6px;padding:6px 9px;left:7px;transform:none;min-height:35px}#aq-room-goal{font-size:12px}#aq-room-feedback{font-size:10px}#aq-room .aq-room-controls{right:6px;bottom:6px}}
 @media(prefers-reduced-motion:reduce){#aq-room .aq-room-goal{transition:none!important}}
 `;document.head.append(css20);
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE20_FLAGSHIP_QA={id:()=>room?.task.id||null,scene:()=>!!current(),node:()=>room?.trace?.graph?.node||null,completed:()=>!!room&&['flagship-review','remaster-review','done'].includes(room.trace?.graph?.node),count:Object.keys(palettes).length};
}
