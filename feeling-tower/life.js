// How everybody moves on their own. Each activity gets the time t and the size of the feeling L, and says where the body is.
// Units: a character is about 2.4 tall, the room is 4.2 wide, x 0 is the middle and y 0 is the floor.
const S = Math.sin, AB = Math.abs, PI = Math.PI, hop = (t, h) => { const p = (t % 1 + 1) % 1; return 4 * h * p * (1 - p); }, tri = t => { const p = (t % 1 + 1) % 1; return p < .5 ? p * 4 - 1 : 3 - p * 4; }, ease = p => p < 0 ? 0 : p > 1 ? 1 : p * p * (3 - 2 * p);
const squash = (t, k) => { const p = (t % 1 + 1) % 1, q = Math.min(p, 1 - p); return q < .13 ? 1 - k * (1 - q / .13) : 1 + k * .35; };
const ACT = {
  rest: (t) => ({sy: 1 + .012 * S(t * 1.7), lx: .25 * S(t * .4)}),
  look: (t) => ({x: .12 * S(t * .5), r: .025 * S(t * .5), lx: S(t * .7), ly: .3 * S(t * .33), sy: 1 + .012 * S(t * 1.8)}),
  sway: (t, L) => ({x: .16 * S(t * 2), r: .07 * S(t * 2), sy: 1 + .03 * S(t * 4), emit: [['note', .5]]}),
  // happy
  water: (t) => ({x: -.35, r: .05 * S(t * 2), front: [['can', 1.0, .75 + .05 * S(t * 3), .42, .35 + .15 * S(t * 2)]], lx: 1, ly: .4, emit: [['drip', 7, 1.62, .95]]}),
  game: (t) => ({sy: 1 + .02 * S(t * 9), x: .05 * S(t * 3), r: .06 * S(t * 2.3), ly: .9, lx: .2 * S(t * 5), front: [['game', .06 * S(t * 7), .3 + .03 * S(t * 11), .5, .12 * S(t * 4)]]}),
  balloon: (t) => ({x: .5 * S(t * .9), y: hop(t * 1.1, .12), sy: squash(t * 1.1, .07), ly: -1, front: [['ball', .5 * S(t * .9), 2.35 + hop(t * 1.1, 1.1), .3, t]]}),
  toss: (t) => ({y: hop(t * 1.3, .18), sy: squash(t * 1.3, .09), ly: -1, r: .08 * S(t * 4), front: [['ball', .2 * S(t * 2), 2.3 + hop(t * 1.3, 1.6), .36, t * 3]]}),
  dance: (t) => ({x: .55 * S(t * 2.4), y: hop(t * 2.1, .28), sy: squash(t * 2.1, .1), r: .2 * S(t * 4.8), emit: [['note', 2]]}),
  bounce: (t) => { const p = t * 1.25, q = squash(p, .22); return {y: .92 * q + hop(p, 1.0), sy: 1 + (q - 1) * .6, r: .1 * S(t * 2), back: [['ball', 0, 0, .5, 0, 2 - q, q]], emit: [['petal', 2]]}; },
  ballflip: (t) => { const p = t * 1.15, n = Math.floor(p), q = squash(p, .26); return {y: .95 * q + hop(p, 1.55), sy: 1 + (q - 1) * .6, r: CALMING ? 0 : n % 2 ? ease((p % 1 - .15) / .7) * 2 * PI * (n % 4 === 1 ? 1 : -1) : 0, back: [['ball', 0, 0, .52, 0, 2 - q, q]], emit: [['petal', 9]]}; },
  party: (t) => ({x: .5 * S(t * 3), y: hop(t * 2.4, .7), sy: squash(t * 2.4, .16), r: .24 * S(t * 6), back: [['ball', -1.3, hop(t * 1.4, 1.5), .3, t * 3], ['juggle', 1.35, hop(t * 1.7 + .4, 1.9), .28, -t * 4]], emit: [['petal', 12], ['note', 2]]}),
  // sad
  window: (t) => ({x: -.75, y: .42, k: .8, lx: -.5, ly: -1, sy: 1 + .015 * S(t * 1.2), r: -.03}),
  sitlow: (t) => ({sy: .94 + .02 * S(t * 1.1), sx: 1.03, ly: 1, lx: .2 * S(t * .5)}),
  teddy: (t, L) => ({sy: .96 + .02 * S(t * 1.2), r: .05 * S(t * .9), ly: .9, lx: .5, front: [['teddy', .5, .12, .52, -.12 + .06 * S(t * .9)]]}),
  teddycry: (t) => ({sy: .95 + .03 * S(t * 2.4), r: .05 * S(t * 1.2), ly: .8, front: [['teddy', .5, .12, .52, -.12 + .06 * S(t * 1.2)]], emit: [['tear', 2.5]]}),
  trudge: (t, L) => ({x: .75 * tri(t * .07), y: .05 * AB(S(t * 2.2)), r: .06 * S(t * 2.2), sy: .95, ly: 1, emit: L > 2 ? [['tear', L * .8]] : []}),
  sob: (t) => ({sy: .92 + .07 * AB(S(t * 3.4)), sx: 1.05 - .04 * AB(S(t * 3.4)), front: [['paper', -1.45, 0, .22, 1], ['paper', 1.4, 0, .2, 2], ['paper', -1.05, -.12, .17, 4]], emit: [['tear', 9], ['rain', 5]]}),
  flood: (t) => ({y: .75 + .13 * S(t * 1.8), r: .13 * S(t * 1.3), x: .22 * S(t * .7), sy: .97 + .04 * AB(S(t * 3.4)), water: 1.15, back: [['teddy', 1.25 + .15 * S(t * .6), .95 + .1 * S(t * 1.8 + 1), .36, .5 + .2 * S(t)]], emit: [['tear', 14], ['rain', 26]]}),
  // mad
  tapfoot: (t) => ({sy: 1 + .035 * AB(S(t * 5)), r: .03 * S(t * 5), lx: .7 * S(t * .5)}),
  pace: (t) => ({x: .7 * tri(t * .22), y: .08 * AB(S(t * 6)), r: .09 * S(t * 6), lx: (t * .22 % 1) < .5 ? 1 : -1}),
  stomp: (t, L) => ({y: hop(t * 1.5, .2 + .05 * L), sy: squash(t * 1.5, .15), r: .05 * S(t * 4.7), thud: t * 1.5, emit: L > 3.4 ? [['steam', 3]] : []}),
  paper: (t, L) => ({r: .12 * S(t * 5), sy: 1 + .05 * S(t * 10), front: [0, 1, 2].map(i => { const p = (t * .8 + i / 3) % 1; return ['paper', (i % 2 ? 1 : -1) * (.6 + p * 1.1), 1.2 + 4 * p * (1 - p) * 1.1 - p * 1.1, .24, p * 9]; }), emit: L > 3.4 ? [['steam', 1.5]] : []}),
  drum: (t) => ({y: .16 * AB(S(t * 8)), sy: 1 + .07 * S(t * 16), r: .12 * S(t * 8), front: [['drum', 0, -.18, .5, .03 * S(t * 16), 1, 1 - .06 * AB(S(t * 8))]], emit: [['bang', 4], ['steam', 3]], thud: t * 5.1, soft: 1}),
  blow: (t) => ({y: hop(t * 2.4, .4), x: .06 * S(t * 47), sy: 1.04 + .09 * S(t * 15), sx: 1.05 + .05 * S(t * 15 + 2), r: .05 * S(t * 38), thud: t * 2.4, emit: [['steam', 16], ['bang', 5]]}),
  drumwild: (t) => ({y: .3 * AB(S(t * 11)), x: .05 * S(t * 41), sy: 1 + .11 * S(t * 22), r: .2 * S(t * 11), front: [['drum', 0, -.18 + .1 * AB(S(t * 11)), .56, .1 * S(t * 22)]], emit: [['bang', 9], ['steam', 12]], thud: t * 7}),
  // scared
  peep: (t) => ({x: .06 * S(t * 11), lx: S(t * 2.6) > 0 ? 1 : -1, sy: 1 + .02 * S(t * 7), r: .03 * S(t * 2.6)}),
  tiptoe: (t) => ({x: .75 * tri(t * .1), y: .1 * AB(S(t * 3.5)), sy: 1.05 + .04 * S(t * 7), lx: S(t * 1.7) > 0 ? 1 : -1, emit: [['sweat', 1]]}),
  shiver: (t) => ({x: .045 * S(t * 52), sy: .97 + .02 * S(t * 31), lx: S(t * 2) > 0 ? .8 : -.8, emit: [['sweat', 3]]}),
  underblanket: (t) => ({x: .04 * S(t * 50), y: -.22 + .16 * AB(S(t * .6)), lx: S(t * 1.6) > 0 ? 1 : -1, clip: -.02, front: [['blanket', .03 * S(t * 47), -.08, .74, 0]], emit: [['sweat', 2]]}),
  torch: (t) => ({x: -.35 + .03 * S(t * 50), lx: S(t * .8), torch: [.15, .85, .55 * S(t * .8)], front: [['torch', .35, .15, .42, .55 * S(t * .8)]]}),
  dash: (t) => ({x: 1.0 * tri(t * .62), y: .16 * AB(S(t * 14)), r: ((t * .62 % 1) < .5 ? .2 : -.2), sy: 1.05, sx: .95, lx: (t * .62 % 1) < .5 ? 1 : -1, emit: [['dust', 9], ['sweat', 9]]}),
  torchwild: (t) => ({x: -.35 + .07 * S(t * 57), y: .05 * AB(S(t * 23)), lx: S(t * 3), torch: [.15, .85, .8 * S(t * 3)], front: [['torch', .35, .15, .42, .8 * S(t * 3)]], emit: [['sweat', 8]]}),
  // silly
  wobble: (t) => ({r: .2 * S(t * 3), sx: 1 + .09 * S(t * 6), sy: 1 - .09 * S(t * 6)}),
  juggle: (t) => ({x: .15 * S(t * 2), sy: 1 + .04 * S(t * 9), r: .08 * S(t * 4.5), lx: S(t * 4), ly: -1, front: [0, 1, 2].map(i => { const p = (t * .85 + i / 3) % 1; return [i % 2 ? 'ball' : 'juggle', 1.1 - 2.2 * p, 1.1 + 4 * p * (1 - p) * 2.0, .21, p * 8]; })}),
  cartwheel: (t) => { const p = t * .42, d = Math.floor(p) % 2 ? -1 : 1, q = ease((p % 1 - .1) / .8); return {x: d * (-.85 + 1.7 * q), r: CALMING ? 0 : d * q * 2 * PI, y: .25 * S(q * PI), emit: [['star', 2]]}; },
  ceiling: (t) => ({up: 1, r: PI + .12 * S(t * 2.5), x: .45 * S(t * .9), y: -.1 * AB(S(t * 5)), emit: [['star', 2]]}),
  walls: (t) => { const p = t * .95; return {x: 1.0 * tri(p * .5 + .25), y: .15 + hop(p, 1.9), r: CALMING ? 0 : p * PI * 1.5, sx: squash(p, -.18), sy: squash(p, .2), emit: [['star', 9]]}; },
  ceilingwild: (t) => ({up: 1, r: PI + .4 * S(t * 7), x: .8 * S(t * 2.4), y: -hop(t * 2, .7), sy: squash(t * 2, .2), emit: [['star', 8]]}),
  // shy
  smallwave: (t) => ({x: .35, r: .05 * S(t * 1.4), lx: -.7, ly: .5, sy: 1 + .015 * S(t * 2)}),
  read: (t) => ({sy: 1 + .012 * S(t * 1.6), ly: .9, lx: .5 * S(t * 1.1), front: [['book', 0, -.02, .5, .02 * S(t)]]}),
  readhide: (t) => ({y: -.02, lx: .8 * S(t * .8), ly: -.1, front: [['book', 0, .02 + .3 * ease(.5 + S(t * .8)), .56, .03 * S(t * 1.3)]]}),
  turnaway: (t) => ({x: .85, r: .09 + .02 * S(t * 1.3), k: .92, lx: S(t * .6) > .6 ? -1 : 1, ly: .7}),
  inbox: (t) => ({k: .92, y: -.45 + .75 * ease(.5 + 1.4 * S(t * .75)), clip: .04, lx: .7 * S(t * 1.3), back: [], front: [['box', 0, -.1, .84, .012 * S(t * 3)]]}),
  inboxdeep: (t) => ({k: .92, y: -.95 + .72 * ease(.3 + 1.6 * S(t * .5)), clip: .04, lx: S(t * 1.5) > 0 ? .9 : -.9, front: [['box', .02 * S(t * 21), -.1, .84, .02 * S(t * 19)]], emit: [['heartlet', .4]]}),
  // sleepy
  yawn: (t) => { const p = (t * .28) % 1, w = p < .5 ? S(p * 2 * PI) : 0; return {sy: 1 + .1 * w, sx: 1 - .04 * w, wide: w}; },
  cocoa: (t) => ({r: .04 * S(t * .9), ly: .8, front: [['cup', .25, .22 + .05 * S(t * .9), .4, .06 * S(t * .9)]], emit: [['puff', 1.4, .25, 1.0]]}),
  nodoff: (t) => { const p = (t * .22) % 1, w = p < .8 ? p / .8 : 1 - (p - .8) / .06; return {r: .34 * Math.max(0, w) ** 2, x: .12 * Math.max(0, w), y: p > .8 && p < .9 ? .12 : 0, shut: w > .45 ? 1 : w, emit: w > .5 ? [['zed', 1]] : []}; },
  bed: (t) => ({y: .62, k: .8, sy: .97 + .05 * S(t * 1.5), sx: 1.02 - .03 * S(t * 1.5), shut: 1, back: [['bed', 0, 0, .98, 0]], front: [['blanket', .25, .42, .56, 0, 1.25, .8 + .05 * S(t * 1.5)]], emit: [['zed', 1.2]]}),
  beddeep: (t) => ({y: 1.35 + .28 * S(t * 1.1), x: .1 * S(t * .5), r: .1 * S(t * .8), k: .84, sy: .96 + .07 * S(t * 1.5), shut: 1, back: [['bed', 0, 0, .98, 0], ['blanket', 0, .32, .5, 0, 1.4, .5]], emit: [['zed', 3.5], ['star', 1.5]]}),
  // proud
  tall: (t) => ({sy: 1.04 + .015 * S(t * 1.7), ly: -.3, r: .02 * S(t)}),
  bow: (t) => { const p = (t * .3) % 1, w = p < .5 ? S(p * 2 * PI) : 0; return {sy: 1 - .24 * w, sx: 1 + .07 * w, r: .12 * w, shut: w > .4 ? 1 : 0, emit: [['star', 1]]}; },
  strut: (t) => ({x: .65 * tri(t * .16), y: .1 * AB(S(t * 4)), r: .1 * S(t * 4), sy: 1.03, lx: (t * .16 % 1) < .5 ? .8 : -.8, emit: [['star', 1]]}),
  trophy: (t) => ({y: hop(t * 1.1, .15), sy: squash(t * 1.1, .06), r: .05 * S(t * 2), back: [['trophy', 0, 2.55 + hop(t * 1.1, .3), .46, .1 * S(t * 3)]], emit: [['star', 4]]}),
  star: (t) => ({y: .12 + hop(t * 1.5, .45), sy: squash(t * 1.5, .1), r: .1 * S(t * 3), front: [['trophy', 1.35, 0, .4, .1 * S(t * 5)]], emit: [['star', 7], ['petal', 7]], spot: 1})
};
// Something kind you bring them
const GIFTS = {
  hug: (t) => ({sx: 1 - .1 * S(Math.min(1, t) * PI / 2) - .02 * S(t * 3), sy: 1.03 + .02 * S(t * 3), r: .06 * S(t * 2), shut: 1, soft: 1, emit: [['heartlet', 4]]}),
  snack: (t) => ({sy: 1 + .045 * S(t * 13), front: [['cup', .1, .35 + .3 * ease(t), .42, -.15 * ease(t)]], ly: .7, soft: 1, emit: [['heartlet', 1.5], ['puff', 2, .1, 1.3]]}),
  breathe: (t) => { const w = .5 - .5 * Math.cos(t / 4 * PI); return {sx: 1 + .1 * w, sy: 1 + .13 * w, shut: 1, soft: 1, ring: w}; },
  music: (t) => ({x: .4 * S(t * 2.4), y: hop(t * 2, .2), sy: squash(t * 2, .08), r: .17 * S(t * 4.8), soft: 1, emit: [['note', 5]]}),
  blanket: (t) => ({sy: .98 + .02 * S(t * 1.6), y: -.05, clip: -.02, shut: t > 1.5 ? 1 : 0, soft: 1, front: [['blanket', 0, 2.2 * (1 - ease(t * 1.4)) - .08, .7, 0]], emit: [['heartlet', 1.5]]}),
  ball: (t) => ({x: .3 * S(t * 2.6), r: .1 * S(t * 5), y: hop(t * 1.7, .2), sy: squash(t * 1.7, .08), soft: 1, lx: S(t * 2.6), front: [['ball', 1.15 * S(t * 2.6), hop(t * 1.7 + .5, 1.2), .36, t * 4]], emit: [['heartlet', 1.5]]})
};
