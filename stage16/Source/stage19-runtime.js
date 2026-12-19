/* Stage 19 world navigation and playable allies. Only the 300-level build loads this. */
if(compiledPack.worlds?.length===12){
 const worlds19=compiledPack.worlds,people19=compiledPack.worldCharacters,heroes19=['ethan','maya','leo','ari',...Object.keys(people19)],worldAt19=i=>worlds19[Math.max(0,Math.min(11,Math.floor(i/25)))],worldOfRoom19=id=>compiledPack.roomTemplates[id]?worlds19[Number(id.slice(1,3))-1]:worlds19[0];
 const name19=id=>people19[id]?.name||id?.charAt(0).toUpperCase()+id?.slice(1);
 let chosenWorld19=null,chosenChapter19=0;
 // Migrate a genuine completed Stage 18 save without granting unearned worlds.
 let prefix19=0;while(prefix19<LEVELS.length&&progress.completed[LEVELS[prefix19].id]?.complete)prefix19++;
 const migrated19=Math.max(1,Math.min(LEVELS.length,Math.max(Number.isInteger(progress.unlocked)?progress.unlocked:1,prefix19+1)));if(migrated19!==progress.unlocked){progress.unlocked=migrated19;persist();}

 const style19=document.createElement('style');style19.textContent=`
 #map .aq19-world-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;align-content:start;width:100%}
 #map .aq19-world-card{overflow:hidden;text-align:left;background:linear-gradient(145deg,#234858,#18313e);color:#fff7df;border:1px solid #8eb4b4;border-radius:15px;padding:0;min-width:0;box-shadow:0 4px 10px #122a3640;cursor:pointer}
 #map .aq19-world-card:hover{border-color:#ffe0a4;transform:translateY(-1px)}#map .aq19-world-card:focus-visible{outline:3px solid #ffe0a4;outline-offset:2px}
 #map .aq19-world-image{height:99px;background-size:cover;background-position:center 48%;position:relative;overflow:hidden}#map .aq19-world-image:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 55%,#152b3d70)}
 #map .aq19-world-num{position:absolute;z-index:1;top:9px;left:9px;background:#1e4658d9;color:#fff1ca;border-radius:8px;padding:5px 9px;font:800 11px system-ui}
 #map .aq19-world-copy{padding:9px 12px 10px;display:grid;gap:4px}#map .aq19-world-copy strong{font:800 17px system-ui;line-height:1.15}#map .aq19-world-copy span{font:600 13px system-ui;color:#b9d9dc}#map .aq19-world-copy small{font:700 12px system-ui;color:#f4d18d}
 #map .aq19-world-copy .aq19-world-progress{height:6px;background:#152f3a;border-radius:10px;overflow:hidden;margin-top:5px}#map .aq19-world-progress i{display:block;height:100%;background:#87c9a1;border-radius:10px}
 #map .aq19-world-nav{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:2px;color:#f9e8bc}#map .aq19-world-nav button{background:#31586a;color:#fff7e1;border:1px solid #87b5bd;padding:9px 15px;border-radius:9px;font:700 14px system-ui;min-height:44px;cursor:pointer}
 #map .aq19-chapters{grid-column:1/-1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:0 0 8px}#map .aq19-chapters button{min-height:48px;border:1px solid #749ca7;background:#234958;color:#f9efd4;border-radius:9px;font:700 12px system-ui;padding:5px;cursor:pointer}#map .aq19-chapters button[aria-pressed=true]{background:#f1ce8a;color:#253f4a;border-color:#f5e5af}#map .aq19-chapters button:focus-visible{outline:3px solid #fff0bf;outline-offset:2px}#map .aq19-world-nav button:focus-visible{outline:3px solid #ffe0a4;outline-offset:2px}.aq19-nav-label{font:700 13px system-ui}.aq19-world-lock{filter:saturate(.78)}
 .aq19-crew-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px;max-height:52dvh;overflow:auto;padding:4px}.aq19-crew-grid .crew-choice{min-height:110px;min-width:0;font-size:13px}.aq19-crew-grid .crew-portrait{height:84px;object-fit:contain;width:100%}.aq19-crew-grid .crew-choice[aria-pressed=true]{outline:3px solid #f3cf80}
 @media(max-width:550px){#aq19-scrapbook{font-size:11px;padding:6px 8px;min-height:40px}#map .aq19-world-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#map .aq19-world-image{height:85px}#map .aq19-world-copy{padding:9px}#map .aq19-world-copy strong{font-size:14px}#map .aq19-world-copy span,#map .aq19-world-copy small{font-size:11px}#map .aq19-world-num{font-size:9px;padding:3px 5px;left:4px;top:4px}#map .aq19-chapters{grid-template-columns:repeat(2,minmax(0,1fr))}#map .aq19-chapters button{min-height:42px}#map .aq19-world-nav button{font-size:12px}}
 @media(prefers-reduced-motion:reduce){#map .aq19-world-card{transform:none!important;transition:none!important}}
 `;document.head.append(style19);
 function stats19(w){const ls=LEVELS.slice(w.start,w.start+w.count);return {done:ls.filter(l=>progress.completed[l.id]?.complete).length,stars:ls.reduce((sum,l)=>sum+(progress.completed[l.id]?.stars||0),0),open:progress.unlocked>w.start};}
 const previousMap19=renderMap;
 renderMap=function(){
  const cards=$('#map-cards'),map=$('#map');cards.replaceChildren();cards.classList.toggle('aq19-world-grid',chosenWorld19===null);map.setAttribute('aria-label','Ally Quest adventure map');
  for(const old of map.querySelectorAll('.aq-campaign'))old.remove();
  const heading=map.querySelector('.map-title'),kicker=map.querySelector('.map-kicker'),explainer=map.querySelector('.map-explainer');
  if(chosenWorld19===null){heading.textContent='Explore the worlds';kicker.textContent='ALLY QUEST';explainer.textContent='12 worlds · 300 adventures';
   worlds19.forEach((w,i)=>{const s=stats19(w),b=el('button','aq19-world-card'+(s.open?'':' aq19-world-lock'));b.type='button';b.dataset.world19=w.id;b.setAttribute('aria-label',w.name+', '+s.done+' of 25 adventures complete'+(s.open?'':', locked'));const bg=el('div','aq19-world-image');bg.style.backgroundImage=`url(${ASSET_URLS[w.backdrop]})`;bg.append(el('span','aq19-world-num','WORLD '+(i+1)));const copy=el('div','aq19-world-copy');copy.append(el('strong','',w.name),el('span','',w.friend),el('small','',s.open?s.done+'/25 · '+s.stars+' stars':'Locked · finish previous world'));const bar=el('div','aq19-world-progress'),fill=el('i');fill.style.width=(s.done/25*100)+'%';bar.append(fill);copy.append(bar);b.append(bg,copy);b.onclick=()=>{chosenWorld19=i;chosenChapter19=Math.max(0,Math.min(4,Math.floor((progress.unlocked-1-w.start)/5)));renderMap();$('#aq19-back-worlds')?.focus({preventScroll:true});};cards.append(b);});
  }else{const w=worlds19[chosenWorld19],s=stats19(w);heading.textContent=w.name;kicker.textContent='WORLD '+(chosenWorld19+1)+' / 12';explainer.textContent=s.done+' of 25 adventures complete'+(s.open?'':' · Unlock by finishing the previous world');const nav=el('div','aq19-world-nav'),back=el('button','','← All worlds');back.id='aq19-back-worlds';back.onclick=()=>{const id=w.id;chosenWorld19=null;renderMap();cards.querySelector(`[data-world19="${id}"]`)?.focus({preventScroll:true});};nav.append(back,el('span','aq19-nav-label',w.friend+' · '+s.stars+' stars'));cards.append(nav);
   const tabs=el('div','aq19-chapters');tabs.setAttribute('aria-label','Chapters');for(let gi=0;gi<5;gi++){const b=el('button','',String(gi+1)+' · '+w.chapters[gi]);b.type='button';b.dataset.chapter19=String(gi);b.setAttribute('aria-pressed',String(gi===chosenChapter19));b.onclick=()=>{chosenChapter19=gi;renderMap();cards.querySelector(`[data-chapter19="${gi}"]`)?.focus({preventScroll:true});};tabs.append(b);}cards.append(tabs);{const gi=chosenChapter19;for(let i=w.start+gi*5;i<w.start+(gi+1)*5;i++){const l=LEVELS[i],open=i<progress.unlocked,completed=progress.completed[l.id];const m=el('section','map-card'+(open?'':' locked'));m.style.setProperty('--theme',l.color);m.dataset.adventure19=l.id;const bg=el('div','map-card-image');bg.style.backgroundImage=`url(${ASSET_URLS[l.backdrop||l.scene]})`;bg.append(el('div','map-number',String(i-w.start+1)));m.append(bg);const cp=el('div','map-card-copy');cp.append(el('h3','',l.icon+' '+l.name),el('p','',compiledPack.levels[i].subtitle),el('div','map-status',completed?.complete?'★'.repeat(completed.stars||0)+' Completed':open?'Ready to play':'Complete the previous adventure'));const b=el('button','map-play',open?'▶ PLAY':'LOCKED');b.type='button';b.disabled=!open;b.onclick=()=>startLevel(i);cp.append(b);m.append(cp);cards.append(m);}}
  }
  const total=LEVELS.filter(l=>progress.completed[l.id]?.complete).length;$('#map-count').textContent=total+' / '+LEVELS.length+' adventures completed';$('#map-bar-fill').style.width=(total/LEVELS.length*100)+'%';$('#map-stars').textContent=starsTotal();
 };
 // Retain the field-note scrapbook on the new map, with one world's notes per page.
 let scrapbookWorld19=0;const baseScrap19=openScrapbook;
 function showScrap19(){baseScrap19();const panel=$('#overlay .panel'),w=worlds19[scrapbookWorld19];if(!panel)return;const ids=Object.keys(ROOM_META),allowed=new Set(LEVELS.slice(w.start,w.start+25).flatMap(l=>l.tasks.filter(t=>ROOM_META[t.id]).map(t=>t.id)));const noteCards=[...panel.querySelectorAll('.aq-note-card')];noteCards.forEach((card,i)=>{if(!allowed.has(ids[i]))card.remove()});const kicker=panel.querySelector('.panel-kicker');if(kicker)kicker.textContent=w.name.toUpperCase()+' · FIELD NOTES';const nav=el('div','aq19-world-nav'),prev=el('button','pill-button secondary','← Previous world'),next=el('button','pill-button secondary','Next world →');prev.disabled=scrapbookWorld19===0;next.disabled=scrapbookWorld19===11;prev.onclick=()=>{scrapbookWorld19--;showScrap19()};next.onclick=()=>{scrapbookWorld19++;showScrap19()};nav.append(prev,el('span','','World '+(scrapbookWorld19+1)+'/12'),next);panel.querySelector('.aq-note-grid')?.before(nav);}
 openScrapbook=function(){scrapbookWorld19=chosenWorld19??0;showScrap19();};
 const scrapButton19=el('button','map-back','Field notes');scrapButton19.id='aq19-scrapbook';scrapButton19.type='button';scrapButton19.onclick=openScrapbook;$('#map .map-actions').prepend(scrapButton19);
 const baseSelect19=selectMap;selectMap=function(){baseSelect19();};
 const baseStart19=startLevel;startLevel=function(i,skip,...options){const carriedHero=selectedCharacter;baseStart19(i,skip,...options);if(loadedLevel!==i||gameMode!=='playing')return;const w=worldAt19(i);chosenWorld19=Math.floor(i/25);chosenChapter19=Math.floor((i%25)/5);if(heroes19.includes(progress.selected))selectedCharacter=progress.selected;else if(i>=25&&heroes19.includes(carriedHero))selectedCharacter=carriedHero;$('#hud-number').textContent='WORLD '+(chosenWorld19+1)+' · LEVEL '+(i%25+1)+'/25';$('#hud-subtitle').textContent=compiledPack.levels[i].subtitle;};
 drawMeter=function(){const nav=$('#level-meter');nav.replaceChildren();if(loadedLevel<0)return;const w=worldAt19(loadedLevel),group=Math.floor((loadedLevel%25)/5),start=w.start+group*5;nav.setAttribute('aria-label',w.name+' adventure progress');nav.append(el('span','aq18-meter-label','W'+(Math.floor(loadedLevel/25)+1)+' · '+(loadedLevel%25+1)+'/25'));for(let i=start;i<start+5;i++){const l=LEVELS[i],b=el('button','level-dot'+(i===loadedLevel?' active':progress.completed[l.id]?.complete?' done':i<progress.unlocked?' available':' locked'),String(i-w.start+1));b.title=l.name;b.disabled=i>=progress.unlocked;b.onclick=()=>{if(!world.state.winning){chosenWorld19=Math.floor(i/25);selectMap()}};nav.append(b);}};
 // A complete character chooser includes the four original heroes and 11 new
 // named costume variants. Same movement/physics for all characters.
 showCrew=function(){openOverlay(`<div class="panel-kicker">ALLY CREW</div><h2>Choose your hero</h2><p>All heroes have the same abilities.</p><div class="aq19-crew-grid">${heroes19.map(n=>`<button type="button" class="crew-choice" data-select="${n}" aria-pressed="${n===(progress.selected||'ethan')}"><img class="crew-portrait" src="${ASSET_URLS[n+'_00']}" alt=""/>${name19(n)}</button>`).join('')}</div><div class="panel-buttons"><button class="pill-button" data-done>Done</button></div>`);document.querySelectorAll('[data-select]').forEach(b=>b.onclick=()=>{if(!heroes19.includes(b.dataset.select))return;progress.selected=b.dataset.select;persist();document.querySelectorAll('[data-select]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.select===progress.selected)))});$('[data-done]').onclick=closeOverlay;};
 const oldNpc19=npcName;npcName=function(t){const w=world&&people19[world.npc];if(w&&t.kind==='npc')return selectedCharacter===world.npc?'maya':world.npc;return oldNpc19(t);};
 const oldSpeaker19=npcSpeaker;npcSpeaker=function(t){return world&&people19[world.npc]?(selectedCharacter===world.npc?'Maya':name19(world.npc)):oldSpeaker19(t);};
 const oldEnter19=immersionEnter;immersionEnter=function(r){oldEnter19(r);const w=worldOfRoom19(r.task.id);if(!w.character)return;if(r.peer)r.peer.who=r.hero===w.character?'maya':w.character;if(r.crew?.helper){const core=['ethan','maya','leo','ari'];const offset=Math.floor(loadedLevel/25)+Math.floor((loadedLevel%25)/5);const helper=core.map((_,i)=>core[(offset+i)%core.length]).find(n=>n!==r.hero&&n!==r.peer?.who);if(helper)r.crew.helper.who=helper;}};
 const oldPeer19=peerName;peerName=function(r){return people19[r.peer?.who]?name19(r.peer.who):oldPeer19(r);};
 const oldCrew19=crewName;crewName=function(p){return people19[p.who]?name19(p.who):oldCrew19(p);};
 // Apply the published recipe and label investigation in selected new settings,
 // without asserting actual preparation or making other fictional records real labels.
 for(const [id,base] of Object.entries({'w03-06':'recipe-revision','w04-01':'bakery-order','w12-01':'market-stall'})){
  const source=AQLabelCases.cases[base],r=compiledPack.rooms[id];if(!source||!r?.objects.some(o=>o.id==='label'))continue;
  // Existing case data remains source-backed; receipt lot and setting are simulations.
  AQLabelCases.cases[id]={...source,title:r.lesson.title,scene:r.story[1]};
  const o=r.objects.find(o=>o.id==='label');o.label='Inspect ingredient evidence';for(const n of Object.values(r.graph.nodes)){for(const e of n.edges)if(e.id==='label'){e.label='Review current ingredient evidence';e.lesson='Evidence filed. Keep uncertain items out of use and ask the adult to review the candidates.';}if(n.edges.some(e=>e.id==='label')&&n.edges.length===1)n.prompt='Inspect the ingredient evidence.';}
 }
 const oldWin19=winLevel;winLevel=function(){const was=world.state.winning;oldWin19();if(was||!world.state.winning)return;const w=worldAt19(loadedLevel),panel=$('#overlay .panel');if(!panel)return;const kicker=panel.querySelector('.panel-kicker');if(kicker)kicker.textContent='WORLD '+(Math.floor(loadedLevel/25)+1)+' · '+w.name.toUpperCase();const h=panel.querySelector('h2');if(h&&loadedLevel%25===24)h.textContent=loadedLevel===LEVELS.length-1?'Ally Quest complete!':w.name+' complete!';const endCrew=panel.querySelector('.end-crew');if(endCrew&&w.character){const im=document.createElement('img');im.src=ASSET_URLS[w.character+'_00'];im.alt=w.friend;endCrew.append(im)}const next=panel.querySelector('[data-end-next]');if(next&&loadedLevel%25===24&&loadedLevel<LEVELS.length-1){next.textContent='Next world ▶';next.onclick=()=>{closeOverlay();chosenWorld19=Math.floor((loadedLevel+1)/25);chosenChapter19=0;selectMap();};}};
 // Play/Continue always opens the world overview; the player chooses an adventure.
 // Use capture to bypass the legacy Play handler only in the 300-level build.
 $('#home-play').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();chosenWorld19=null;chosenChapter19=0;initAudio();selectMap();},true);
 $('#home-map').addEventListener('click',()=>{chosenWorld19=null;},true);
 // Render the new atlas as a parallax strip at native-like scale, rather than
 // enlarging one square panel to fill the entire screen. Mirrored seams keep the
 // neighborhood continuous; foreground physics remains independent.
 // Finite, non-repeating panoramic backgrounds. Never reflect, tile,
 // stretch or wrap scenery; move a bounded camera window across one image.
 const baseBackground19=drawBackground;
 let lastPanorama19=null;
 function panoramaCrop19(iw,ih,vw,vh,progress,chapter=0,episode=0){
  const cover=Math.max(vw/iw,vh/ih);
  // A small overscan provides gentle horizontal parallax even when the
  // viewport aspect ratio is wider than the illustration.
  const zoom=cover*1.10;
  const sw=vw/zoom,sh=vh/zoom;
  const travel=Math.max(0,iw-sw);
  const position=clamp(progress*.78+(chapter/4)*.18+(episode/4)*.04,0,1);
  const sx=travel*position;
  // Retain the ground-facing part of each illustration in wide viewports.
  const sy=Math.max(0,ih-sh)*.68;
  return {sx,sy,sw,sh,zoom,position};
 }
 drawBackground=function(){
  const w=worldAt19(loadedLevel),im=art[w.backdrop];
  if(!w.character||!im?.complete||!im.naturalWidth){
   lastPanorama19=null;return baseBackground19();
  }
  const top=-verticalPad,bottom=567,vh=Math.max(1,bottom-top);
  const q=panoramaCrop19(im.naturalWidth,im.naturalHeight,cw,vh,
   clamp(cam/Math.max(1,world.width-cw),0,1),Math.floor((loadedLevel%25)/5),loadedLevel%5);
  ctx.save();
  ctx.drawImage(im,q.sx,q.sy,q.sw,q.sh,0,top,cw,vh);
  ctx.restore();
  if(window.__ALLY_ENABLE_QA===true)lastPanorama19={
   asset:w.backdrop,world:w.id,source:[im.naturalWidth,im.naturalHeight],
   crop:[q.sx,q.sy,q.sw,q.sh],destination:[0,top,cw,vh],
   position:q.position,draws:1,mirrored:false,camera:cam
  };
 };
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_PANORAMA_QA={
  last:()=>lastPanorama19,
  crop:(iw,ih,vw,vh,progress,chapter=0,episode=0)=>panoramaCrop19(iw,ih,vw,vh,progress,chapter,episode)
 };
 // Add world-specific external façades while keeping the same entry hit box and physics.
 const baseDoor19=doorArt;doorArt=function(t){const w=worldAt19(loadedLevel);if(!w.character)return baseDoor19(t);const x=t.x-cam;if(x<-180||x>cw+180)return;const done=world.state.done.has(t.id),i=Math.floor(loadedLevel/25),tone=w.color,bright='#fff0ce';ctx.save();ctx.translate(x,567);oval(0,-2,137,12,'#1b333e35');
  let g=ctx.createLinearGradient(-120,-230,120,0);g.addColorStop(0,'#f4e5c6');g.addColorStop(.5,'#d4c5ac');g.addColorStop(1,'#9c9b89');rect(-121,-231,242,231,g,8);ctx.save();ctx.beginPath();ctx.roundRect(-121,-231,242,231,8);ctx.clip();for(let j=0;j<9;j++){const y=-224+j*24;ctx.strokeStyle='#8c7c6c45';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-121,y);ctx.lineTo(121,y);for(let x=-120+(j%2)*22;x<121;x+=44){ctx.moveTo(x,y);ctx.lineTo(x,y+24)}ctx.stroke();}rect(-121,-231,242,231,'#fff1cf10',8);ctx.restore();rect(-121,-231,242,12,tone,4);rect(-121,-18,242,18,'#777d76',3);rect(-121,-18,242,4,'#e5d8be',2);for(const q of [-115,104]){rect(q,-225,11,207,'#ad9b82',3);rect(q+2,-225,3,207,'#f9e6c0',2)}
  // Distinct roof structures and entrance details by world family.
  if([2,3,10,11].includes(i)){rect(-135,-249,270,25,tone,7);for(let n=0;n<10;n++)rect(-134+n*27,-248,25,31,n%2?bright:tone,5);}
  else if(i===7||i===8){ctx.beginPath();ctx.moveTo(-137,-229);ctx.lineTo(0,-300);ctx.lineTo(137,-229);ctx.closePath();ctx.fillStyle=tone;ctx.fill();ctx.strokeStyle='#6a5746';ctx.lineWidth=7;ctx.stroke();rect(-115,-231,230,13,'#947759',3);}
  else if(i===5||i===6){ctx.beginPath();ctx.ellipse(0,-230,125,52,0,Math.PI,Math.PI*2);ctx.fillStyle=tone;ctx.fill();ctx.strokeStyle='#fff0ce';ctx.lineWidth=5;ctx.stroke();}
  else{rect(-130,-250,260,23,tone,6);rect(-118,-255,236,7,bright,3);}
  for(const k of [-99,61]){rect(k,-177,38,86,'#355863',5);let glass=ctx.createLinearGradient(k,-170,k+38,-91);glass.addColorStop(0,'#c8e9e6');glass.addColorStop(.5,'#8ebfcb');glass.addColorStop(1,'#648d9a');rect(k+4,-173,30,78,glass,3);rect(k+17,-173,4,78,'#d8e3d6');rect(k+4,-140,30,4,'#d8e3d6');rect(k-3,-94,44,5,'#e6d5b4',1)}
  rect(-53,-158,106,158,'#b49e7d',9);rect(-46,-151,92,151,'#274452',9);rect(-39,-144,78,144,done?'#458477':tone,7);let dg=ctx.createLinearGradient(-31,-135,31,-59);dg.addColorStop(0,'#d7f3ee');dg.addColorStop(.55,'#9bcad5');dg.addColorStop(1,'#668e9d');rect(-31,-135,62,76,dg,5);ctx.fillStyle='#ffffff40';ctx.beginPath();ctx.moveTo(-30,-132);ctx.lineTo(4,-132);ctx.lineTo(-30,-93);ctx.closePath();ctx.fill();rect(-2,-135,4,76,'#e4e7d8');rect(-31,-99,62,4,'#e4e7d8');rect(-30,-49,60,36,'#274d5f',5);oval(25,-50,5,5,'#f3d17c');rect(-114,-218,228,33,tone,7);ctx.textAlign='center';ctx.fillStyle='#fff9e6';ctx.font='800 15px system-ui';ctx.fillText(ROOM_META[t.id][0],0,-196,218);ctx.strokeStyle=done?'#9ee6b1':'#ffe298';ctx.lineWidth=3.5;ctx.beginPath();ctx.roundRect(-46,-151,92,151,8);ctx.stroke();ctx.fillStyle='#fff9e6';ctx.font='700 11px system-ui';ctx.fillText(done?'✓':'ENTER',0,-23,70);ctx.restore();};
 // Final presentation refinements are purely visual. The quest, collision and
 // hit-region data remain unchanged. Provide the missing celebration aliases.
 for(const id of Object.keys(people19))for(const [dst,src] of [[14,13],[15,5]]){const a=id+'_'+String(dst).padStart(2,'0'),b=id+'_'+String(src).padStart(2,'0');art[a]=art[b];ASSET_URLS[a]=ASSET_URLS[b];}
 const oldBoard19=drawDetailedItem;drawDetailedItem=function(o){oldBoard19(o);const template=compiledPack.roomTemplates[room?.task.id];if(!template||o.type!=='board'||room.trace.graph.history.some(h=>h.kind==='move'&&h.to===o.id))return;
  const theme=worldAt19(loadedLevel).color,topics=compiledPack.rooms[room.task.id].education.topics||[];
  const cues=topics.includes('emergency')?['Get adult help now','Follow the emergency plan','Do not wait for a rash']:topics.includes('labels')?['Current information','Report missing details','Ask before using food']:topics.includes('contact')||topics.includes('wash')?['Keep items separate','Use soap and water','Ask before using equipment']:['Listen to your friend','Offer a non-food option','Ask a trusted adult'];
  rrect(-62,-128,124,93,'#fff8e4',3);rrect(-62,-128,124,19,theme,3);spText('OUR PLAN',0,-115,10,'#fffaf0',114);for(let j=0;j<cues.length;j++){rell(-51,-95+j*19,3.5,3.5,theme);spText(cues[j],3,-91+j*19,9,'#34515b',108)}rline(-53,-40,53,-40,'#b9ab8e',.8);
 };
 const oldFlush19=flushPolishTags;flushPolishTags=function(){if(!compiledPack.roomTemplates[room?.task.id])return oldFlush19();const a=pTags.splice(0),used=[],left=roomLayout.cam+8,right=roomLayout.cam+rc.clientWidth/roomLayout.s-8;rx.save();rx.font='700 12px system-ui';
  for(const t of a.sort((a,b)=>Number(activeObject(b.o))-Number(activeObject(a.o)))){const npc=t.o.type==='npc',active=activeObject(t.o);if(!npc&&!active||t.x<left-25||t.x>right+25)continue;const label=t.o.label,w=Math.min(164,Math.max(52,rx.measureText(label).width+15)),x=clamp(t.x,left+w/2,right-w/2);let y=t.y;
   // In addition to other tags, avoid the silhouette of adjacent interactive props.
   const blocked=(y)=>used.some(v=>Math.abs(v.x-x)<(v.w+w)/2+6&&Math.abs(v.y-y)<26)||roomHit.some(h=>h.o!==t.o&&h.o.type!=='npc'&&x+w/2>h.x-h.w/2-3&&x-w/2<h.x+h.w/2+3&&y+21>h.y-h.h&&y<h.y+6);
   for(let n=0;n<7&&blocked(y);n++)y-=25;if(y<55||y>650)continue;used.push({x,y,w});if(Math.abs(y-t.y)>5)rline(t.x,t.y+3,x,y+20,'#806c4b99',1.3);rrect(x-w/2,y,w,21,npc?'#254a57':'#fff3d0',5);spText(label,x,y+14,11,npc?'#fff9ed':'#244752',w-9);
  }rx.restore();};
 const oldGoal19=roomHUD;roomHUD=function(){oldGoal19();const r=room,template=compiledPack.roomTemplates[r?.task.id],g=graphFor(r);if(!template||!g||r.carry||compiledPack.rooms[r.task.id].education.emergency)return;const n=g.nodes[r.trace.graph.node];if(n.complete)return;if(n.edges.some(e=>e.kind==='consult')&&n.edges.some(e=>e.kind==='use')&&n.edges.length>1){const adult=roomObject('adult')?.label;$('#aq-room-goal').textContent='Ask '+adult+' or inspect the plan.';}else if(n.edges.length===1&&n.edges[0].kind==='gesture'){const e=n.edges[0];$('#aq-room-goal').textContent='Practice '+roomObject(e.id).label.toLowerCase()+' · '+(r.gesture||0)+'/'+e.n;}};
 if(window.__ALLY_ENABLE_QA===true)window.ALLY_STAGE19_QA={worlds:()=>worlds19.map(w=>({...w,...stats19(w)})),selectedWorld:()=>chosenWorld19,hero:()=>selectedCharacter,templates:()=>({...compiledPack.roomTemplates}),currentWorld:()=>worldAt19(loadedLevel).id};
}
