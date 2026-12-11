/* built from design/hairline/route.js by sync.mjs */
(() => {
/**
 * Route: a map tile with a few streets and one winding road. A kart rides it,
 * and the road behind it is drawn bright, the way the app draws your route as
 * you ride; nothing is drawn ahead, because a Standard ride has no finish. The
 * pointer is projected onto the ground and the kart rides to the nearest point
 * of the road, on a spring. At rest it is halfway, its trail the one bright
 * mark. The slider is how far ahead of the kart the next stretch is hinted.
 *
 * The pattern: scrub along a curve, a trail that grows and shrinks with it.
 */
const {
  Cam, facing, fit, open, proj, prism, rrect, unproj, spring, stepS, flatDot, place,
  mk, pointer, put, register, disposer, solid, clamp,
} = HL;

const TW = 176, TH = 124, REST = 0.52, N = 160;

/** The road: a smooth S across the tile, as a world point and heading at s in [0, 1]. */
function road(s) {
  const x = 14 + 148 * s;
  const a = s * Math.PI * 3.2 - 0.5;
  const y = 62 + 38 * Math.sin(a);
  const dx = 148, dy = 38 * Math.PI * 3.2 * Math.cos(a);
  return [x, y, Math.atan2(dy, dx)];
}
const SAMPLES = Array.from({ length: N + 1 }, (_, k) => road(k / N));

function turned(ring, cx, cy, th) {
  const c = Math.cos(th), s = Math.sin(th);
  return ring.map((q) => ({ u: cx + q.u * c - q.v * s, v: cy + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
}
const BODY = rrect(-8, -4.6, 8, 4.6, 2.8), BODY_IN = rrect(-7.1, -3.7, 7.1, 3.7, 2);
const SEAT = rrect(-5.4, -2.8, 0.4, 2.8, 2.4), SEAT_IN = rrect(-4.7, -2.1, -0.3, 2.1, 1.7);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.78);
  fit(C, [[0, 0, -7], [TW, TH, -7], [TW, 0, -7], [0, TH, -7], [TW / 2, TH / 2, 12]], 200, 170);
  const P = proj(C), front = facing(C);
  let hint = value, over = null, driven = false;

  const g = mk("g", {}, svg);
  put(solid(g), prism(P, front, rrect(0, 0, TW, TH, 14, 14), rrect(2.2, 2.2, TW - 2.2, TH - 2.2, 11.8, 14), -7, 0));
  // Streets of the map, dim, under everything.
  for (const x of [46, 104, 150]) mk("path", { d: open([P(x, 6, 0), P(x, TH - 6, 0)]), class: "nf lo" }, g);
  for (const y of [28, 96]) mk("path", { d: open([P(6, y, 0), P(TW - 6, y, 0)]), class: "nf lo" }, g);

  const start = flatDot(g, C, 1.4, "dot m");
  place(start, P(SAMPLES[0][0], SAMPLES[0][1], 0));
  const ahead = mk("path", { class: "nf dash" }, g);
  const trail = mk("path", { class: "nf hi" }, g);

  const kart = { sp: spring(REST, { eps: 0.0004 }), body: solid(g), drawn: NaN };
  kart.seat = solid(kart.body.g);

  function draw() {
    const s = clamp(kart.sp.x, 0, 1);
    if (s === kart.drawn) return;
    kart.drawn = s;
    const k = Math.round(s * N), h = Math.min(N, k + Math.round(hint * N));
    trail.setAttribute("d", open(SAMPLES.slice(0, k + 1).map(([x, y]) => P(x, y, 0))));
    ahead.setAttribute("d", h > k ? open(SAMPLES.slice(k, h + 1).map(([x, y]) => P(x, y, 0))) : "");
    const [x, y, th] = road(s);
    put(kart.body, prism(P, front, turned(BODY, x, y, th), turned(BODY_IN, x, y, th), 0, 3.6));
    put(kart.seat, prism(P, front, turned(SEAT, x, y, th), turned(SEAT_IN, x, y, th), 3.6, 8.4));
  }

  const B = register(stage, (dt) => {
    const m = stepS(kart.sp, dt);
    draw();
    return m;
  });
  bag.add(B.unregister);

  /** The nearest point of the road to a ground point: the ground never moves, so this cannot flicker. */
  function nearest(p) {
    let best = 0, bd = Infinity;
    SAMPLES.forEach(([x, y], k) => { const d = (x - p[0]) ** 2 + (y - p[1]) ** 2; if (d < bd) { bd = d; best = k / N; } });
    return best;
  }

  function retarget() {
    const t = over ? nearest(over) : REST;
    kart.sp.t = t;
    read.textContent = over ? `route ${Math.round(t * 100)}%` : "rest";
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { if (driven) return; over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { if (driven) return; over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  /** Page-driven ride (the home hero scrubs it with scroll): the pointer lets go, jump skips the spring. */
  function seek(s, jump = false) {
    driven = true;
    kart.sp.t = clamp(s, 0, 1);
    if (jump) { kart.sp.x = kart.sp.t; kart.sp.v = 0; }
    B.wake();
  }

  return { set: (v) => { hint = v; kart.drawn = NaN; B.wake(); }, seek, destroy: bag.dispose };
}

hairline({
  name: "route",
  means: "Ride a winding road; the route behind you is drawn as you go, and nothing ahead is fixed.",
  rules: [1, 4, 5, 6],
  range: [0, 0.08, 0.2],
  tour: [[110, 150], [230, 120], [300, 200], null],
  mount,
});

})();
