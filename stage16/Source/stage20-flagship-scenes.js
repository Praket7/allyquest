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
 const current=()=>room&&palettes[room.task.id]&&compiledPack.rooms[room.task.id]?.flagship;
 const box=(x,y,w,h,c,r=3)=>rrect(x,y,w,h,c,r);
 const stroke=(x,y,X,Y,c,w=1)=>rline(x,y,X,Y,c,w);
 const oval=(x,y,w,h,c)=>rell(x,y,w,h,c);
 const words=(str,x,y,w=230,size=12,c='#264854')=>spText(str,x,y,size,c,w);
 const star=(x,y,r,c)=>{rx.save();rx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.43:r;const X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q;if(k)rx.lineTo(X,Y);else rx.moveTo(X,Y)}rx.closePath();rx.fillStyle=c;rx.fill();rx.restore()};
 const sign=(x,y,w,h,fill,border)=>{rx.save();rx.shadowColor='#1d374b47';rx.shadowBlur=9;rx.shadowOffsetY=5;box(x-5,y-5,w+10,h+10,border,6);rx.restore();box(x,y,w,h,fill,4);box(x+7,y+7,w-14,h-14,'#fff9eb24',2);stroke(x+8,y+8,x+w-8,y+8,'#ffffffa9',1.5)};
 function bespokeWall(id,p){
  const [base,paper,accent,heading]=palettes[id];
  // These fixtures sit on the rear wall, behind the projected furniture and
  // physical actors. They cannot obscure a task item or change collision.
  sign(476,63,352,156,base,accent);
  box(488,74,328,24,accent,3);
  words(heading,652,91,315,16,'#fff8e7');
  switch(id){
   case 'w02-01':{
    for(let i=0;i<4;i++){let x=504+i*78;box(x,116,68,64,['#fff3d8','#e7f2e5','#f7e5da','#e0ecee'][i],4);box(x+7,124,54,8,accent,2);for(let j=0;j<3;j++)stroke(x+12,143+j*10,x+57,143+j*10,'#55767380',2);oval(x+34,172,9,4,'#d1bb75');}
    words('Everyone has a choice',654,208,300,13,'#3e5960');break;}
   case 'w03-01':{
    for(let i=0;i<3;i++){let x=504+i*98;box(x,134,78,55,['#b8a083','#d8c5a6','#a7b5af'][i],3);box(x+8,138,62,14,'#f7e6be',2);words(['LOT','DATE','HOLD'][i],x+39,149,57,11,'#365966');for(let j=0;j<3;j++)stroke(x+11,161+j*7,x+67,161+j*7,'#526b6e',1);}
    stroke(505,125,795,125,'#eef6e5',3);words('Check the actual delivery',653,209,296,12,'#3c5963');break;}
   case 'w04-01':{
    for(let i=0;i<5;i++){let x=507+i*58;box(x,130,44,50,'#916e58',4);oval(x+22,129,22,8,'#ead49f');oval(x+23,148,15,12,['#d9a66c','#e8c598','#c58e5d'][i%3]);stroke(x+9,163,x+34,163,'#ffe9bb',3);}
    words('Ingredients may change',652,206,295,13,'#60483b');break;}
   case 'w05-01':{
    box(544,108,216,79,'#254e62',6);box(556,119,193,58,'#466f79',3);words('HOME',607,135,70,10,'#f8e5b6');words('VISITORS',703,135,88,10,'#f8e5b6');words('02',607,167,65,29,'#fff4ca');words('02',703,167,65,29,'#fff4ca');for(let i=0;i<5;i++)oval(500+i*13,194,4,4,'#fce3ad');break;}
   case 'w06-01':{
    box(512,108,274,87,'#e9f4f1',4);for(let i=0;i<3;i++){const x=536+i*88;stroke(x,162,x+33,162,accent,2);box(x+9,127,26,32,['#b1d7d0','#c4d5e9','#d4c5d9'][i],3);oval(x+22,150,17,7,['#8bbdb7','#9db2d7','#ae9ec5'][i]);box(x+14,119,14,10,accent,2)}words('Observe · record · ask',653,210,290,12,'#375e70');break;}
   case 'w07-01':{
    for(let i=0;i<3;i++){let x=515+i*92;box(x,115,78,72,'#fff8e9',3);box(x+7,121,64,57,['#b5d4c6','#ddc1b7','#bfc7e8'][i],3);for(let j=0;j<4;j++)oval(x+18+j*12,152-(j%2)*9,12,9,['#80a898','#d69f85','#9d98bf'][i]);box(x+15,191,48,3,'#896e62',1)}break;}
   case 'w08-01':{
    box(504,110,298,86,'#25475f',3);for(let i=0;i<3;i++){const y=120+i*23;words(['ROUTE','MEET','STAFF'][i],548,y+10,76,12,'#d6e6cd');for(let j=0;j<6;j++)box(614+j*26,y+3,16,10,j<4?'#e2d395':'#7393a0',2);stroke(510,y+19,796,y+19,'#78949c',1)}break;}
   case 'w09-01':{
    for(let i=0;i<5;i++){let x=508+i*60;stroke(x,180,x,117,'#7e986d',2);for(let j=0;j<3;j++)oval(x-7+j*9,120+j*14,11,5,['#7eaa7a','#90b07a','#6d9276'][j]);box(x-20,181,41,12,'#b1946f',3)}words('Plan for everyone',655,210,278,12,'#55735b');break;}
   case 'w10-01':{
    for(let i=0;i<3;i++){let x=507+i*100;box(x,121,89,70,'#fff0d9',4);oval(x+44,135,12,12,['#ca9a83','#8cbaae','#b4a3ce'][i]);box(x+16,155,59,5,'#907d75',2);box(x+24,167,45,5,'#b7aca0',2)}words('Listen · respect · include',653,208,302,12,'#61576d');break;}
   case 'w11-01':{
    for(let i=0;i<5;i++){const x=500+i*62;stroke(x,106,x+31,129,accent,3);poly([[x,106],[x+31,129],[x+52,106]],['#b98d64','#79a9a0','#d1a5ad','#a99cc5','#d6be77'][i]);}
    for(let i=0;i<3;i++){oval(550+i*97,168,28,14,'#e6c58b');oval(550+i*97,165,21,9,['#b96e61','#7b9d99','#9a86bc'][i]);oval(550+i*97,162,12,4,'#f5dfac')}break;}
   case 'w12-01':{
    for(let i=0;i<6;i++){const x=508+i*52;star(x,143,16,['#ffe1a0','#d3b0a3','#90bfaa','#afacd1'][i%4]);stroke(x,111,x,126,accent,2)}words('Every friend belongs',651,190,298,16,'#426b66');break;}
  }
  for(const x of [487,814])for(const y of [72,208]){oval(x,y,2,2,'#fffbe5');stroke(x-2,y,x+2,y,'#4a686c',.8);}
 }
 const wall20=wallArt;
 wallArt=function(p,t){wall20(p,t);const id=room?.task.id;if(palettes[id]&&current())bespokeWall(id,p)};
 // The physical room changes after the player completes its flagship action.
 // This is painted behind people/items, never as a floating completion dialog.
 const ambient20=immersionAmbient;
 immersionAmbient=function(r,now){
  ambient20(r,now);
  if(!r||!current())return;
  const done=['flagship-review','done'].includes(r.trace?.graph?.node);
  const ready=r.trace?.graph?.node==='flagship-setup';
  if(!done&&!ready)return;
  const x=652,y=233;
  rx.save();
  rx.shadowColor=done?'#d9f0ad80':'#f5ddaa60';rx.shadowBlur=preferences.reducedMotion?0:done?12:6;
  box(x-162,y-14,324,27,done?'#315e55':'#725c42',6);
  stroke(x-154,y-9,x+154,y-9,done?'#a9d8bc':'#e9d5a5',1);
  words(done?'✓ Activity ready for adult review':'Now try the activity in the room',x,y+5,310,12,'#fff4d9');
  rx.restore();
 };
 const hud20=roomHUD;
 roomHUD=function(){
  hud20();if(!room||!current())return;
  if(room.trace?.graph?.node==='flagship-setup'){
   const goal=$('#aq-room-goal');goal.dataset.aq20Flagship='true';goal.setAttribute('aria-label',goal.textContent);
  }else $('#aq-room-goal')?.removeAttribute('data-aq20-flagship');
 };
 const css20=document.createElement('style');css20.id='aq20-gameplay-polish';css20.textContent=`
 #aq-room button:focus-visible{outline:3px solid #ffe3a5;outline-offset:3px}
 #aq-room .aq-room-goal{width:min(760px,calc(100% - 32px));padding:12px 18px;border:1px solid #f7e3b15c;border-radius:10px;background:#173d49d8;backdrop-filter:blur(9px);box-shadow:0 6px 25px #152d3540}
 #aq-room-goal{font-weight:750;line-height:1.35;letter-spacing:-.009em;text-wrap:balance}
 #aq-room-goal[data-aq20-flagship]{color:#fff3ca}
 #aq-room-feedback{color:#fff1d7;line-height:1.35}
 #aq-room .aq-room-head>div:first-child{background:#183e4ce0;border:1px solid #fff3d45c;backdrop-filter:blur(8px);box-shadow:0 3px 18px #16313a3a}
 #aq-room .aq-room-meter{background:#183e4ce0;backdrop-filter:blur(8px);border-color:#fff0cf52}
 @media(max-width:600px){#aq-room .aq-room-head{top:7px;left:8px;right:8px}#aq-room .aq-room-goal{bottom:8px;padding:9px 11px}#aq-room-goal{font-size:clamp(13px,3.8vw,17px)}#aq-room-feedback{font-size:12px}#aq-room .aq-room-controls button{min-height:46px;min-width:46px}}
 @media(max-height:450px) and (orientation:landscape){#aq-room .aq-room-goal{max-width:60%;bottom:5px;padding:5px 8px;left:6px;transform:none}#aq-room-goal{font-size:12px}#aq-room-feedback{font-size:10px}#aq-room .aq-room-controls{right:6px;bottom:6px}}
 @media(prefers-reduced-motion:reduce){#aq-room .aq-room-goal{transition:none!important}}
 `;document.head.append(css20);
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE20_FLAGSHIP_QA={id:()=>room?.task.id||null,scene:()=>!!current(),node:()=>room?.trace?.graph?.node||null,completed:()=>!!room&&['flagship-review','done'].includes(room.trace?.graph?.node),count:Object.keys(palettes).length};
}
