/* Stage 20 venue-specific, gameplay-linked scene richness.
 * Draws on the real 2.5D room canvas behind furniture. No extra collision
 * bodies, no fake medical/ingredient information and no new dependencies. */
if (compiledPack.worlds?.length===12) {
 const getVenue=()=>room&&compiledPack.rooms[room.task.id]?.venueDesign;
 const line=(a,b,c,d,col,w=1)=>rline(a,b,c,d,col,w);
 const block=(x,y,w,h,c,r=3)=>rrect(x,y,w,h,c,r);
 const oval=(x,y,w,h,c)=>rell(x,y,w,h,c);
 const pick=(i,n)=>(i%n+n)%n;
 const accent=['#7e9e9a','#ac8b68','#ad8d9c','#9caa78','#8196b1'];
 const smallStar=(x,y,c)=>{rx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:10;i?rx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):rx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}rx.closePath();rx.fillStyle=c;rx.fill()};
 function sceneProps(d){
   const n=d.episode,world=d.world,chapter=d.chapter;
   // Narrow mid-wall set-dressing: visually subordinate to the actual equipment.
   // Same world has a consistent material language; each venue varies its items.
   const x=492+(n%3)*24,y=186-(n%2)*12,shade=accent[pick(chapter.length+n,accent.length)];
   rx.save();rx.globalAlpha=.83;
   if(world===2){ // School: stationery and pupil-made activity materials
    block(x,y,188,5,'#a58a68',2);
    for(let i=0;i<5;i++){let X=x+15+i*32;block(X-7,y-27-(i%2)*9,20,27+(i%2)*9,['#d7b79a','#e2d9aa','#b2cabc'][i%3],3);
      line(X-2,y-18,X+8,y-18,'#6f8d86',1.3);oval(X+4,y-29-(i%2)*9,3,3,shade)}
   }else if(world===3){ // Market: weighed boxes and coded receiving seals
    for(let i=0;i<4;i++){let X=x+i*47;block(X,y-33,37,37,i%2?'#b28c68':'#cfb18b',2);
      line(X+4,y-20,X+32,y-20,'#efe2bc',2);block(X+5,y-13,27,8,'#f2e3c5',1);
      for(let j=0;j<5;j++)line(X+9+j*4,y-11,X+9+j*4,y-6,'#667978',1);}
   }else if(world===4){ // Bakery: sheet metal pans and warm ceramic mixing tools
    line(x,y-45,x+185,y-45,'#817366',4);
    for(let i=0;i<4;i++){let X=x+18+i*44;line(X,y-45,X,y-27,'#8f8982',2);
      oval(X,y-17,19,10,['#bc9c79','#aeb2b0','#d0ad87'][i%3]);oval(X,y-19,14,7,'#efdfb8');}
   }else if(world===5){ // Gym: row of numbered equipment hooks
    line(x,y-44,x+188,y-44,'#6e8790',4);
    for(let i=0;i<5;i++){let X=x+19+i*35;line(X,y-44,X,y-30,'#b3c5c4',3);
      oval(X,y-20,10,10,['#ac8472','#adc2ad','#d1bd87'][i%3]);line(X-5,y-20,X+5,y-20,'#f9edd7',1.5);}
   }else if(world===6){ // Laboratory: actual labeled capped tubes (illustrative)
    line(x,y-46,x+183,y-46,'#758f9d',4);
    for(let i=0;i<6;i++){let X=x+13+i*29;block(X,y-43,17,34,'#d5e9e3a9',3);
      block(X+2,y-25,13,14,['#97beba','#b3b4d5','#d6c093'][i%3],2);block(X+3,y-47,11,5,'#91adb3',1);}
   }else if(world===7){ // Arts: rotating palette of paint cups and work-in-progress swatches
    for(let i=0;i<5;i++){let X=x+12+i*36;block(X,y-31,29,30,'#e6d9c4',3);
      oval(X+14,y-18,8,9,['#aa7ba0','#72a7a4','#d59b83','#b9b26f'][i%4]);
      line(X+2,y+2,X+26,y+2,'#a18b77',2);}
   }else if(world===8){ // Transit: timetable light points with physically connected route
    block(x,y-45,190,45,'#516c7b',3);
    line(x+17,y-19,x+172,y-19,'#d2d6c2',2);
    for(let i=0;i<6;i++){let X=x+18+i*30;oval(X,y-19,5,5,i===n?'#e4c07b':'#9cc8b5');
      block(X-9,y-37,19,7,'#a6b7bd',1);}
   }else if(world===9){ // Park: living trellis and planter silhouettes
    line(x,y-48,x+194,y-48,'#8a9c7d',3);
    for(let i=0;i<6;i++){let X=x+12+i*32;line(X,y-47,X+4,y-3,'#9cae88',2);
      for(let j=0;j<3;j++)oval(X+((j+i)%2?9:-6),y-34+j*12,9,5,'#7fa47a');}
   }else if(world===10){ // Helping Hands: pinned activity ribbons, no personal details
    line(x,y-47,x+194,y-47,'#a99686',3);
    for(let i=0;i<5;i++){let X=x+13+i*36;block(X-9,y-43,26,41,['#dbc9b1','#b9d0c1','#c6cad8'][i%3],2);
      oval(X+4,y-38,3,3,'#ba9688');line(X-3,y-25,X+10,y-25,'#8c9894',1.5);}
   }else if(world===11){ // Fairgrounds: non-food rosettes suspended from game booth
    line(x,y-49,x+190,y-49,'#a98772',3);
    for(let i=0;i<5;i++){let X=x+14+i*36;line(X,y-49,X,y-31,'#b89675',2);
      smallStar(X,y-20,['#e2bb87','#acd0b4','#d4a5a8','#aeb8d1'][i%4]);}
   }else if(world===12){ // Finale: warm paper bunting; no medical authorization
    line(x,y-46,x+188,y-42,'#b09580',2);
    for(let i=0;i<6;i++){let X=x+i*32;poly([[X,y-45],[X+28,y-44],[X+13,y-20]],['#f0c584','#a5bd9c','#d6aab6','#a8bad9'][i%4]);}
   }
   rx.restore();
 }
 // Existing world geometry is authoritative. Draw the environmental layer
 // during wall finishing and keep it out of front-to-back sorting.
 const priorArchitecture=architecturalDetail;
 architecturalDetail=function(theme,kind){
   priorArchitecture(theme,kind);
   const d=getVenue();if(d)sceneProps(d);
 };
 // Physical manipulation feedback: tied to the actual object hit region,
 // action timer and task state, not a generic floating score animation.
 const priorProp=drawDetailedItem;
 drawDetailedItem=function(o){
   priorProp(o);
   const r=room;if(!r||r.actionObject!==o.id||r.actionTime<=0||preferences.reducedMotion)return;
   const progress=Math.max(0,Math.min(1,1-r.actionTime/1.15));
   rx.save();
   if(o.type==='board'||o.type==='paper'||o.type==='notice'){
     // The note is physically pressed against the paper/easel.
     const ty=o.type==='board'?-100:-46;
     rx.translate(0,ty);
     rx.rotate((1-progress)*-.07);
     block(-17+(1-progress)*14,-5,34,27,'#f6eed6',3);
     line(-11+(1-progress)*14,1,11+(1-progress)*14,1,'#6c9189',2);
     line(-11+(1-progress)*14,8,6+(1-progress)*14,8,'#91a5a1',2);
   }else if(o.type==='package'||o.type==='label'){
     // Inspection: a paper evidence tab unfolds from the actual package.
     block(6,-83-10*progress,30,21,'#f6e5be',2);
     for(let i=0;i<3;i++)line(12,-76-10*progress+i*6,29,-76-10*progress+i*6,'#728c88',1);
   }else if(o.type==='sponge'){
     for(let i=0;i<4;i++)oval(-17+i*11,-34-Math.sin(progress*Math.PI)*8,3,3,'#a9dce5');
   }
   rx.restore();
 };
 // Autonomous companions have venue-dependent work rhythms, rather than one
 // universally randomized loop. The original AI still owns path planning,
 // yielding, dwell and actual actor positions.
 const priorCrewIntent=crewIntent;
 crewIntent=function(r,p,helper){
   const original=priorCrewIntent(r,p,helper);
   const d=r&&compiledPack.rooms[r.task.id]?.venueDesign;
   if(!d||helper||r.crew?.phase!=='routine'||r.education?.emergency)return original;
   const clock=Math.floor((r.crew.clock||0)/7);
   const beat=(clock+d.episode+d.world)%4;
   if([3,4,6].includes(d.world))return ['check supplies','organize','visit a friend','rest'][beat];
   if([2,7,10].includes(d.world))return ['visit a friend','organize','check supplies','rest'][beat];
   if([5,9,11].includes(d.world))return ['organize','visit a friend','rest','check supplies'][beat];
   return ['visit a friend','check supplies','organize','rest'][beat];
 };
 // The results overlay already contains the authored adventure lesson.
 // Remove the redundant legacy sentence and its duplicate next-level teaser:
 // the prominent Next Adventure control already communicates progression.
 const previousComplete20=winLevel;
 winLevel=function(...args){
   previousComplete20(...args);
   if(loadedLevel<25||!world?.state?.winning)return;
   const panel=$('#overlay .panel'),story=panel?.querySelector('.aq-story-end');
   if(!story)return;
   const legacy=[...panel.querySelectorAll('p')].find(p=>p.textContent?.startsWith('You helped the Ally Crew!'));
   if(legacy)legacy.remove();
   const next=story.textContent.indexOf(' Next: ');
   if(next>=0)story.textContent=story.textContent.slice(0,next);
 };
 if(window.__ALLY_ENABLE_QA===true){
   window.ALLY_STAGE20_VENUE_QA={active:()=>!!getVenue(),id:()=>room?.task.id||null,world:()=>getVenue()?.world||null};
 }
}
