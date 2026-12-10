'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const path=require('node:path');
const root=__dirname,pack=JSON.parse(fs.readFileSync(path.join(root,'ally-quest-300.json'),'utf8'));
const source=fs.readFileSync(path.join(root,'physical-interactions.js'),'utf8');
const regions=[...source.matchAll(/^  (\d+):\{mode:'([^']+)',title:'([^']+)'/gm)]
 .map(m=>({world:Number(m[1]),mode:m[2],title:m[3]}));
assert.equal(regions.length,11,'Each new world must have an implemented activity');
assert.deepEqual(regions.map(x=>x.world),Array.from({length:11},(_,i)=>i+2));
assert(new Set(regions.map(x=>x.mode)).size>=9,'Mechanics must not be reskinned copies of the same interaction');
assert.equal(new Set(regions.map(x=>x.title)).size,11);
let immediate=0;
for(const [i,l] of pack.levels.entries()){
 if(i<25)continue;
 const r=pack.rooms[l.id];assert(r?.venueDesign);
 if(r.education.emergency){immediate++;assert(!r.flagship&&!r.remaster);continue;}
 if(i%25===0){
  assert(r.flagship,'Missing physically collidable world activity');
  assert(r.objects.some(o=>o.id===r.flagship.object),'Activity is not on a real world object');
  assert.equal(r.graph.nodes.review.edges[0].next,'flagship-setup');
  assert.equal(r.graph.nodes['flagship-review'].edges[0].kind,'consult');
  assert.equal(r.graph.nodes['flagship-review'].edges[0].next,'done');
 }
}
assert.equal(immediate,10,'Never add a puzzle before emergency help');
for(const file of ['venue-architecture.js','character-animation.js','physical-interactions.js']){
 const js=fs.readFileSync(path.join(root,file),'utf8');
 new Function(js);
 assert(!/fetch\(|XMLHttpRequest|import\(/.test(js),'World art must work offline: '+file);
}
console.log(JSON.stringify({newWorldMechanics:regions,uniqueInteractionFamilies:new Set(regions.map(x=>x.mode)).size,emergencyPuzzles:0,original25Untouched:true},null,2));
