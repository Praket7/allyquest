'use strict';
/* Stage 20 regression over the generated campaign (real game data). */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const pack=JSON.parse(fs.readFileSync(__dirname+'/ally-quest-300.json','utf8'));
const G=require('./graph-engine.js');
let scenes=0,flagships=0,remasters=0,emergencies=0,gestures=0;
const base=JSON.parse(fs.readFileSync(__dirname+'/welcome-street-25.json','utf8'));
assert.deepEqual(pack.levels.slice(0,25),base.levels);
assert.deepEqual(pack.chapters.slice(0,25),base.chapters);
for(const [index,level] of pack.levels.entries()){
 if(index<25){const original=pack.rooms[level.id];if(original)assert(!original.venueDesign&&!original.remaster&&!original.flagship,level.id);continue}
 const r=pack.rooms[level.id];assert(r,'Missing generated room '+level.id);
 assert(r.venueDesign,'Missing authored venue design at '+level.id);
 const d=r.venueDesign;
 assert.equal(d.title,level.name);assert.equal(d.world,Math.floor(index/25)+1);
 assert.equal(d.episode,index%5);assert(typeof d.incident==='string'&&d.incident.length>10);
 assert.equal(r.graph.nodes.done.complete,true);
 assert.deepEqual(G.graphErrors(r),[],'Invalid graph '+level.id);
 scenes++;
 if(r.education.emergency){
  emergencies++;assert(!r.flagship&&!r.remaster,'Urgent response must never be delayed');
  continue;
 }
 if(r.flagship){flagships++;assert(!r.remaster,'Ambiguous payoff on flagship');}
 if(r.remaster){remasters++;const q=r.remaster;
  assert(r.objects.some(o=>o.id===q.object),'Payoff object not in the room '+level.id);
  assert.equal(r.graph.nodes.review.edges[0].next,'remaster-action');
  const first=r.graph.nodes['remaster-action'].edges[0];
  assert.equal(first.id,q.object);assert.equal(first.kind,q.action);
  assert.equal(first.next,'remaster-review');
  assert.equal(r.graph.nodes['remaster-review'].edges[0].kind,'consult');
  assert.equal(r.graph.nodes['remaster-review'].edges[0].next,'done');
  if(q.action==='gesture'){assert(first.n>0);gestures++}
 }
}
assert.equal(scenes,275);assert.equal(flagships,11);
assert.equal(remasters,254,'Unexpected number of non-emergency remastered rooms');
assert.equal(emergencies,10,'Immediate emergency response scenarios must remain exempt');
console.log(JSON.stringify({scenes,flagships,remasters,emergencies,physicalGestureRemasters:gestures,originalWelcomeStreetUnchanged:true},null,2));
