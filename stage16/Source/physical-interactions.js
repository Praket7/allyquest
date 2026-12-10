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
 dlg.innerHTML='<div class="aq21-stage"><header class="aq21-head"><div><small id="aq21-world"></small><h2 id="aq21-heading"></h2><p id="aq21-verb"></p></div><button id="aq21-close" type="button" aria-label="Leave this practice activity">✕</button></header><div class="aq21-art"><canvas id="aq21-canvas" width="1200" height="490" role="img" aria-label="Physical practice scene"></canvas><div id="aq21-scenelabel" aria-live="polite"></div></div><div class="aq21-panel"><div class="aq21-count" id="aq21-count"></div><p class="aq21-task" id="aq21-task"></p><div id="aq21-options" class="aq21-options"></div><p class="aq21-feedback" id="aq21-feedback" aria-live="polite"></p></div></div>';
 document.body.append(dlg);
 const CSS=document.createElement('style');CSS.id='aq21-activity-style';CSS.textContent=[
 '#aq21-activity{position:fixed;inset:0;margin:auto;max-width:min(94vw,790px);max-height:min(92dvh,850px);width:760px;padding:0;border:3px solid #dfcfae;border-radius:18px;box-shadow:0 20px 90px #0c2637ad;background:#f9f1de;color:#254959;overflow:auto;overscroll-behavior:contain}',
 '#aq21-activity::backdrop{background:#102d3799;backdrop-filter:blur(2px)}',
 '.aq21-stage{display:flex;flex-direction:column;min-height:0}.aq21-head{display:flex;gap:10px;justify-content:space-between;align-items:start;padding:16px 21px 9px;background:#eae0c9}',
 '.aq21-head small{display:block;color:#57777a;text-transform:uppercase;letter-spacing:.12em;font:800 11px system-ui}.aq21-head h2{font:800 clamp(22px,3.4vw,32px)/1.14 system-ui;margin:4px 0;color:#244d57}.aq21-head p{font:500 14px/1.4 system-ui;margin:5px 0 0;color:#567477}',
 '#aq21-close{flex:0 0 42px;width:42px;height:42px;color:#234651;border:1px solid #9faf9f;border-radius:50%;background:#fff9eb;cursor:pointer;font-size:22px}',
 '.aq21-art{position:relative;overflow:hidden;background:linear-gradient(180deg,#a9c5c1,#dfe0c9);border-block:2px solid #d1c9ac}.aq21-art canvas{width:100%;height:auto;display:block;aspect-ratio:600/245;touch-action:none}',
 '#aq21-scenelabel{position:absolute;top:6px;left:10px;pointer-events:none;max-width:calc(100% - 20px);padding:3px 8px;background:#f8f0d9e8;border:1px solid #c6bda5;border-radius:8px;color:#305b60;font:700 12px system-ui}',
 '.aq21-panel{padding:14px 21px 18px}.aq21-count{font:800 11px system-ui;letter-spacing:.11em;text-transform:uppercase;color:#678787}.aq21-task{font:750 clamp(16px,2vw,20px)/1.35 system-ui;color:#264e57;margin:8px 0 13px}',
 '.aq21-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.aq21-options button{cursor:pointer;min-height:65px;border-radius:11px;border:2px solid #a1b4ad;background:#fffdf3;color:#25505b;padding:11px;font:700 14px/1.25 system-ui;box-shadow:0 3px 0 #b5c8bc}',
 '.aq21-options[data-phase=action]{grid-template-columns:repeat(2,minmax(0,1fr))}.aq21-options[data-phase=action] #aq21-perform{background:#e5efe2;border-color:#74998c}',
 '.aq21-options button:hover{background:#f0f7e9;border-color:#548783}.aq21-options button:focus-visible,#aq21-close:focus-visible{outline:3px solid #2b706a;outline-offset:2px}',
 '.aq21-feedback{min-height:24px;color:#536f68;font:600 13px/1.45 system-ui;margin:11px 0 0}',
 '@media(max-width:550px){#aq21-activity{width:calc(100vw - 14px);max-width:none;max-height:96dvh;border-radius:12px}.aq21-head{padding:11px 13px 7px}.aq21-head h2{font-size:22px}.aq21-art canvas{max-height:none}.aq21-panel{padding:12px 13px 14px}.aq21-options,.aq21-options[data-phase=action]{grid-template-columns:1fr;gap:6px}.aq21-art #aq21-scenelabel{display:none}.aq21-options button{min-height:46px;padding:8px 12px;font-size:13px}.aq21-task{font-size:16px;margin:5px 0 7px}.aq21-feedback{margin-top:6px;font-size:12px}}',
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

 // Original high-resolution artwork, drawn in logical 600x245 coordinates.
 // Each prop remains aligned with the separately validated pointer hit region.
 const tint=(y,h,top,bottom)=>{const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,top);g.addColorStop(1,bottom);return g};
 const polygon=(pts,fill,stroke)=>{cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(...p):cx.moveTo(...p));cx.closePath();cx.fillStyle=fill;cx.fill();if(stroke){cx.strokeStyle=stroke;cx.lineWidth=1;cx.stroke()}};
 const shadow=(x,y,wx,hy)=>{cx.save();cx.translate(x,y);cx.scale(1,hy/wx);const g=cx.createRadialGradient(0,0,2,0,0,wx);g.addColorStop(0,'#2c413852');g.addColorStop(.65,'#2c413825');g.addColorStop(1,'#2c413800');oval(0,0,wx,wx,g);cx.restore()};
 const outline=(x,y,w,h,color,r=5)=>{cx.beginPath();cx.roundRect(x,y,w,h,r);cx.strokeStyle=color;cx.lineWidth=1;cx.stroke()};
 function slab(x,y,w,h,top,side,front){
  polygon([[x,y],[x+w,y],[x+w+8,y-8],[x+8,y-8]],top,'#61574437');
  polygon([[x+w,y],[x+w+8,y-8],[x+w+8,y+h-8],[x+w,y+h]],side,'#61574437');
  shape(x,y,w,h,front,3);line(x+2,y+2,x+w-2,y+2,'#ffffff70',1);
 }
 function tag(x,y,text){shape(x-45,y-13,90,20,'#fff5dfdf',4);outline(x-45,y-13,90,20,'#8c9d8d6d',4);words(text,x,y+1,10,'#385c59')}
 function completed(x,y){oval(x,y+1,11,11,'#254e473c');oval(x,y,10,10,tint(y-10,20,'#83bba0','#40765e'));line(x-4,y,x-1,y+3,'#fff8e5',2.4);line(x-1,y+3,x+5,y-4,'#fff8e5',2.4)}
 function paper(x,y,w,h,head,done){
  shadow(x+w*.5,y+h+4,w*.65,9);shape(x+2,y+2,w,h,'#7d71574c',3);shape(x,y,w,h,tint(y,h,'#fffdf4','#e9dcc1'),3);
  shape(x+7,y+8,w-14,14,done?'#5f927f':'#9d8772',2);words(head,x+w/2,y+19,10,'#fffdf0');
  for(let j=0;j<4;j++)line(x+10,y+32+j*9,x+w-10-(j%2)*16,y+32+j*9,'#83968b',1.3);
  polygon([[x+w-14,y+h],[x+w,y+h-14],[x+w,y+h]],'#d3c5a6');
 }
 function boxCarton(x,y,w,h,hold){
  const top=hold?'#d4af7b':'#e6c497',side=hold?'#947558':'#a58260',front=tint(y,h,'#cda77c','#af865e');
  shadow(x+w*.52,y+h+7,w*.74,11);slab(x,y,w,h,top,side,front);
  polygon([[x+w*.42,y],[x+w*.58,y],[x+w*.58+8,y-8],[x+w*.42+8,y-8]],'#f0ddbaac');
  shape(x+w*.42,y,w*.16,h,'#e3c79e90',1);
  for(let j=0;j<3;j++)line(x+3,y+7+j*12,x+w-3,y+7+j*12,'#6b533715',1);
  shape(x+12,y+14,w-24,27,'#fff4d9',2);
  words(hold?'STAFF HOLD':'DELIVERY',x+w/2,y+27,9,hold?'#815739':'#42625d');line(x+18,y+33,x+w-18,y+33,'#9e9b87',1.3);
 }
 function ring(x,y,col,sc=1){
  cx.save();cx.translate(x,y);cx.scale(sc,sc);cx.strokeStyle='#4b4c3b42';cx.lineWidth=11;cx.beginPath();cx.ellipse(0,3,34,12,0,0,2*Math.PI);cx.stroke();
  cx.strokeStyle=col;cx.lineWidth=10;cx.beginPath();cx.ellipse(0,0,34,12,0,0,2*Math.PI);cx.stroke();
  cx.strokeStyle='#fff1d36b';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(0,-2,34,12,0,Math.PI*1.02,Math.PI*1.98);cx.stroke();cx.restore();
 }
 function sprite(who,x,y,h,pose,face){
  // Draw only the established in-game atlas (no replacement portraits).
  const prev=rx;rx=cx;try{roomSprite(who,x,y,h,pose,face)}finally{rx=prev}
 }
 function illustration(){
  if(!running)return;
  const a=running,mode=a.spec.mode,step=a.step,w=a.world;
  cx.setTransform(2,0,0,2,0,0);cx.clearRect(0,0,600,245);
  const palettes={2:['#a9c4bd','#e7d7b6','#a68869'],3:['#a6c1c5','#dbe1d7','#77918e'],4:['#d7b78f','#e8cfaa','#a37d57'],5:['#a9c5c9','#d8e7e2','#799b9f'],6:['#abcad6','#dce6db','#819aa4'],7:['#d6bbce','#f0d9c3','#ab8b79'],8:['#aac6d1','#dce7df','#809aa0'],9:['#b5d1b1','#e5dec3','#8b9d78'],10:['#d8b9ae','#e7d4c2','#b09382'],11:['#ddbf93','#edddba','#a6885d'],12:['#b7c9a7','#eadbb5','#8d9b75']};
  const [wall,desk,edge]=palettes[w]||palettes[2];
  shape(0,0,600,245,tint(0,245,wall,'#eee4cb'),0);
  // Backdrop is a small, tactile working nook rather than a generic card.
  // Side stiles and light shafts make the material edges and depth visible.
  shape(0,0,600,7,edge,0);line(0,8,600,8,'#ffffff75',1);
  for(let k=0;k<6;k++){
   const x=17+k*108;shape(x,12,7,65,'#fff7e42a',1);
   line(x+8,13,x+8,72,'#51645d24',1);
  }
  polygon([[31,11],[123,11],[305,195],[227,195]],'#fff9df2a');
  polygon([[462,9],[540,9],[430,195],[363,195]],'#fff9df13');
  shadow(300,192,284,19);
  // Recessed 3-D worktop, not an outline covering the scene.
  polygon([[40,43],[557,43],[585,194],[15,194]],tint(43,151,desk,'#f1e3c6'),'#9c8e73a0');
  polygon([[15,194],[585,194],[585,211],[15,211]],tint(194,17,edge,'#655d4a'),'#867459');
  shape(0,211,600,34,tint(211,34,'#bfab8b','#9b8668'),0);
  line(17,194,583,194,'#fffae8d9',2);
  for(let j=0;j<7;j++)line(31-j*2,62+j*19,569+j*2,62+j*19,'#a48e6e18',.8);
  for(let j=0;j<22;j++){const x=(j*73)%540+28,y=47+(j*31)%142;line(x,y,Math.min(569,x+21+j%5*9),y+1,'#fcf2d42b',.8);}
  const done=i=>i<step;
  if(mode==='layout'){
   const xs=[138,300,462];
   xs.forEach((X,i)=>{
    const y=124;shadow(X,174,64,11);shape(X-47,y+2,10,46,tint(y,46,'#b89b73','#86674c'),3);shape(X+38,y+2,10,46,tint(y,46,'#b89b73','#86674c'),3);
    slab(X-59,y-4,118,16,'#f5dfb6','#9d7e60',tint(y-4,16,'#c9a779','#a4815f'));
    if(i===0){
     shape(X-33,87,66,33,'#d5aa7e',3);shape(X-30,83,60,35,'#fff6dc',4);
     line(X,84,X,117,'#a49880',1.5);
     for(let j=0;j<3;j++){line(X-24,91+j*6,X-5,91+j*6,'#9aada4',1);line(X+5,91+j*6,X+24,91+j*6,'#9aada4',1)}
    }else if(i===1){
     shape(X-34,93,68,30,tint(93,30,'#9cbeab','#779787'),4);
     for(let j=0;j<5;j++){let q=X-24+j*12;line(q,115,q+2,78-(j%3)*3,['#c08078','#7aa6b2','#d6b168','#9fae81','#b699bf'][j],5);polygon([[q-1,78-(j%3)*3],[q+5,78-(j%3)*3],[q+2,71-(j%3)*3]],'#d9bd95')}
    }else{
     shape(X-44,72,88,47,tint(72,47,'#bf9c71','#967758'),4);shape(X-39,76,78,39,'#fbf0d6',2);
     words('EVERYONE',X,90,9);words('CAN JOIN',X,104,11,'#427762');
    }
    tag(X,62,['PAPER DESK','SUPPLIES','WELCOME'][i]);if(done(i))completed(X+47,83)
   });
  }else if(mode==='inspect'){
   boxCarton(90,101,104,65,false);
   shape(245,76,110,94,tint(76,94,'#a88c6d','#826b54'),5);paper(254,83,92,83,'RECEIVING',done(1));shape(287,72,26,9,'#8d9e9d',3);
   boxCarton(408,101,103,65,true);shape(400,93,118,12,tint(93,12,'#aaba9d','#749785'),3);line(405,96,513,96,'#ffffff9c',1.4);
   ['DELIVERY','CURRENT RECORD','HOLD FOR STAFF'].forEach((v,i)=>{const X=[143,300,457][i];tag(X,64,v);if(done(i))completed(X+48,81)});
  }else if(mode==='recipe'){
   const xs=[139,300,461],names=['CURRENT RECIPE','SUPPLIER CHANGE','STAFF TICKET'];
   xs.forEach((X,i)=>{shadow(X,171,59,10);shape(X-55,71,110,100,tint(71,100,'#b49a76','#7e6b54'),5);paper(X-47,77,94,88,['RECIPE','CHANGE','HOLD'][i],done(i));shape(X-13,67,26,9,tint(67,9,'#d8ddcf','#8d9b93'),3);
    if(i===1){shape(X-26,140,52,16,'#e5b979',2);words('NEW SOURCE',X,151,8,'#72503d')}
    tag(X,57,names[i]);if(done(i))completed(X+49,82)
   });
  }else if(mode==='wash'){
   shadow(138,169,57,9);shape(106,101,64,64,tint(101,64,'#a9d1c6','#669b98'),10);shape(112,119,52,26,'#f2efd7',4);words('SOAP',138,136,12,'#4c716c');
   shape(125,88,26,16,tint(88,16,'#b7d1c5','#719b92'),4);line(138,89,138,76,'#9ebcb2',6);line(138,76,160,76,'#d7e4d8',6);line(160,76,160,83,'#b0d0c1',5);
   shadow(300,172,82,11);shape(225,95,150,76,tint(95,76,'#d1e0e1','#77989f'),16);oval(300,131,62,28,tint(104,55,'#536e7b','#92c6cd'));oval(300,134,52,21,'#b5dbe1');
   for(let i=0;i<2;i++){
    const x=278+i*43,y=133+(i?4:-2);cx.save();cx.translate(x,y);cx.rotate(i?-.32:.38);shape(-12,-10,25,30,tint(-10,30,'#eec8a1','#bf9274'),9);
    for(let j=0;j<4;j++)shape(-12+j*6,-21-(j%2)*3,6,17,tint(-24,17,'#f2d3ae','#d0a280'),3);
    oval(i?-13:13,2,7,4,'#dcb291');cx.restore();
   }
   if(step>0||a.armed&&step===1)for(let j=0;j<10;j++){let x=267+(j*19)%67,y=113+(j*13)%33;oval(x,y,4+j%3,4+j%2,'#fff9e6df');oval(x-1,y-1,1.6,1.6,'#ffffff')}
   shadow(462,170,55,9);shape(418,141,88,24,tint(141,24,'#d1e3df','#88abb0'),6);
   oval(462,144,37,10,'#668e9b');oval(462,144,29,6,'#acd5d9');
   line(438,142,438,99,'#6e8990',13);line(437,141,437,99,'#bed6d8',8);line(438,98,478,98,'#cfe2de',11);line(478,98,478,115,'#abc8ce',10);
   if(step>=2||a.armed&&step===2)for(let j=0;j<7;j++){oval(476+j%2*5,119+j*4,2.3,4,'#85cfe5');line(476+j%2*5,119+j*4,477+j%2*5,116+j*4,'#d4f5fa',1)}
   ['SOAP','SCRUB','RINSE'].forEach((v,i)=>{const X=[138,300,462][i];tag(X,62,v);if(done(i))completed(X+45,82)});
  }else if(mode==='assemble'){
   const xs=[145,300,455];
   xs.forEach((X,i)=>{shadow(X,174,61,11);slab(X-57,151,114,13,'#e5c497','#8d795a',tint(151,13,'#c7a17a','#937756'));
    if(i===0){slab(X-42,126,84,20,'#f7e0b8','#a28a64',done(i)?'#a2be9e':'#d8bd94');line(X-38,132,X+38,132,'#f6eed3',1)}
    if(i===1){for(const q of [-31,13]){polygon([[X+q,148],[X+q+20,96],[X+q+43,148]],done(i)?'#a9c9ac':'#e4c397','#977b58');polygon([[X+q+20,96],[X+q+27,92],[X+q+49,143],[X+q+43,148]],'#927c5b80');line(X+q+4,143,X+q+20,102,'#fff5d9a0',1.4)}}
    if(i===2){shape(X-48,142,96,9,'#bca481',3);for(const q of [-39,25])polygon([[X+q,142],[X+q+12,106],[X+q+26,142]],'#99bdad','#648d84');slab(X-49,105,98,12,'#f7e3ba','#927b5c',done(i)?'#81b69b':'#c5b08e');for(let j=0;j<6;j++)line(X-43+j*16,105,X-36+j*16,100,'#806f5836',1)}
    tag(X,61,['MODEL BASE','SUPPORTS','DISPLAY MODEL'][i]);if(done(i))completed(X+46,80)
   });
  }else if(mode==='paint'){
   shadow(300,175,150,10);shape(167,53,268,123,tint(53,123,'#c2a584','#8e7358'),5);shape(174,58,254,111,'#eee2bd',3);
   shape(179,60,244,105,tint(60,105,'#fffcef','#f4ebd1'),2);outline(179,60,244,105,'#c4bba0',2);
   cx.save();cx.beginPath();cx.rect(180,61,242,103);cx.clip();
   for(let i=0;i<step;i++){
    const color=['#609a9d','#ca9568','#ae86b5'][i];cx.strokeStyle=color;cx.lineWidth=8;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();
    const pts=a.strokes?.[i];if(pts?.length>1)pts.forEach((p,j)=>j?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));else{cx.moveTo(219+i*25,117-i*9);cx.quadraticCurveTo(284+i*18,71+i*14,360+i*5,114)}cx.stroke();
   }cx.restore();
   oval(106,126,43,24,tint(103,47,'#ecd7ac','#b7976e'));oval(91,118,7,5,'#e6d4b0');for(let j=0;j<4;j++)oval(105+j%2*18,111+Math.floor(j/2)*17,8,6,['#609a9d','#ca9568','#ae86b5','#e9c16d'][j]);
   cx.save();cx.translate(464,130);cx.rotate(.27);shape(-4,-18,9,62,tint(-18,62,'#bd976c','#896f56'),3);shape(-5,-27,11,12,'#b5c4bb',2);oval(0,-36,7,14,'#8c7089');cx.restore();
  }else if(mode==='route'){
   shadow(300,178,232,11);shape(77,48,446,131,'#a08e73',8);shape(82,52,436,121,tint(52,121,'#fcf9e8','#d8e6d6'),5);
   for(let i=0;i<8;i++){const x=96+i*55;line(x,59,x,166,'#b3c4b733',1)}for(let i=0;i<4;i++)line(90,68+i*28,515,68+i*28,'#b3c4b73b',1);
   line(104,130,492,130,'#bfc2ac',7);line(300,78,300,157,'#a9bcb0',7);line(144,127,300,78,'#bfc2ac',7);line(300,78,456,127,'#bfc2ac',7);
   const nodes=[[144,127],[300,78],[456,127]];
   nodes.forEach((p,i)=>{if(i&&step>=i)line(...nodes[i-1],...p,'#498c7b',6);
    oval(p[0],p[1]+2,19,19,'#526c6543');oval(p[0],p[1],18,18,done(i)?'#4c967d':'#8baaa9');oval(p[0],p[1],13,13,'#f8f2da');words(String(i+1),p[0],p[1]+4,12,'#3a6662')});
   words('START',144,153,10);words('STAFF',300,105,10);words('MEET',456,153,10);
   shape(100,59,82,17,'#f9f4dd',3);words('GROUP MAP',141,71,10,'#426e6c');
  }else if(mode==='talk'){
   const names=[room?.peer?.who||'maya',room?.hero||'ethan',room?.crew?.helper?.who||'ari'];
   // Existing character sprites make the situation about people, not emoji.
   names.forEach((who,i)=>{const X=[138,300,462][i];shadow(X,167,49,9);sprite(who,X,160,112,done(i)?5:0,i===2?-1:1);tag(X,177,['LISTEN','RESPECT','INVITE'][i]);if(done(i))completed(X+40,85)});
  }else if(mode==='toss'){
   const ringCols=['#bc7476','#639ca7','#d2b36c'];
   [146,300,454].forEach((X,i)=>{
    shadow(X,166,61,12);
    oval(X,155,46,18,tint(137,36,'#ebc88d','#ad895f'));oval(X,150,43,13,tint(137,26,'#f2d9a6','#d0a16e'));
    shape(X-6,93,12,61,tint(93,61,'#e2bf8a','#ae875c'),5);line(X-3,99,X-3,149,'#f4ddba9b',2);oval(X,94,6,3,'#ffedc4');
    if(done(i))ring(X,115,ringCols[i]);
    tag(X,180,['LEFT','MIDDLE','RIGHT'][i]);
   });
  }else if(mode==='stage'){
   boxCarton(88,105,100,64,true);
   shadow(300,174,61,12);shape(257,139,10,32,'#917457',3);shape(333,139,10,32,'#917457',3);slab(241,134,118,12,'#eed3aa','#8c755b','#c1a17b');
   for(let j=0;j<5;j++){const x=250+j*20;shape(x,102,15,30,['#e8cd98','#a7c8bd','#d0a6b5'][j%3],2);line(x+3,107,x+12,107,'#fff7e1',1)}
   shadow(462,175,59,10);shape(418,80,9,93,tint(80,93,'#c2a480','#997c5f'),3);shape(497,80,9,93,tint(80,93,'#c2a480','#997c5f'),3);
   shape(414,79,96,50,tint(79,50,'#cfdbc0','#90b89c'),5);outline(418,83,88,42,'#fff7dc85',3);words('WELCOME',462,101,13,'#345f55');words('ALL FRIENDS',462,115,9,'#345f55');
   ['STAFF HOLD','CRAFT TABLE','WELCOME SIGN'].forEach((v,i)=>{const X=[138,300,462][i];tag(X,62,v);if(done(i))completed(X+47,80)});
  }
  physicalOverlay(a);
  const title=a.spec.scenes[Math.min(step,2)];
  dlg.querySelector('#aq21-scenelabel').textContent=Math.min(step+1,3)+' / 3 · '+title;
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
   if(m==='toss')ring(p.x,p.y,['#bc7476','#639ca7','#d2b36c'][a.step],.68);
   else {
    shadow(p.x,p.y+10,25,5);
    if(m==='assemble'){
     if(a.step===1)polygon([[p.x-15,p.y+8],[p.x,p.y-14],[p.x+15,p.y+8]],'#c7d4ae','#7b957f');
     else slab(p.x-18,p.y-7,36,11,'#f4dfb7','#9f8b68','#bbcfad');
    }else if(m==='stage'&&a.step===0)boxCarton(p.x-17,p.y-10,34,21,true);
    else{
     shape(p.x-19,p.y-13,38,26,tint(p.y-13,26,'#fff9e3','#d6c4a2'),3);
     for(let j=0;j<3;j++)line(p.x-13,p.y-6+j*6,p.x+13-(j%2)*6,p.y-6+j*6,'#7a9d90',1.5);
    }
   }
  }
  if(a.gesture&&['paint','wash'].includes(m)&&a.gesture.points.length>1){
   const g=a.gesture;cx.strokeStyle=m==='paint'?['#609a9d','#ca9568','#ae86b5'][a.step]:'#f7fbf2';cx.lineWidth=m==='paint'?9:6;cx.lineCap='round';cx.lineJoin='round';
   cx.beginPath();g.points.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.stroke();
  }
  cx.restore();
 }
 function pointerDown(e){
  const a=running;if(!a||!a.armed||a.gesture||lock||e.button!==0||!e.isPrimary||a.spec.mode==='talk')return;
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
  if(good&&m==='paint')a.strokes[a.step]=[...g.points,p];
  a.gesture=null;
  if(!good){illustration();feedback.textContent='Try again. '+instruction(a);return;}
  finishAction();
 }
 art.addEventListener('pointerdown',pointerDown);
 art.addEventListener('pointermove',pointerMove);
 art.addEventListener('pointerup',pointerUp);
 const cancelGesture=()=>{if(running?.gesture){running.gesture=null;illustration();feedback.textContent='Action cancelled. Try again or use Perform this action.'}};
 art.addEventListener('pointercancel',e=>{if(running?.gesture?.id===e.pointerId)cancelGesture()});
 art.addEventListener('lostpointercapture',e=>{if(running?.gesture?.id===e.pointerId)cancelGesture()});
 window.addEventListener('blur',cancelGesture);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelGesture()});
 // No click listener: the pointerup action is applied exactly once, including
 // touch and painting. Native buttons provide the equivalent non-drag route.
 const directMiddle=new Set(['layout','assemble','paint','toss']);
 function render() {
  if(!running)return;
  const a=running,s=a.spec,task=s.steps[a.step];
  dlg.querySelector('#aq21-heading').textContent=s.title;
  dlg.querySelector('#aq21-world').textContent='Ally Quest · World '+a.world;
  dlg.querySelector('#aq21-verb').textContent=s.verb;
  dlg.querySelector('#aq21-count').textContent='Practice '+(a.step+1)+' of 3 · No timer';
  dlg.querySelector('#aq21-task').textContent=task[0];
  options.dataset.phase='choice';options.replaceChildren();
  if(a.step===1&&directMiddle.has(s.mode)){armPhysical(a,true);return}
  task[1].forEach((label,i)=>{const b=btn(label,'aq21-choice');b.dataset.aq21Choice=String(i);
   if(i===task[2]&&window.__ALLY_ENABLE_QA===true)b.dataset.aq21Correct='yes';
   b.onclick=()=>choose(i,false);options.append(b);});
  feedback.textContent='Choose a response. Then try it in the scene.';
  illustration();
  options.querySelector('button')?.focus({preventScroll:true});
 }
 function choose(index,fromCanvas) {
  const a=running;if(!a||lock||a.armed)return;
  const task=a.spec.steps[a.step],answer=task[2];
  if(index!==answer){feedback.textContent='That would not complete this part of the practice. Look at the current objective and try another option.';return;}
  if(a.spec.mode==='talk'){finishAction();return;}
  armPhysical(a,false);
 }
 function armPhysical(a,direct){
  a.armed=true;a.gesture=null;
  dlg.querySelector('#aq21-task').textContent=instruction(a);
  options.dataset.phase='action';options.replaceChildren();
  const perform=btn(a.spec.mode==='paint'?'Paint a stroke':a.spec.mode==='toss'?'Place the ring':a.spec.mode==='assemble'?'Place the piece':a.spec.mode==='layout'?'Arrange the supplies':'Perform this action','aq21-choice');perform.id='aq21-perform';perform.onclick=finishAction;options.append(perform);
  if(!direct){const change=btn('Choose again','aq21-choice');change.onclick=()=>{a.armed=false;render()};options.append(change)}
  feedback.textContent=a.spec.mode==='wash'?'Practice only, not a full handwash. You can also select Perform this action.':'Use the scene, or tap the action button.';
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
  clearInputs();roomKeys.clear();roomPointer=null;r.path=[];r.pending=null;r.target=null;r.afterPick=null;
  running={id:r.task.id,object,world:worldIndex,spec,step:0,armed:false,gesture:null,strokes:[]};lock=false;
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
