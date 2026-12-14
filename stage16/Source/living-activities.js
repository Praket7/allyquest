/* Active, accessible environmental practice after adult guidance.
 * Only the existing remaster-action graph node can start an activity. Finishing
 * delegates to the original authoritative graph edge and still requires the
 * mandatory final adult review; it never changes medical decision policy. */
if (compiledPack.livingWorlds?.schema === 1) {
  const modes25 = {
    2: {
      mode: "drag",
      title: "Classroom activity corner",
      verb: "Arrange shared paper supplies",
      things: ["Papers", "Pencils", "Welcome card"],
      target: "open desk",
    },
    3: {
      mode: "drag",
      title: "Market receiving bay",
      verb: "Move incomplete records to hold",
      things: ["Delivery card", "Missing detail", "Staff notice"],
      target: "review shelf",
    },
    4: {
      mode: "drag",
      title: "Bakery order records",
      verb: "Organize recipe revision notes",
      things: ["Current sheet", "Supplier change", "Review tag"],
      target: "record tray",
    },
    5: {
      mode: "tap",
      title: "Equipment relay",
      verb: "Set out accessible non-food activities",
      things: ["Cones", "Soft ball", "Team marker"],
      target: "marked station",
    },
    6: {
      mode: "turn",
      title: "Paper model workshop",
      verb: "Align the paper model parts",
      things: ["Base", "Support", "Display panel"],
      target: "model frame",
    },
    7: {
      mode: "paint",
      title: "Community mural",
      verb: "Paint the welcoming mural together",
      things: ["First color", "New shape", "Final highlight"],
      target: "canvas",
    },
    8: {
      mode: "trace",
      title: "Station route board",
      verb: "Connect the group meeting route",
      things: ["Start point", "Staff point", "Meeting area"],
      target: "route",
    },
    9: {
      mode: "drag",
      title: "Picnic shelter arrangements",
      verb: "Prepare a non-food activity space",
      things: ["Game cloth", "Craft box", "Welcome note"],
      target: "dry table",
    },
    10: {
      mode: "tap",
      title: "Listening circle",
      verb: "Set out respectful discussion choices",
      things: ["Listen", "Respect privacy", "Invite"],
      target: "circle",
    },
    11: {
      mode: "toss",
      title: "Non-food ring-toss booth",
      verb: "Place practice rings on the pegs",
      things: ["Blue ring", "Gold ring", "Green ring"],
      target: "practice peg",
    },
    12: {
      mode: "drag",
      title: "Festival stage crew",
      verb: "Arrange the shared celebration",
      things: ["Decorations", "Craft display", "Welcome sign"],
      target: "stage",
    },
  };
  const dialog25 = document.createElement("dialog");
  dialog25.id = "aq25-practice";
  dialog25.setAttribute("aria-labelledby", "aq25-title");
  dialog25.innerHTML =
    '<div class="aq25-wrap"><header><div><small>IN-WORLD ACTIVITY · ADULT-GUIDED PRACTICE</small><h2 id="aq25-title"></h2><p id="aq25-intro"></p></div><button id="aq25-close" type="button" aria-label="Exit this activity">✕</button></header><canvas id="aq25-scene" width="1440" height="560" tabindex="0" aria-label="Interactive work surface"></canvas><footer><div><p id="aq25-goal" aria-live="polite"></p><span id="aq25-count"></span></div><button id="aq25-action" type="button"></button></footer></div>';
  document.body.append(dialog25);
  const sheet25 = document.createElement("style");
  sheet25.textContent = [
    "#aq25-practice{position:fixed;inset:0;margin:auto;width:min(92vw,790px);max-width:790px;max-height:min(90dvh,760px);background:#f6eedb;color:#263f4b;border:2px solid #ecdaba;border-radius:15px;box-shadow:0 16px 70px #132938a8;padding:0;overflow:auto}",
    "#aq25-practice::backdrop{background:#102a3d9c}",
    ".aq25-wrap{display:flex;flex-direction:column;gap:0}",
    ".aq25-wrap header{display:flex;justify-content:space-between;gap:12px;padding:18px 20px 13px;background:#e8e0cf}",
    ".aq25-wrap h2{font:750 clamp(21px,3vw,29px)/1.15 system-ui;margin:5px 0;color:#274c58}",
    ".aq25-wrap p{margin:4px 0;font:500 14px/1.4 system-ui}",
    ".aq25-wrap small{font:700 10px/1.4 system-ui;letter-spacing:.08em;color:#64736c}",
    "#aq25-close{background:#fff5df;color:#345561;border:1px solid #9baca2;border-radius:50%;height:44px;width:44px;flex:none;font-size:22px}",
    "#aq25-scene{display:block;width:100%;height:auto;aspect-ratio:18/7;touch-action:none;user-select:none;cursor:grab}",
    ".aq25-wrap footer{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:12px 20px 18px;background:#f6eedb}",
    "#aq25-goal{font-weight:700!important;color:#355965}",
    "#aq25-count{font:600 12px system-ui;color:#6b786f}",
    "#aq25-action{min-height:44px;min-width:145px;max-width:46%;border:1px solid #9eaf9c;border-radius:8px;background:#e4c36d;color:#344d4d;font:700 13px/1.3 system-ui;padding:9px 12px;cursor:pointer}",
    "#aq25-action:focus-visible,#aq25-close:focus-visible,#aq25-scene:focus-visible{outline:3px solid #1e7694;outline-offset:2px}",
    "@media(max-width:550px){.aq25-wrap header{padding:12px}.aq25-wrap footer{padding:9px 12px 15px;flex-wrap:wrap}#aq25-action{max-width:none;width:100%}#aq25-practice{width:98vw;max-height:98dvh}}",
    // Landscape phones need the action button in view without scrolling;
    // scale the native canvas proportionally instead of flattening the art.
    "@media(max-height:480px) and (orientation:landscape){#aq25-practice{max-height:96dvh}.aq25-wrap header{padding:7px 14px 5px}.aq25-wrap header small,.aq25-wrap header p{display:none}.aq25-wrap h2{font-size:18px;margin:3px 0}.aq25-wrap footer{padding:6px 14px 9px;gap:7px}#aq25-scene{height:min(150px,39dvh);width:auto;max-width:95%;align-self:center;aspect-ratio:18/7}.aq25-wrap footer p{font-size:12px}}",
  ].join("\n");
  document.head.append(sheet25);
  const scene25 = dialog25.querySelector("canvas"),
    pen25 = scene25.getContext("2d");
  const action25 = dialog25.querySelector("#aq25-action");
  let activity25 = null;
  const box25 = (x, y, w, h, c, r = 3) => {
    pen25.fillStyle = c;
    pen25.beginPath();
    pen25.roundRect(x, y, w, h, r);
    pen25.fill();
  };
  const circle25 = (x, y, r, c) => {
    pen25.beginPath();
    pen25.arc(x, y, r, 0, Math.PI * 2);
    pen25.fillStyle = c;
    pen25.fill();
  };
  const path25 = (pts, c) => {
    pen25.beginPath();
    pen25.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) pen25.lineTo(...pts[i]);
    pen25.closePath();
    pen25.fillStyle = c;
    pen25.fill();
  };
  const line25 = (x, y, X, Y, c, w = 2) => {
    pen25.beginPath();
    pen25.moveTo(x, y);
    pen25.lineTo(X, Y);
    pen25.strokeStyle = c;
    pen25.lineWidth = w;
    pen25.stroke();
  };
  function coords25(ev) {
    const r = scene25.getBoundingClientRect();
    return {
      x: ((ev.clientX - r.left) * 720) / r.width,
      y: ((ev.clientY - r.top) * 280) / r.height,
    };
  }
  function landscape25(a) {
    const p = a.palette;
    pen25.setTransform(2, 0, 0, 2, 0, 0);
    pen25.clearRect(0, 0, 720, 280);
    const sky = pen25.createLinearGradient(0, 0, 0, 280);
    sky.addColorStop(0, p[0]);
    sky.addColorStop(1, p[2]);
    box25(0, 0, 720, 280, sky, 0);
    // The actual venue is visible behind the immediate physical workstation.
    for (let i = 0; i < 5; i++) {
      const x = 17 + i * 153;
      box25(x, 20, 115, 105, p[7] + "b5", 5);
      box25(x + 7, 28, 100, 90, p[3] + "6b", 3);
      line25(x + 56, 30, x + 56, 117, p[6] + "aa", 3);
    }
    box25(0, 124, 720, 14, p[6], 0);
    path25(
      [
        [0, 138],
        [720, 138],
        [720, 280],
        [0, 280],
      ],
      p[7],
    );
    for (let i = 0; i < 7; i++)
      line25(i * 120, 152, i * 123 - 15, 278, p[6] + "32", 2);
    // Actual manipulable surface with wood top and leg supports.
    box25(42, 170, 637, 77, p[4], 10);
    box25(51, 174, 618, 51, p[7], 6);
    line25(52, 226, 668, 226, p[6], 5);
    box25(57, 238, 26, 38, p[6], 3);
    box25(636, 238, 26, 38, p[6], 3);
    const destX = 510,
      destY = 190;
    box25(destX - 73, 149, 155, 66, p[3] + "ab", 10);
    box25(destX - 68, 155, 145, 48, p[7], 7);
    pen25.fillStyle = p[6];
    pen25.font = "700 12px system-ui";
    pen25.textAlign = "center";
    pen25.fillText(a.spec.target.toUpperCase(), destX, 182, 132);
    const mode = a.spec.mode,
      progress = a.step;
    // These are not floating quiz tokens; each material has its own silhouette.
    for (let i = 0; i < 3; i++) {
      const x = 94 + i * 104,
        y = 183,
        placed = i < progress;
      const showX = placed ? destX - 39 + i * 39 : x;
      const showY = placed ? 206 : y;
      pen25.save();
      pen25.translate(showX, showY);
      if (mode === "toss") {
        pen25.strokeStyle = [p[3], p[5], p[8]][i];
        pen25.lineWidth = 8;
        pen25.beginPath();
        pen25.ellipse(0, 0, 17, 12, 0, 0, Math.PI * 2);
        pen25.stroke();
      } else if (mode === "paint") {
        box25(-22, -27, 44, 42, [p[3], p[5], p[8]][i], 4);
        circle25(0, -10, 10, p[7]);
      } else if (mode === "turn") {
        path25(
          [
            [-22, 20],
            [0, -28],
            [22, 20],
          ],
          [p[3], p[5], p[8]][i],
        );
        box25(-17, 8, 34, 5, p[7], 2);
      } else if (mode === "tap" || mode === "trace") {
        circle25(0, -5, 23, [p[3], p[5], p[8]][i]);
        circle25(0, -5, 15, p[7]);
        circle25(0, -5, 6, p[6]);
      } else {
        box25(-30, -30, 60, 51, [p[3], p[5], p[8]][i], 5);
        box25(-25, -22, 50, 12, p[7], 2);
        box25(-23, -4, 46, 14, p[7] + "bd", 2);
      }
      if (!placed) {
        pen25.fillStyle = p[6];
        pen25.font = "600 11px system-ui";
        pen25.textAlign = "center";
        pen25.fillText(a.spec.things[i], 0, 40, 95);
      }
      pen25.restore();
    }
    if (a.drag) {
      pen25.save();
      pen25.translate(a.drag.x, a.drag.y);
      circle25(0, 0, 26, p[5] + "bd");
      pen25.strokeStyle = p[7];
      pen25.lineWidth = 3;
      pen25.beginPath();
      pen25.arc(0, 0, 25, 0, Math.PI * 2);
      pen25.stroke();
      pen25.restore();
    }
    if (mode === "trace") {
      line25(99, 140, 510, 190, p[5], 3);
      for (let i = 0; i < 4; i++)
        circle25(99 + i * 137, 140 + i * 16, 6, i <= progress ? p[5] : p[7]);
    }
    if (mode === "paint") {
      for (let i = 0; i < progress; i++)
        line25(
          453 + i * 15,
          161 + i * 6,
          489 + i * 15,
          201 - i * 4,
          [p[3], p[5], p[8]][i],
          6,
        );
    }
  }
  function display25() {
    const a = activity25;
    if (!a || !dialog25.open) return;
    dialog25.querySelector("#aq25-goal").textContent =
      "Move " + a.spec.things[a.step] + " to the " + a.spec.target + ".";
    dialog25.querySelector("#aq25-count").textContent =
      "Physical step " +
      (a.step + 1) +
      " of 3 · Untimed · Keyboard alternative available";
    action25.textContent = "Place " + a.spec.things[a.step];
    landscape25(a);
  }
  function complete25() {
    const a = activity25;
    if (!a || a.lock) return;
    a.step++;
    if (a.step < 3) {
      display25();
      return;
    }
    a.lock = true;
    dialog25.close();
    const r = room,
      design = r && compiledPack.rooms[r.task.id],
      o = r && roomObject(a.object);
    if (
      r &&
      r.task.id === a.id &&
      r.trace?.graph?.node === "remaster-action" &&
      o &&
      design &&
      !design.education?.emergency
    ) {
      const edge = design.graph.nodes["remaster-action"].edges.find(
        (e) => e.id === a.object,
      );
      if (edge) {
        // Apply the real use/gesture exactly as if a physical interaction had
        // occurred; there is no artificial completion or bypass of adult review.
        r.aq25Completed = true;
        for (let k = 0; k < (edge.kind === "gesture" ? edge.n : 1); k++) {
          if (r.trace.graph.node !== "remaster-action") break;
          previousUse25(o);
        }
        if (r.peer) {
          r.peer.hold = Math.max(r.peer.hold || 0, 1);
          r.peer.workTime = Math.max(r.peer.workTime || 0, 1);
        }
        roomMessage(
          "The practice setup is ready. Ask the responsible adult to review the result.",
        );
        roomHUD();
      }
    }
    activity25 = null;
  }
  scene25.addEventListener("pointerdown", (e) => {
    if (!activity25) return;
    e.preventDefault();
    const pt = coords25(e),
      a = activity25;
    if (a.spec.mode === "tap" || a.spec.mode === "turn") {
      // A physical tap on the current target performs one action.
      const x = 94 + a.step * 104;
      if (Math.abs(pt.x - x) < 55 && Math.abs(pt.y - 183) < 75) complete25();
      return;
    }
    a.drag = { x: pt.x, y: pt.y };
    scene25.setPointerCapture(e.pointerId);
    display25();
  });
  scene25.addEventListener("pointermove", (e) => {
    const a = activity25;
    if (!a?.drag) return;
    const pt = coords25(e);
    a.drag.x = pt.x;
    a.drag.y = pt.y;
    landscape25(a);
  });
  scene25.addEventListener("pointerup", (e) => {
    const a = activity25;
    if (!a?.drag) return;
    const pt = coords25(e);
    a.drag = null;
    if (Math.hypot(pt.x - 510, pt.y - 190) < 100) complete25();
    else display25();
  });
  scene25.addEventListener("pointercancel", () => {
    if (activity25) {
      activity25.drag = null;
      display25();
    }
  });
  action25.onclick = complete25;
  dialog25.querySelector("#aq25-close").onclick = () => dialog25.close();
  dialog25.addEventListener("close", () => {
    activity25 = null;
    roomKeys.clear();
    if (room) roomHUD();
  });
  const previousUse25 = roomUse;
  roomUse = function (o) {
    const r = room;
    if (r?.trace?.graph?.node === "remaster-action" && o && !r.aq25Completed) {
      const design = compiledPack.rooms[r.task.id],
        required = design?.remaster?.object;
      if (required === o.id && !design.education?.emergency) {
        const worldNumber = Number(r.task.id.slice(1, 3));
        const spec = modes25[worldNumber];
        if (spec) {
          if (!dialog25.open) {
            const d = compiledPack.livingWorlds.interiors[r.task.id];
            roomKeys.clear();
            roomPointer = null;
            r.path = [];
            r.target = null;
            r.pending = null;
            r.afterPick = null;
            activity25 = {
              id: r.task.id,
              object: o.id,
              spec,
              step: 0,
              palette: d.palette,
              drag: null,
              lock: false,
            };
            dialog25.querySelector("#aq25-title").textContent = spec.title;
            dialog25.querySelector("#aq25-intro").textContent =
              spec.verb +
              ". Complete the scene, then ask the adult to check it.";
            dialog25.showModal();
            display25();
            scene25.focus({ preventScroll: true });
          }
          return;
        }
      }
    }
    return previousUse25(o);
  };
  const previousExit25 = leaveRoom;
  leaveRoom = function (...args) {
    if (dialog25.open) dialog25.close();
    return previousExit25(...args);
  };
  if (window.__ALLY_ENABLE_QA === true)
    window.ALLY_LIVING_ACTIVITY_QA = {
      available: () => Object.keys(modes25).length + 1,
      current: () =>
        activity25 && {
          id: activity25.id,
          step: activity25.step,
          mode: activity25.spec.mode,
        },
      active: () => dialog25.open,
      completeCurrent: () => {
        if (dialog25.open) complete25();
      },
      // The isolated test harness may put an existing real room at the point
      // immediately after the adult's first review. Never exposed normally.
      openReviewedPractice: () => {
        const r = room,
          source = r && compiledPack.rooms[r.task.id];
        if (!source?.remaster || source.education?.emergency) return false;
        r.trace.graph.node = "remaster-action";
        roomUse(roomObject(source.remaster.object));
        return dialog25.open;
      },
      node: () => room?.trace?.graph?.node || null,
    };
}
