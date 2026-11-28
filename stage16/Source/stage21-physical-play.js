/* Ally Quest Stage 21C — physical, accessible world-signature activities.
   All activities are fictional non-food practices and precede the REQUIRED final
   adult consultation. No countdown, forced dragging, emergency puzzle, medical
   authorization or shared account data. Existing graph remains authoritative. */
if (compiledPack.worlds?.length===12) {
 const ACTS={
  2:{mode:'layout',title:'A classroom for everyone',verb:'Arrange the activity corner',scenes:['paper choice','shared supplies','open invitation'],steps:[
    ['Choose the class activity that everyone can join.',['Swap lunch snacks','Choose a paper activity','Serve mystery treats'],1],
    ['Arrange the activity area.',['Put paper and pencils on desks','Block the accessible path','Hide all the materials'],0],
    ['Post a welcoming message.',['Every student must eat','Choose a friend’s medical label','Everyone can join a non-food activity'],2]]},
  3:{mode:'inspect',title:'Receiving bay investigation',verb:'Examine and hold the delivery',scenes:['carton','record','staff hold'],steps:[
    ['The delivery has no current details. Where does it go?',['To the sample counter','Into the hold area','Straight onto display'],1],
    ['What evidence should staff compare?',['A current package and receiving record','A familiar logo alone','A different flavor’s label'],0],
    ['What should the receiving board show?',['Ready to share','Safe for everyone','Hold — adult review needed'],2]]},
  4:{mode:'recipe',title:'Bakery change station',verb:'Mark the recipe revision',scenes:['recipe card','changed supplier','review ticket'],steps:[
    ['The flour supplier changed. Which card matters?',['An outdated recipe photo','The current recipe and package record','The frosting color'],1],
    ['What do you do with missing batch evidence?',['Mark the gap for staff','Guess from a familiar recipe','Taste to check'],0],
    ['Where does the order belong?',['Released for tasting','Approved by the player','Hold for staff review'],2]]},
  5:{mode:'wash',title:'Team handwashing practice',verb:'Use soap, scrub and rinse',scenes:['soap','scrub','running water'],steps:[
    ['Begin handwashing with soap and water.',['Hand sanitizer alone','Soap and water','A dry towel'],1],
    ['Practice scrubbing all hand surfaces.',['Scrub hands','Touch shared snacks','Skip the scrub'],0],
    ['Finish the practice.',['Rinse with water','Wipe on a shirt','Return to shared gear without review'],0]]},
  6:{mode:'assemble',title:'Science paper-model lab',verb:'Build a no-food model',scenes:['base','paper supports','finished structure'],steps:[
    ['Choose a model base.',['A food ingredient package','Paper and cardboard','A shared snack box'],1],
    ['Connect the model supports.',['Place paper supports','Mix unverified food materials','Leave parts on the path'],0],
    ['Complete the classroom demonstration.',['Share edible samples','Build with unknown ingredients','Display the paper model'],2]]},
  7:{mode:'paint',title:'Open arts studio',verb:'Paint a welcoming mural',scenes:['first brushstroke','second brushstroke','final detail'],steps:[
    ['Start with non-food art materials.',['Candy sprinkles','Paper-safe paint','An ingredient sample'],1],
    ['Add a second line to the mural.',['Paint another stroke','Cover someone else’s work','Use food to draw'],0],
    ['Make the invitation welcoming.',['Only snack eaters may enter','Require a medical explanation','Invite everyone to the art activity'],2]]},
  8:{mode:'route',title:'Station meeting-point map',verb:'Connect the route for the group',scenes:['start','staff point','meeting area'],steps:[
    ['Locate the group on the station plan.',['The starting station','The food stall','An unverified pickup'],0],
    ['Where can children find the responsible adult?',['A strangers-only shortcut','The marked staff help point','The snack counter'],1],
    ['Complete the agreed meeting route.',['Leave without telling staff','Change plans in secret','Follow the reviewed meeting point'],2]]},
  9:{mode:'wash',title:'Shelter handwashing station',verb:'Practice before the picnic activity',scenes:['soap','scrub','running water'],steps:[
    ['At the park sink, begin with:',['A quick wipe','Soap and water','Dry hands only'],1],
    ['Practice washing carefully.',['Scrub hands','Rely on sanitizer alone','Reuse a dirty towel'],0],
    ['Finish at the sink.',['Rinse with water','Skip the water','Touch unknown food to test it'],0]]},
  10:{mode:'talk',title:'Helping Hands listening circle',verb:'Choose a respectful response',scenes:['listen','protect privacy','offer a choice'],steps:[
    ['A friend wants to talk privately.',['Invite them to speak without pressure','Repeat their concern publicly','Ask everyone to guess'],0],
    ['How do you respect their privacy?',['Tell the whole group','Share only with the responsible adult as appropriate','Post their diagnosis on a sign'],1],
    ['What can everyone join?',['An activity requiring shared food','A game that excludes someone','A non-food community activity'],2]]},
  11:{mode:'toss',title:'Fairground ring-toss booth',verb:'Set up and test the game',scenes:['left peg','middle peg','right peg'],steps:[
    ['Aim at the first practice peg.',['First peg','The snack stand','The prize food box'],0],
    ['Move to the middle peg.',['Touch an unknown food item','Middle peg','Throw beyond the booth'],1],
    ['Finish with the last peg.',['Offer a food reward','Require tasting to win','Third peg — non-food prize'],2]]},
  12:{mode:'stage',title:'Friendship Festival setup',verb:'Prepare the festival stages',scenes:['hold station','craft table','welcome sign'],steps:[
    ['Where do uncertain food supplies go?',['Into everyone’s hands','Hold for adult review','At the non-food art table'],1],
    ['Open a non-food activity.',['Set up the craft table','Offer an unverified taste','Close the accessible route'],0],
    ['Complete the festival welcome.',['Demand private health details','Declare every food safe','Post the inclusive welcome sign'],2]]}
 };
 const flag=()=>room&&compiledPack.rooms[room.task.id]?.flagship;
 const stage=()=>room?.trace?.graph?.node;
 const btn=(s,cl='')=>{const b=document.createElement('button');b.type='button';b.className=cl;b.textContent=s;return b};
 const dlg=document.createElement('dialog');dlg.id='aq21-activity';dlg.setAttribute('aria-labelledby','aq21-heading');
 dlg.innerHTML='<div class="aq21-stage"><header class="aq21-head"><div><small id="aq21-world"></small><h2 id="aq21-heading"></h2><p id="aq21-verb"></p></div><button id="aq21-close" type="button" aria-label="Leave this practice activity">✕</button></header><div class="aq21-art"><canvas id="aq21-canvas" width="600" height="245" role="img" aria-label="Physical practice scene"></canvas><div id="aq21-scenelabel" aria-live="polite"></div></div><div class="aq21-panel"><div class="aq21-count" id="aq21-count"></div><p class="aq21-task" id="aq21-task"></p><div id="aq21-options" class="aq21-options"></div><p class="aq21-feedback" id="aq21-feedback" aria-live="polite"></p></div></div>';
 document.body.append(dlg);
 const CSS=document.createElement('style');CSS.id='aq21-activity-style';CSS.textContent=[
 '#aq21-activity{position:fixed;inset:0;margin:auto;max-width:min(94vw,790px);max-height:min(92dvh,850px);width:760px;padding:0;border:3px solid #dfcfae;border-radius:18px;box-shadow:0 20px 90px #0c2637ad;background:#f9f1de;color:#254959;overflow:auto;overscroll-behavior:contain}',
 '#aq21-activity::backdrop{background:#102d37b8;backdrop-filter:blur(4px)}',
 '.aq21-stage{display:flex;flex-direction:column;min-height:0}.aq21-head{display:flex;gap:10px;justify-content:space-between;align-items:start;padding:16px 21px 9px;background:#eae0c9}',
 '.aq21-head small{display:block;color:#57777a;text-transform:uppercase;letter-spacing:.12em;font:800 11px system-ui}.aq21-head h2{font:800 clamp(22px,3.4vw,32px)/1.14 system-ui;margin:4px 0;color:#244d57}.aq21-head p{font:500 14px/1.4 system-ui;margin:5px 0 0;color:#567477}',
 '#aq21-close{flex:0 0 42px;width:42px;height:42px;color:#234651;border:1px solid #9faf9f;border-radius:50%;background:#fff9eb;cursor:pointer;font-size:22px}',
 '.aq21-art{position:relative;overflow:hidden;background:linear-gradient(180deg,#a9c5c1,#dfe0c9);border-block:2px solid #d1c9ac}.aq21-art canvas{width:100%;height:auto;display:block;aspect-ratio:600/245;touch-action:none}',
 '#aq21-scenelabel{position:absolute;bottom:8px;left:12px;max-width:calc(100% - 24px);padding:5px 9px;background:#f8f0d9e8;border:1px solid #c6bda5;border-radius:8px;color:#305b60;font:700 12px system-ui}',
 '.aq21-panel{padding:14px 21px 18px}.aq21-count{font:800 11px system-ui;letter-spacing:.11em;text-transform:uppercase;color:#678787}.aq21-task{font:750 clamp(16px,2vw,20px)/1.35 system-ui;color:#264e57;margin:8px 0 13px}',
 '.aq21-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.aq21-options button{cursor:pointer;min-height:65px;border-radius:11px;border:2px solid #a1b4ad;background:#fffdf3;color:#25505b;padding:11px;font:700 14px/1.25 system-ui;box-shadow:0 3px 0 #b5c8bc}',
 '.aq21-options button:hover{background:#f0f7e9;border-color:#548783}.aq21-options button:focus-visible,#aq21-close:focus-visible{outline:3px solid #2b706a;outline-offset:2px}',
 '.aq21-feedback{min-height:24px;color:#536f68;font:600 13px/1.45 system-ui;margin:11px 0 0}',
 '@media(max-width:550px){#aq21-activity{width:calc(100vw - 14px);max-width:none;max-height:96dvh;border-radius:12px}.aq21-head{padding:11px 13px 7px}.aq21-head h2{font-size:22px}.aq21-art canvas{max-height:none}.aq21-panel{padding:12px 13px 14px}.aq21-options{grid-template-columns:1fr;gap:6px}.aq21-options button{min-height:46px;padding:8px 12px;font-size:13px}.aq21-task{font-size:16px;margin:5px 0 7px}.aq21-feedback{margin-top:6px;font-size:12px}}',
 '@media(max-height:480px) and (orientation:landscape){#aq21-activity{max-height:96dvh;width:min(94vw,860px)}.aq21-head{padding:7px 13px}.aq21-head h2{font-size:19px;margin:0}.aq21-head p{display:none}.aq21-art{display:none}.aq21-panel{padding:8px 13px}.aq21-options button{min-height:43px}.aq21-feedback{margin:4px 0}}',
 '@media(prefers-reduced-motion:reduce){#aq21-activity *{animation:none!important;transition:none!important}}'
 ].join('\n');document.head.append(CSS);
 const art=dlg.querySelector('#aq21-canvas'),cx=art.getContext('2d'),options=dlg.querySelector('#aq21-options'),feedback=dlg.querySelector('#aq21-feedback');
 let running=null,lock=false;
 dlg.querySelector('#aq21-close').onclick=()=>{if(dlg.open)dlg.close()};
 dlg.addEventListener('cancel',()=>{running=null;lock=false});
 dlg.addEventListener('close',()=>{if(!dlg.open){running=null;lock=false;}});
 dlg.addEventListener('keydown',e=>{if(e.key!=='Escape')e.stopPropagation()});
 const shape=(x,y,w,h,color,r=5)=>{cx.fillStyle=color;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()};
 const oval=(x,y,a,b,color)=>{cx.fillStyle=color;cx.beginPath();cx.ellipse(x,y,a,b,0,0,Math.PI*2);cx.fill()};
 const line=(x,y,X,Y,col,lw=2)=>{cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x,y);cx.lineTo(X,Y);cx.stroke()};
 const words=(s,x,y,size=17,col='#345965')=>{cx.fillStyle=col;cx.textAlign='center';cx.font='bold '+size+'px system-ui';cx.fillText(s,x,y)};
 function illustration() {
  if(!running)return;
  const a=running,mode=a.spec.mode,step=a.step,w=a.world;
  const palette={2:'#a9c9bc',3:'#98b8b9',4:'#d1ab89',5:'#aacbc8',6:'#a4cad5',7:'#d4b9d3',8:'#a7cbd1',9:'#b1cfb0',10:'#ddc3b8',11:'#dac196',12:'#b8ceac'};
  const bg=cx.createLinearGradient(0,0,0,245);bg.addColorStop(0,palette[w]||'#c9d4cc');bg.addColorStop(1,'#e7dcc3');cx.fillStyle=bg;cx.fillRect(0,0,600,245);
  // Physical back wall, wooden activity surface, directional light and shadows.
  shape(0,0,600,14,'#5b7d78');shape(0,196,600,49,'#ad9374');shape(0,194,600,6,'#f4e5ca');
  const glass=cx.createLinearGradient(75,20,470,210);glass.addColorStop(0,'#fff6e2ad');glass.addColorStop(1,'#fff6e200');cx.fillStyle=glass;cx.fillRect(0,0,600,230);
  shape(38,44,524,144,'#576d6c29',14);shape(34,39,524,144,'#f4eddb',14);shape(44,49,504,124,'#e6e5d9',8);
  if(mode==='layout'){
   // Three spatially different work areas rather than identical menu cards.
   ['PAPER DESK','SUPPLIES','WELCOME'].forEach((title,i)=>{
    const X=138+i*162;
    oval(X,166,57,12,'#766a5650');
    shape(X-55,86,110,65,i<step?'#a2c7b0':'#c4a585',7);
    shape(X-47,93,94,45,'#e9d7b8',4);
    for(let j=0;j<4;j++)shape(X-37+j*19,103,15,25,j<i+1?'#aac7bf':'#f9edd1',2);
    shape(X-27,143,14,28,'#8e7457',3);shape(X+13,143,14,28,'#8e7457',3);
    words(title,X,84,12,'#34585c');
    if(i<step){oval(X+46,100,10,10,'#4f9175');words('✓',X+46,105,14,'#fff9e7');}
   });
  }else if(mode==='assemble'){
   // Three paper components physically build a non-food model bridge.
   const Xs=[145,300,455];
   for(let i=0;i<3;i++){
    const X=Xs[i];oval(X,172,60,9,'#7b66554a');shape(X-59,146,118,16,'#c39e7d',5);
    const done=i<step;
    if(i===0){shape(X-49,117,98,26,done?'#a6c8b7':'#f3dab2',3);line(X-45,131,X+44,131,'#7b9b98',2);}
    if(i===1){for(let q of [-28,15]){cx.fillStyle=done?'#81ad9a':'#ecd0ab';cx.beginPath();cx.moveTo(X+q,140);cx.lineTo(X+q+23,94);cx.lineTo(X+q+47,140);cx.fill();}}
    if(i===2){shape(X-45,103,90,13,done?'#8bad9e':'#ddc5aa',3);for(let j=0;j<3;j++)line(X-33,123+j*8,X+33,123+j*8,'#849b98',2);}
    words(['BASE','SUPPORTS','DISPLAY'][i],X,83,13);
    if(done){oval(X+52,90,10,10,'#4f9175');words('✓',X+52,95,14,'#fff9e7');}
   }
  }else if(mode==='stage'){
   // Distinct festival stations: hold bin, craft table and welcome arch.
   for(let i=0;i<3;i++){
    const X=138+i*162,done=i<step;
    oval(X,167,65,12,'#77675046');
    if(i===0){shape(X-50,112,100,53,done?'#88b7a7':'#c5ab85',5);shape(X-44,100,88,18,'#a77b66',3);words('HOLD',X,143,16,'#fff7e5');}
    if(i===1){shape(X-57,138,114,12,'#c9a786',4);for(let k=0;k<5;k++)shape(X-47+k*19,102,16,34,['#edcf9d','#b8d4d1','#d9b1c0'][k%3],3);
     shape(X-47,148,10,20,'#99795e',2);shape(X+36,148,10,20,'#99795e',2);}
    if(i===2){line(X-40,83,X-40,171,'#9e876b',7);line(X+40,83,X+40,171,'#9e876b',7);shape(X-45,83,90,44,done?'#87b1a1':'#edd5aa',5);words('WELCOME',X,109,13);}
    words(['STAFF HOLD','PAPER CRAFT','OPEN INVITE'][i],X,79,12);
    if(done){oval(X+52,91,10,10,'#4f9175');words('✓',X+52,96,14,'#fff9e7');}
   }
  }else if(mode==='inspect'){
   for(let i=0;i<3;i++){
    const X=143+i*157,done=i<step;
    oval(X,170,54,11,'#6d66504b');
    shape(X-50,107,100,60,done?'#a7bea9':'#bc9871',4);
    for(let k=0;k<4;k++)line(X-47,115+k*13,X+45,115+k*13,'#e1c39b',1);
    shape(X-22,118,44,32,done?'#e2f0e4':'#f6e5bc',2);
    words(['CARTON','RECORD','HOLD'][i],X,137,11,'#4a6867');
    if(done){oval(X+45,97,10,10,'#4f9175');words('✓',X+45,102,14,'#fff9e7');}
   }
  }else if(mode==='recipe'){
   for(let i=0;i<3;i++){
    const X=139+i*161,done=i<step;
    shape(X-54,76,108,96,done?'#a4c6b3':'#fff9e8',5);
    shape(X-44,88,88,13,done?'#4d8377':'#c3ac8b',2);
    for(let j=0;j<4;j++)line(X-42,112+j*13,X+42-(j%2)*26,112+j*13,'#9baaa6',2);
    if(i===1){oval(X+38,154,10,10,'#d8b577');words('!',X+38,159,16,'#775a40');}
    words(['RECIPE','CHANGES','STAFF REVIEW'][i],X,70,12);
    if(done){oval(X+44,91,10,10,'#4f9175');words('✓',X+44,96,14,'#fff9e7');}
   }
  }else if(mode==='wash'){
   shape(226,76,148,71,'#a2bcc2',14);oval(300,113,63,24,'#5a8d99');
   oval(300,117,48,17,'#a3dbe1');
   line(311,61,311,91,'#718d90',11);line(311,60,347,60,'#c5dbdd',9);line(347,60,347,84,'#c5dbdd',9);
   for(let i=0;i<(step===0?0:step===1?4:8);i++)oval(269+(i%4)*20,105+(i%3)*13,6,5,'#f9f6e3');
   if(step>=2)for(let i=0;i<6;i++){oval(341+(i%2)*7,90+i*7,3,6,'#86c8e6');}
   // The three labelled fixtures are the task controls; do not overlay another
   // phase label across the handwashing illustration.
   // Tap the real stations from left to right, or use the keyboard controls.
   for(let i=0;i<3;i++){
    const X=138+i*162,done=i<step;
    if(i===0){shape(X-34,110,68,50,'#b6d3c9',5);shape(X-18,95,36,20,'#7ea99e',3);}
    if(i===1){oval(X,128,32,18,'#d2ab87');for(let j=0;j<5;j++)oval(X-24+j*12,115,5,8,'#eac2a2');}
    if(i===2){line(X,96,X,125,'#8aa9ac',8);line(X,96,X+25,96,'#c6dcda',9);for(let j=0;j<3;j++)oval(X+17+j*7,132+j*7,2,6,'#83c5dc');}
    words(['SOAP','SCRUB','RINSE'][i],X,180,12,'#3c6870');
    if(done){oval(X+40,100,10,10,'#4f9175');words('✓',X+40,105,14,'#fff9e7');}
   }
  }else if(mode==='paint'){
   shape(169,53,264,120,'#9b8269',6);shape(179,60,244,105,'#fcf6df',4);
   for(let i=0;i<step;i++){cx.strokeStyle=['#7ca6a7','#d0a07a','#b19bc6'][i];cx.lineWidth=10;cx.lineCap='round';
    cx.beginPath();cx.moveTo(219+i*25,117-i*9);cx.quadraticCurveTo(284+i*18,71+i*14,360+i*5,114);cx.stroke();}
   shape(450,105,9,71,'#876c53',4);oval(456,102,12,17,'#b8899a');
  }else if(mode==='route'){
   const nodes=[[144,127],[300,78],[456,127]];
   nodes.forEach((p,i)=>{if(i&&step>=i)line(...nodes[i-1],...p,'#3b827a',8);oval(p[0],p[1],27,27,i<=step?'#e7ba74':'#c5d9d3');oval(p[0],p[1],19,19,i<step?'#4c9783':'#6d9eaa');words(String(i+1),p[0],p[1]+6,17,'#fffdf1')});
   words('START',144,174,12);words('STAFF',300,129,12);words('MEET',456,174,12);
  }else if(mode==='talk'){
   const messages=['LISTEN','RESPECT','INVITE'];for(let i=0;i<3;i++){
    const X=102+i*168;oval(X,99,34,34,i<step?'#96bfab':'#e3ccae');oval(X-9,96,3,3,'#435b60');oval(X+9,96,3,3,'#435b60');line(X-9,111,X+10,111,'#576b65',2);
    shape(X-53,139,106,23,i<step?'#478475':'#b7a38a',10);words(messages[i],X,155,13,'#fff9e7');}
  }else if(mode==='toss'){
   for(let i=0;i<3;i++){const X=146+i*154;oval(X,154,49,16,'#b9986e');line(X,152,X,98,'#987753',11);
    if(i<step){cx.strokeStyle=['#b96b70','#64929c','#cfb47a'][i];cx.lineWidth=10;cx.beginPath();cx.ellipse(X,116,40,13,0,0,Math.PI*2);cx.stroke();}
    else{oval(X,95,10,5,'#eee4cd');}
    words(i===0?'LEFT':i===1?'MIDDLE':'RIGHT',X,183,12);}
  }
  physicalOverlay(a);
  const title=a.spec.scenes[Math.min(step,2)];
  dlg.querySelector('#aq21-scenelabel').textContent=(step+1)+' / 3 · '+title;
 }

 // Each scene uses a real, bounded action after a reasoned choice. Never
 // infer a correct educational answer from a coordinate or an animation.
 const drags=new Set(['layout','assemble','stage','toss']);
 const centers={
  layout:[138,300,462],assemble:[145,300,455],stage:[138,300,462],
  toss:[146,300,454],inspect:[143,300,457],recipe:[139,300,461],
  route:[144,300,456],wash:[138,300,462]
 };
 const point=e=>{const b=art.getBoundingClientRect();return {x:(e.clientX-b.left)*600/b.width,y:(e.clientY-b.top)*245/b.height}};
 const at=(p,x,y,rx,ry)=>Math.abs(p.x-x)<=rx&&Math.abs(p.y-y)<=ry;
 const target=a=>({x:(centers[a.spec.mode]||[138,300,462])[a.step],y:a.spec.mode==='route'?(a.step===1?78:127):a.spec.mode==='toss'?118:130});
 function instruction(a){
  const m=a.spec.mode;
  if(drags.has(m))return m==='toss'?'Slide the ring from the tray onto the indicated peg.':'Carry the piece from the tray to the matching station.';
  if(m==='paint')return 'Draw a stroke inside the paper.';
  if(m==='wash'&&a.step===1)return 'Scrub back and forth across the hands.';
  if(m==='wash')return a.step===0?'Tap the soap dispenser.':'Tap the running-water station.';
  if(m==='route')return 'Tap the marked location on the map.';
  return 'Tap the matching record or object.';
 }
 function physicalOverlay(a){
  if(!a.armed||a.step>=3||a.spec.mode==='talk')return;
  const m=a.spec.mode,q=target(a);
  cx.save();
  cx.strokeStyle='#356d63';cx.lineWidth=2.5;cx.setLineDash([5,4]);
  if(m==='paint'){cx.strokeRect(179,60,244,105);}
  else{cx.beginPath();cx.ellipse(q.x,q.y,59,48,0,0,Math.PI*2);cx.stroke();}
  cx.setLineDash([]);
  if(drags.has(m)){
   shape(257,199,86,35,'#735b465d',7);shape(260,199,80,29,'#f8e6c3',6);
   const p=a.gesture?.last||{x:300,y:213};
   if(m==='toss'){
    cx.lineWidth=8;cx.strokeStyle='#af7277';cx.beginPath();cx.ellipse(p.x,p.y,25,8,0,0,Math.PI*2);cx.stroke();
   }else{
    shape(p.x-18,p.y-12,36,24,'#83b5a5',4);line(p.x-11,p.y-5,p.x+11,p.y-5,'#f6f3d9',2);
   }
  }
  if(a.gesture&&['paint','wash'].includes(m)&&a.gesture.points.length>1){
   const g=a.gesture;cx.strokeStyle=m==='paint'?'#b77e99':'#f7fbf2';cx.lineWidth=m==='paint'?9:6;cx.lineCap='round';cx.lineJoin='round';
   cx.beginPath();g.points.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke();
  }
  cx.restore();
 }
 function pointerDown(e){
  const a=running;if(!a||!a.armed||lock||e.button!==0||a.spec.mode==='talk')return;
  const p=point(e),m=a.spec.mode,q=target(a);
  const okay=drags.has(m)?at(p,300,213,45,22):m==='paint'?at(p,301,112,122,52):m==='wash'&&a.step===1?at(p,300,125,52,47):at(p,q.x,q.y,65,58);
  if(!okay){feedback.textContent=instruction(a);return}
  a.gesture={id:e.pointerId,start:p,last:p,points:[p],travel:0,valid:true};
  try{art.setPointerCapture(e.pointerId)}catch{}
  e.preventDefault();
 }
 function pointerMove(e){
  const a=running,g=a?.gesture;if(!g||g.id!==e.pointerId)return;
  const p=point(e),m=a.spec.mode;g.travel+=Math.hypot(p.x-g.last.x,p.y-g.last.y);g.last=p;
  if(m==='paint'&&!at(p,301,112,122,52))g.valid=false;
  if(m==='wash'&&a.step===1&&!at(p,300,125,58,53))g.valid=false;
  if(g.points.length<240)g.points.push(p);
  illustration();
 }
 function pointerUp(e){
  const a=running,g=a?.gesture;if(!g||g.id!==e.pointerId)return;
  const p=point(e),m=a.spec.mode,q=target(a);
  g.travel+=Math.hypot(p.x-g.last.x,p.y-g.last.y);
  const good=drags.has(m)?g.travel>35&&at(p,q.x,q.y,59,52):
   m==='paint'?g.valid&&at(p,301,112,122,52)&&g.travel>=40:
   m==='wash'&&a.step===1?g.valid&&at(p,300,125,58,53)&&g.travel>=65:
   at(p,q.x,q.y,65,58)&&g.travel<45;
  a.gesture=null;
  if(!good){illustration();feedback.textContent='Try again. '+instruction(a);return;}
  finishAction();
 }
 art.addEventListener('pointerdown',pointerDown);
 art.addEventListener('pointermove',pointerMove);
 art.addEventListener('pointerup',pointerUp);
 art.addEventListener('pointercancel',()=>{if(running){running.gesture=null;illustration()}});
 // No click listener: the pointerup action is applied exactly once, including
 // touch and painting. Native buttons provide the equivalent non-drag route.
 function render() {
  if(!running)return;
  const a=running,s=a.spec,task=s.steps[a.step];
  dlg.querySelector('#aq21-heading').textContent=s.title;
  dlg.querySelector('#aq21-world').textContent='Ally Quest · World '+a.world;
  dlg.querySelector('#aq21-verb').textContent=s.verb;
  dlg.querySelector('#aq21-count').textContent='Practice '+(a.step+1)+' of 3 · No timer';
  dlg.querySelector('#aq21-task').textContent=task[0];
  options.replaceChildren();
  task[1].forEach((label,i)=>{const b=btn(label,'aq21-choice');b.dataset.aq21Choice=String(i);
   if(i===task[2]&&window.__ALLY_ENABLE_QA===true)b.dataset.aq21Correct='yes';
   b.onclick=()=>choose(i,false);options.append(b);});
  feedback.textContent='Choose the action first. Then use the scene or the accessible action control.';
  illustration();
  options.querySelector('button')?.focus({preventScroll:true});
 }
 function choose(index,fromCanvas) {
  const a=running;if(!a||lock||a.armed)return;
  const task=a.spec.steps[a.step],answer=task[2];
  if(index!==answer){feedback.textContent='That would not complete this part of the practice. Look at the current objective and try another option.';return;}
  if(a.spec.mode==='talk'){finishAction();return;}
  a.armed=true;a.gesture=null;
  dlg.querySelector('#aq21-task').textContent=instruction(a);
  options.replaceChildren();
  const perform=btn('Perform this action','aq21-choice');perform.id='aq21-perform';perform.onclick=finishAction;options.append(perform);
  const change=btn('Choose again','aq21-choice');change.onclick=()=>{a.armed=false;render()};options.append(change);
  feedback.textContent='Your plan is ready. '+instruction(a)+' Or select Perform this action.';
  illustration();perform.focus({preventScroll:true});
 }
 function finishAction(){
  const a=running;if(!a||lock||(!a.armed&&a.spec.mode!=='talk'))return;
  a.armed=false;a.gesture=null;
  a.step++;illustration();
  if(a.step>=3){
   lock=true;
   feedback.textContent='Practice complete. Show the result to the responsible adult.';
   dlg.close();lock=false;
   const r=room,o=r&&roomObject(a.object);
   if(!r||r.task.id!==a.id||stage()!=='flagship-setup'||!o)return;
   r.aq21Completed=true;
   // Authoritative graph application is untouched. A completed mini-game
   // performs the exact preexisting use or 3-gesture edge, then adult review
   // remains required. No shortcut to done or invented progress.
   const edge=compiledPack.rooms[a.id].graph.nodes['flagship-setup'].edges[0];
   for(let k=0;k<(edge.kind==='gesture'?edge.n:1);k++){
    if(stage()!=='flagship-setup')break;
    underlying21(o);
   }
   if(r.peer){r.peer.hold=Math.max(r.peer.hold||0,1);r.peer.workTime=Math.max(r.peer.workTime||0,1.5);}
   roomMessage('You finished the physical practice. Ask the responsible adult to check the result.');
   roomHUD();
  }else render();
 }
 function open(r,object){
  const worldIndex=Number(r.task.id.slice(1,3)),spec=ACTS[worldIndex];
  if(!spec)return false;
  running={id:r.task.id,object,world:worldIndex,spec,step:0,armed:false,gesture:null};lock=false;
  render();dlg.showModal();dlg.querySelector('#aq21-close').focus({preventScroll:true});return true;
 }
 const underlying21=roomUse;
 roomUse=function(o){
  const r=room,f=flag();
  if(r&&f&&!r.aq21Completed&&o?.id===f.object&&stage()==='flagship-setup'&&!compiledPack.rooms[r.task.id]?.education?.emergency){
   if(!dlg.open)open(r,o.id);
   return;
  }
  return underlying21(o);
 };
 // The existing pathway is still authoritative for leaving and reopening
 // a room; cancelled practice never changes save progress or the graph.
 const oldLeave21=leaveRoom;
 leaveRoom=function(...args){if(dlg.open)dlg.close();return oldLeave21(...args)};
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE21_MECHANICS_QA={
  available:()=>Object.keys(ACTS).length,
  current:()=>running&&({id:running.id,mode:running.spec.mode,step:running.step,armed:running.armed}),
  active:()=>dlg.open,
  completed:()=>!!room?.aq21Completed
 };
}
