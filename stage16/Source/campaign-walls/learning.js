/* Full-viewport educational and environmental art direction. No changes to task rewards. */
const ROOM_LESSONS={
 station1:{title:'Ask before preparing',theme:'Teaching kitchen',why:'Food allergies are individual. Check the current ingredients and preparation plan with a trusted adult before handling food.',steps:['Tell an adult what you are preparing. They need to follow the individual allergy plan.','Keep the delivered tray separate until an adult checks it.','Current ingredients and preparation details help adults make informed decisions.','An adult reviews the individual plan; a game cannot tell you a food is safe.','Soap and water help remove food proteins from hands. In real life, wash for at least 20 seconds.','These are pretend ingredients supplied for this practice activity, not a real safe-food list.','Different people have different allergies; never assume an ingredient is suitable.','Mix only the practice ingredients that the adult supplied.','Covering the tray helps keep it separate; it does not prove safety.','Tell the adult what you did and wait for their instructions before serving.'],end:'Ask, check current information, wash hands, keep equipment separate, and let the responsible adult review.'},
 station2:{title:'Stop cross-contact',theme:'Equipment washroom',why:'Cross-contact happens when food proteins transfer from one food or surface to another, even when you cannot see them.',steps:['Used equipment may carry food proteins that cannot be seen.','Separate used utensils from unused equipment.','Keep used tongs out of the designated preparation area.','Use soap and water; wiping with a dry cloth is not enough.','Visible marks are only practice clues. Adults must follow the full cleaning and sanitizing procedure.','Keep adult-issued equipment separate from used items.','Ask an adult to check; looking clean is not proof that allergens are gone.'],end:'Separate used items, clean as directed, and ask an adult. Invisible food proteins can still be present.'},
 station3:{title:'Create together',theme:'Community mural studio',why:'A shared activity does not need to involve food. Everyone can help make the mural.',end:'Offer a non-food activity and invite everyone to participate in the way they choose.'},
 label1:{title:'Read the current label',theme:'Ingredient reading lab',why:'An ingredient list is evidence for an adult, not permission to eat. The fictional plan in this activity asks about milk.',steps:['Look at the package being used now, not a familiar brand or old label.','Read the full current ingredient list.','You found milk, the ingredient the adult needs to know about.','Keep the package separate until the adult reviews it.','Explain exactly what the label says and follow the adult’s directions.'],end:'Read each current label and bring the actual evidence to an adult.'},
 label2:{title:'When information is unclear',theme:'Package investigation lab',why:'Unclear ingredient information is a reason to stop and ask. An absent warning is not proof of safety.',steps:['Examine the current package.','Read all available information; do not guess about flavoring.','The flavoring details are unclear. This is evidence to share with the adult.','Set the item aside rather than offer it to someone.','Ask the adult to check the individual plan and obtain reliable information.'],end:'If information is missing, set the food aside and ask the responsible adult.'},
 label3:{title:'Recipes can change',theme:'Recipe change lab',why:'A familiar package may have a different ingredient list today. Recheck every time.',steps:['Inspect the newly delivered package.','Read the updated ingredient list.','Soy is the changed ingredient to report to the adult.','Keep the changed product aside until an adult checks it.','Report the new information; never rely on a previous approval.'],end:'A previous package check is not a guarantee for the next package.'},
 crafts:{title:'Make space for every friend',theme:'Garden craft greenhouse',why:'Inclusive activities use accessible materials and let friends join without eating or sharing food.',end:'Use non-food materials, make them reachable, and welcome everyone.'},
 music:{title:'Many ways to join',theme:'Music rehearsal pavilion',why:'A friend can participate by listening, clapping, playing or simply being there. Nobody has to eat to join.',end:'Invite friends without pressure and offer different ways to participate.'},
 welcome:{title:'Listen and include',theme:'Welcome and access studio',why:'Ask what a friend needs, make room, and never pressure them to eat something.',steps:['Listen first instead of deciding for your friend.','Make listening part of the welcome message.','Keep a clear route to the activity area.','Invite friends without asking them to eat.','Ask the teacher to check the arrangement.'],end:'Listen, make space, invite without pressure.'},
 game:{title:'Work as a team',theme:'Clue clubhouse',why:'A shared scavenger hunt can be fun without using food as a reward.',end:'Share the clues, not food. Everyone can contribute to the team.'},
 check:{title:'Put it all together',theme:'Festival friendship hall',why:'Bring food questions to a responsible adult and create non-food ways to join the celebration.',steps:['Do not make a food decision on your own. Bring the question to an adult.','Missing or unclear package information must be checked.','A non-food game gives friends another way to join.','Adults follow individual allergy plans and school procedures.','Celebrate with activities everyone can choose to join.'],end:'Ask an adult, check information, prevent cross-contact, and include everyone.'}
};
const commonLesson={paper:'Information helps the team understand what everyone needs.',sun:'Non-food decorations let everyone contribute.',star:'A shared non-food activity can include more friends.',heart:'Make an activity welcoming, not dependent on eating.',markers:'Place supplies where friends can reach them.',box:'Clear the activity area so people can move through it.',stand:'Read the plan so the group can participate together.',clap:'Clapping is one way to join; listening is welcome too.',drum:'Music is a shared non-food activity.',bell:'Different sounds give the group different roles.',box1:'Find clues through exploration, not food rewards.',box2:'Explore together and share discoveries.',box3:'Everyone can contribute a different clue.',balloon:'A non-food clue is part of the team’s shared goal.',map:'Share the map so everyone can help solve the hunt.',scarf:'The team can use the scarf as a non-food prop.',adult:'Invite people to join in a way they choose.'};
const lessonText=(r,i)=>{const l=ROOM_LESSONS[r.task.id],s=r.plan.steps[i];return s?.lesson||l.steps?.[i]||commonLesson[s?.id]||l.why};
const lessonNode=document.createElement('div');lessonNode.id='aq-room-lesson';lessonNode.innerHTML='<span class="aq-lesson-eyebrow">WHY IT MATTERS</span><span id="aq-lesson-title"></span><p id="aq-lesson-body"></p>';roomEl.querySelector('.aq-room-goal').prepend(lessonNode);
const lessonProgress=document.createElement('div');lessonProgress.className='aq-progress';lessonProgress.innerHTML='<i></i>';$('#aq-room-meter').after(lessonProgress);
const oldHUD=roomHUD;roomHUD=function(){oldHUD();if(!room)return;const l=ROOM_LESSONS[room.task.id],done=room.step===room.plan.steps.length;$('#aq-lesson-title').textContent=done?'Take it with you':l.title;$('#aq-lesson-body').textContent=done?l.end:room.step===0?l.why:lessonText(room,room.step-1);lessonProgress.firstChild.style.width=`${room.step/room.plan.steps.length*100}%`;lessonProgress.setAttribute('aria-label',`${room.step} of ${room.plan.steps.length} complete`)};
const oldAdvance=roomAdvance;roomAdvance=function(message){if(!room)return;const s=room.plan.steps[room.step],l=ROOM_LESSONS[room.task.id],txt=lessonText(room,room.step);oldAdvance((s.id==='adult'?roomObject('adult').label+' · ': '✓ ')+txt);if(room.step===room.plan.steps.length)roomMessage('Lesson complete. Return outside to unlock the checkpoint.');};
// Every room receives an original architectural identity, with fixtures behind the rear collision boundary.
const ROOM_LOOK={
 station1:['#e8dfcc','#d9d4c4','#3f6a70','CULINARY CLASSROOM','kitchen'],station2:['#dbe5e4','#cbd9d5','#426b72','WASH & EQUIPMENT','wash'],station3:['#f1e0c9','#e7cbb8','#865f68','COMMUNITY MURAL','mural'],label1:['#e1ebeb','#d4e2e4','#376f84','INGREDIENT READING','reading'],label2:['#e8e9dd','#d9ded2','#617864','PACKAGE INVESTIGATION','investigate'],label3:['#e2e1ef','#d6d9e4','#66628a','RECIPE CHANGE LAB','compare'],crafts:['#dfeadb','#c9dbc6','#467552','GARDEN CRAFTS','greenhouse'],music:['#ebdfd5','#ddc8bd','#775771','MUSIC REHEARSAL','music'],welcome:['#efe8d7','#e5d4b9','#496c84','WELCOME STUDIO','welcome'],game:['#dde7e8','#cbd8dc','#39677b','CLUE CLUBHOUSE','club'],check:['#efe4d5','#e1cebc','#78536e','FESTIVAL HALL','festival']};
function panel(x,y,w,h,fill='#e9e4d4'){rrect(x-3,y-3,w+6,h+6,'#514c4366',4);rrect(x,y,w,h,rgrad(0,y,h,fill,'#f7f1e0'),3);rline(x+3,y+3,x+w-3,y+3,'#ffffffa0',1)}
function paperNotice(x,y,w,h,title,lines,accent){panel(x,y,w,h);rrect(x,y,w,23,accent,3);spText(title,x+w/2,y+16,12,'#fff',w-12);for(let i=0;i<lines.length;i++){rell(x+12,y+36+i*18,3,3,accent);spText(lines[i],x+w/2+3,y+40+i*18,11,'#394a4d',w-25)}}
function shelfLine(x,y,w){rrect(x,y,w,6,'#655747',2);rrect(x,y,w,2,'#dec9a5',1);for(let i=0;i<2;i++)poly([[x+15+i*(w-35),y+6],[x+35+i*(w-35),y+6],[x+15+i*(w-35),y+19]],'#62594d')}
function jarAt(x,y,h,col,label){rell(x,y,16,4,'#302b2630');rrect(x-14,y-h,28,h,rgrad(0,y-h,h,'#e5e5dc',col),4);rrect(x-15,y-h-4,30,8,'#78858b',3);rrect(x-11,y-h+14,22,15,'#f7f0d9',2);spText(label,x,y-h+24,8,'#45565b',20);rline(x-9,y-h+5,x-9,y-4,'#ffffff70',2)}
// One wall substrate, painted before any signs, windows or cabinets.
// Palette selection modifies the material itself, never the finished scene.
function cleanWallColor(base, accent, fraction) {
 if(!/^#[0-9a-f]{6}$/i.test(base)||!/^#[0-9a-f]{6}$/i.test(accent))return base;
 const a=parseInt(base.slice(1),16),b=parseInt(accent.slice(1),16);
 return '#'+[16,8,0].map(k=>Math.round(((a>>k)&255)*(1-fraction)+((b>>k)&255)*fraction).toString(16).padStart(2,'0')).join('');
}
// Paint all wall architecture into one bounded raster before rendering furniture.
// A wall painter cannot shade or overdraw the walkable floor.
const cleanWallEvidence=new Map();
function renderCleanWall(id,painter,preview=false){
 const im=document.createElement('canvas');im.width=1280;im.height=306;
 const target=rx;
 try{
  rx=im.getContext('2d');painter();
  if(window.__ALLY_ENABLE_QA===true){
   const pixels=rx.getImageData(0,0,im.width,im.height).data;
   let opaque=true;for(let i=3;i<pixels.length;i+=4)if(pixels[i]!==255){opaque=false;break}
   im.wallProof={width:im.width,height:im.height,opaque,wallOnly:im.height===FLOOR};
   if(!preview)cleanWallEvidence.set(id,im.wallProof);
  }
 }finally{rx=target}
 target.drawImage(im,0,0);return im;
}
function cleanWallBase(wall,lower,accent,kind,id) {
 const design=compiledPack.livingWorlds?.interiors?.[id];
 const palette=design?.palette,variant=design?(design.chapter+design.episode)%3:0;
 if(palette){wall=cleanWallColor(wall,palette[1],.20);lower=cleanWallColor(lower,palette[2],.22);accent=cleanWallColor(accent,palette[6],.18);}
 const tile=['kitchen','lab','cafeteria','bakery','science','clinic','factory','cafe'].includes(kind);
 rrect(0,0,1280,306,rgrad(0,0,306,wall,lower),0);
 texRect(tile?'ceramic':'plaster',0,22,1280,276,.14);
 rrect(0,0,1280,17,accent,0);rrect(0,17,1280,5,'#f6eedb',0);
 const dado=cleanWallColor(accent,lower,.31);
 rrect(0,225,1280,73,dado,0);
 if(variant===0){for(let x=0;x<1280;x+=88)rline(x,231,x,296,'#00000016',1);}
 else if(variant===1){rline(0,252,1280,252,'#ffffff28',1);rline(0,274,1280,274,'#00000014',1);}
 else {for(let x=0;x<1280;x+=160)rline(x,228,x,296,'#ffffff23',2);}
 rrect(0,222,1280,5,accent,0);rrect(0,298,1280,8,accent,0);
 rline(0,299,1280,299,'#f6eedb',1.4);
}
const roomWallMessages={station1:'ASK FIRST • CHECK THE PLAN',station2:'STOP FOOD PROTEIN TRANSFER',station3:'ART WITHOUT FOOD',label1:'CURRENT INGREDIENT EVIDENCE',label2:'MISSING DETAILS? ASK',label3:'NEW RECIPE • NEW CHECK',crafts:'CHECK CRAFT MATERIALS',music:'KEEP FOOD & INSTRUMENTS APART',welcome:'NO PRESSURE TO EAT',game:'SHARE CLUES, NOT FOOD',check:'ASK • CHECK • INCLUDE • SPEAK UP'};
function cleanLegacyWall(t,kind,id){
 cleanWallBase(t.wall,t.tile,t.trim,kind,id);
 // Leave the actual exit and its sign clear. Both windows are intentional
 // openings, and neither overlaps the central teaching area.
 wallWindow(270,53,168,132,t);windowScene(270,53,168,132);
 wallWindow(955,53,205,132,t);windowScene(955,53,205,132);
 uniqueWall(t,kind,id);
}
function uniqueWall(t,kind,id){const v=ROOM_LOOK[id],type=v[4],accent=v[2];
 // Replace center banner and decorative area without changing wall or window geometry.
 rrect(454,30,372,43,accent,5);spText(v[3],640,47,15,'#fff8e4',340);spText(roomWallMessages[id],640,63,10,'#fff8e4',350);
 if(type==='wash'){rrect(472,82,339,145,'#dce7e5',4);texRect('steel',477,86,329,137,.57);for(let i=0;i<3;i++){let x=492+i*103;panel(x,99,95,89,'#d5e4df');rrect(x+7,106,81,18,['#9b684e','#537c8a','#527d65'][i],2);spText(['USED','WASH','SEPARATE'][i],x+47,119,10,'#fff',80);for(let j=0;j<3;j++)rline(x+14,137+j*12,x+76,137+j*12,'#83979a',2)}shelfLine(475,225,332);paperNotice(833,82,87,95,'REMEMBER',['Soap + water','Adult checks'],accent);}
 else if(type==='kitchen'){shelfLine(478,227,333);for(let i=0;i<6;i++)jarAt(502+i*56,225,27+i%3*10,['#c5a66d','#9daeb1','#aa8564'][i%3],['A','B','C'][i%3]);paperNotice(835,184,80,102,'ASK FIRST',['Check plan','Wash hands','Keep apart'],accent);}
 else if(['reading','investigate','compare'].includes(type)){rrect(475,82,330,139,'#54717c',4);rrect(482,89,316,124,'#e8efeb',2);if(type==='reading'){paperNotice(492,99,142,104,'CURRENT LABEL',['Ingredients','Read every time','Ask an adult'],accent);for(let i=0;i<3;i++)jarAt(660+i*42,198,45,['#aaaf92','#b99a7c','#8ba6af'][i],'A'+(i+1));}else if(type==='investigate'){paperNotice(494,99,145,104,'NEED DETAILS',['Missing details?','Set aside','Ask an adult'],accent);rrect(655,104,132,90,'#374c56',3);rrect(662,112,118,72,'#b9d4d4',2);spText('INFORMATION',721,136,10,'#435c64');spText('?',721,170,30,'#4a6a71');}else{paperNotice(492,98,143,107,'OLD RECIPE',['Past information','Do not rely on it'],accent);paperNotice(646,98,143,107,'NEW RECIPE',['Read today','Report changes'],accent);}shelfLine(473,224,335);}
 else if(type==='greenhouse'){rrect(469,80,342,149,'#6f9584',3);rrect(476,87,328,135,rgrad(0,87,135,'#bce0dc','#d5e3b5'),2);for(let i=0;i<5;i++){let x=484+i*77;rline(x,88,x,220,'#738d78',3);plant(x+20,220,.65)}rline(476,146,804,146,'#7f9c87',4);paperNotice(829,98,90,93,'GROW',['Make room','Invite all'],accent);}
 else if(type==='music'){rrect(470,80,340,145,'#5c465d',4);for(let i=0;i<16;i++)rrect(475+i*21,83,18,140,rgrad(0,83,140,i%2?'#9a718d':'#785670','#4c4054'),1);for(let i=0;i<5;i++)rline(513,110+i*12,765,110+i*12,'#f1e3c4',1.2);for(let i=0;i<7;i++){let x=530+i*35,y=139-i%3*10;rell(x,y,5,4,'#f8ead0');rline(x+4,y,x+4,y-26,'#f8ead0',2)}shelfLine(470,225,340);paperNotice(827,100,89,87,'JOIN IN',['Listen','Play'],accent);}
 else if(type==='mural'||type==='welcome'){panel(475,82,330,142,'#d6c3a1');for(let i=0;i<4;i++){let x=490+i*77,y=107+(i%2)*12;panel(x,y,63,73,['#efc8ab','#dbe4c0','#d5d2ed','#f2dfb3'][i]);if(type==='mural'){rstar(x+32,y+30,19,['#e4ad48','#9cb5ad','#c18a93','#8a9eb7'][i]);}else{spText(['LISTEN','INVITE','SPACE','CHOICE'][i],x+31,y+30,10,'#49616a',60);rline(x+10,y+44,x+53,y+44,'#6b847d',2)}}shelfLine(475,225,330);}
 else if(type==='club'){for(let i=0;i<4;i++){let x=471+i*85;rrect(x,84,80,137,rgrad(0,84,137,['#7da4a9','#8e9eae','#aaa0b5','#a9b394'][i],'#516974'),4);rrect(x+7,92,66,119,'#ffffff17',3);for(let j=0;j<4;j++)rline(x+17,105+j*4,x+63,105+j*4,'#415d66',1.7);rline(x+63,155,x+63,172,'#e6dbbd',3);spText('TEAM '+(i+1),x+40,139,10,'#fff',70)}}
 else if(type==='festival'){rrect(464,82,350,143,'#6c4b67',4);for(let i=0;i<14;i++)rrect(470+i*24,84,21,138,rgrad(0,84,138,i%2?'#a37b98':'#8b637e','#543e53'),1);panel(515,111,250,75,'#f5dfaf');spText('EVERYONE BELONGS',640,143,17,'#69566d',240);spText('ASK • CHECK • INCLUDE',640,165,11,'#69566d',240);for(let i=0;i<9;i++)poly([[470+i*39,85],[506+i*39,85],[488+i*39,104]],['#e5b75b','#83b5b3','#c48d9d'][i%3]);}
}
const richerShellCache=new Map();realisticRoomShell=function(t,kind){const id=room.task.id,v=ROOM_LOOK[id],key=id+'-'+materialRevision;let im=richerShellCache.get(key);if(!im){im=document.createElement('canvas');im.width=1280;im.height=720;const prev=rx;rx=im.getContext('2d');const themed={...t,wall:v[0],tile:v[1],trim:v[2],name:v[3]};renderCleanWall(id,()=>cleanLegacyWall(themed,kind,id));floorDraw(themed);backCabinets(themed,kind); // continue the floor to the visible front edge, never a dark letterbox.
 const wood=['art','hall'].includes(kind);for(let x=0;x<1280;x+=128){const p=[[x,sy(SZ)],[x+128,sy(SZ)],[x+132,720],[x-4,720]];poly(p,themed.floor[1]);texFace(wood?'oak':'ceramic',p,.83);poly(p,'#36291f15','#6b645771',1)}rline(0,sy(SZ),1280,sy(SZ),'#81796c88',1);rx=prev;if(richerShellCache.size>=11)richerShellCache.clear();richerShellCache.set(key,im)}rx.drawImage(im,0,0)};
/* Rear-wall fixtures are built from geometry and stay inside the existing rear solid. */
function roomRearDetail(t,id){const type=ROOM_LOOK[id][4];const A=sx(260,42),B=sx(1075,42),Y=sy(42),W=B-A;
 if(type==='wash'){ // commercial wash area, not another cooking range
  const x=667,z=21;box3(x,z,214,42,82,'#9bafb4','#576b76','#dce5e5');let a=sx(x,z),b=sy(z)-82;for(let i=0;i<2;i++){let xx=a-47+i*94;rrect(xx-41,b-7,82,25,rgrad(0,b-7,25,'#d8e2e2','#73878c'),6);rrect(xx-34,b-3,68,16,'#52676b',4);rell(xx,b+5,6,3,'#b0c5c8');rline(xx,b-10,xx,b-30,'#82999d',6);rline(xx,b-30,xx+13,b-30,'#cedede',5)}for(let i=0;i<2;i++){let xx=a-75+i*76;rline(xx,Y-56,xx+58,Y-56,'#e2ebea',3);rline(xx,Y-13,xx+58,Y-13,'#566d71',1)}spText('WASH AREA',a,Y-31,11,'#e6f2ee',140);}
 else if(type==='greenhouse'){for(let i=0;i<5;i++){let x=A+W*(i+.5)/5;let y=Y-84;box3(310+i*168,21,123,35,18,'#a18658','#71624b','#947c52',72);for(let j=0;j<3;j++)plant(x-30+j*30,y,.40)}}
 else if(type==='music'){let x=A+W*.50;for(let i=0;i<3;i++){let xx=x-100+i*100;rrect(xx-29,Y-73,58,62,rgrad(0,Y-73,62,'#5e4e55','#3a353e'),4);rell(xx,Y-53,16,16,'#252c30');rell(xx,Y-53,11,11,'#6c7374');rell(xx,Y-24,8,8,'#242e32');}for(let i=0;i<5;i++)rline(A+28+i*24,Y-72,A+28+i*24,Y-34,'#e9ddc7',9);}
 else if(type==='club'||type==='mural'||type==='welcome'){for(let i=0;i<6;i++){let x=A+W*(i+.5)/6;const c=['#94a9a7','#c79a7e','#bdac7d','#8ea1b7','#a19db6','#9aaf91'][i];rrect(x-35,Y-63,70,46,rgrad(0,Y-63,46,c,'#596867'),4);rrect(x-37,Y-66,74,7,'#ebdbc4',2);rrect(x-22,Y-47,44,12,'#f0e7cf',2);spText(type==='club'?'CLUES':type==='mural'?'ART':'SUPPLIES',x,Y-38,8,'#43545b',42)}}
 else if(type==='festival'){for(let i=0;i<4;i++){let x=A+W*(i+.5)/4,y=Y-83;for(let j=0;j<3;j++){rrect(x-34+j*6,y-7-j*4,68,8,['#c68c92','#e8c285','#a8c4bc'][j],2)}rrect(x-29,Y-56,58,37,'#76566c',3);spText('ACTIVITIES',x,Y-33,9,'#f8e9cf',56)}}
 else if(['reading','investigate','compare'].includes(type)){for(let i=0;i<3;i++){let x=A+W*(i+.8)/3.5,y=Y-81;const c=type==='compare'?'#9487b2':type==='investigate'?'#8eae9d':'#90b4c6';rrect(x-40,y-23,80,24,rgrad(0,y-23,24,'#e3ecea','#78929b'),3);rrect(x-33,y-19,47,14,c,2);spText(type==='compare'?'VERSION':type==='investigate'?'REVIEW':'LABEL',x-9,y-9,8,'#233e46',46);rell(x+28,y-12,5,5,'#566d75')}}
}
const originalRear=backCabinets;backCabinets=function(t,kind){originalRear(t,kind);roomRearDetail(t,room.task.id)};
// Distinguish the current rationale from the last action, and explain why a wrong item does not advance.
const lessonHUD2=roomHUD;roomHUD=function(){lessonHUD2();if(!room)return;let s=room.plan.steps[room.step];if(s&&room.step>0)$('#aq-lesson-body').textContent=lessonText(room,room.step);};
const oldUse=roomUse;roomUse=function(o){if(!room||roomBusy||!o)return oldUse(o);const r=room,s=r.plan.steps[r.step],old=r.step,carried=r.carry;oldUse(o);if(!s||!room||room.step!==old)return;if(s.kind==='move'&&carried&&o.id!==s.to&&o.id!==carried)roomMessage('Keep the item separate. '+lessonText(r,old));else if(o.id!==s.id&&s.kind!=='move')roomMessage('That is not the evidence or person needed here. '+(r.task.id.startsWith('label')?'Read the actual current label and follow the fictional plan.':lessonText(r,old)));};
