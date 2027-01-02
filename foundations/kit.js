// The shared kit: the parts every kids' game needs. Copy this file into the next game and use it as it is.
// It knows nothing about letters or numbers. Kit.say talks, Kit.listen hears, Kit.drag moves things, Kit.save remembers, Kit.sound plays.
const Kit = {
  quiet: false, voice: null, tone: 'airy', pace: .95, ear: null, talking: 0,

  // ---- remembering, on this device only
  load(name, start) { try { return {...start, ...JSON.parse(localStorage.getItem(name) || '{}')}; } catch (e) { return {...start}; } },
  save(name, data) { try { localStorage.setItem(name, JSON.stringify(data)); } catch (e) {} },

  // ---- talking. Resolves when the words are done (or can't be said), so a game can wait for them
  // A | in the words is a short wait, so a child can think or say it back
  async say(text, slow = this.pace) {
    const turn = ++this.talking; Vox.stop(); try { if (this.voice) this.voice.stop(); } catch (e) {} if (this.quiet) return; text = Vox.plain(text);
    // a grown-up can try one of Claude's own voices here. It only works inside Claude and has a limit, so Miss Olive takes over for good if it stops
    if (this.live && this.voice && !this.liveOff) { const parts = text.split('|').map(t => t.trim()).filter(Boolean), runs = []; for (const p of parts) { const own = /^(<[^>]+>|=[^=]+=|\/[a-z]+\/)[.!]?$/.test(p), last = runs[runs.length - 1]; if (last && last.own === own) last.list.push(p); else runs.push({own, list: [p]}); }
      for (const [i, r] of runs.entries()) { if (turn !== this.talking) return; if (r.own) { await this.ours(r.list.join('| '), slow, turn); continue; } try { await this.voice.speak(r.list.map((t, n) => ({text: this.aloud(t), voice: this.tone, ...(n && {gapBeforeMs: 380})})), {voice: this.tone, rate: slow, language: 'en'}); } catch (e) { if (turn !== this.talking || e && ['viewer_stopped', 'stopped', 'replaced'].includes(e.code)) return; this.liveOff = !(e && ['no_gesture', 'needs_gesture', 'busy'].includes(e.code)); return this.ours(runs.slice(i).map(q => q.list.join('| ')).join('| '), slow, turn); } }
      return; }
    return this.ours(text, slow, turn);
  },
  aloud: t => t.replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/ \+ /g, ' plus ').replace(/ = /g, ' equals ').replace(/_{2,}/g, ' blank '),
  // our own recorded voice, Miss Olive
  async ours(text, slow, turn) {
    const lines = Vox.split(text), L = []; for (const [i, line] of lines.entries()) for (const [n, s] of line.entries()) L.push({s, gap: n ? .2 : i && /^<.+>$/.test(s) && lines[i - 1][0] === s ? Blend.gap(s.slice(1, -1).toLowerCase()) : i ? /^\/[a-z]+\/$/.test(s) ? .34 : .4 : 0});
    // Only these words have to be here, not every pack in the game. If the rest is slow, she starts with what is ready.
    // A line that was never recorded stays quiet and is noted, and the device's own voice is never used
    const t0 = performance.now(), here = () => L.every(q => Vox.has(q.s)), gone = () => turn !== this.talking; let at = 0, spoke = false, dots = 0;
    try {
      while (!here() && Vox.busy() && performance.now() - t0 < 1400) { await Promise.race([Vox.more(), new Promise(r => setTimeout(r, 200))]); if (gone()) return; }
      while (at < L.length) { if (gone()) return; const run = []; while (at < L.length) { const q = L[at], clip = Vox.has(q.s); if (!clip) { if (Vox.busy() && performance.now() - t0 < 45000) break; Vox.missing.add(q.s); at++; continue; } run.push({clip, gap: run.length ? q.gap : 0, mark: Blend.mark(q.s)}); at++; }
        if (run.length) { this.waiting(false); await Vox.run(run, turn, this); spoke = true; } else if (at < L.length) { if (!dots++) this.waiting(true); await Vox.more(); } }
    } catch (e) {} finally { if (!gone()) this.waiting(false); }
    if (!spoke && !gone()) await new Promise(r => setTimeout(r, 700)); Blend.hide(turn);
  },
  // three dots by the speaker, so a slow connection doesn't look like a broken voice
  waiting(on) { let b = document.getElementById('voxWait'); if (!on) { if (b) b.hidden = true; return; } if (!b) { b = document.createElement('div'); b.id = 'voxWait'; b.setAttribute('role', 'status'); b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/></svg><i></i><i></i><i></i>'; b.setAttribute('aria-label', 'Getting the sound ready'); const s = document.createElement('style'); s.textContent = '#voxWait{position:fixed;z-index:950;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:7px;padding:9px 18px;border-radius:99px;background:#241a33;color:#fff;pointer-events:none}#voxWait[hidden]{display:none}#voxWait svg{width:26px;height:26px}#voxWait i{width:9px;height:9px;border-radius:50%;background:#ffd23f;animation:vxw 1s infinite}#voxWait i:nth-of-type(2){animation-delay:.16s}#voxWait i:nth-of-type(3){animation-delay:.32s}@keyframes vxw{50%{transform:translateY(-6px)}}'; document.head.append(s); document.body.append(b); } b.hidden = false; },
  hush() { this.talking++; this.waiting(false); Vox.stop(); try { if (this.voice) this.voice.stop(); } catch (e) {}  },

  // ---- hearing. Call straight from a tap. got(words) returns true when it heard what it wanted; end(heardIt, reason) follows
  canHear() { return !!this.ear; },
  listen(got, end, seconds = 8) {
    this.hush(); this.unlisten(); try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {} const ear = this.ear; if (!ear) return end(false, 'none');
    let over = false; const me = this.hearing = {stop: (ok, why) => { if (over) return; over = true; clearTimeout(timer); this.hearing = null; Promise.resolve(ear.stop()).catch(() => {}).then(() => end(!!ok, why)); }};
    const timer = setTimeout(() => me.stop(false, 'time'), seconds * 1000);
    ear.start().catch(e => { if (e && e.code === 'not_granted') this.ear = null; me.stop(false, e && e.code || 'error'); });
    this.heard = text => { if (!over && got(text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean))) me.stop(true); };
  },
  unlisten() { if (this.hearing) this.hearing.stop(false, 'stopped'); },

  // ---- moving things by finger, mouse or keyboard. A tap (or Enter) drops the thing on the target by itself.
  // drop(thing, target) returns true to keep it there; otherwise it slides back
  drag(thing, targets, drop) {
    let from = null, id = null;
    const back = () => { thing.style.transition = 'transform .25s'; thing.style.transform = ''; thing.classList.remove('up'); setTimeout(() => { thing.style.transition = ''; }, 260); };
    const near = (x, y) => targets().find(t => { const r = t.getBoundingClientRect(), g = 36; return x > r.left - g && x < r.right + g && y > r.top - g && y < r.bottom + g; });
    const give = t => { thing.classList.remove('up'); if (!t || drop(thing, t) !== true) back(); else thing.style.transform = ''; };
    thing.addEventListener('pointerdown', e => { if (thing.disabled || id !== null) return; id = e.pointerId; from = {x: e.clientX, y: e.clientY, far: 0}; try { thing.setPointerCapture(id); } catch (x) {} thing.classList.add('up'); this.sound('lift'); });
    thing.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const x = e.clientX - from.x, y = e.clientY - from.y; from.far = Math.max(from.far, Math.hypot(x, y)); thing.style.transform = `translate(${x}px,${y}px)`; const t = near(e.clientX, e.clientY); targets().forEach(o => o.classList.toggle('over', o === t)); });
    const up = e => { if (e.pointerId !== id) return; id = null; targets().forEach(o => o.classList.remove('over')); if (e.type === 'pointercancel') return back(); const moved = from.far > 12; thing.moved = moved; if (moved) give(near(e.clientX, e.clientY)); else thing.classList.remove('up'); };
    thing.addEventListener('pointerup', up); thing.addEventListener('pointercancel', up);
    thing.addEventListener('click', () => { if (thing.moved) { thing.moved = false; return; } if (!thing.disabled) give(targets()[0]); });
  },

  // ---- soft sounds, made here, no recordings
  sound(kind) {
    if (this.quiet) return; const A = this.audio = this.audio || (window.AudioContext && new AudioContext()); if (!A) return; if (A.state !== 'running') A.resume();
    const notes = {lift: [[520, 0, .06, .05]], jump: [[300, 0, .09, .07], [450, .05, .1, .06]], pop: [[900, 0, .04, .13], [300, .02, .08, .12], [1050, .06, .1, .06]], step: [[170, 0, .05, .022]], drop: [[330, 0, .12, .12], [440, .05, .12, .1]], no: [[240, 0, .16, .07], [210, .1, .18, .07]], yes: [[523, 0, .18, .12], [659, .1, .18, .12], [784, .2, .32, .12]], star: [[784, 0, .15, .1], [988, .1, .15, .1], [1175, .2, .15, .1], [1568, .3, .5, .1]]}[kind] || [];
    for (const [f, at, len, vol] of notes) { const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(A.destination); o.start(t); o.stop(t + len + .02); }
  },

  // Hearing happens on this device or not at all. If the browser would have to send the sound away, there is no ear.
  // Until a grown-up says yes (allowEar), nothing here touches the microphone
  async findEar(ready) {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, o = {langs: ['en-US'], processLocally: true}; this.earState = 'none';
    if (window.claude || !R || !R.available || !('processLocally' in R.prototype)) return ready && ready();
    try { const a = await R.available(o); this.earState = a === 'available' ? 'ready' : a === 'downloadable' || a === 'downloading' ? 'install' : 'none'; } catch (e) {} if (ready) ready();
  },
  async allowEar() { // from a grown-up's tap: fetch the language pack if needed, then make the ear
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, o = {langs: ['en-US'], processLocally: true}; if (this.earState === 'none') return false;
    try { if (this.earState === 'install' && !await R.install(o)) return false; if (await R.available(o) !== 'available') return false; } catch (e) { return false; }
    this.earState = 'ready'; let r = null;
    this.ear = {start: () => new Promise((ok, no) => { r = new R(); r.lang = 'en-US'; r.processLocally = true; if (r.processLocally !== true) return no({code: 'not_granted'}); r.interimResults = true; r.continuous = true; r.maxAlternatives = 3;
      r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) for (const a of e.results[i]) if (this.heard) this.heard(a.transcript); }; r.onstart = ok;
      r.onerror = e => { const c = /not-allowed|service|language/.test(e.error) ? 'not_granted' : e.error; no({code: c}); if (this.hearing) this.hearing.stop(false, c); }; r.onend = () => { if (this.hearing) this.hearing.stop(false, 'ended'); }; r.start(); }),
      stop: async () => { if (r) { r.onresult = null; r.abort(); r = null; } this.heard = null; }}; return true;
  },

  // ---- find out what this screen can do. ready() is called each time something turns up
  // ear = listening was turned on before. Otherwise nothing about speech is asked until a grown-up opens their page
  earState: 'none',
  async start(ready, ear) {
    if (ear) { this.looked = true; this.findEar(ready); }
    if (!window.claude || !claude.use) return;
    claude.use('tts').then(v => { if (v) { this.voice = v; ready(); } }).catch(() => {});
  },
};
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// asked for sound while the sound is off: the speaker button wiggles
const nudge = () => { const b = document.querySelector('.snd'); if (b) { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); setTimeout(() => b.classList.remove('nudge'), 4500); } };
