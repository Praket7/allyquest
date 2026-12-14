/* Structural qualification for Ally Quest's living-worlds presentation layer.
 * This intentionally does not claim visual taste, medical or child evaluation. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const src = __dirname;
const pack = JSON.parse(
  fs.readFileSync(path.join(src, "ally-quest-300.json"), "utf8"),
);
const old = JSON.parse(
  fs.readFileSync(path.join(src, "welcome-street-25.json"), "utf8"),
);
const design = pack.livingWorlds;
assert(design && design.schema === 1);
assert.equal(pack.worlds.length, 12);
assert.equal(pack.levels.length, 300);
assert.equal(Object.keys(pack.rooms).length, 306);
assert.deepEqual(pack.levels.slice(0, 25), old.levels);
for (const [id, room] of Object.entries(old.rooms))
  assert.deepEqual(pack.rooms[id], room, "original room " + id);
assert.equal(design.worlds.length, 12);
assert.equal(design.outdoor.length, 300);
assert.equal(Object.keys(design.interiors).length, 306);
assert.equal(design.sceneCount, 60);
assert.equal(design.familyCount, 36);
const comps = new Set(design.outdoor.map((x) => x.composition));
const families = new Set(Object.values(design.interiors).map((x) => x.family));
assert.equal(comps.size, 60);
assert.equal(families.size, 36);
const ids = new Set(),
  seeds = new Set();
for (let i = 0; i < 300; i++) {
  const a = design.outdoor[i],
    level = pack.levels[i],
    world = design.worlds[Math.floor(i / 25)];
  assert.equal(a.id, level.id);
  assert.equal(a.world, Math.floor(i / 25));
  assert.equal(a.chapter, Math.floor((i % 25) / 5));
  assert.equal(a.episode, i % 5);
  assert.equal(a.palette.length, 9);
  assert(a.palette.every((c) => /^#[0-9a-fA-F]{6}$/.test(c)));
  assert(a.scene && a.landmark && a.architecture);
  assert(!ids.has(a.id));
  ids.add(a.id);
  const key = a.world + ":" + a.seed;
  assert(!seeds.has(key), "repeated authored variant " + key);
  seeds.add(key);
  if (i > 0 && Math.floor((i - 1) / 5) !== Math.floor(i / 5))
    assert.notEqual(
      a.composition,
      design.outdoor[i - 1].composition,
      "chapter must visibly transition",
    );
}
for (const [id, entry] of Object.entries(design.interiors)) {
  const r = pack.rooms[id];
  assert(r && entry.palette.length === 9);
  assert(entry.structure && entry.family && entry.activity);
  assert.equal(entry.venue, r.meta[0]);
  assert.equal(entry.fixtureCount, r.shelves.length);
  assert(r.objects && r.meta, "no presentation-only room substitutes");
  if (pack.roomTemplates[id])
    assert(
      r.solids && r.graph?.nodes && r.education,
      "generated room retains safety graph",
    );
  if (r.education?.emergency) {
    assert(!r.remaster && !r.flagship, "no extra puzzle added to emergency");
  }
}
assert.equal(new Set(design.worlds.map((x) => x.activity)).size, 12);
assert(design.worlds.every((x) => x.architectures.length === 3));
const js = fs.readFileSync(path.join(src, "living-activities.js"), "utf8");
// Formatting must not affect the safety regression; inspect code tokens rather
// than demanding one precise quote or whitespace style.
const tokens = js.replace(/\s+/g, "").replace(/"/g, "'");
assert(tokens.includes("node==='remaster-action'"));
assert(tokens.includes("roomMessage('Thepracticesetupisready."));
assert(tokens.includes("previousUse25(o)"));
assert(tokens.includes("design.education?.emergency"));
assert(!tokens.includes("localStorage.setItem("));
console.log(
  JSON.stringify(
    {
      worlds: design.worlds.length,
      adventures: design.outdoor.length,
      exteriorCompositions: comps.size,
      rooms: Object.keys(design.interiors).length,
      roomFamilies: families.size,
      activityFamilies: new Set(design.worlds.map((w) => w.activity)).size,
      originalLevelsUnchanged: 25,
      originalRoomsUnchanged: Object.keys(old.rooms).length,
      emergencyExtraPuzzles: 0,
    },
    null,
    2,
  ),
);
