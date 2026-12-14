/* Living Worlds: 60 environmental compositions across the 300 adventures.
 * Preserve the game's authored panoramic illustration. Add parallax reframing,
 * material color grading and small grounded environmental details; no flat
 * replacement scenery, invented obstacles or changed physics coordinates. */
if (compiledPack.livingWorlds?.schema === 1) {
  const book25 = compiledPack.livingWorlds;
  const hash25 = (n, i) => {
    let v = (n * 1664525 + (i + 31) * 1013904223) | 0;
    v ^= v >>> 14;
    return (v >>> 0) / 4294967295;
  };
  const box25 = (g, x, y, w, h, color, r = 0) => {
    g.fillStyle = color;
    g.beginPath();
    if (r) g.roundRect(x, y, w, h, r);
    else g.rect(x, y, w, h);
    g.fill();
  };
  const oval25 = (g, x, y, w, h, color) => {
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    g.fill();
  };
  const path25 = (g, points, color) => {
    g.beginPath();
    g.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) g.lineTo(...points[i]);
    g.closePath();
    g.fillStyle = color;
    g.fill();
  };
  const line25 = (g, x, y, X, Y, color, w = 2) => {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(X, Y);
    g.strokeStyle = color;
    g.lineWidth = w;
    g.stroke();
  };
  function plant25(g, x, y, scale, p, seed) {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    oval25(g, 0, 0, 32, 7, "#263d4446");
    box25(g, -17, -23, 34, 23, p[4], 5);
    box25(g, -13, -19, 26, 5, p[1] + "ab", 2);
    for (let i = 0; i < 7; i++) {
      const X = -24 + i * 8,
        Y = -41 - (i % 3) * 8 - (hash25(seed, i) - 0.5) * 12;
      line25(g, 0, -20, X, Y, p[6] + "aa", 2);
      oval25(g, X, Y, 9, 5, i % 2 ? p[8] : p[3]);
      if (i % 3 === 0) oval25(g, X + 3, Y - 6, 3.7, 3.7, p[5]);
    }
    g.restore();
  }
  function lantern25(g, x, y, s, p, night) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    box25(g, -4, -116, 8, 116, p[6], 2);
    box25(g, -24, -124, 48, 10, p[6], 3);
    path25(
      g,
      [
        [-24, -124],
        [0, -141],
        [24, -124],
      ],
      p[6],
    );
    box25(g, -17, -122, 34, 34, night ? p[1] : "#d7e6d5", 5);
    box25(g, -15, -117, 30, 26, p[0] + "9f", 4);
    line25(g, 0, -120, 0, -92, p[6], 3);
    if (night) {
      const glow = g.createRadialGradient(0, -105, 4, 0, -105, 65);
      glow.addColorStop(0, "#ffe39c77");
      glow.addColorStop(1, "#ffe39c00");
      oval25(g, 0, -105, 65, 65, glow);
    }
    g.restore();
  }
  function seat25(g, x, y, s, p) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    oval25(g, 0, -3, 60, 10, "#173d4140");
    for (const leg of [-33, 33]) box25(g, leg - 4, -38, 8, 38, p[6], 2);
    box25(g, -58, -72, 116, 39, p[4], 6);
    for (let i = 0; i < 4; i++)
      line25(g, -49, -62 + i * 8, 49, -62 + i * 8, p[7] + "8c", 2);
    box25(g, -60, -42, 120, 11, p[6], 4);
    g.restore();
  }
  function market25(g, x, y, s, p, variation) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    oval25(g, 0, 0, 73, 10, "#27364444");
    for (const post of [-59, 59]) box25(g, post - 4, -118, 8, 115, p[6], 3);
    box25(g, -70, -127, 140, 9, p[6], 3);
    for (let j = 0; j < 5; j++) {
      box25(g, -70 + j * 28, -118, 28, 23, j % 2 ? p[5] : p[7]);
      oval25(g, -56 + j * 28, -94, 14, 4, j % 2 ? p[5] : p[7]);
    }
    box25(g, -66, -44, 132, 42, p[4], 4);
    box25(g, -62, -48, 124, 9, p[7], 3);
    for (let j = 0; j < 6; j++)
      oval25(g, -50 + j * 20, -56, 10, 5, j % 2 ? p[8] : p[5]);
    g.restore();
  }
  function gym25(g, x, y, s, p, variant) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    oval25(g, 0, -2, 86, 7, "#18374536");
    box25(g, -75, -53, 150, 54, p[6], 4);
    for (let j = 0; j < 4; j++)
      line25(g, -69, -42 + j * 12, 69, -42 + j * 12, p[7], 4);
    for (let j = 0; j < 3; j++)
      box25(
        g,
        -45 + j * 40,
        -88 - (j % 2) * 4,
        34,
        36,
        [p[5], p[3], p[8]][j],
        3,
      );
    g.restore();
  }
  function garden25(g, x, y, s, p, seed) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    box25(g, -6, -116, 12, 114, p[6], 3);
    for (let k = 0; k < 3; k++) {
      const dx = [-23, 24, -2][k],
        dy = [-104, -118, -142][k];
      oval25(g, dx, dy, 42 - k * 3, 32 - k * 2, k % 2 ? p[3] : p[8]);
      for (let j = 0; j < 9; j++)
        oval25(
          g,
          dx + (hash25(seed + j, k) - 0.5) * 58,
          dy + (hash25(k + j, seed) - 0.5) * 41,
          4,
          3,
          p[7] + "73",
        );
    }
    g.restore();
  }
  function stage25(g, x, y, s, p, kind) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    box25(g, -73, -16, 146, 15, p[6], 4);
    for (const post of [-58, 58]) box25(g, post - 4, -101, 8, 87, p[6], 2);
    line25(g, -62, -103, 62, -103, p[7], 3);
    for (let j = 0; j < 5; j++)
      path25(
        g,
        [
          [-57 + j * 27, -100],
          [-31 + j * 27, -100],
          [-44 + j * 27, -76],
        ],
        j % 2 ? p[5] : p[3],
      );
    if (kind === 6) {
      box25(g, -41, -76, 82, 45, p[7], 3);
      for (let i = 0; i < 4; i++)
        oval25(g, -24 + i * 16, -55, 8, 8, [p[5], p[3], p[8], p[4]][i]);
    }
    g.restore();
  }
  function detail25(g, x, y, e, n, night) {
    const p = e.palette,
      kind = e.world,
      variant = (n + e.chapter + e.episode + 50) % 5;
    const s = 0.77 + hash25(e.seed, n) * 0.19;
    if (kind === 2 || kind === 3) return market25(g, x, y, s, p, variant);
    if (kind === 4) return gym25(g, x, y, s, p, variant);
    if (kind === 6 || kind === 10 || kind === 11)
      return stage25(g, x, y, s, p, kind);
    if (kind === 7 || kind === 5) return lantern25(g, x, y, s, p, night);
    if (kind === 8)
      return variant % 3 === 0
        ? seat25(g, x, y, s, p)
        : garden25(g, x, y, s, p, e.seed + n);
    if (kind === 9)
      return variant % 3 === 0
        ? lantern25(g, x, y, s, p, night)
        : seat25(g, x, y, s, p);
    if (kind === 1)
      return variant % 2
        ? plant25(g, x, y, s, p, e.seed + n)
        : seat25(g, x, y, s, p);
    return variant % 3 === 0
      ? lantern25(g, x, y, s, p, night)
      : plant25(g, x, y, s, p, e.seed + n);
  }
  function grade25(g, e) {
    const p = e.palette,
      night = e.time === "blue hour" || e.time === "festival evening";
    const tint = g.createLinearGradient(0, -Math.max(0, verticalPad), 0, 567);
    const color = night
      ? "#343B64"
      : e.time === "golden afternoon"
        ? p[2]
        : e.time === "morning"
          ? p[0]
          : p[1];
    tint.addColorStop(0, color + (night ? "23" : "0a"));
    tint.addColorStop(1, color + (night ? "26" : "0d"));
    box25(
      g,
      0,
      -Math.max(0, verticalPad),
      cw,
      567 + Math.max(0, verticalPad),
      tint,
    );
  }
  const original25 = drawBackground;
  drawBackground = function () {
    if (!world || loadedLevel < 0 || loadedLevel >= book25.outdoor.length)
      return original25();
    const e = book25.outdoor[loadedLevel],
      night = e.time === "blue hour" || e.time === "festival evening";
    // Five chapter-dependent panorama viewpoints per world. This is only a
    // scenery offset, restored before real platform and door rendering.
    const oldCam = cam;
    if (loadedLevel >= 25) cam += e.chapter * 340 + e.episode * 30;
    try {
      original25();
    } finally {
      cam = oldCam;
    }
    ctx.save();
    grade25(ctx, e);
    // Intentional, low-density set dressing. The real room doors and tasks
    // remain in the foreground, with no additional fake entrance hitboxes.
    const pitch = [385, 520, 470, 590, 440][e.chapter];
    const first = Math.floor(cam / pitch) - 2,
      last = Math.ceil((cam + cw) / pitch) + 2;
    for (let n = first; n <= last; n++) {
      const x = n * pitch + 125 + (hash25(e.seed, n) - 0.5) * 90;
      if (x < 270 || x > world.width - 240) continue;
      const blocked = world.tasks.some(
        (t) => t.kind === "choice" && Math.abs(t.x - x) < 185,
      );
      if (blocked) continue;
      const sx = x - cam;
      if (sx < -180 || sx > cw + 180) continue;
      detail25(ctx, sx, 565, e, n, night);
    }
    // Dappled breeze and celebratory light, with reduced-motion protection.
    if (
      !preferences.reducedMotion &&
      ["breezy", "light leaves"].includes(e.weather)
    ) {
      for (let i = 0; i < 9; i++) {
        const x =
          ((hash25(e.seed, i) * cw + frameTime * (13 + i * 3)) % (cw + 80)) -
          40;
        const y = 105 + hash25(i, e.seed) * 390 + Math.sin(frameTime + i) * 10;
        oval25(ctx, x, y, 3.5, 2, e.palette[8] + "8c");
      }
    }
    ctx.restore();
  };
  if (window.__ALLY_ENABLE_QA === true)
    window.ALLY_LIVING_OUTDOOR_QA = {
      active: () => book25.outdoor[loadedLevel],
      catalog: () => ({
        adventures: book25.outdoor.length,
        compositions: new Set(book25.outdoor.map((x) => x.composition)).size,
      }),
      cache: () => 0,
    };
}
