/* built from design/hairline/gate.js by sync.mjs */
(() => {
/**
 * Gate: a kart circuit on a stadium plinth, with a start/finish gate over the
 * near straight. The pointer is projected onto the ground and the lead kart
 * chases the nearest point of the racing line on a spring; the pack strings
 * out behind it. The gate's beam takes the bright stroke while the lead kart
 * is under it: a lap counted. At rest the pack is entering the front straight
 * and the gate is the one bright mark. The slider is the gap between karts.
 *
 * The pattern: scrub. One spring on the lap position, a hit test on the
 * ground plane, depth sorting for parts that pass each other.
 */
const {
  Cam, facing, fit, open, poly, proj, prism, ringAt, rrect, unproj, spring, stepS,
  mk, pointer, put, register, disposer, solid,
} = HL;

// Racing line: two straights of 80 and two half circles of radius 41.
const R = 41, LS = 80, PER = 2 * LS + 2 * Math.PI * R, GATE_X = 90, KARTS = 3, REST = 0.9;

/** World point and heading at lap fraction s, from the gate, running -x along the near straight. */
function line(s) {
  let d = (((s % 1) + 1) % 1) * PER;
  if (d < 40) return [GATE_X - d, 91, Math.PI];
  d -= 40;
  if (d < Math.PI * R) { const a = Math.PI / 2 + d / R; return [50 + R * Math.cos(a), 50 + R * Math.sin(a), a + Math.PI / 2]; }
  d -= Math.PI * R;
  if (d < LS) return [50 + d, 9, 0];
  d -= LS;
  if (d < Math.PI * R) { const a = -Math.PI / 2 + d / R; return [130 + R * Math.cos(a), 50 + R * Math.sin(a), a + Math.PI / 2]; }
  d -= Math.PI * R;
  return [130 - d, 91, Math.PI];
}

/** A rounded footprint centred on (cx, cy), turned by th: rrect samples, moved and rotated, normals too. */
function turned(ring, cx, cy, th) {
  const c = Math.cos(th), s = Math.sin(th);
  return ring.map((q) => ({ u: cx + q.u * c - q.v * s, v: cy + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
}

const BODY = rrect(-8, -4.6, 8, 4.6, 2.8), BODY_IN = rrect(-7.1, -3.7, 7.1, 3.7, 2);
const SEAT = rrect(-5.4, -2.8, 0.4, 2.8, 2.4), SEAT_IN = rrect(-4.7, -2.1, -0.3, 2.1, 1.7);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.92);
  fit(C, [[0, 0, -7], [180, 100, -7], [180, 0, -7], [0, 100, -7], [GATE_X, 104, 27]], 200, 172);
  const P = proj(C), front = facing(C);
  let gap = value, over = null;

  const g = mk("g", {}, svg);
  // The plinth: a stadium slab. Its crease is the track's outer kerb.
  put(solid(g), prism(P, front, rrect(0, 0, 180, 100, 50, 14), rrect(2.2, 2.2, 177.8, 97.8, 47.8, 14), -7, 0));
  // The infield edge, then the racing line as a dashed guide, both on the slab's top.
  mk("path", { d: poly(ringAt(P, rrect(20, 20, 160, 80, 30, 14), 0)), class: "nf lo" }, g);
  const guide = [];
  for (let k = 0; k <= 96; k++) { const [x, y] = line(k / 96); guide.push(P(x, y, 0)); }
  mk("path", { d: open(guide), class: "nf dash" }, g);

  // Things that stand on the slab and pass each other: sorted by depth (x + y) every frame.
  const items = [];
  const post = (y0) => {
    const el = solid(g);
    put(el, prism(P, front, rrect(GATE_X - 2.4, y0, GATE_X + 2.4, y0 + 4.8, 1.8), rrect(GATE_X - 1.6, y0 + 0.8, GATE_X + 1.6, y0 + 4, 1), 0, 22));
    items.push({ g: el.g, depth: () => GATE_X + y0 + 2.4 });
  };
  post(78.6); post(98.6);
  const beam = solid(g);
  put(beam, prism(P, front, rrect(GATE_X - 2.2, 78.6, GATE_X + 2.2, 103.4, 1.8), rrect(GATE_X - 1.4, 79.4, GATE_X + 1.4, 102.6, 1), 22, 26));
  items.push({ g: beam.g, depth: () => GATE_X + 91 + 0.1 });

  const karts = [];
  for (let i = 0; i < KARTS; i++) {
    const body = solid(g), seat = solid(body.g);
    const k = { i, body, seat, sp: spring(REST - i * gap, { eps: 0.0004 }), drawn: NaN, at: [0, 0] };
    karts.push(k);
    items.push({ g: body.g, depth: () => k.at[0] + k.at[1] });
  }

  function drawKart(k) {
    if (k.sp.x === k.drawn) return;
    k.drawn = k.sp.x;
    const [x, y, th] = line(k.sp.x);
    k.at = [x, y];
    put(k.body, prism(P, front, turned(BODY, x, y, th), turned(BODY_IN, x, y, th), 0, 3.6));
    put(k.seat, prism(P, front, turned(SEAT, x, y, th), turned(SEAT_IN, x, y, th), 3.6, 8.4));
  }

  let order = "";
  function sortItems() {
    const sorted = items.slice().sort((a, b) => a.depth() - b.depth());
    const key = sorted.map((it) => items.indexOf(it)).join();
    if (key !== order) { order = key; sorted.forEach((it) => g.appendChild(it.g)); }
  }

  function lit() {
    const lead = ((karts[0].sp.x % 1) + 1) % 1;
    const crossing = Math.min(lead, 1 - lead) < 0.028;
    beam.sil.classList.toggle("hi", over ? crossing : true);
    karts[0].body.sil.classList.toggle("hi", !!over && !crossing);
    return crossing;
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const k of karts) { if (stepS(k.sp, dt)) m = true; drawKart(k); }
    sortItems();
    lit();
    return m;
  });
  bag.add(B.unregister);

  /** The lap fraction of the racing line nearest a ground point: the ground never moves, so this cannot flicker. */
  function nearest(p) {
    let best = 0, bd = Infinity;
    for (let k = 0; k < 240; k++) { const [x, y] = line(k / 240), d = (x - p[0]) ** 2 + (y - p[1]) ** 2; if (d < bd) { bd = d; best = k / 240; } }
    return best;
  }

  function retarget() {
    let lead = REST;
    if (over) {
      const t = nearest(over), cur = karts[0].sp.t;
      lead = t + Math.round(cur - t); // take the nearer way round, so the pack never reverses a whole lap
    } else lead = REST + Math.round(karts[0].sp.t - REST);
    karts.forEach((k) => { k.sp.t = lead - k.i * gap; });
    if (over) { const f = ((lead % 1) + 1) % 1; read.textContent = Math.min(f, 1 - f) < 0.028 ? "gate" : `lap ${Math.round(f * 100)}%`; }
    else read.textContent = "rest";
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { gap = v; retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "gate",
  means: "Karts scrub round a circuit after the pointer; the gate lights each time the lead kart crosses it.",
  rules: [1, 4, 5, 6],
  range: [0.025, 0.05, 0.09],
  tour: [[110, 110], [300, 150], [215, 236], null],
  mount,
});

})();
