'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const pack=JSON.parse(fs.readFileSync(__dirname+'/ally-quest-300.json','utf8'));
const G=require('./graph-engine.js');
const flagship=Object.entries(pack.rooms).filter(([id,r])=>r.flagship);
assert.equal(flagship.length,11,'Exactly one flagship per additional world');
const payoffs=new Set();
for(let w=2;w<=12;w++){
 const id='w'+String(w).padStart(2,'0')+'-01';
 const r=pack.rooms[id];assert(r?.flagship,id);
 assert.equal(pack.roomTemplates[id]!==undefined,true);
 assert.equal(r.education.emergency,false);
 assert(r.objects.some(o=>o.id===r.flagship.object),'Flagship object must be physically present');
 assert.equal(r.graph.nodes.review.edges.length,1);
 assert.equal(r.graph.nodes.review.edges[0].kind,'consult','Adult reviews plan before the flagship interaction');
 assert.equal(r.graph.nodes.review.edges[0].next,'flagship-setup');
 const setup=r.graph.nodes['flagship-setup'];
 assert.equal(setup.edges.length,1);assert.equal(setup.edges[0].id,r.flagship.object);
 assert.equal(setup.edges[0].kind,r.flagship.action);
 assert.equal(setup.edges[0].next,'flagship-review');
 assert.equal(r.graph.nodes['flagship-review'].edges[0].kind,'consult','Final step must be adult consultation');
 assert.equal(r.graph.nodes['flagship-review'].edges[0].next,'done');
 assert.deepEqual(G.graphErrors(r),[]);
 payoffs.add(r.flagship.payoff);
}
assert.equal(payoffs.size,11,'Avoid copy-paste flagship outcomes');
assert(!pack.levels.slice(0,25).some(l=>pack.rooms[l.id]?.flagship),'Original Welcome Street must remain unchanged');
console.log('Stage20 flagship content verified: 11 unique environments, reachable physical goals and adult review');
