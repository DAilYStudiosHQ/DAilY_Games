// The recorded voice. Every sentence the game says is a small clip in packs/, so it sounds the same on every phone, tablet and Chromebook.
// core.js holds what is said everywhere. Each step has its own pack, loaded when the step opens. The device's own voice is never used.
const Vox = {
  clips: {}, loads: {}, done: {}, missing: new Set(), NAMES: ['Zee', 'Momo', 'Pip', 'Bo', 'Lulu', 'Kiwi'],
  key: s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/−/g, ' minus ').replace(/[^a-z0-9'<>=/+÷×¢$?!.,-]+/g, ' ').trim(),
  add(o) { Object.assign(this.clips, o); },
  waits: [], busy() { return Object.keys(this.loads).some(n => !this.done[n]); },
  // the next pack that arrives, or a few seconds, whichever is first
  more() { return new Promise(r => { this.waits.push(r); setTimeout(r, 4000); }); },
  need(name, again) { return this.loads[name] || (this.loads[name] = new Promise(done => { const s = document.createElement('script'); s.src = `packs/${name}.js`; const end = () => { this.done[name] = 1; done(); const w = this.waits; this.waits = []; w.forEach(f => f()); }; try { s.fetchPriority = /^(moss|home|moods|cove|tips|s\d|walk)/.test(name) ? 'low' : 'high'; } catch (e) {} s.onload = end; s.onerror = () => { if (!again) { s.remove(); delete this.loads[name]; return setTimeout(() => this.need(name, 1).then(end), 1500); } delete this.loads[name]; end(); }; document.head.append(s); setTimeout(done, 60000); })); },
  // a name the child typed was never recorded, so the voice says "your friend"
  custom: () => [], plain(t) { for (const n of this.custom()) t = t.split(n).join('your friend'); return t; },
  ready() { return Promise.all(Object.values(this.loads)); },
  // one sentence at a time, so "Good job! 3 ducks." is two clips
  split: t => t.split('|').map(p => (p.trim().match(/[^.!?]+(?:[.!?](?=\S)[^.!?]*)*[.!?]*["”]?/g) || []).map(s => s.trim()).filter(s => /[a-z0-9<>=?.,]/i.test(s))).filter(p => p.length),
  has(s) { return this.clips[this.key(s).replace(/^=(.+)=$/, '<$1>')]; },
  // ---- the player. A whole paragraph is opened first, and only then does the first word start, so nothing can hesitate in the middle.
  // The pieces are then lined up on the sound clock, which never waits for the picture on the screen
  open_: new Map(), nodes: [],
  // one clip, opened, with the quiet at both ends measured so it can be left out
  ready_(b64, A) { let p = this.open_.get(b64); if (p) return p; p = (async () => { const raw = atob(b64), u = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) u[i] = raw.charCodeAt(i); const buf = await A.decodeAudioData(u.buffer), d = buf.getChannelData(0), R = buf.sampleRate; let a = 0, b = d.length - 1; while (a < b && Math.abs(d[a]) < .012) a++; while (b > a && Math.abs(d[b]) < .008) b--; return {buf, from: Math.max(0, a / R - .03), to: Math.min(buf.duration, b / R + .07)}; })(); this.open_.set(b64, p); p.catch(() => this.open_.delete(b64)); if (this.open_.size > 36) this.open_.delete(this.open_.keys().next().value); return p; },
  // parts: [{clip, gap}], gap = the breath before it, in seconds
  async run(parts, turn, say) {
    const A = say.audio = say.audio || new AudioContext(); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} /* so an iPhone's silent switch doesn't mute the teacher */
    if (A.state !== 'running') { try { await Promise.race([A.resume(), new Promise(r => setTimeout(r, 300))]); } catch (e) {} if (A.state !== 'running') await this.touch(A, () => turn !== say.talking); }
    const L = (await Promise.all(parts.map(p => this.ready_(p.clip, A).then(q => ({...q, gap: p.gap, mark: p.mark}), () => null)))).filter(Boolean); if (turn !== say.talking || !L.length) return;
    let at = A.currentTime + .03; const t0 = at; this.nodes = L.map((q, i) => { const n = A.createBufferSource(), v = A.createGain(), len = q.to - q.from; if (i) at += q.gap; n.buffer = q.buf; v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(1, at + .008); v.gain.setValueAtTime(1, at + len - .02); v.gain.linearRampToValueAtTime(0, at + len); n.connect(v).connect(A.destination); n.start(at, q.from, len); q.at = at; at += len; return n; }); this.plan = L.map(q => [q.at, q.at + q.to - q.from]); L.forEach(q => q.mark && setTimeout(() => turn === say.talking && q.mark(), Math.max(0, (q.at - A.currentTime) * 1000)));
    await new Promise(done => { this.nodes[this.nodes.length - 1].onended = done; setTimeout(done, (at - t0) * 1000 + 900); });
  },
  // some browsers keep quiet until a finger touches the screen. The words wait for that touch, and are not thrown away
  touch(A, off) { return new Promise(r => { const t0 = Date.now(), E = ['pointerup', 'touchend', 'click', 'keydown'], go = () => { try { const p = A.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }, end = () => { E.forEach(e => removeEventListener(e, go, true)); clearInterval(k); r(); }, k = setInterval(() => { if (A.state === 'running' || off() || Date.now() - t0 > 20000) end(); }, 80); E.forEach(e => addEventListener(e, go, true)); }); },
  play(b64, turn, say) { return this.run([{clip: b64, gap: 0}], turn, say); },
  stop() { for (const n of this.nodes) try { n.stop(); } catch (e) {} this.nodes = []; },
};
