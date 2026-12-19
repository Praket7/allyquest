/* Living Rooms: environment-specific wall and room materials for 306 interiors.
 * All scenery is behind the real projected furniture, player and hit regions. */
if (compiledPack.livingWorlds?.schema === 1) {
  const library25 = compiledPack.livingWorlds.interiors;
  function shape25(g,x,y,w,h,c,r=0){
    g.fillStyle=c;g.beginPath();if(r)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill();
  }
  function circle25(g,x,y,w,h,c){
    g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=c;g.fill();
  }
  function stroke25(g, x, y, X, Y, c, w = 2) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(X, Y);
    g.strokeStyle = c;
    g.lineWidth = w;
    g.stroke();
  }
  // Physical fixture locations remain unchanged. Materials and contact
  // highlights attach only to actual existing fixtures, not invented hitboxes.
  const furniture25 = drawFixture;
  drawFixture = function (f, t) {
    furniture25(f, t);
    const d = room && library25[room.task.id];
    if (!d) return;
    const x = sx(f.x, f.z),
      y = sy(f.z) - fixtureHeight(f),
      p = d.palette;
    rx.save();
    rx.globalAlpha = 0.72;
    stroke25(rx, x - f.w * 0.19, y - 3, x + f.w * 0.19, y - 3, p[7], 2);
    if (d.world === 5 || d.world === 7) {
      shape25(rx, x - f.w * 0.11, y + 4, f.w * 0.22, 4, p[5], 2);
    } else if (d.world === 6 || d.world === 10 || d.world === 11) {
      circle25(rx, x, y + 5, 7, 2.5, p[5]);
    }
    rx.restore();
  };
  const currentJobs25 = crewIntent;
  crewIntent = function (r, p, helper) {
    const intent = currentJobs25(r, p, helper);
    const d = r && library25[r.task.id];
    // Keep the autonomous actor's chosen, graph-eligible goal. Only adjust
    // how long it spends there; overwriting the goal mode would disconnect
    // the existing profile-specific pathfinding and work targets.
    if (
      !d ||
      helper ||
      r.crew?.phase !== "routine" ||
      compiledPack.rooms[r.task.id]?.education?.emergency ||
      p.profileGoal?.mode !== intent
    ) {
      return intent;
    }
    const goal = p.profileGoal;
    const dwellFactor = 0.9 + ((d.chapter + d.episode) % 5) * 0.045;
    const paceFactor = 0.95 + (d.world % 3) * 0.035;
    p.profileGoal = {
      ...goal,
      dwell: Number.isFinite(goal.dwell)
        ? Math.max(0.6, Math.min(6, goal.dwell * dwellFactor))
        : goal.dwell,
      speed: Number.isFinite(goal.speed)
        ? Math.max(50, Math.min(260, goal.speed * paceFactor))
        : goal.speed,
    };
    return intent;
  };
  if (window.__ALLY_ENABLE_QA === true)
    window.ALLY_LIVING_ROOMS_QA = {
      current: () => room && library25[room.task.id],
      catalog: () => ({
        rooms: Object.keys(library25).length,
        families: new Set(Object.values(library25).map((v) => v.family)).size,
      }),
      // No independent wall overlay is allocated or composited anymore.
      cache: () => 0,
      floorClear: () => {
        if(!room)return null;
        const e=cleanWallEvidence.get(room.task.id);
        const floorLayer=window.ALLY_STAGE21_ARCHITECTURE_QA?.wallClear();
        return !e||floorLayer===null?null:e.wallOnly&&e.opaque&&floorLayer!==false;
      },
      wallDesign: () => room ? ({
        id: room.task.id,
        template: compiledPack.roomTemplates?.[room.task.id] || room.task.id,
        family: library25[room.task.id]?.family,
        owner: "authored-wall",
        overlayCount: 0,
        rendered: cleanWallEvidence.get(room.task.id)||null
      }) : null,
    };
}
