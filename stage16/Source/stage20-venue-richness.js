/* Stage 20 venue-specific, gameplay-linked scene richness.
 * Draws on the real 2.5D room canvas behind furniture. No extra collision
 * bodies, no fake medical/ingredient information and no new dependencies. */
if (compiledPack.worlds?.length===12) {
 const getVenue=()=>room&&compiledPack.rooms[room.task.id]?.venueDesign;
 const line=(a,b,c,d,col,w=1)=>rline(a,b,c,d,col,w);
 const block=(x,y,w,h,c,r=3)=>rrect(x,y,w,h,c,r);
 const oval=(x,y,w,h,c)=>rell(x,y,w,h,c);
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
