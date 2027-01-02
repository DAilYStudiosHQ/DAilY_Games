// The money rules. No drawing in here, so they can be tested alone.
const H = (() => { const [hd, ...rows] = HISTORY.trim().split('\n'), k = hd.split(','), o = {at: {}}; k.forEach(n => o[n] = []); rows.forEach((r, i) => { r.split(',').forEach((v, j) => o[k[j]].push(j ? +v : v)); o.at[r.slice(0, 7)] = i; }); o.n = rows.length; return o; })();
const KINDS = ['stocks', 'bonds', 'gold'], NAMES = {stocks: 'Stocks', bonds: 'Bonds', gold: 'Gold', cash: 'Cash'}, grow = (k, i) => H[k][i + 1] / H[k][i], LOAN = .06, CALL = .25;
class Sim {
  constructor(m, set = {}) { this.m = m; this.i = this.a = H.at[m.from]; this.z = H.at[m.to]; this.cash = m.cash; this.put = m.cash; this.own = {stocks: 0, bonds: 0, gold: 0}; this.loan = 0; Object.assign(this, {fee: 0, auto: 0, spend: 0}, set); this.loan = 0;
    if (m.all) { this.own.stocks = this.cash; this.cash = 0; } if (m.pre) { for (const k in m.pre) this.own[k] = m.cash * m.pre[k]; this.cash = 0; } if (set.loan) { this.loan = m.cash; this.own.stocks += m.cash; } this.hist = [this.total]; this.trades = []; this.called = null; }
  get held() { return KINDS.reduce((s, k) => s + this.own[k], 0); } get total() { return this.cash + this.held - this.loan; } get done() { return this.i >= this.z; }
  buy(k, v) { v = Math.min(v, this.cash); if (v < .01) return 0; this.cash -= v; this.own[k] += v; this.trades.push([this.i, 'buy', k, v]); return v; }
  sell(k, v) { v = Math.min(v, this.own[k]); if (v < .01) return 0; this.own[k] -= v; this.cash += v; this.trades.push([this.i, 'sell', k, v]); return v; }
  rebalance(w) { const t = this.cash + this.held; for (const k of KINDS) this.own[k] = t * (w[k] || 0); this.cash = t - this.held; }
  step() { if (this.done) return; const i = this.i; for (const k of KINDS) { let v = this.own[k]; if (!v) continue; if (k === 'stocks' && this.spend) { const p = grow('price', i), t = grow('stocks', i); this.cash += v * (t - p); v *= p; } else v *= grow(k, i); this.own[k] = v * (1 - this.fee / 12); }
    this.loan *= 1 + LOAN / 12; this.i++; if (this.m.add) { this.cash += this.m.add; this.put += this.m.add; if (this.auto) { this.cash -= this.m.add; this.own.stocks += this.m.add; } }
    if (this.loan && this.total < this.held * CALL) { const left = Math.max(0, this.total); this.own = {stocks: 0, bonds: 0, gold: 0}; this.loan = 0; this.cash = left; this.called = this.i; } this.hist.push(this.total); }
}
// what would have happened: the lines you are compared with
const LINES = {hold: 'Bought stocks and held', cash: 'Kept it in cash', even: 'A third in each', need: 'Kept up with prices', price: 'Dividends kept as cash', cheap: 'Low-fee fund', dear: 'High-fee fund', mix: '60/40, rebalanced yearly', drift: '60/40, never touched', bonds: 'All bonds', loan: 'With the loan', missed: 'Missed the 10 best months'};
function bench(name, m) {
  const a = H.at[m.from], z = H.at[m.to], run = (w, o = {}) => { const s = new Sim({...m, all: 0, pre: null}, o.set || {}), put = () => { const c = s.cash; for (const k in w) { s.own[k] += c * w[k]; } s.cash = c * (1 - Object.values(w).reduce((x, y) => x + y, 0)); }; put(); while (!s.done) { s.step(); if (o.set && o.set.spend) continue; put(); if (o.reb && (s.i - a) % 12 === 0) s.rebalance(w); } return s.hist; };
  if (name === 'hold') return run({stocks: 1}); if (name === 'cash') return run({}); if (name === 'bonds') return run({bonds: 1}); if (name === 'even') return run({stocks: 1 / 3, bonds: 1 / 3, gold: 1 / 3}, {reb: 1});
  if (name === 'mix') return run({stocks: .6, bonds: .4}, {reb: 1}); if (name === 'drift') return run({stocks: .6, bonds: .4}); if (name === 'cheap') return run({stocks: 1}, {set: {fee: .0005}}); if (name === 'dear') return run({stocks: 1}, {set: {fee: .015}}); if (name === 'price') return run({stocks: 1}, {set: {spend: 1}});
  if (name === 'loan') { const s = new Sim({...m, all: 1}, {loan: 1}); while (!s.done) s.step(); return s.hist; }
  if (name === 'need') { let v = m.cash; const o = [v]; for (let i = a; i < z; i++) { v = v * grow('cpi', i) + (m.add || 0); o.push(v); } return o; }
  if (name === 'missed') { const gs = []; for (let i = a; i < z; i++) gs.push(grow('stocks', i)); const best = new Set(gs.map((x, i) => [x, i]).sort((x, y) => y[0] - x[0]).slice(0, 10).map(x => x[1])); let v = m.cash; const o = [v]; gs.forEach((x, i) => { if (!best.has(i)) v *= x; o.push(v); }); return o; }
}
if (typeof module !== 'undefined') module.exports = {H, Sim, bench, LINES};
