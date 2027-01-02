// The rules, with no pictures, so they can be tested by playing thousands of trips.
const PACE = {easy: {name: 'Easy', mi: 95, wear: .5, hp: -.6}, steady: {name: 'Steady', mi: 130, wear: .9, hp: -1.35}, hard: {name: 'Hard', mi: 170, wear: 1.6, hp: -2.1}};
const PLATE = {lean: {name: 'Small', lb: 1, hp: -1, mood: -.5}, normal: {name: 'Normal', lb: 2, hp: .5, mood: 0}, full: {name: 'Big', lb: 3, hp: 1.1, mood: .5}};
const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x)), pickOne = a => a[Math.floor(Math.random() * a.length)];
const Trip = {
  fresh(role, names, soft) { return {v: 1, soft: soft ? 1 : 0, role, day: 1, at: 0, left: 0, food: 200, cell: 90, med: 3, parts: 3, scrap: role === 'trade' ? 110 : 75, van: 100, mood: 70, pace: 'steady', plate: 'normal', crew: names.map(n => ({name: n, hp: 100, ill: '', gone: 0})), lit: [], log: [], used: [], quiet: 2, sky: 'sun', dog: 0, stop: true, searched: 0, best: 0}; },
  alive: S => S.crew.filter(c => !c.gone), to: S => PLACES[S.at + 1], here: S => PLACES[S.at],
  total: PLACES.reduce((a, p) => a + p.miles, 0), done(S) { return PLACES.slice(0, S.at + 1).reduce((a, p) => a + p.miles, 0) + (S.stop ? 0 : PLACES[S.at + 1].miles - S.left); },
  note(S, t) { S.log.unshift({d: S.day, t}); if (S.log.length > 60) S.log.pop(); },
  cost: (S, k) => Math.max(1, Math.round(GOODS[k].cost * PLACES[S.at].price * (S.role === 'trade' ? .78 : 1))),
  leave(S) { S.stop = false; S.left = PLACES[S.at + 1].miles; S.searched = 0; S.quiet = 2; S.stormed = 0; },
  // one day passes. moving = false when resting. Returns things to tell the player
  day(S, moving, work) {
    const out = [], A = this.alive(S), pace = PACE[S.pace], plate = PLATE[S.plate], sea = !S.stop && this.to(S).by === 'sea'; S.day++; if (Math.random() < .35) S.sky = pickOne(['sun', 'sun', 'cloud', 'cloud', 'rain', sea ? 'cloud' : 'sun']);
    S.cell = clamp(S.cell + {sun: 13, cloud: 8, rain: 3}[S.sky] * (S.role === 'mech' ? 1.25 : 1) * (moving ? 1 : 1.7)); let mi = 0;
    if (moving) { mi = sea ? 210 : pace.mi * (S.role === 'scout' ? 1.12 : 1) * (S.sky === 'rain' ? .85 : 1) * (S.van < 25 ? .6 : 1); if (!sea) { const use = mi * .1; if (S.cell < use) { mi *= Math.max(.3, S.cell / use); S.cell = 0; } else S.cell -= use; S.van = clamp(S.van - pace.wear * (S.role === 'mech' ? .65 : 1)); } else S.van = clamp(S.van - .2); S.left = Math.max(0, S.left - mi); }
    const eat = A.length * plate.lb; if (S.food >= eat) S.food -= eat; else { S.food = 0; if (S.day % 2) out.push('There is no food left.'); }
    const starving = S.food <= 0, sick = (.03 + (S.pace === 'hard' ? .008 : 0) + (S.plate === 'lean' ? .006 : 0) + (S.mood < 25 ? .008 : 0)) * (S.role === 'medic' ? .5 : 1) * (S.soft ? .6 : 1); S.mood = clamp(S.mood + plate.mood - (starving ? 3 : 0) + (S.mood > 60 ? -.35 : .1) + (S.dog ? .15 : 0) + (moving ? 0 : work ? .3 : 1.2));
    for (const c of A) { c.hp = clamp(c.hp + (starving ? -7 : plate.hp) + (moving ? (sea ? -1.1 : pace.hp) * (S.soft ? .55 : 1) : work ? -.6 : 2.4) - (c.ill ? 4.6 : 0) + (S.mood > 80 ? .3 : S.mood < 20 ? -.6 : 0)); if (!c.ill && Math.random() < sick) { c.ill = pickOne(SICK); out.push(`${c.name} has ${c.ill}.`); } else if (c.ill && Math.random() < (moving ? .05 : .2) * (S.role === 'medic' ? 1.7 : 1)) { out.push(`${c.name} is over ${c.ill}.`); c.ill = ''; } if (c.hp <= 0) this.lose(S, c, out); }
    if (S.van <= 0) { if (S.parts > 0) { S.parts--; S.van = 30; S.day += 2; out.push('The van gave out. Two days and one part later, it moves again.'); } else { S.van = 12; S.day += 5; for (const c of this.alive(S)) c.hp = clamp(c.hp - 8, 1); S.food = Math.max(0, S.food - this.alive(S).length * 8); out.push('The van gave out, and there were no parts. It took five hungry days to beg some.'); } }
    for (const t of out) this.note(S, t); return out;
  },
  lose(S, c, out) { c.gone = S.day; c.ill = ''; c.hp = 0; c.said = pickOne(EPITAPHS); S.mood = clamp(S.mood - 22); out.push(`${c.name} has died.`); },
  over: S => !Trip.alive(S).length, near: S => S.left <= 0,
  event(S) { if (--S.quiet > 0 || Math.random() > .3) return null; const land = this.to(S).land, sea = this.to(S).by === 'sea', ok = EVENTS.filter(e => (e.land ? e.land.includes(land) : !sea) && !(e.once && S.used.includes(e.id))); let can = ok.filter(e => !S.used.includes(e.id)); if (!can.length) { S.used = S.used.filter(i => !ok.some(e => e.id === i && !e.once)); can = ok; } const e = pickOne(can); S.used.push(e.id); S.quiet = sea ? 4 : 3; return e; },
  can: (S, o) => !o[2] || Object.entries(o[2]).every(([k, n]) => S[k] >= n),
  roll(e, o, S) { const r = o[1], lucky = e.role && e.role === S.role ? .15 : 0; let x = Math.max(0, Math.random() - lucky); for (const q of r) { if ((x -= q[0]) <= 0) return q; } return r[r.length - 1]; },
  // changes from a choice. Returns short words for each change
  apply(S, f) { const w = [], say = (k, n, u = '') => { if (Math.round(n)) w.push([`${n > 0 ? '+' : '−'}${Math.abs(Math.round(n))}${u} ${k}`, n > 0]); };
    for (const k of ['food', 'med', 'parts', 'scrap']) if (f[k]) { const b = S[k]; S[k] = Math.max(0, Math.min(k === 'scrap' ? 999 : GOODS[k].max, S[k] + f[k])); say({food: 'food', med: 'medicine', parts: 'parts', scrap: 'scrap'}[k], S[k] - b); } if (f.cell) { const b = S.cell; S.cell = clamp(S.cell + f.cell); say('charge', S.cell - b, '%'); } if (f.van) { const b = S.van; S.van = clamp(S.van + f.van, 1); say('van', S.van - b, '%'); } if (f.mood) { const b = S.mood; S.mood = clamp(S.mood + f.mood); say('spirits', S.mood - b); }
    if (f.all) { for (const c of this.alive(S)) c.hp = clamp(c.hp + f.all, 1); say('health for all', f.all); } if (f.one) { const c = pickOne(this.alive(S)); c.hp = clamp(c.hp + f.one, 1); say(`health for ${c.name}`, f.one); } if (f.ill) { const c = pickOne(this.alive(S).filter(c => !c.ill)); if (c) { c.ill = pickOne(SICK); w.push([`${c.name} has ${c.ill}`, false]); } } if (f.dog) S.dog = 1;
    if (f.miles) { S.left = Math.max(1, S.left - f.miles); w.push([`${f.miles} miles saved`, true]); } if (f.days) { for (let i = 0; i < f.days; i++) this.day(S, false); w.push([`${f.days} ${f.days === 1 ? 'day' : 'days'} passed`, false]); } return w; },
  score(S) { const a = this.alive(S); return Math.round(a.reduce((n, c) => n + 150 + c.hp, 0) + S.lit.length * 60 + S.mood + (S.van + S.scrap + S.food / 4) / 2 + Math.max(0, 420 - S.day) * 1.5 + (S.dog ? 50 : 0)); },
};
