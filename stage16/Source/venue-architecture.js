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
  const trim=color(d)[2],world=d.world;
  rx.save();rx.beginPath();rx.rect(0,FLOOR,1280,720-FLOOR);rx.clip();
  // Floor inlays identify the venue through the 2.5D perspective. They do not
  // disguise hazards, clickable surfaces or the collision footprint.
  const strips=world===5?3:world===8?5:world===11?7:4;
  for(let i=0;i<strips;i++){
   const z=70+i*55,cy=sy(z);
   const alpha=i%2?'#ffffff1d':trim+'1d';
   line(468,cy,820,cy,alpha,world===5?4:2);
  }
  if(world===5){ // Court lines, not drawn on top of equipment or children.
   rx.save();rx.strokeStyle='#f2ead088';rx.lineWidth=3;
   rx.beginPath();rx.ellipse(644,477,132,41,0,0,Math.PI*2);rx.stroke();rx.restore();
  }else if(world===8){ // Transit platform route is visual only.
   for(let i=0;i<10;i++)box(476+i*29,495,17,4,i%3?'#e8e1bd89':trim+'65',2);
  }else if(world===7){ // Artisan tiles, with a clear walking lane.
   for(let i=0;i<8;i++){let x=485+i*43;box(x,515,27,12,['#e1c1bc56','#9bbcc477','#d5b7cd66'][i%3],2)}
  }else if(world===9){ // Natural stepping stones as painted garden ground inlays.
   for(let i=0;i<7;i++)oval(489+i*55,529+Math.sin(i)*17,21,7,'#d6d9c477');
  }else if(world===3||world===4){
   // Small brass inset route and deliveries indicator, grounded in floor.
   for(let i=0;i<5;i++)box(488+i*78,518,37,5,'#d3b47b4d',2);
  }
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
  wallClear:()=>{if(!V())return true;if(!lastArt21||lastVenue21!==room.task.id)return null;
   const a=lastArt21.getContext('2d').getImageData(0,0,1280,FLOOR).data;
   for(let i=3;i<a.length;i+=4)if(a[i])return false;return true;
  },
  families:Object.keys(aq21WorldColors).length
 };
}
