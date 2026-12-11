/* built from design/hairline/sprint.js by sync.mjs */
(() => {
/**
 * Sprint: a straight road on a long slab, a start line at one end and a finish
 * flag at the other. The pointer is projected onto the ground and its distance
 * down the road is where your kart races to, on a spring; a friend's ghost on
 * the other lane follows on a slower one, so the race is visible. At rest you
 * are just off the line and the flag is the one bright mark; it lights again
 * when you reach it. The slider is how far behind the friend's ghost runs.
 *
 * The pattern: scrub along one axis, a hit test on the ground plane.
 */
const {
  Cam, facing, fit, proj, prism, rrect, unproj, spring, stepS, seg,
  mk, pointer, put, register, disposer, solid, clamp,
} = HL;

const L = 210, W = 50, X0 = 16, X1 = 188, LANE_YOU = 34, LANE_GHOST = 16, REST = 0.08;

function turned(ring, cx, cy, th) {
  const c = Math.cos(th), s = Math.sin(th);
  return ring.map((q) => ({ u: cx + q.u * c - q.v * s, v: cy + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
}
const BODY = rrect(-8, -4.6, 8, 4.6, 2.8), BODY_IN = rrect(-7.1, -3.7, 7.1, 3.7, 2);
const SEAT = rrect(-5.4, -2.8, 0.4, 2.8, 2.4), SEAT_IN = rrect(-4.7, -2.1, -0.3, 2.1, 1.7);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.62);
  fit(C, [[0, 0, -7], [L, W, -7], [L, 0, -7], [0, W, -7], [X1, W + 6, 40]], 200, 168);
  const P = proj(C), front = facing(C);
  let lag = value, over = null;

  const g = mk("g", {}, svg);
  put(solid(g), prism(P, front, rrect(0, 0, L, W, 12, 14), rrect(2.2, 2.2, L - 2.2, W - 2.2, 9.8, 14), -7, 0));
  // Lane divider, then the start and finish lines painted across the road.
  mk("path", { d: seg(P(X0, W / 2, 0), P(L - 8, W / 2, 0)), class: "nf dash" }, g);
  mk("path", { d: seg(P(X0 - 6, 6, 0), P(X0 - 6, W - 6, 0)), class: "nf lo" }, g);
  mk("path", { d: seg(P(X1 + 6, 6, 0), P(X1 + 6, W - 6, 0)) + seg(P(X1 + 9, 6, 0), P(X1 + 9, W - 6, 0)), class: "nf lo" }, g);

  const items = [];
  // The finish flag: a pole at the road's near edge, a plate standing off it.
  const pole = solid(g), flag = solid(g);
  put(pole, prism(P, front, rrect(X1 + 5.6, W + 1, X1 + 10, W + 5.4, 1.8), rrect(X1 + 6.4, W + 1.8, X1 + 9.2, W + 4.6, 1), 0, 38));
  put(flag, prism(P, front, rrect(X1 + 7.8, W - 22, X1 + 9.4, W + 1, 0.7), rrect(X1 + 8.2, W - 21.6, X1 + 9, W + 0.6, 0.3), 26, 38));
  items.push({ g: pole.g, depth: () => X1 + 8 + W + 3 }, { g: flag.g, depth: () => X1 + 8 + W - 10 });

  const karts = [
    { lane: LANE_YOU, sp: spring(REST), body: solid(g), drawn: NaN, at: [0, 0] },
    { lane: LANE_GHOST, sp: spring(REST - lag, { k: 38, c: 12 }), body: solid(g), drawn: NaN, at: [0, 0] },
  ];
  karts.forEach((k) => { k.seat = solid(k.body.g); items.push({ g: k.body.g, depth: () => k.at[0] + k.at[1] }); });
  karts[1].body.sil.classList.add("lo");

  const xAt = (s) => X0 + clamp(s, 0, 1) * (X1 - X0);
  function drawKart(k) {
    if (k.sp.x === k.drawn) return;
    k.drawn = k.sp.x;
    const x = xAt(k.sp.x), y = k.lane;
    k.at = [x, y];
    put(k.body, prism(P, front, turned(BODY, x, y, 0), turned(BODY_IN, x, y, 0), 0, 3.6));
    put(k.seat, prism(P, front, turned(SEAT, x, y, 0), turned(SEAT_IN, x, y, 0), 3.6, 8.4));
  }

  let order = "";
  function sortItems() {
    const sorted = items.slice().sort((a, b) => a.depth() - b.depth());
    const key = sorted.map((it) => items.indexOf(it)).join();
    if (key !== order) { order = key; sorted.forEach((it) => g.appendChild(it.g)); }
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const k of karts) { if (stepS(k.sp, dt)) m = true; drawKart(k); }
    sortItems();
    const done = karts[0].sp.x > 0.97;
    flag.sil.classList.toggle("hi", !over || done);
    karts[0].body.sil.classList.toggle("hi", !!over && !done);
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    const t = over ? clamp((over[0] - X0) / (X1 - X0), 0, 1) : REST;
    karts[0].sp.t = t;
    karts[1].sp.t = clamp(t - lag, 0, 1);
    read.textContent = !over ? "rest" : t > 0.97 ? "finish" : `${Math.round(t * 100)}%`;
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { lag = v; retarget(); }, destroy: bag.dispose };
}

hairline({
  name: "sprint",
  means: "Race a friend's ghost down a straight; the finish flag lights when you reach it.",
  rules: [1, 4, 5, 8],
  range: [0.04, 0.1, 0.2],
  tour: [[150, 120], [250, 175], [330, 215], null],
  mount,
});

})();
