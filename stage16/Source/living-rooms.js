/* Living Rooms: environment-specific wall and room materials for 306 interiors.
 * All scenery is behind the real projected furniture, player and hit regions. */
if (compiledPack.livingWorlds?.schema === 1) {
  const library25 = compiledPack.livingWorlds.interiors;
  const cache25 = new Map();
  function shape25(g, x, y, w, h, c, r = 0) {
    g.fillStyle = c;
    g.beginPath();
    if (r) g.roundRect(x, y, w, h, r);
    else g.rect(x, y, w, h);
    g.fill();
  }
  function circle25(g, x, y, w, h, c) {
    g.beginPath();
    g.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    g.fillStyle = c;
    g.fill();
  }
  function path25(g, pts, c) {
    g.beginPath();
    g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]);
    g.closePath();
    g.fillStyle = c;
    g.fill();
  }
  function stroke25(g, x, y, X, Y, c, w = 2) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(X, Y);
    g.strokeStyle = c;
    g.lineWidth = w;
    g.stroke();
  }
  function window25(g, x, y, w, h, p) {
    shape25(g, x - 10, y - 9, w + 20, h + 17, p[6] + "ca", 8);
    const glass = g.createLinearGradient(x, y, x + w, y + h);
    glass.addColorStop(0, p[0]);
    glass.addColorStop(0.6, p[1]);
    glass.addColorStop(1, p[3]);
    shape25(g, x, y, w, h, glass, 6);
    stroke25(g, x + w / 2, y, x + w / 2, y + h, p[7], 6);
    stroke25(g, x, y + h * 0.5, x + w, y + h * 0.5, p[7], 4);
    shape25(g, x - 12, y + h + 4, w + 24, 7, p[7], 3);
  }
  function drawRoom25(g, d) {
    const p = d.palette,
      wi = d.world,
      variant = (d.chapter + d.episode) % 3;
    const width = 1280,
      top = 24,
      bottom = 305;
    g.save();
    // Transparent material glaze preserves source geometry and signs.
    const light = g.createLinearGradient(0, top, 0, bottom);
    // Distinct material palettes must read even when the original shell
    // underneath is a pale classroom wall.
    const alpha = wi >= 10 ? ["70", "54", "36"] : ["95", "72", "4e"];
    light.addColorStop(0, p[0] + alpha[0]);
    light.addColorStop(0.5, p[1] + alpha[1]);
    light.addColorStop(1, p[2] + alpha[2]);
    shape25(g, 0, top, width, bottom - top, light);
    shape25(g, 0, 24, width, 18, p[6] + "bb");
    shape25(g, 0, 38, width, 4, p[7] + "af");
    shape25(g, 0, 298, width, 10, p[6] + "90");
    // Three actual architectural silhouette families per world.
    // Side treatments avoid the centrally mounted gameplay landmarks.
    if (variant === 0) {
      for (const x of [35, 1229]) {
        shape25(g, x - 17, 54, 34, 246, p[6] + "93", 5);
        shape25(g, x - 22, 57, 45, 12, p[7] + "8a", 3);
        shape25(g, x - 24, 286, 49, 12, p[6] + "ad", 3);
      }
      path25(
        g,
        [
          [185, 59],
          [220, 34],
          [330, 34],
          [373, 59],
        ],
        p[6] + "6d",
      );
      path25(
        g,
        [
          [910, 59],
          [955, 34],
          [1060, 34],
          [1094, 59],
        ],
        p[6] + "6d",
      );
    } else if (variant === 1) {
      for (const x of [60, 1070]) window25(g, x, 68, 130, 165, p);
      for (let i = 0; i < 4; i++)
        shape25(g, 312 + i * 225, 34, 10, 42, p[7] + "88", 2);
    } else {
      for (let j = 0; j < 6; j++) {
        const x = 15 + j * 240;
        path25(
          g,
          [
            [x, 34],
            [x + 90, 19],
            [x + 155, 19],
            [x + 235, 34],
          ],
          p[6] + "8c",
        );
        stroke25(g, x + 13, 38, x + 224, 38, p[7] + "a0", 3);
      }
      for (const x of [72, 1110]) {
        shape25(g, x, 70, 54, 215, p[6] + "83", 3);
        shape25(g, x + 8, 78, 38, 199, p[7] + "36", 2);
      }
    }
    // Side wall fixtures reflect place and purpose, not generic posters.
    // These are non-interactive, outside essential central quest hotspots.
    const xA = 230,
      xB = 968,
      pale = p[7],
      dark = p[6],
      accent = p[5];
    if (wi === 0 || wi === 1 || wi === 9) {
      // School, library and meeting places: shelving and paper pinboards.
      for (const x of [xA, xB]) {
        shape25(g, x - 70, 115, 139, 122, dark + "ba", 5);
        shape25(g, x - 62, 123, 123, 107, pale + "dd", 4);
        for (let j = 0; j < 3; j++) {
          stroke25(g, x - 55, 156 + j * 29, x + 53, 156 + j * 29, dark, 3);
          for (let k = 0; k < 3; k++)
            shape25(
              g,
              x - 49 + k * 34,
              128 + j * 29,
              21,
              24,
              [accent, p[3], p[4]][(j + k) % 3],
              3,
            );
        }
      }
    } else if (wi === 2 || wi === 3) {
      // Market and bakery: suspended jars / display shelving.
      for (const x of [xA, xB]) {
        stroke25(g, x - 75, 121, x + 74, 121, dark, 7);
        stroke25(g, x - 75, 183, x + 74, 183, dark, 5);
        for (let k = 0; k < 4; k++) {
          shape25(g, x - 61 + k * 36, 132, 26, 40, k % 2 ? p[4] : p[7], 4);
          shape25(g, x - 57 + k * 36, 139, 18, 9, accent, 2);
          circle25(g, x - 48 + k * 36, 151, 5, 4, p[3]);
        }
      }
    } else if (wi === 4) {
      // Gym: court and scoreboard architecture.
      for (const x of [xA, xB]) {
        shape25(g, x - 66, 116, 132, 86, dark + "ab", 5);
        shape25(g, x - 58, 124, 116, 70, p[0] + "cc", 4);
        stroke25(g, x - 46, 160, x + 47, 160, pale, 4);
        circle25(g, x, 154, 18, 18, accent);
        circle25(g, x, 154, 10, 10, pale);
      }
    } else if (wi === 5) {
      // Lab: glass-front cabinet and display plinth.
      for (const x of [xA, xB]) {
        shape25(g, x - 67, 110, 134, 140, p[6] + "bb", 6);
        shape25(g, x - 57, 119, 114, 123, p[0] + "bb", 4);
        stroke25(g, x, 120, x, 242, pale, 4);
        for (let j = 0; j < 3; j++) {
          shape25(g, x - 49 + j * 36, 190, 21, 39, j % 2 ? p[3] : accent, 4);
          circle25(g, x - 39 + j * 36, 183, 7, 7, pale);
        }
      }
    } else if (wi === 6) {
      // Art studios: large canvases and paint trays.
      for (const x of [xA, xB]) {
        shape25(g, x - 77, 107, 154, 136, dark, 4);
        shape25(g, x - 66, 117, 132, 115, pale, 3);
        path25(
          g,
          [
            [x - 55, 211],
            [x - 16, 155],
            [x + 13, 189],
            [x + 57, 137],
            [x + 57, 220],
          ],
          p[3],
        );
        circle25(g, x - 29, 147, 14, 14, accent);
      }
    } else if (wi === 7) {
      // Station halls: direction panels and structural glazing.
      for (const x of [xA, xB]) {
        shape25(g, x - 70, 106, 140, 134, dark, 6);
        shape25(g, x - 62, 115, 124, 117, p[0] + "cf", 3);
        for (let k = 0; k < 3; k++) {
          stroke25(g, x - 49, 144 + k * 30, x + 51, 144 + k * 30, pale, 3);
          circle25(g, x - 48 + k * 22, 161 + k * 18, 5, 5, accent);
        }
      }
    } else if (wi === 8) {
      // Greenhouse / forest center: real vertical growing bays.
      for (const x of [xA, xB]) {
        stroke25(g, x - 67, 224, x + 66, 224, dark, 6);
        for (let j = 0; j < 4; j++) {
          const px = x - 48 + j * 32;
          stroke25(g, px, 216, px + 2, 143, p[8], 3);
          for (let k = 0; k < 3; k++) {
            circle25(g, px - 10, 166 + k * 17, 13, 7, p[8]);
            circle25(g, px + 10, 166 + k * 17, 13, 7, p[3]);
          }
          shape25(g, px - 13, 218, 26, 18, p[4], 3);
        }
      }
    } else if (wi === 10) {
      // Fair booth: fabric bunting and ticket cutouts.
      for (const x of [xA, xB]) {
        shape25(g, x - 77, 118, 154, 122, p[4] + "dd", 6);
        for (let k = 0; k < 5; k++) {
          path25(
            g,
            [
              [x - 72 + k * 29, 114],
              [x - 48 + k * 29, 114],
              [x - 60 + k * 29, 144],
            ],
            k % 2 ? accent : p[7],
          );
        }
        for (let k = 0; k < 3; k++)
          circle25(g, x - 45 + k * 43, 184, 15, 17, p[1]);
      }
    } else {
      // Festival performances: hanging banners and brass rails.
      for (const x of [xA, xB]) {
        stroke25(g, x - 68, 109, x + 69, 109, dark, 6);
        for (let k = 0; k < 4; k++) {
          path25(
            g,
            [
              [x - 60 + k * 33, 114],
              [x - 32 + k * 33, 114],
              [x - 46 + k * 33, 154],
            ],
            k % 2 ? accent : p[3],
          );
          circle25(g, x - 47 + k * 34, 182, 11, 11, p[1]);
        }
        stroke25(g, x - 67, 214, x + 67, 214, accent, 4);
      }
    }
    // The underlying room already renders material-correct wood, tile or
    // carpet seams. The former nine opaque floor trapezoids resembled long,
    // unsupported furniture shadows and obscured navigation cues. Leave the
    // floor visible; contact shadows are still rendered at actual footprints.
    // Deterministic site-specific finishing details: not tiled duplicates.
    for (let i = 0; i < 5; i++) {
      const x = 375 + i * 140;
      shape25(
        g,
        x + (d.architecturalSeed % 11),
        28,
        6 + (i % 2) * 3,
        10,
        p[7] + "85",
        2,
      );
    }
    g.restore();
  }
  const shell25 = realisticRoomShell;
  realisticRoomShell = function (t, kind) {
    shell25(t, kind);
    const d = room && library25[room.task.id];
    if (!d) return;
    const key = d.id + "-" + materialRevision;
    let im = cache25.get(key);
    if (!im) {
      im = document.createElement("canvas");
      im.width = 1280;
      im.height = 720;
      drawRoom25(im.getContext("2d"), d);
      cache25.set(key, im);
      while (cache25.size > 4) cache25.delete(cache25.keys().next().value);
    }
    rx.drawImage(im, 0, 0);
  };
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
      cache: () => cache25.size,
      // The authored architecture layer must never shade the playable floor.
      // Existing perspective flooring and localized furniture contacts remain
      // in the real room renderer, outside this decorative canvas.
      floorClear: () => {
        const d = room && library25[room.task.id];
        const im = d && cache25.get(d.id + "-" + materialRevision);
        if (!im) return null;
        const data = im.getContext("2d").getImageData(0, 400, 1280, 320).data;
        for (let i = 3; i < data.length; i += 4)
          if (data[i] !== 0) return false;
        return true;
      },
    };
}
