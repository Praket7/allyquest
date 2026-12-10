/* Ally Quest Stage 21B — expressive physical performances for existing heroes
   and autonomous companions. Uses existing approved sprite atlases and collision. */
if (compiledPack.worlds?.length===12) {
 const venue=()=>room&&compiledPack.rooms[room.task.id]?.venueDesign;
 const oldSprite21=roomSprite;
 roomSprite=function(who,x,y,h,pose=0,face=1) {
  const r=room,show=!!(r&&venue()),motion=show&&!preferences.reducedMotion;
  if(!show)return oldSprite21(who,x,y,h,pose,face);
  const k=performance.now(),moving=pose>=1&&pose<=4;
  let yy=y,lean=0,scale=1;
  if(motion&&moving){const stride=k/145;yy-=Math.abs(Math.sin(stride))*Math.min(3.7,h*.027);
   lean=Math.sin(stride)*.012;}
  else if(motion&&pose===0){scale=1+Math.sin(k/900+(h%5))*.005;}
  else if(motion&&pose===13){lean=Math.sin(k/210)*.017;}
  // Every effect is anchored to the previous physical feet position;
  // native hitboxes and collision remain untouched.
  rx.save();
  rx.translate(x,y);rx.rotate(lean);rx.translate(-x,-y);
  rx.save();rx.globalAlpha=.6;
  const shadow=rx.createRadialGradient(x,y+1,1,x,y+1,h*.28);
  shadow.addColorStop(0,'#20353b4d');shadow.addColorStop(1,'#20353b00');
  rx.fillStyle=shadow;rx.beginPath();rx.ellipse(x,y+3,h*.27,h*.057,0,0,2*Math.PI);rx.fill();
  rx.restore();
  oldSprite21(who,x,yy,h*scale,pose,face);
  rx.restore();
 };
 // Enrich the already-autonomous peer and helper performances. Existing crew
 // goals, A* paths, yielding, and event policy remain the authoritative logic.
 const oldCrewDraw21=crewDraw;
 crewDraw=function(r,p,layers,moving,helper) {
  oldCrewDraw21(r,p,layers,moving,helper);
  const d=r&&compiledPack.rooms[r.task.id]?.venueDesign;
  if(!d||!p)return;
  const atWork=p.workTime>0&&p.workTarget;
  const talk=p.hold>0||(r.trace?.graph?.node==='flagship-review'&&!helper);
  if(!atWork&&!talk)return;
  const task=p.workTarget;
  layers.push({z:p.z+.005,draw:()=>{
   const X=sx(p.x,p.z),Y=sy(p.z),h=130*zscale(p.z),face=p.face||1;
   rx.save();
   if(atWork) {
    // Physical occupational props change by location. Drawn directly next
    // to the hand in world-space (not a floating HUD or fabricated food).
    const xx=X+face*h*.28,yy=Y-h*.47;
    rx.translate(xx,yy);
    rx.rotate(preferences.reducedMotion?0:Math.sin(performance.now()/320)*.095);
    if([2,8,10].includes(d.world)){ // plan, timetable, activity schedule
     rrect(-19,-23,37,29,'#f9ebca',3);rrect(-15,-18,29,21,'#fff9e9',2);
     for(let i=0;i<3;i++)rline(-9,-13+i*6,9+(i%2)*3,-13+i*6,'#73918b',1.6);
     rell(-12,-13,3,3,'#8fb5a6');
    }else if([3,4,6].includes(d.world)){ // inventory clipboard with no food approval
     rrect(-16,-27,33,38,'#b48665',3);rrect(-11,-22,24,29,'#f8f0d6',1);
     rrect(-5,-27,11,5,'#7c8d8e',2);
     for(let i=0;i<3;i++)rline(-7,-13+i*7,8,-13+i*7,'#8da3a1',1.3);
    }else if([5,11].includes(d.world)){ // team strategy / game tickets
     rell(0,-7,19,10,'#f0dab3');rline(-11,-7,10,-7,'#7e9f9e',2);
     for(let i=0;i<3;i++)rell(-9+i*9,-12,2,2,'#ba8d6e');
    }else{ // paper craft and festival activity invitation
     poly([[-17,-19],[12,-26],[20,3],[-9,6]],'#e9d1b2','#a88573',1);
     rline(-5,-12,9,-12,'#839cb5',2);
     rline(-2,-4,10,-4,'#c68a9e',2);
    }
   }
   if(talk&&!atWork&&!helper&&r.trace?.graph?.node==='flagship-review'){
    // Silent celebratory nod — no forced dialogue or medical claim.
    const yy=Y-h-13,alpha=preferences.reducedMotion?.4:.4+Math.sin(performance.now()/470)*.14;
    rx.globalAlpha=alpha;rell(X,yy,11,7,'#f9e4b5');spText('✓',X,yy+4,12,'#436e61',18);
   }
   rx.restore();
  }});
 };
 // Physical environmental confirmation occurs when the original graph records
 // a task. No NPC ever performs a required medical decision for the player.
 const oldRoomHUD21=roomHUD;
 roomHUD=function(){
  oldRoomHUD21();
  const r=room;if(!r||!venue()||!r.trace?.graph)return;
  const node=r.trace.graph.node;
  if(r.aq21PreviousNode===undefined){r.aq21PreviousNode=node;return}
  if(node!==r.aq21PreviousNode){
   r.aq21PreviousNode=node;
   if(r.peer){r.peer.hold=Math.max(r.peer.hold||0,.7);r.peer.workTime=Math.max(r.peer.workTime||0,.8);}
   if(r.crew?.helper&&node.endsWith('review'))r.crew.helper.hold=Math.max(r.crew.helper.hold||0,.55);
  }
 };
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE21_ACTORS_QA={
  hero:()=>room?.hero||null,peer:()=>room?.peer?.who||null,
  helper:()=>room?.crew?.helper?.who||null,
  jobs:()=>room?.crew?.events?.length||0
 };
}
