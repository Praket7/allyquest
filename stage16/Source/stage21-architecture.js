/* Ally Quest Stage 21A — authored venue silhouettes and architectural lighting.
   Non-interactive geometry always sits behind the actual collidable furniture.
   No invented medical/product data and no remote assets. */
if (compiledPack.worlds?.length===12) {
 const aq21WorldColors={
  2:['#aec6c0','#cfb590','#507b79'],3:['#a9c4c3','#ba986e','#3f7582'],
  4:['#e0c6a0','#b48463','#97684b'],5:['#b6cfcc','#8ca9a3','#446e7e'],
  6:['#b9d6db','#8eaeb8','#547a9c'],7:['#d9bed1','#c7a0ae','#806b91'],
  8:['#b3cdd3','#91aeb9','#567584'],9:['#c3d4b8','#91b095','#608468'],
  10:['#dfc8bd','#bca3a0','#8d7479'],11:['#ead3a9','#cfa373','#a27157'],
  12:['#d0d9be','#c3be8f','#638976']
 };
 const V=()=>room&&compiledPack.rooms[room.task.id]?.venueDesign;
 const box=(x,y,w,h,c,r=2)=>rrect(x,y,w,h,c,r);
 const line=(x,y,X,Y,c,w=1)=>rline(x,y,X,Y,c,w);
 const oval=(x,y,w,h,c)=>rell(x,y,w,h,c);
 const color=(d)=>aq21WorldColors[d.world]||aq21WorldColors[2];
 const oldShell21=realisticRoomShell;
 function aq21Architecture(d) {
  const [light,wood,trim]=color(d),chapter=d.chapter,ep=d.episode,world=d.world;
  rx.save();
  // Architectural hierarchy: full-height piers, ceiling cove, low wall dado
  // and directional highlights. All graphics are behind collidable objects.
  const vertical=rx.createLinearGradient(0,22,0,317);
  vertical.addColorStop(0,'#fff5da28');vertical.addColorStop(.8,'#f3e5ca0b');vertical.addColorStop(1,'#25444d18');
  box(0,22,1280,290,vertical,0);
  for(const X of [14,450,838,1260]){
   const pier=rx.createLinearGradient(X-14,0,X+14,0);
   pier.addColorStop(0,'#283d4430');pier.addColorStop(.35,light+'95');pier.addColorStop(.65,'#fff7e273');pier.addColorStop(1,'#293d4141');
   box(X-10,28,19,270,pier,2);box(X-15,26,29,9,wood,3);box(X-14,291,27,10,trim,2);
  }
  box(0,28,1280,7,wood,0);line(0,35,1280,35,'#fff4cf72',2);
  line(0,311,1280,311,trim+'aa',3);
  // Three architectural families per world, varied by episode and chapter.
  // Behind the walkway and furniture, not invisible extra physics obstacles.
  // Stage21 visual QA found that tall central decorations occluded the original
  // chalkboard, studio mural and gym hoop. Keep bespoke trim at the sides and
  // ceiling, never across central gameplay landmarks.
  const sideDetails=(m)=>{
   for(const X of [430,858]){
    const grad=rx.createLinearGradient(X-10,0,X+10,0);
    grad.addColorStop(0,'#263a4130');grad.addColorStop(.48,light+'67');grad.addColorStop(1,'#fff3d936');
    box(X-5,43,10,183,grad,2);
    box(X-11,47,21,5,wood,2);box(X-9,220,18,6,trim+'84',2);
   }
   if(m==='shelf'){
    for(const X of [448,834]){
     box(X-8,66,16,75,wood+'66',3);
     for(let j=0;j<3;j++)line(X-6,83+j*20,X+6,83+j*20,'#fff6d477',1.5);
    }
   }else if(m==='archive'){
    for(const X of [450,830]){
     box(X-9,67,18,102,trim+'43',2);line(X-6,71,X-6,163,'#fff3da88',1.5);
    }
   }else if(m==='lattice'){
    for(const X of [449,832])for(let j=0;j<3;j++){
     oval(X+(j%2?5:-5),78+j*41,9,5,'#81aa8d9a');
     line(X,78+j*41,X,93+j*41,'#7d9c7c96',1);
    }
   }
  };
  if([2,6,7,10].includes(world))sideDetails('shelf');
  else if([3,4,8].includes(world))sideDetails('archive');
  else if(world===9)sideDetails('lattice');
  else sideDetails('plain');
  // Floor inlays identify the venue through the 2.5D perspective. They do not
  // disguise hazards, clickable surfaces or the collision footprint.
  const strips=world===5?3:world===8?5:world===11?7:4;
  for(let i=0;i<strips;i++){
   const z=70+i*55,cy=sy(z);
   const alpha=i%2?'#ffffff1d':trim+'1d';
   line(468,cy,820,cy,alpha,world===5?4:2);
  }
  const motif=(d.episode+d.world+chapter.length)%4;
  if(world===5){ // Court lines, not drawn on top of equipment or children.
   rx.save();rx.strokeStyle='#f2ead088';rx.lineWidth=3;
   rx.beginPath();rx.ellipse(644,477,132,41,0,0,Math.PI*2);rx.stroke();rx.restore();
  }else if(world===8){ // Transit platform route is visual only.
   for(let i=0;i<10;i++)box(476+i*29,495,17,4,i%3?'#e8e1bd89':trim+'65',2);
  }else if(world===7){ // Artisan tiles, with a clear walking lane.
   for(let i=0;i<8;i++){let x=485+i*43;box(x,515,27,12,['#e1c1bc56','#9bbcc477','#d5b7cd66'][i%3],2)}
  }else if(world===9){ // Natural stepping stones as painted garden ground inlays.
   for(let i=0;i<7;i++)oval(489+i*55,529+Math.sin(i)*17,21,7,'#d6d9c477');
  }else if(world===11||world===12){
   for(let i=0;i<7;i++){let x=475+i*53;line(x,68,x+14,94,'#e8bd847a',1);
    poly([[x,93],[x+28,95],[x+13,117]],['#dcb18d80','#a7c4ae98','#cf9eb88c'][i%3]);}
  }else if(world===3||world===4){
   // Small brass inset route and deliveries indicator, grounded in floor.
   for(let i=0;i<5;i++)box(488+i*78,518,37,5,'#d3b47b4d',2);
  }
  // Warm highlights and a controlled vignette.
  const glow=rx.createRadialGradient(660,118,22,660,118,300);
  glow.addColorStop(0,'#fff4ce38');glow.addColorStop(1,'#fff4ce00');
  box(385,28,580,302,glow,0);
  rx.restore();
 }
 let lastVenue21=null,lastArt21=null;
 realisticRoomShell=function(t,kind){
  oldShell21(t,kind);
  const d=V();if(!d)return;
  const key=room.task.id;
  if(lastVenue21!==key||!lastArt21){
   const image=document.createElement('canvas');image.width=1280;image.height=720;
   const currentContext=rx;rx=image.getContext('2d');
   try{aq21Architecture(d)}finally{rx=currentContext}
   lastVenue21=key;lastArt21=image;
  }
  rx.drawImage(lastArt21,0,0);
 };
 // Scene dressing never paints over the player or essential targets.
 // Finished real objects gain a localized pool of warm light (not a UI badge).
 const oldFixture21=drawFixture;
 drawFixture=function(f,t){
  oldFixture21(f,t);
  const d=V(),r=room;if(!d||!r)return;
  const X=sx(f.x,f.z),Y=sy(f.z)-fixtureHeight(f);
  rx.save();
  line(X-f.w*.26,Y-3,X+f.w*.26,Y-3,'#fff9d870',2);
  const completed=compiledPack.rooms[r.task.id]?.flagship||compiledPack.rooms[r.task.id]?.remaster;
  const object=completed&&roomObject(completed.object);
  if(object?.surface===f&&r.trace?.graph&&['flagship-review','remaster-review','done'].includes(r.trace.graph.node)){
   const gain=rx.createRadialGradient(X,Y-14,4,X,Y-14,74);
   gain.addColorStop(0,'#ffe7a442');gain.addColorStop(1,'#ffe7a400');
   box(X-82,Y-83,164,86,gain,0);
  }
  rx.restore();
 };
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE21_ARCHITECTURE_QA={
  current:()=>V()&&({id:room.task.id,world:V().world,episode:V().episode}),
  families:Object.keys(aq21WorldColors).length
 };
}
