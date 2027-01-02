// The rules, with no drawing, so they can be tested alone.
const MON = 'January February March April May June July August September October November December'.split(' '), KINDS = {c: 'Companies', f: 'Funds', g: 'Goods'}, LVL = ['Steady', 'Active', 'Wild'];
const readRow = l => { const [id, name, does, pic, kind, step, from, unit, p] = l.split('|'), q = p.split(' ').map(Number), mv = q.slice(1).map((v, i) => Math.abs(v / q[i] - 1)), avg = mv.reduce((x, y) => x + y, 0) / mv.length, n = step === 'm' ? avg / 2 : avg; return {id, name, does, pic, kind, step, from, unit, p: q, avg, n, lvl: n < .0195 ? 0 : n < .028 ? 1 : 2, mult: .022 ** .7 * n ** .3 / avg}; };
const ALL = MARKET.split('\n').map(readRow), CO = id => ALL.find(c => c.id === id);
const when = (c, i) => { const [y, m, d] = c.from.split('-').map(Number), t = c.step === 'm' ? new Date(Date.UTC(y, m - 1 + i, 1)) : new Date(Date.UTC(y, m - 1, d + i * 7)); return MON[t.getUTCMonth()] + ' ' + t.getUTCFullYear(); }, cost = (c, i) => { const v = c.p[i]; return c.unit === '(index)' ? v.toLocaleString('en-US', {maximumFractionDigits: 0}) : '$' + v.toLocaleString('en-US', v >= 1000 ? {maximumFractionDigits: 0} : {minimumFractionDigits: 2, maximumFractionDigits: 2}); };
const RANKS = [[0, 'Sidewalk'], [1000, 'Rented room'], [5000, 'Apartment'], [25000, 'Loft'], [100000, 'Penthouse'], [400000, 'Your own tower'], [1000000, 'The skyline']], rankOf = m => RANKS.reduce((a, r, i) => m >= r[0] ? i : a, 0);
const POWER = [4, 6, 8, 11], TIPS = [.7, .79, .88], WEEKS = 40, START = 100;
// the shop. Add a thing by adding a line
const SHOP = {
  power: {name: 'Leverage', cost: [250, 2500, 20000], about: n => `Moves count about ${POWER[n + 1]} times. Falls count too.`, full: 'Moves count about 11 times.'},
  tips: {name: 'Signal quality', cost: [600, 12000], about: n => `Signals are right ${Math.round(TIPS[n + 1] * 100)}% of the time.`, full: 'Signals are right 88% of the time.'},
  pay: {name: 'Income', cost: [300, 3000, 15000], about: n => `Get $${PAY[n + 1].toLocaleString('en-US')} before every round.`, full: 'You get $5,000 before every round.'}};
const PAY = [START, 300, 1200, 5000], HELMET = m => Math.max(50, Math.round(m * .08));
// Rounds use the bumpy stretches: real weeks where the price ended lower, or only a little higher, than it began.
const ROUGH = c => c.rough || (c.rough = (() => { const all = Array.from({length: c.p.length - WEEKS - 3}, (_, i) => i + 2).map(i => [c.p[i + WEEKS] / c.p[i], i]).sort((x, y) => x[0] - y[0]), ok = all.filter(x => x[0] < 1.12); return (ok.length >= 12 ? ok : all.slice(0, Math.ceil(all.length / 5))).map(x => x[1]); })());
class Round { constructor(st, o = {}) { const rnd = o.rnd || Math.random; this.c = o.co || ALL[Math.floor(rnd() * ALL.length)]; this.a = this.i = o.a ?? ROUGH(this.c)[Math.floor(rnd() * ROUGH(this.c).length)]; this.z = this.a + WEEKS; this.m = st.cash; this.from = st.cash; this.pw = POWER[st.up.power] * this.c.mult; this.acc = TIPS[st.up.tips]; this.helmet = st.helmet; this.bet = 0; this.streak = this.best = 0; this.tip = null; this.rnd = rnd; this.think(this.i); }
  move(i) { return this.c.p[i + 1] / this.c.p[i] - 1; }
  // lock in a choice for the week that starts now. Then the signal covers the week AFTER it, while there is still time to change
  lock(b) { this.bet = b; this.think(this.i + 1); }
  // signal: a hint about one week. It is not always right
  think(w) { this.tip = null; if (w >= this.z) return; const r = this.move(w), big = Math.abs(r) > this.c.avg * 1.15; if (this.rnd() < (big ? .8 : .12)) this.tip = {up: (this.rnd() < this.acc) === (r > 0), big}; }
  step() { const r = this.move(this.i), g = Math.max(-1, Math.min(1.5, this.bet * this.pw * r)), was = this.m; this.i++; this.saved = this.broke = this.hot = 0; if (this.bet) { this.m = Math.max(0, this.m * (1 + g)); if (g > 0) { this.streak++; this.best = Math.max(this.best, this.streak); if (this.streak % 5 === 0) { this.hot = Math.round(this.m * .04); this.m += this.hot; } } else this.streak = 0; } if (this.m < Math.max(5, was * .12)) { if (this.helmet) { this.helmet = 0; this.saved = 1; this.m = was / 2; } else { this.m = 0; this.broke = 1; } } this.diff = this.m - was; this.done = this.broke || this.i >= this.z; } }
