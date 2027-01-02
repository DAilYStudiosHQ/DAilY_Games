// The steps from transitional kindergarten to third grade. Each step names the standard it practices, and is passed with three right in a row.
// TO ADD QUESTIONS: add a line to a step below. A line is: question ~ right answer ~ wrong ~ wrong ~ what the teacher says after ~ picture
// The standards are named by code only. Questions, stories and pictures were all written for this game.
const GRADES = [{name: 'TK', long: 'transitional kindergarten', land: 'the Village'}, {name: 'Kindergarten', long: 'kindergarten', land: 'Star Hill'}, {name: '1st grade', long: 'first grade', land: 'Sunny Shore'}, {name: '2nd grade', long: 'second grade', land: 'Blossom Valley'}, {name: '3rd grade', long: 'third grade', land: 'Snowy Peak'}];
const SUBJECTS = {read: 'Reading', story: 'Stories', words: 'Words', num: 'Numbers', shape: 'Shapes and sizes', sci: 'Science', people: 'People and places'};
Object.assign(PICS, {
  circle: '<circle cx="60" cy="60" r="44" fill="#e2574c"/>', square: '<path d="M18 18h84v84H18z" fill="#3f9fd8"/>', triangle: '<path d="M60 14l50 90H10z" fill="#ffc22e"/>', rectangle: '<path d="M6 32h108v56H6z" fill="#5fae57"/>', hexagon: '<path d="M34 16h52l28 44-28 44H34L6 60z" fill="#8a63c9"/>', oval: '<ellipse cx="60" cy="60" rx="52" ry="32" fill="#e85da4"/>',
  cube: '<path d="M16 40h62v66H16z" fill="#3f9fd8"/><path d="M16 40l24-24h64L78 40z" fill="#7cc4ee"/><path d="M78 40l26-24v64l-26 26z" fill="#2b7ab0"/>', sphere: '<circle cx="60" cy="62" r="46" fill="#e2574c"/><path d="M60 108a46 46 0 0 0 40-68c-4 34-28 56-64 62 7 4 15 6 24 6z" fill="#b7352c"/><ellipse cx="44" cy="42" rx="12" ry="8" fill="#ffb3a8"/>', cone: '<path d="M60 10L16 96q44 22 88 0z" fill="#ffc22e"/><path d="M60 10l44 86q-18 9-34 11z" fill="#e09a1e"/>', cylinder: '<path d="M24 28v66q36 22 72 0V28z" fill="#5fae57"/><path d="M76 34v68q12-3 20-8V28z" fill="#418a3c"/><ellipse cx="60" cy="28" rx="36" ry="14" fill="#8fd486"/>',
  firetruck: '<path d="M8 50h70v40H8z" fill="#e23b35"/><path d="M78 36h22l12 24v30H78z" fill="#c22a25"/><path d="M84 44h13l8 16H84z" fill="#cdeefa"/><path d="M10 36l62-8M10 46l62-8M22 35v10M38 33v10M54 31v10" stroke="#fff6e4" stroke-width="4"/><circle cx="30" cy="92" r="12" fill="#3b2a3f"/><circle cx="92" cy="92" r="12" fill="#3b2a3f"/><path d="M84 28h12v8H84z" fill="#3f9fd8"/>', ambulance: '<path d="M8 34h70v56H8z" fill="#fff"/><path d="M78 46h20l14 20v24H78z" fill="#e8e2ea"/><path d="M84 52h12l8 14H84z" fill="#9ed6ee"/><path d="M8 70h104v7H8z" fill="#e23b35"/><path d="M38 40h10v9h9v10h-9v9H38v-9h-9V49h9z" fill="#e23b35"/><circle cx="30" cy="92" r="12" fill="#3b2a3f"/><circle cx="90" cy="92" r="12" fill="#3b2a3f"/>', mailbox: '<path d="M54 70h12v44H54z" fill="#8a5a34"/><path d="M18 72V46a22 22 0 0 1 22-22h42a22 22 0 0 1 22 22v26z" fill="#3f9fd8"/><path d="M18 72V46a22 22 0 0 1 44 0v26z" fill="#2b7ab0"/><path d="M26 48h28v18H26z" fill="#fff6e4"/><path d="M26 48l14 10 14-10" stroke="#8a7f94" stroke-width="3" fill="none"/><path d="M92 46V22h14v10H96" fill="#e23b35"/>', bus: '<path d="M8 30h104v60H8z" fill="#ffc22e"/><path d="M16 38h18v20H16zM40 38h18v20H40zM64 38h18v20H64zM88 38h18v20H88z" fill="#cdeefa"/><path d="M8 66h104v6H8z" fill="#3b2a3f"/><circle cx="32" cy="92" r="12" fill="#3b2a3f"/><circle cx="88" cy="92" r="12" fill="#3b2a3f"/>',
  tractor: '<path d="M44 30h34v36H44z" fill="#4c9b3f"/><path d="M50 36h22v18H50z" fill="#cdeefa"/><path d="M60 56h48v28H60z" fill="#5fae57"/><path d="M92 34h7v22h-7z" fill="#3b2a3f"/><circle cx="38" cy="80" r="28" fill="#3b2a3f"/><circle cx="38" cy="80" r="13" fill="#ffc22e"/><circle cx="96" cy="92" r="15" fill="#3b2a3f"/><circle cx="96" cy="92" r="7" fill="#ffc22e"/>', book: '<path d="M60 30Q36 14 8 24v72q28-10 52 6z" fill="#fff6e4"/><path d="M60 30q24-16 52-6v72q-28-10-52 6z" fill="#efe0c0"/><path d="M60 30v72" stroke="#c9a566" stroke-width="4"/><path d="M18 42q16-4 32 4M18 58q16-4 32 4M18 74q16-4 32 4M102 42q-16-4-32 4M102 58q-16-4-32 4" stroke="#8a7f94" stroke-width="4" fill="none"/>',
  flag: '<path d="M10 8h7v106h-7z" fill="#8a7f94"/><path d="M17 16h95v65H17z" fill="#fff"/><path d="M17 16h95v5H17zM17 26h95v5H17zM17 36h95v5H17zM17 46h95v5H17zM17 56h95v5H17zM17 66h95v5H17zM17 76h95v5H17z" fill="#c8313a"/><path d="M17 16h40v35H17z" fill="#26356e"/><g fill="#fff"><circle cx="24" cy="23" r="2.200"/><circle cx="34" cy="23" r="2.200"/><circle cx="44" cy="23" r="2.200"/><circle cx="29" cy="31" r="2.200"/><circle cx="39" cy="31" r="2.200"/><circle cx="49" cy="31" r="2.200"/><circle cx="24" cy="39" r="2.200"/><circle cx="34" cy="39" r="2.200"/><circle cx="44" cy="39" r="2.200"/></g>',
  seed: '<path d="M60 24c26 14 32 44 14 66-10 10-24 8-32-2-14-22-6-50 18-64z" fill="#a96f3c"/><path d="M54 42c-10 12-12 26-6 38" stroke="#e0b27c" stroke-width="6" fill="none" stroke-linecap="round"/>', sprout: '<path d="M10 90h100v20H10z" fill="#8a5a34"/><path d="M60 92V52" stroke="#4c9b3f" stroke-width="8"/><path d="M60 56C54 30 34 24 16 28c2 22 22 34 44 28zM60 50c4-24 22-32 42-28-2 22-20 34-42 28z" fill="#5fae57"/>', caterpillar: '<g fill="#5fae57"><circle cx="24" cy="78" r="17"/><circle cx="46" cy="72" r="17"/><circle cx="68" cy="76" r="17"/></g><circle cx="92" cy="64" r="21" fill="#7cc66f"/><path d="M84 44l-6-16M100 44l6-16" stroke="#3b2a3f" stroke-width="4" stroke-linecap="round"/><path d="M22 94v8M46 90v8M68 92v8" stroke="#3b2a3f" stroke-width="5" stroke-linecap="round"/>' + eye(86, 62, 4) + eye(100, 62, 4) + smile(93, 72, 5), butterfly: '<path d="M60 58C48 16 12 14 10 40c-2 18 20 26 50 18zM60 58c12-42 48-44 50-18 2 18-20 26-50 18z" fill="#ff9d2e"/><path d="M60 60c-28 0-42 16-34 34 10 16 30 2 34-34zM60 60c28 0 42 16 34 34-10 16-30 2-34-34z" fill="#e2574c"/><path d="M60 38v62" stroke="#3b2a3f" stroke-width="8" stroke-linecap="round"/><path d="M58 38L46 20M62 38l12-18" stroke="#3b2a3f" stroke-width="3"/>',
  rock: '<path d="M10 92l14-44 32-22 38 12 18 54z" fill="#9b93a3"/><path d="M56 26l38 12 18 54H74z" fill="#7d7487"/>', chair: '<path d="M30 12h12v98H30zM78 62h12v48H78z" fill="#8a5a34"/><path d="M30 58h62v14H30z" fill="#c98a45"/><path d="M42 20h10v38H42z" fill="#c98a45"/>', bar2: '<path d="M44 78h32v34H44z" fill="#3f9fd8"/>', bar5: '<path d="M44 44h32v68H44z" fill="#5fae57"/>', bar8: '<path d="M44 6h32v106H44z" fill="#e2574c"/>', globe: '<circle cx="60" cy="58" r="44" fill="#3f9fd8"/><path d="M34 26c16-6 30 0 28 12s-20 8-20 22-22 6-22-8 4-22 14-26zM70 52c16-6 30 2 28 16s-16 24-24 22-4-14-10-20 0-16 6-18z" fill="#5fae57"/>', ice: '<path d="M26 36l34-18 34 18v46l-34 20-34-20z" fill="#cdeefa"/><path d="M26 36l34 18 34-18M60 54v48" stroke="#8cc9e4" stroke-width="5" fill="none"/>',
});
// Helpers for questions made fresh each time
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = l => l[R(0, l.length - 1)];
const near = (n, ds = [1, -1, 2, -2, 10], lo = 0) => { const o = []; for (const d of shuffle(ds)) if (n + d >= lo && d && !o.includes(n + d)) o.push(n + d); return o.slice(0, 2); };
const many = (p, n) => `<span class="lot" style="--c:${Math.min(5, Math.ceil(Math.sqrt(n * 1.6)))}">${pic(p).repeat(n)}</span>`;
const blocks = (h, t, o) => `<div class="blocks">${h ? `<span class="hun">${'<i class="flat"></i>'.repeat(h)}</span>` : ''}${t ? `<span>${'<i class="rod"></i>'.repeat(t)}</span>` : ''}${o ? `<span class="ones">${'<i class="one"></i>'.repeat(o)}</span>` : ''}</div>`;
const clock = (h, m) => { const p = (deg, r) => `${(60 + Math.sin(deg * Math.PI / 180) * r).toFixed(1)} ${(60 - Math.cos(deg * Math.PI / 180) * r).toFixed(1)}`; return `<svg class="art_" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#3b2a3f" stroke-width="5"/>${Array.from({length: 60}, (_, i) => i % 5 ? `<path d="M${p(i * 6, 52)}L${p(i * 6, 50)}" stroke="#a28ca6"/>` : `<path d="M${p(i * 6, 52)}L${p(i * 6, 47)}" stroke="#3b2a3f" stroke-width="2.500"/>`).join('')}${Array.from({length: 12}, (_, i) => { const [x, y] = p(i * 30 + 30, 39).split(' '); return `<text x="${x}" y="${+y + 4.500}" text-anchor="middle" font-size="12" font-weight="700" fill="#3b2a3f">${i + 1}</text>`; }).join('')}<path d="M60 60L${p(h % 12 * 30 + m / 2, 25)}" stroke="#e23b35" stroke-width="6" stroke-linecap="round"/><path d="M60 60L${p(m * 6, 41)}" stroke="#2b7ab0" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#3b2a3f"/></svg>`; };
const at = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const part = (n, k) => `<svg class="art_" viewBox="0 0 120 120">${Array.from({length: n}, (_, i) => { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, p = t => `${(60 + Math.sin(t) * 54).toFixed(1)} ${(60 - Math.cos(t) * 54).toFixed(1)}`; return `<path d="M60 60L${p(a)}A54 54 0 ${n === 1 ? 1 : 0} 1 ${p(b)}z" fill="${i < k ? '#e2574c' : '#fff6e4'}" stroke="#3b2a3f" stroke-width="3"/>`; }).join('')}</svg>`;
const graph = (rows, step = 1, name = '') => { const top = Math.ceil(Math.max(...rows.map(r => r[1])) / step) + 1; return `<div class="graph" style="--n:${rows.length}"><div class="axis">${Array.from({length: top + 1}, (_, i) => `<i style="bottom:${i / top * 100}%">${i * step}</i>`).join('')}</div>${rows.map(([p, v], i) => `<div><u style="height:${v / step / top * 100}%;background:${['#e2574c', '#3f9fd8', '#5fae57', '#8a63c9'][i]}"></u><b>${pic(p)}</b></div>`).join('')}</div>`; };
const grid = (w, h) => `<svg class="art_ wide" viewBox="-2 -2 ${w * 20 + 4} ${h * 20 + 4}">${Array.from({length: w * h}, (_, i) => `<path d="M${i % w * 20} ${Math.floor(i / w) * 20}h20v20h-20z" fill="#9ed6ee" stroke="#2b7ab0" stroke-width="1.500"/>`).join('')}</svg>`;
const box_ = (w, h, u) => `<svg class="art_ wide" viewBox="-34 -22 ${w * 14 + 68} ${h * 14 + 44}"><path d="M0 0h${w * 14}v${h * 14}H0z" fill="#ffe7a8" stroke="#3b2a3f" stroke-width="3"/><g font-size="13" font-weight="700" text-anchor="middle" fill="#3b2a3f"><text x="${w * 7}" y="-7">${w} ${u}</text><text x="${w * 7}" y="${h * 14 + 16}">${w} ${u}</text><text x="-17" y="${h * 7 + 4}">${h} ${u}</text><text x="${w * 14 + 17}" y="${h * 7 + 4}">${h} ${u}</text></g></svg>`;
const COIN = {penny: [1, '#c47a45', 21], nickel: [5, '#b9bec8', 24], dime: [10, '#cfd3da', 18], quarter: [25, '#b4bac4', 29]};
const coins = list => `<div class="coins">${list.map(c => `<svg viewBox="0 0 64 64" style="width:${COIN[c][2] * 2.1}px"><circle cx="32" cy="32" r="30" fill="${COIN[c][1]}" stroke="#0003" stroke-width="3"/><text x="32" y="40" text-anchor="middle" font-size="21" font-weight="700" fill="#3b2a3f">${COIN[c][0]}¢</text></svg>`).join('')}</div>`;
const ruler = n => `<svg class="art_ wide" viewBox="0 0 220 74"><path d="M10 ${22}h${n * 20}l-9-9v26l9-9H10z" fill="#e2574c"/><path d="M4 40h212v30H4z" fill="#ffd96a"/>${Array.from({length: 11}, (_, i) => `<path d="M${10 + i * 20} 40v11" stroke="#3b2a3f" stroke-width="2"/><text x="${10 + i * 20}" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#3b2a3f">${i}</text>`).join('')}</svg>`;
const tenframe = n => `<svg class="art_ wide" viewBox="-2 -2 154 64">${Array.from({length: 10}, (_, i) => `<path d="M${i % 5 * 30} ${i > 4 ? 30 : 0}h30v30h-30z" fill="#fff" stroke="#3b2a3f" stroke-width="2"/>${i < n ? `<circle cx="${i % 5 * 30 + 15}" cy="${i > 4 ? 45 : 15}" r="11" fill="#e2574c"/>` : ''}`).join('')}</svg>`;
const map = () => `<svg class="art_ wide" viewBox="0 0 220 150"><path d="M0 0h220v150H0z" fill="#bfe3b0"/><path d="M0 75h180M110 0v150" stroke="#f3dcab" stroke-width="16"/><path d="M12 14h44v34H12z" fill="#e2574c"/><path d="M134 18h40v30h-40z" fill="#3f9fd8"/><ellipse cx="38" cy="118" rx="32" ry="18" fill="#5fb7e0"/><path d="M134 100h40v34h-40z" fill="#ffc22e"/><g font-size="11" font-weight="700" text-anchor="middle" fill="#3b2a3f"><text x="34" y="60">school</text><text x="154" y="60">store</text><text x="38" y="122">pond</text><text x="154" y="121">home</text><text x="200" y="68">N</text><text x="200" y="110">S</text><text x="216" y="89">E</text><text x="184" y="89">W</text></g><path d="M200 72v26M188 85h24" stroke="#3b2a3f" stroke-width="2"/></svg>`;
const T = (name, p, text, ...q) => ({name, pic: p, text, q: q.map(l => { const [a, b, ...o] = l.split(' ~ '); return [a, b, o]; })});

const STEPS = []; let g_ = 0, s_ = '';
const on = (g, s) => { g_ = g; s_ = s; }, step = (key, name, code, what, more = {}) => { const st = {key, name, code, grade: g_, subject: s_, ...more}; if (typeof what === 'string') st.list = what.trim().split('\n').map(l => { const [ask, a, ...r] = l.trim().split(' ~ '); const o = more.two ? r.splice(0, 1) : r.splice(0, 2); return {ask, a, o, why: r[0] || '', pic: r[1] || ''}; }); else if (Array.isArray(what)) st.tales = what; else if (what) st.gen = what; else st.play = true; STEPS.push(st); };

// ==================== TK. California's Preschool and TK Learning Foundations ====================
on(0, 'read');
step('letters', 'Letters', 'TK Language 2.5'); step('pop', 'Pop the letter', 'TK Language 2.4'); step('rhymes', 'Rhymes', 'TK Language 2.3'); step('sounds', 'First sounds', 'TK Language 2.1');
on(0, 'story');
step('t_story', 'Listen to a story', 'TK Language 3.2', [
  T('The Hungry Bunny', 'bunny', 'Bunny was hungry. She looked in the house. She looked by the tree. Then she found a big red apple. Crunch!', 'What did Bunny find? ~ apple ~ fish ~ cake'),
  T('Bear Goes Sailing', 'bear', 'Bear went to the lake. He got in a little boat. He floated all day in the sun. Then he went home to sleep.', 'What did Bear ride in? ~ boat ~ truck ~ train'),
  T('Rain, Rain', 'duck', 'It started to rain. Cat did not like it. She ran inside. But Duck splashed and splashed!', 'Who liked the rain? ~ duck ~ cat ~ bee'),
  T('The Birthday', 'fox', 'It was Fox’s birthday. Owl made something sweet with one candle on top. Everybody sang.', 'What did Owl make? ~ cake ~ egg ~ jam'),
  T('Good Night', 'owl', 'The sun went down. Dog went to sleep. Pig went to sleep. But Owl woke up. Owl flies at night.', 'Who woke up? ~ owl ~ dog ~ pig'),
  T('Lost Hat', 'pig', 'Pig lost his hat. It was not under the bed. It was not in the box. It was on Lion’s head!', 'Who had the hat? ~ lion ~ bunny ~ mouse')], {pics: 1});
step('t_facts', 'True facts', 'TK Language 3.3', [
  T('Bees', 'bee', 'Bees are real animals. They fly from flower to flower. They make sweet honey.', 'Where do bees go? ~ sunflower ~ car ~ hat'),
  T('Nests', 'nest', 'Many birds build a nest. They use sticks and grass. They lay their eggs in it.', 'What goes in a nest? ~ egg ~ ball ~ pear'),
  T('Turtles', 'turtle', 'A turtle has a hard shell. When it is scared, it can hide inside. A turtle walks slowly.', 'Which animal has a shell? ~ turtle ~ cat ~ bunny'),
  T('Trees', 'tree', 'A tree is alive. It has roots in the ground. Some trees grow fruit we can eat.', 'What can grow on a tree? ~ apple ~ fish ~ truck'),
  T('The Moon', 'moon', 'The moon is in the sky. We often see it at night. It looks bright because the sun shines on it.', 'What makes the moon bright? ~ sun ~ lion ~ kite'),
  T('Snakes', 'snake', 'Snakes have no legs. They slide on the ground. Some snakes are very long.', 'Which animal has no legs? ~ snake ~ dog ~ duck')], {pics: 1});
on(0, 'words');
step('trace', 'Trace big letters', 'TK Language 4.1'); step('myname', 'Write my name', 'TK Language 4.5');
step('t_groups', 'What goes together', 'TK Language 1.2', `
Which one is an animal? ~ dog ~ car ~ hat ~ A dog is an animal.
Which one can you eat? ~ grapes ~ boat ~ star ~ Grapes are food.
Which one can you ride in? ~ bus ~ apple ~ cat ~ You can ride in a bus.
Which one do you wear? ~ hat ~ cake ~ tree ~ You wear a hat.
Which one is a fruit? ~ pear ~ truck ~ mouse ~ A pear is a fruit.
Which one can fly? ~ bee ~ pig ~ box ~ A bee can fly.
Which one is a toy? ~ ball ~ lion ~ rain ~ A ball is a toy.
Which one do you wear in the rain? ~ raincoat ~ igloo ~ egg ~ You wear a raincoat.`, {pics: 1});
step('t_size', 'Big and little', 'TK Language 1.3', `
Which real animal is the biggest? ~ bear ~ mouse ~ bee ~ A bear is the biggest.
Which real animal is the littlest? ~ bee ~ lion ~ pig ~ A bee is the littlest.
Which real thing is the biggest? ~ house ~ egg ~ spoon ~ A house is the biggest.
Which real thing is the littlest? ~ egg ~ car ~ tree ~ An egg is the littlest.
Which real thing is the biggest? ~ train ~ hat ~ apple ~ A train is the biggest.
Which real animal is the littlest? ~ mouse ~ dog ~ zebra ~ A mouse is the littlest.`, {pics: 1});
on(0, 'num');
step('counting', 'Count the ducks', 'TK Math 1.3');
step('t_numeral', 'Find the number', 'TK Math 1.5', () => { const n = R(1, 10); return {ask: 'Listen. Find the number.', say: `Find the number ${n}.`, a: n, o: shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== n)).slice(0, 2), why: `That's ${n}!`}; });
step('t_more', 'Which has more', 'TK Math 1.6', () => { const [a, b] = shuffle(['apple', 'duck', 'star', 'fish', 'egg']), x = R(1, 4), y = x + R(2, 4), [p, q] = shuffle([[a, x], [b, y]]); return {ask: 'Which one has more?', html: `<div class="two_">${many(...p)}${many(...q)}</div>`, a: b, o: [a], pics: 1, why: `${y} is more than ${x}.`}; });
step('adding', 'Put together', 'TK Math 2.3');
on(0, 'shape');
step('t_shapes', 'Shapes', 'TK Math 4.1', `
Find the circle. ~ circle ~ square ~ triangle ~ A circle is round.
Find the triangle. ~ triangle ~ rectangle ~ circle ~ A triangle has three sides.
Find the square. ~ square ~ circle ~ hexagon ~ A square has four sides that are the same.
Find the rectangle. ~ rectangle ~ triangle ~ oval ~ A rectangle has two long sides and two short sides.
Which shape has no corners? ~ circle ~ square ~ triangle ~ A circle has no corners.
Which shape has three sides? ~ triangle ~ square ~ rectangle ~ A triangle has three sides.`, {pics: 1});
step('t_pattern', 'Patterns', 'TK Math 2.6', () => { const [a, b, c] = shuffle(['star', 'circle', 'square', 'triangle', 'apple', 'fish']), s = one([[a, b, a, b, a, '?', b], [a, a, b, a, a, '?', b], [a, b, b, a, b, '?', b], [a, b, a, b, a, b, '?', a]]), w = s.at(-1), row = s.slice(0, -1); return {ask: 'What comes next?', html: `<div class="row_">${row.map(x => x === '?' ? '<b class="hole">?</b>' : pic(x)).join('')}</div>`, a: w, o: [w === a ? b : a, c], pics: 1, why: `${w}! You see the pattern.`}; });
step('t_tall', 'Tall and short', 'TK Math 3.1', `
Which one is the tallest? ~ bar8 ~ bar5 ~ bar2 ~ That one is the tallest.
Which one is the shortest? ~ bar2 ~ bar5 ~ bar8 ~ That one is the shortest.
Which real thing is taller than a house? ~ tree ~ chair ~ dog ~ Many trees grow taller than a house.
Which one is in the middle, not tall and not short? ~ bar5 ~ bar2 ~ bar8 ~ That one is in the middle.`, {pics: 1});
on(0, 'sci');
step('t_alive', 'Living things', 'TK Science 3.3', `
Which one is alive? ~ dog ~ rock ~ car ~ A dog is alive. It eats and grows.
Which one is alive? ~ tree ~ chair ~ hat ~ A tree is alive. It drinks water and grows.
Which one is not alive? ~ rock ~ cat ~ fish ~ A rock is not alive.
Which one can grow? ~ sprout ~ truck ~ spoon ~ A little plant can grow.
Which one needs food? ~ bunny ~ ball ~ kite ~ A bunny needs food.
Which one is not alive? ~ boat ~ duck ~ sunflower ~ A boat is not alive.`, {pics: 1});
step('t_home', 'Animal homes', 'TK Science 3.5', `
Who lives in the water? ~ fish ~ zebra ~ cat ~ Fish live in water.
Who lives in the ocean? ~ octopus ~ dog ~ bee ~ An octopus lives in the ocean.
Where does a baby bird live? ~ nest ~ boat ~ box ~ Baby birds live in a nest.
Who lives in a tree at night? ~ owl ~ fish ~ pig ~ Many owls live in trees.
Who lives at the pond? ~ duck ~ lion ~ zebra ~ Ducks live at the pond.
Where does a pet dog sleep outside? ~ doghouse ~ igloo ~ moon ~ A dog can sleep in a doghouse.`, {pics: 1});
step('t_weather', 'Weather', 'TK Science 4.3', `
It is raining. What do you need? ~ umbrella ~ kite ~ ball ~ An umbrella keeps you dry.
It is very windy. What can you fly? ~ kite ~ boat ~ hat ~ The wind lifts a kite.
It snowed! What can you build? ~ snowman ~ nest ~ sandwich ~ You can build a snowman.
What do you see on a hot, bright day? ~ sun ~ snowman ~ moon ~ You see the sun.
What can you see after rain, when the sun comes out? ~ rainbow ~ star ~ igloo ~ You can see a rainbow.
What do you see in the sky at night? ~ moon ~ sun ~ rainbow ~ You see the moon.`.replace('sandwich', 'cake'), {pics: 1});
on(0, 'people');
step('t_helpers', 'People who help', 'TK Social 6.2', `
What do firefighters ride in? ~ firetruck ~ bus ~ boat ~ Firefighters ride in a fire truck.
Who is hurt? What comes to help? ~ ambulance ~ tractor ~ train ~ An ambulance takes people to the hospital.
Where does the mail carrier put a letter? ~ mailbox ~ doghouse ~ nest ~ The letter goes in the mailbox.
What takes children to school? ~ bus ~ firetruck ~ tractor ~ A school bus takes children to school.
What does a farmer drive? ~ tractor ~ ambulance ~ boat ~ A farmer drives a tractor.
What does a librarian share? ~ book ~ fish ~ kite ~ A librarian shares books.`, {pics: 1});
step('t_kind', 'Being kind', 'TK Social 3.2', `
Your friend falls down. What do you do? ~ Help ~ Laugh ~ Walk away ~ You help. That's kind.
Two friends want one ball. What do you do? ~ Take turns ~ Grab it ~ Hide it ~ You take turns.
Someone gives you a snack. What do you say? ~ Thank you ~ Go away ~ Nothing ~ You say thank you.
You are done with your toys. What do you do? ~ Clean up ~ Throw them ~ Leave them ~ You clean up.
A new girl has nobody to play with. What do you say? ~ Come play ~ Go away ~ Nothing ~ You say, come play with us.
You bump someone by mistake. What do you say? ~ I'm sorry ~ Ha ha ~ Nothing ~ You say, I'm sorry.`);
step('t_order', 'First and last', 'TK Social 4.1', `
A plant grows. What comes first? ~ seed ~ sprout ~ sunflower ~ First there is a seed.
A plant grows. What comes last? ~ sunflower ~ seed ~ sprout ~ Last, there is a flower.
A butterfly grows. What was it before? ~ caterpillar ~ bird ~ snake ~ First it was a caterpillar.
You wear it before you go out in the rain. ~ raincoat ~ cake ~ rainbow ~ First, put on your raincoat.
What do you use before bed? ~ toothbrush ~ kite ~ truck ~ Before bed, you brush your teeth.
A duck grows. What comes first? ~ egg ~ duck ~ nest ~ First there is an egg.`.replace('~ bird ~', '~ bee ~'), {pics: 1});

// ==================== Kindergarten ====================
on(1, 'read');
step('match', 'Big and small letters', 'RF.K.1d'); step('sight', 'Read a word', 'RF.K.3c');
step('k_middle', 'Middle sounds', 'RF.K.2d', `
What letter is in the middle of cat? ~ a ~ o ~ i ~ Cat has A in the middle. ~ cat
What letter is in the middle of pig? ~ i ~ a ~ u ~ Pig has I in the middle. ~ pig
What letter is in the middle of dog? ~ o ~ e ~ i ~ Dog has O in the middle. ~ dog
What letter is in the middle of sun? ~ u ~ a ~ e ~ Sun has U in the middle. ~ sun
What letter is in the middle of hat? ~ a ~ u ~ o ~ Hat has A in the middle. ~ hat
What letter is in the middle of box? ~ o ~ i ~ a ~ Box has O in the middle. ~ box
What letter is in the middle of van? ~ a ~ e ~ u ~ Van has A in the middle. ~ van
What letter is in the middle of fox? ~ o ~ u ~ i ~ Fox has O in the middle. ~ fox`);
step('dashread', 'Jump and read', 'RF.K.4');
step('ladder1', 'Reading Ladder', 'RF.K.3');
on(1, 'story');
step('k_story', 'Who and where', 'RL.K.3', [
  T('Zoe at the Beach', 'starfish', 'Zoe went to the beach with her grandpa. They dug in the sand. A wave came and washed the sand castle away. “We can build it again!” said Grandpa.', 'Where did Zoe go? ~ the beach ~ school ~ the store', 'Who was with Zoe? ~ her grandpa ~ her teacher ~ a dog'),
  T('The Little Train', 'train', 'A little train had to climb a big hill. It was slow. It puffed and puffed. At the top, it blew its horn. Toot!', 'What did the train climb? ~ a hill ~ a tree ~ a ladder', 'What did it do at the top? ~ blew its horn ~ fell asleep ~ turned back'),
  T('Too Loud', 'mouse', 'Mouse wanted to nap. Dog barked. Duck quacked. “Shh!” said Mouse. Dog and Duck tiptoed away, and Mouse slept.', 'What did Mouse want? ~ to nap ~ to eat ~ to swim', 'Who barked? ~ Dog ~ Duck ~ Mouse'),
  T('The Red Kite', 'kite', 'Sam had a red kite. It got stuck in a tree. His tall neighbor reached up and got it down. Sam gave him a high five.', 'What was stuck? ~ a kite ~ a cat ~ a ball', 'Who helped Sam? ~ his neighbor ~ his baby brother ~ a bird'),
  T('Soup Day', 'spoon', 'It was cold outside. Nana made hot soup. Lin put in the carrots. They ate it all, and Lin felt warm.', 'What did Nana make? ~ soup ~ cake ~ toast', 'How did Lin feel at the end? ~ warm ~ cold ~ mad')]);
step('k_facts', 'Learn from a book', 'RI.K.1', [
  T('Bears in Winter', 'bear', 'Many bears sleep in winter. First they eat a lot. Then they find a den. They come out in spring.', 'When do many bears sleep? ~ winter ~ summer ~ lunchtime', 'What do they do first? ~ eat a lot ~ swim ~ climb'),
  T('Boats', 'boat', 'Boats float on water. Some boats have sails. The wind pushes the sails and the boat moves.', 'What pushes the sails? ~ the wind ~ the fish ~ the sand', 'Where do boats go? ~ on water ~ in trees ~ in houses'),
  T('Your Teeth', 'toothbrush', 'Teeth help you chew. Brush them in the morning and at night. Brushing keeps them clean and strong.', 'What do teeth do? ~ help you chew ~ help you hear ~ help you see', 'What keeps teeth clean? ~ brushing ~ running ~ sleeping'),
  T('Octopus', 'octopus', 'An octopus lives in the ocean. It has eight arms. It can change its color to hide.', 'How many arms does it have? ~ eight ~ two ~ four', 'Why does it change color? ~ to hide ~ to sing ~ to eat'),
  T('Stars', 'star', 'Stars are far, far away. They look tiny, but they are huge. Our sun is a star, too.', 'What is our sun? ~ a star ~ a moon ~ a cloud', 'Why do stars look tiny? ~ they are far away ~ they are wet ~ they are asleep')]);
on(1, 'words');
step('small', 'Write small letters', 'L.K.1a'); step('dash', 'Jump and spell', 'L.K.2d');
step('k_plural', 'One and many', 'L.K.1c', `
One cat. Two ___. ~ cats ~ cat ~ catting ~ One cat, two cats. ~ cat
One dog. Three ___. ~ dogs ~ dog ~ dogging ~ One dog, three dogs. ~ dog
One hat. Two ___. ~ hats ~ hat ~ hatted ~ One hat, two hats. ~ hat
One star. Four ___. ~ stars ~ star ~ starry ~ One star, four stars. ~ star
One bee. Two ___. ~ bees ~ bee ~ been ~ One bee, two bees. ~ bee
One egg. Five ___. ~ eggs ~ egg ~ egging ~ One egg, five eggs. ~ egg`);
step('k_opposite', 'Opposites', 'L.K.5b', `
What is the opposite of big? ~ little ~ tall ~ red ~ Big and little are opposites.
What is the opposite of up? ~ down ~ over ~ in ~ Up and down are opposites.
What is the opposite of hot? ~ cold ~ warm ~ wet ~ Hot and cold are opposites.
What is the opposite of fast? ~ slow ~ quick ~ loud ~ Fast and slow are opposites.
What is the opposite of open? ~ shut ~ wide ~ new ~ Open and shut are opposites.
What is the opposite of happy? ~ sad ~ glad ~ big ~ Happy and sad are opposites.
What is the opposite of day? ~ night ~ sun ~ lunch ~ Day and night are opposites.`);
on(1, 'num');
step('k_after', 'What comes next', 'K.CC.2', () => { const n = R(5, 48); return {ask: `What comes after ${n}?`, a: n + 1, o: near(n + 1, [-2, 1, 2, 10], 1), why: `${n}, ${n + 1}.`}; });
step('k_tens', 'Count by tens', 'K.CC.1', () => { const n = R(1, 7) * 10; return {ask: `${n}, ${n + 10}, ___`, say: `Count by tens. ${n}, ${n + 10}. What comes next?`, a: n + 20, o: [n + 11, n + 30], why: `${n}, ${n + 10}, ${n + 20}.`}; });
step('k_compare', 'Which number is more', 'K.CC.7', () => { const l = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3).sort((a, b) => a - b), up = R(0, 1); return {ask: up ? 'Which number is the greatest?' : 'Which number is the least?', a: up ? l[2] : l[0], o: up ? [l[0], l[1]] : [l[1], l[2]], why: up ? `${l[2]} is the greatest.` : `${l[0]} is the least.`}; });
step('away', 'Taking away', 'K.OA.1');
step('k_ten', 'Make ten', 'K.OA.4', () => { const n = R(1, 9); return {ask: `${n} and how many more make 10?`, html: tenframe(n), a: 10 - n, o: near(10 - n, [1, -1, 2, -2], 1), why: `${n} and ${10 - n} make ten.`}; });
step('k_teen', 'Ten and some more', 'K.NBT.1', () => { const n = R(1, 9); return {ask: 'How many blocks?', say: 'The long stick is ten. How many blocks in all?', html: blocks(0, 1, n), a: 10 + n, o: near(10 + n, [1, -1, 2, -2], 10), why: `Ten and ${n} make ${10 + n}.`}; });
on(1, 'shape');
step('k_solid', 'Solid shapes', 'K.G.3', `
Find the cube. ~ cube ~ sphere ~ cone ~ A cube is like a box.
Find the sphere. ~ sphere ~ cube ~ cylinder ~ A sphere is round like a ball.
Find the cone. ~ cone ~ cylinder ~ cube ~ A cone has a point.
Find the cylinder. ~ cylinder ~ cone ~ sphere ~ A cylinder is like a can.
Which shape is flat? ~ circle ~ sphere ~ cube ~ A circle is flat.
Which shape is solid, not flat? ~ cube ~ square ~ triangle ~ A cube is solid.
Which shape has six sides? ~ hexagon ~ square ~ triangle ~ A hexagon has six sides.`, {pics: 1});
step('k_heavy', 'Heavy and light', 'K.MD.2', `
Which real thing is the heaviest? ~ truck ~ hat ~ ball ~ A truck is the heaviest.
Which real thing is the lightest? ~ leaf ~ car ~ dog ~ A leaf is the lightest.
Which real thing is the longest? ~ train ~ spoon ~ bee ~ A train is the longest.
Which real thing is the shortest? ~ egg ~ house ~ tree ~ An egg is the shortest.
Which real thing is heavier than a dog? ~ bear ~ apple ~ kite ~ A bear is heavier than a dog.
Which real thing is lighter than an apple? ~ leaf ~ chair ~ pig ~ A leaf is lighter than an apple.`, {pics: 1});
step('k_sort', 'Sort and count', 'K.MD.3', () => { const [a, b, c] = shuffle(['apple', 'duck', 'star', 'fish', 'hat']), n = R(2, 5), mix = shuffle([...Array(n).fill(a), ...Array(R(1, 3)).fill(b), ...Array(R(1, 3)).fill(c)]), word = a === 'fish' ? a : a + 's'; return {ask: `How many ${word}?`, html: `<div class="mix">${mix.map(x => pic(x)).join('')}</div>`, a: n, o: near(n, [1, -1, 2], 1), why: `There are ${n} ${word}.`}; });
on(1, 'sci');
step('k_push', 'Push or pull', 'K-PS2-1', `
You kick a ball. What is that? ~ a push ~ a pull ~ A kick is a push. ~ ball
You open a drawer toward you. What is that? ~ a pull ~ a push ~ You pull it toward you.
A truck tows a car. What is that? ~ a pull ~ a push ~ The truck pulls the car. ~ truck
The wind moves a boat's sail from behind. What is that? ~ a push ~ a pull ~ The wind pushes the sail. ~ boat
You drag a wagon behind you. What is that? ~ a pull ~ a push ~ You pull the wagon.
You make a swing go away from you. What is that? ~ a push ~ a pull ~ You push the swing.`, {two: 1});
step('k_needs', 'What living things need', 'K-LS1-1', `
What does every animal need? ~ food ~ a hat ~ a car ~ Animals need food and water. ~ bear
What do plants need to grow? ~ light ~ toys ~ milk ~ Plants need light and water. ~ sprout
What do plants and animals both need? ~ water ~ shoes ~ books ~ All living things need water. ~ rain
What does a bee get from a flower? ~ food ~ a bath ~ a ride ~ Bees get food from flowers. ~ bee
Where do plants get their light outdoors? ~ the sun ~ a lamp ~ the snow ~ The sun gives plants light. ~ sun
What happens to a plant with no water? ~ it dries up ~ it sings ~ it turns blue ~ A plant with no water dries up. ~ leaf`);
step('k_weather', 'Sun and weather', 'K-ESS2-1', `
What warms the ground on a clear day? ~ the sun ~ the moon ~ the wind ~ The sun warms the ground. ~ sun
Where is it cooler on a hot day? ~ in the shade ~ in the sun ~ on hot sand ~ Shade is cooler. ~ tree
Which kind of day is good for a snowman? ~ freezing ~ hot ~ rainy ~ Snow needs a freezing day. ~ snowman
Dark clouds are coming. What might happen? ~ rain ~ bedtime ~ summer ~ Dark clouds can bring rain. ~ rain
What do we call falling water from clouds? ~ rain ~ wind ~ sunshine ~ That's rain. ~ umbrella
Which season is often the hottest? ~ summer ~ winter ~ spring ~ Summer is often the hottest. ~ sun`);
on(1, 'people');
step('k_rules', 'Good citizens', 'HSS K.1', `
Why do we have rules? ~ to keep us safe ~ to make us sad ~ to be loud ~ Rules keep us safe and fair.
You found a toy at school. It isn't yours. What do you do? ~ give it back ~ keep it ~ break it ~ You give it back. That's honest.
Everybody wants to talk at once. What do you do? ~ raise my hand ~ yell ~ push ~ You raise your hand and wait.
The class votes for a game. Yours didn't win. What do you do? ~ play anyway ~ cry and quit ~ hide the game ~ You play along. That's fair.
You spilled your water. What do you do? ~ clean it up ~ blame a friend ~ walk away ~ You clean it up.
Your friend has no crayon. What do you do? ~ share ~ laugh ~ look away ~ You share.`);
step('k_symbols', 'Our symbols', 'HSS K.2', `
Which one is a symbol of our country? ~ flag ~ kite ~ hat ~ The flag stands for our country.
How many stars are on the flag? ~ 50 ~ 5 ~ 100 ~ There are fifty stars, one for each state. ~ flag
What colors are on the flag? ~ red, white, blue ~ green, pink ~ black, orange ~ Red, white and blue. ~ flag
Which bird is a symbol of our country? ~ bald eagle ~ duck ~ parrot ~ The bald eagle.
Which statue stands in New York Harbor? ~ Statue of Liberty ~ Big Ben ~ a snowman ~ The Statue of Liberty.
Which animal is on California's flag? ~ a bear ~ a lion ~ a fish ~ A bear is on California's flag. ~ bear`.replace('~ flag ~ kite ~ hat', '~ the flag ~ a kite ~ a hat'));
step('k_jobs', 'Jobs people do', 'HSS K.3', `
Who puts out fires? ~ a firefighter ~ a baker ~ a painter ~ A firefighter puts out fires. ~ firetruck
Who bakes bread? ~ a baker ~ a dentist ~ a pilot ~ A baker bakes bread. ~ cake
Who takes care of your teeth? ~ a dentist ~ a farmer ~ a bus driver ~ A dentist takes care of teeth. ~ toothbrush
Who grows our food? ~ a farmer ~ a singer ~ a pilot ~ A farmer grows food. ~ tractor
Who helps you find books? ~ a librarian ~ a plumber ~ a chef ~ A librarian helps you find books. ~ book
Who takes care of sick pets? ~ a vet ~ a teacher ~ a builder ~ A vet takes care of pets. ~ cat`);
step('k_days', 'Days and time', 'HSS K.5', `
What day comes after Monday? ~ Tuesday ~ Friday ~ Sunday ~ Monday, Tuesday.
What day comes after Wednesday? ~ Thursday ~ Monday ~ Saturday ~ Wednesday, Thursday.
What day comes after Friday? ~ Saturday ~ Tuesday ~ Thursday ~ Friday, Saturday.
How many days are in a week? ~ 7 ~ 5 ~ 10 ~ There are seven days in a week.
Which month comes first in the year? ~ January ~ June ~ December ~ January comes first.
If today is Sunday, what is tomorrow? ~ Monday ~ Saturday ~ Friday ~ Tomorrow is Monday.`);

// ==================== 1st grade ====================
on(2, 'read');
step('g1_team', 'Two letters, one sound', 'RF.1.3a', `
Which letters start ship? ~ sh ~ ch ~ th ~ Ship starts with S H.
Which letters start chair? ~ ch ~ sh ~ wh ~ Chair starts with C H. ~ chair
Which letters start thumb? ~ th ~ sh ~ ch ~ Thumb starts with T H.
Which letters end fish? ~ sh ~ th ~ ch ~ Fish ends with S H. ~ fish
Which letters end toothbrush? ~ sh ~ ck ~ ch ~ Toothbrush ends with S H. ~ toothbrush
Which letters end duck? ~ ck ~ sh ~ th ~ Duck ends with C K. ~ duck
Which letters start cheese? ~ ch ~ sh ~ th ~ Cheese starts with C H.
Which letters end beach? ~ ch ~ sh ~ ck ~ Beach ends with C H.`);
step('g1_silent', 'Silent E', 'RF.1.3c', `
Find the word cape. ~ cape ~ cap ~ cup ~ The E makes the A say its name. Cape.
Find the word kite. ~ kite ~ kit ~ cut ~ The E makes the I say its name. Kite.
Find the word hop. ~ hop ~ hope ~ hip ~ No E at the end. Hop.
Find the word tube. ~ tube ~ tub ~ tab ~ The E makes the U say its name. Tube.
Find the word pin. ~ pin ~ pine ~ pan ~ No E at the end. Pin.
Find the word made. ~ made ~ mad ~ mud ~ The E makes the A say its name. Made.
Find the word note. ~ note ~ not ~ nut ~ The E makes the O say its name. Note.`, {hush: 1});
step('g1_sight', 'Tricky words', 'RF.1.3g', `
Find the word said. ~ said ~ sad ~ sand ~ Said.
Find the word were. ~ were ~ where ~ wire ~ Were.
Find the word could. ~ could ~ cloud ~ cold ~ Could.
Find the word again. ~ again ~ agree ~ gain ~ Again.
Find the word they. ~ they ~ then ~ this ~ They.
Find the word once. ~ once ~ ounce ~ one ~ Once.
Find the word walk. ~ walk ~ wall ~ wake ~ Walk.
Find the word from. ~ from ~ form ~ farm ~ From.`, {hush: 1});
step('ladder2', 'Reading Ladder', 'RF.1.3');
on(2, 'story');
step('g1_story', 'What happened', 'RL.1.3', [
  T('The Tall Tower', 'box', 'Ravi built a tower of blocks. It was taller than his sister. Then the cat ran by. Crash! Ravi felt mad. He took a deep breath and built a new one, even taller.', 'What knocked the tower down? ~ the cat ~ his sister ~ the wind', 'What did Ravi do after a deep breath? ~ built a new one ~ yelled ~ went to bed'),
  T('Seeds for June', 'sunflower', 'June planted three seeds. Every day she gave them water. For a week she saw only dirt. Then one morning, three green sprouts stood up to say hello.', 'What did June plant? ~ seeds ~ coins ~ shells', 'What did she do every day? ~ gave them water ~ dug them up ~ sang to a dog'),
  T('The Quiet Drum', 'moon', 'Theo loved his drum. But the baby was asleep. So Theo played with his fingertips, soft as rain. The baby smiled in her sleep.', 'Why did Theo play softly? ~ the baby was asleep ~ his drum broke ~ he was lost', 'What did the baby do? ~ smiled ~ cried ~ ran'),
  T('Fox Shares', 'fox', 'Fox had one pear and two friends. “I want it all,” thought Fox. Then she looked at her friends. She cut the pear in three. It tasted better that way.', 'What did Fox do with the pear? ~ shared it ~ hid it ~ threw it', 'What does this story teach? ~ sharing feels good ~ pears are bad ~ foxes are fast'),
  T('Lost and Found', 'dog', 'Biscuit the dog got out of the yard. Ana made signs. Her neighbor called. “He is on my couch!” Ana ran over and hugged Biscuit.', 'How did Ana try to find Biscuit? ~ made signs ~ took a nap ~ bought a cat', 'Where was Biscuit? ~ on a couch ~ in a car ~ in a tree')]);
step('g1_facts', 'The big idea', 'RI.1.2', [
  T('Wheels', 'car', 'Wheels help things move. Cars have wheels. So do bikes, carts and trains. Without wheels, it would be hard to move heavy loads.', 'What is this mostly about? ~ wheels ~ bikes ~ rain', 'Why are wheels useful? ~ they help things move ~ they taste good ~ they are red'),
  T('Penguins', 'snowman', 'Penguins are birds, but they cannot fly. They use their wings to swim. They are fast in the water and catch fish to eat.', 'What do penguins use wings for? ~ to swim ~ to fly ~ to dig', 'What is this mostly about? ~ penguins ~ fish ~ snow'),
  T('Bread', 'cake', 'Bread starts as wheat. Wheat is ground into flour. Flour and water make dough. The dough goes in a hot oven and turns into bread.', 'What is flour made from? ~ wheat ~ sand ~ milk', 'What does the oven do? ~ bakes the dough ~ grows wheat ~ washes hands'),
  T('Bats', 'moon', 'Bats sleep during the day, hanging upside down. At night they hunt for bugs. One small bat can eat hundreds of bugs in a night.', 'When do bats hunt? ~ at night ~ at noon ~ at breakfast', 'How can bats help people? ~ they eat bugs ~ they carry mail ~ they sing'),
  T('Recycling', 'bus', 'When we recycle, old things become new things. Old paper can become new paper. Old cans can become new cans. That means less trash.', 'What can old cans become? ~ new cans ~ new trees ~ water', 'Why should we recycle? ~ to make less trash ~ to make more trash ~ to get lost')]);
on(2, 'words');
step('g1_end', 'End marks', 'L.1.2b', `
Where is my hat ___ ~ ? ~ . ~ , ~ It asks something, so it needs a question mark. ~ hat
The dog is brown ___ ~ . ~ ? ~ , ~ It tells something, so it needs a period. ~ dog
Can you swim ___ ~ ? ~ . ~ , ~ It asks something, so it needs a question mark. ~ fish
We went to the park ___ ~ . ~ ? ~ , ~ It tells something, so it needs a period. ~ tree
Who ate the cake ___ ~ ? ~ . ~ , ~ It asks something, so it needs a question mark. ~ cake
I like to read ___ ~ . ~ ? ~ , ~ It tells something, so it needs a period. ~ book`);
step('g1_verb', 'Action words', 'L.1.1e', `
Which word is something you do? ~ jump ~ table ~ blue ~ Jump is an action.
Which word names a thing? ~ chair ~ run ~ happy ~ Chair names a thing.
Yesterday I ___ with my friend. ~ played ~ play ~ will play ~ Yesterday I played.
Tomorrow I ___ to school. ~ will walk ~ walked ~ walking ~ Tomorrow I will walk.
Right now she is ___. ~ jumping ~ jumped ~ jump ~ Right now she is jumping.
Last night we ___ a movie. ~ watched ~ will watch ~ watches ~ Last night we watched.
Which word is something you do? ~ sing ~ green ~ shoe ~ Sing is an action.`);
step('g1_sort', 'Word families', 'L.1.5a', `
Red, blue, green, ___ ~ yellow ~ happy ~ spoon ~ They're all colors.
Shirt, pants, socks, ___ ~ jacket ~ banana ~ tiger ~ They're all clothes.
Duck, robin, owl, ___ ~ eagle ~ whale ~ truck ~ They're all birds.
Happy, sad, mad, ___ ~ scared ~ round ~ purple ~ They're all feelings.
Car, bus, train, ___ ~ truck ~ apple ~ chair ~ They all carry people or things.
Apple, pear, grapes, ___ ~ banana ~ bread ~ milk ~ They're all fruit.`);
on(2, 'num');
step('g1_add', 'Add to 20', '1.OA.6', () => { const a = R(3, 9), b = R(2, 20 - a > 10 ? 10 : 20 - a); return {ask: `${a} + ${b} = ___`, say: `What is ${a} plus ${b}?`, a: a + b, o: near(a + b), why: `${a} plus ${b} is ${a + b}.`}; });
step('g1_sub', 'Take away to 20', '1.OA.6', () => { const a = R(8, 20), b = R(2, Math.min(9, a - 1)); return {ask: `${a} − ${b} = ___`, say: `What is ${a} take away ${b}?`, a: a - b, o: near(a - b, [1, -1, 2, -2]), why: `${a} take away ${b} is ${a - b}.`}; });
step('g1_miss', 'Missing number', '1.OA.8', () => { const a = R(2, 9), b = R(2, 9); return {ask: `${a} + ___ = ${a + b}`, say: `${a} plus what makes ${a + b}?`, a: b, o: near(b, [1, -1, 2, -2], 1), why: `${a} plus ${b} makes ${a + b}.`}; });
step('g1_tens', 'Tens and ones', '1.NBT.2', () => { const t = R(2, 9), o = R(1, 9), n = t * 10 + o, f = o * 10 + t; return {ask: 'How many blocks?', say: 'Each long stick is ten. How many blocks in all?', html: blocks(0, t, o), a: n, o: f !== n ? [f, n + (f === n + 1 ? 10 : 1)] : [n + 1, n - 10], why: `${t} tens and ${o} ones make ${n}.`}; });
step('g1_compare', 'Greater or less', '1.NBT.3', () => { const a = R(11, 98); let b = R(11, 98); if (R(0, 4) === 0) b = a; const s = a > b ? '>' : a < b ? '<' : '='; return {ask: `${a} ___ ${b}`, say: `Look at ${a} and ${b}. Which sign goes in the middle?`, a: s, o: ['>', '<', '='].filter(x => x !== s), quiet: 1, why: a === b ? 'They are equal.' : `${a} is ${a > b ? 'greater' : 'less'} than ${b}.`}; });
step('g1_ten', 'Ten more, ten less', '1.NBT.5', () => { const n = R(15, 85), up = R(0, 1), a = up ? n + 10 : n - 10; return {ask: `What is ten ${up ? 'more' : 'less'} than ${n}?`, a, o: [up ? n + 1 : n - 1, up ? n - 10 : n + 10], why: `${a}.`}; });
on(2, 'shape');
step('g1_time', 'Tell time', '1.MD.3', () => { const h = R(1, 12), m = one([0, 30]); return {ask: 'What time is it?', html: clock(h, m), a: at(h, m), o: [at(h, 30 - m), at(h % 12 + 1, m)], why: `It's ${at(h, m)}.`}; });
step('g1_sides', 'Sides and corners', '1.G.1', `
How many sides does a triangle have? ~ 3 ~ 4 ~ 5 ~ A triangle has three sides. ~ triangle
How many corners does a square have? ~ 4 ~ 3 ~ 6 ~ A square has four corners. ~ square
How many sides does a hexagon have? ~ 6 ~ 5 ~ 8 ~ A hexagon has six sides. ~ hexagon
How many corners does a circle have? ~ 0 ~ 1 ~ 2 ~ A circle has no corners. ~ circle
How many sides does a rectangle have? ~ 4 ~ 2 ~ 3 ~ A rectangle has four sides. ~ rectangle
How many flat faces does a cube have? ~ 6 ~ 4 ~ 3 ~ A cube has six faces. ~ cube`);
step('g1_half', 'Halves and fourths', '1.G.3', () => { const [n, w] = one([[2, 'half'], [4, 'one fourth'], [1, 'the whole']]); return {ask: 'How much is red?', html: part(n, 1), a: w, o: ['half', 'one fourth', 'the whole'].filter(x => x !== w), why: `${w[0].toUpperCase() + w.slice(1)} is red.`}; });
step('g1_graph', 'Read a graph', '1.MD.4', () => { const ps = shuffle(['cat', 'dog', 'fish', 'bunny']).slice(0, 3), v = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3), rows = ps.map((p, i) => [p, v[i]]); if (R(0, 1)) { const i = R(0, 2); return {ask: `How many children picked the ${ps[i]}?`, html: graph(rows), a: v[i], o: near(v[i], [1, -1, 2], 0), why: `${v[i]} picked the ${ps[i]}.`}; } const [hi, , lo] = [...rows].sort((a, b) => b[1] - a[1]); return {ask: `How many more picked the ${hi[0]} than the ${lo[0]}?`, html: graph(rows), a: hi[1] - lo[1], o: near(hi[1] - lo[1], [1, -1, 2], 0), why: `${hi[1]} take away ${lo[1]} is ${hi[1] - lo[1]}.`}; });
on(2, 'sci');
step('g1_light', 'Light and sound', '1-PS4-2', `
What makes a sound when you pluck it? ~ a string that shakes ~ a quiet rock ~ a cloud ~ Things that shake back and forth make sound.
Why can't you see in a cave with no light? ~ eyes need light ~ caves are wet ~ eyes get cold ~ We need light to see.
Light hits a mirror. What does it do? ~ bounces off ~ stops ~ melts ~ Light bounces off a mirror.
Which one lets light through? ~ a clear window ~ a brick ~ a book ~ Light goes through clear glass.
What do you get when something blocks light? ~ a shadow ~ a sound ~ a smell ~ You get a shadow.
You tap a drum. What happens to the top? ~ it shakes ~ it glows ~ it grows ~ It shakes and makes sound.`);
step('g1_parts', 'Body parts at work', '1-LS1-1', `
What does a turtle's shell do? ~ keeps it safe ~ helps it fly ~ makes it food ~ The shell keeps it safe. ~ turtle
What do roots do for a plant? ~ take in water ~ make noise ~ catch fish ~ Roots take in water. ~ tree
Why does a duck have wide feet? ~ to swim ~ to climb ~ to write ~ Wide feet push the water. ~ duck
What does a fish use to breathe in water? ~ gills ~ lungs ~ ears ~ Fish use gills. ~ fish
Why does an owl have big eyes? ~ to see at night ~ to hear ~ to stay warm ~ Big eyes help it see in the dark. ~ owl
What do leaves do for a plant? ~ make its food ~ hold it down ~ drink soup ~ Leaves use sunlight to make food. ~ leaf`);
step('g1_young', 'Babies and parents', '1-LS3-1', `
What will a baby duck grow up to be? ~ a duck ~ a frog ~ a cat ~ It grows into a duck. ~ duck
A mother dog has spots. Her puppy may have ___ ~ spots ~ feathers ~ scales ~ Young animals look a lot like their parents. ~ dog
Are puppies in one family all exactly the same? ~ no ~ yes ~ always ~ They look alike, but not exactly the same. ~ dog
What grows from a sunflower seed? ~ a sunflower ~ an apple ~ a rose ~ It grows into a sunflower. ~ sunflower
What does a kitten have that its mother has too? ~ whiskers ~ wings ~ a shell ~ Both have whiskers. ~ cat
How do many animal parents help their babies? ~ feed them ~ sell them ~ count them ~ Parents feed them and keep them safe. ~ nest`);
step('g1_sky', 'Sun, moon and stars', '1-ESS1-1', `
Where does the sun seem to come up? ~ the east ~ the west ~ the north ~ The sun rises in the east. ~ sun
Where does the sun seem to go down? ~ the west ~ the east ~ the south ~ The sun sets in the west. ~ sun
Why don't we see other stars in the day? ~ the sun is too bright ~ they fall down ~ they go home ~ The sky is too bright. ~ star
What seems to change shape through the month? ~ the moon ~ the sun ~ a rock ~ The moon looks different through the month. ~ moon
When are the days longest? ~ summer ~ winter ~ at night ~ Summer has the longest days. ~ sun
When are the days shortest? ~ winter ~ summer ~ at noon ~ Winter has the shortest days. ~ snowman`);
on(2, 'people');
step('g1_fair', 'Fair play and voting', 'HSS 1.1', `
The class picks a game by raising hands. What is that? ~ voting ~ cheating ~ racing ~ That's voting.
Everyone gets one vote. Why? ~ so it's fair ~ so it's loud ~ so it's slow ~ One vote each is fair.
You lost a game. What does a good sport say? ~ Good game ~ You cheated ~ I quit ~ A good sport says, good game.
What does the golden rule say? ~ treat others kindly ~ win every time ~ be first ~ Treat others the way you want to be treated.
Who makes the rules when a class votes together? ~ everyone ~ one person ~ nobody ~ Everyone decides together.
What should happen if a rule isn't fair? ~ talk about changing it ~ break it ~ hide ~ People can talk and change it.`);
step('g1_map', 'Read a map', 'HSS 1.2', () => { const S = [['What is north of the pond?', 'school', 'store', 'home'], ['What is south of the store?', 'home', 'school', 'pond'], ['What is east of the school?', 'store', 'pond', 'home'], ['What is west of home?', 'pond', 'store', 'school'], ['Which direction does N stand for?', 'north', 'near', 'never'], ['Which building is farthest from home?', 'school', 'store', 'pond']], [ask, a, ...o] = one(S); return {ask, html: map(), a, o, why: `It's ${a === 'north' ? '' : a === 'home' ? '' : 'the '}${a}.`}; });
step('g1_then', 'Long ago and now', 'HSS 1.4', `
Long ago, how did many people light a room at night? ~ candles ~ flashlights ~ a TV ~ They used candles.
Long ago, what pulled many wagons? ~ horses ~ robots ~ engines ~ Horses pulled wagons.
Which one is from today? ~ a cell phone ~ a wagon trail ~ a feather pen ~ Cell phones are from today.
Before cars, how did most people get around town? ~ walked ~ flew ~ took a jet ~ Most people walked or rode horses.
How did people send news far away long ago? ~ letters ~ texts ~ email ~ They wrote letters. ~ mailbox
What is the same, long ago and now? ~ children play ~ everyone has TV ~ all cars are fast ~ Children have always played.`);
step('g1_money', 'Work and money', 'HSS 1.6', `
Why do people work at jobs? ~ to earn money ~ to lose shoes ~ to hide ~ People earn money at work.
You want a toy but need shoes. What do you buy first? ~ shoes ~ the toy ~ nothing ever ~ You buy what you need first.
What do we use to buy things? ~ money ~ leaves ~ rocks ~ We use money.
You trade your apple for a pear. What is that? ~ a trade ~ a race ~ a gift ~ That's a trade. ~ pear
Which one is a need? ~ food ~ a video game ~ a balloon ~ Food is a need.
You keep some money for later. What is that? ~ saving ~ spending ~ losing ~ That's saving.`);

// ==================== 2nd grade ====================
on(3, 'read');
step('poptwo', 'Pop the letter teams', 'RF.2.3b'); step('spell', 'Spell with teams', 'RF.2.3b'); step('dashtwo', 'Jump and spell', 'RF.2.3e');
step('g2_prefix', 'Word beginnings', 'RF.2.3d', `
Which word means not happy? ~ unhappy ~ rehappy ~ happyful ~ Un means not.
Which word means read again? ~ reread ~ unread ~ reader ~ Re means again.
Which word means not kind? ~ unkind ~ rekind ~ kindly ~ Un means not.
Which word means build again? ~ rebuild ~ unbuild ~ builder ~ Re means again.
Which word means not safe? ~ unsafe ~ resafe ~ safely ~ Un means not.
Which word means fill again? ~ refill ~ unfill ~ filler ~ Re means again.
What does unlock mean? ~ open a lock ~ lock again ~ a strong lock ~ Unlock means open a lock.`);
step('ladder3', 'Reading Ladder', 'RF.2.3');
on(3, 'story');
step('stories', 'Read a story', 'RL.2.1', STORIES);
step('g2_lesson', 'What does it teach', 'RL.2.2', [
  T('The Crow and the Jug', 'owl', 'A thirsty crow found a jug with a little water at the bottom. Her beak could not reach it. She dropped in pebbles, one by one. The water rose, and she drank.', 'What did the crow drop in the jug? ~ pebbles ~ feathers ~ seeds', 'What does the story teach? ~ think and keep trying ~ never drink water ~ birds are loud'),
  T('The Ant’s Summer', 'leaf', 'All summer, Ant carried food home. Cricket sang and laughed at her. When winter came, Cricket was hungry. Ant shared, and Cricket promised to plan ahead.', 'Why was Cricket hungry? ~ he saved no food ~ Ant stole it ~ he was sick', 'What does the story teach? ~ plan ahead ~ never sing ~ winter is fun'),
  T('One Stick', 'tree', 'Three brothers argued all day. Their father gave each one stick to snap. Easy! Then he tied three sticks together. Nobody could break them.', 'Which was hard to break? ~ the bundle ~ one stick ~ the string', 'What does the story teach? ~ we are stronger together ~ sticks are weak ~ fathers are tall'),
  T('The Boy Who Tricked', 'dog', 'A boy watching sheep yelled “Wolf!” just for fun. The town came running. He laughed. He did it again. Then a real wolf came, and nobody believed him.', 'Why did nobody come? ~ he had tricked them ~ they were deaf ~ it was night', 'What does the story teach? ~ tell the truth ~ wolves are nice ~ yell louder'),
  T('Lion and Mouse', 'lion', 'Lion caught Mouse but let her go. One day Lion was stuck in a net. Mouse chewed the ropes until he was free.', 'How did Mouse help? ~ chewed the ropes ~ called a wolf ~ hid', 'What does the story teach? ~ small friends can help ~ lions eat rope ~ nets are safe')]);
step('g2_facts', 'Find the facts', 'RI.2.1', [
  T('Fog in San Francisco', 'boat', 'Summer in San Francisco can be chilly. Warm air over land rises and pulls in cool, wet air from the ocean. That air makes fog, which often rolls in through the Golden Gate.', 'Where does the cool, wet air come from? ~ the ocean ~ the desert ~ a river', 'What does that air make? ~ fog ~ snow ~ sand'),
  T('Honeybees', 'bee', 'A honeybee visits many flowers in one trip. Pollen sticks to her fuzzy body. She carries it from flower to flower, and that helps plants make seeds. Back home, she dances to show other bees the way.', 'What sticks to a bee’s body? ~ pollen ~ honey ~ mud', 'Why does a bee dance? ~ to show the way ~ to get warm ~ to scare birds'),
  T('Sea Otters', 'fish', 'Sea otters have the thickest fur of any animal. They float on their backs to eat. Many otters use a rock as a tool to crack open shells.', 'What do otters use as a tool? ~ a rock ~ a stick ~ a net', 'What is special about their fur? ~ it is very thick ~ it is blue ~ it falls off'),
  T('Volcanoes', 'rock', 'Deep under the ground, some rock is so hot that it melts. When it pushes up through an opening, a volcano erupts. Cooled lava becomes hard, new rock.', 'What does lava become when it cools? ~ rock ~ water ~ ice', 'Why does the deep rock melt? ~ it is very hot ~ it is wet ~ it is old'),
  T('Cable Cars', 'train', 'San Francisco’s cable cars have no engine of their own. A strong cable moves under the street all day. The driver, called a grip, grabs the cable to go and lets go to stop.', 'What moves the cable car? ~ a cable ~ a horse ~ the wind', 'What does the grip do to stop? ~ lets go of the cable ~ jumps off ~ honks')]);
on(3, 'words');
step('past', 'Yesterday words', 'L.2.1d'); step('poppast', 'Pop yesterday', 'L.2.1d'); step('plural', 'More than one', 'L.2.1b'); step('pairs', 'Two words in one', 'L.2.4d'); step('sentences', 'Build a sentence', 'L.2.1f');
step('g2_short', 'Short forms', 'L.2.2c', `
Which one means do not? ~ don't ~ dont' ~ do'nt ~ Don't means do not.
Which one means I am? ~ I'm ~ Im' ~ I'am ~ I'm means I am.
Which one means can not? ~ can't ~ ca'nt ~ cant' ~ Can't means can not.
Which one means it is? ~ it's ~ its' ~ i'ts ~ It's means it is.
Which one means we will? ~ we'll ~ well ~ we'ill ~ We'll means we will.
Which one means she is? ~ she's ~ shes' ~ sh'es ~ She's means she is.
Which one means they are? ~ they're ~ there ~ their ~ They're means they are.`);
on(3, 'num');
step('g2_add', 'Add to 100', '2.NBT.5', () => { const a = R(14, 58), b = R(12, 98 - a > 40 ? 40 : 98 - a); return {ask: `${a} + ${b} = ___`, say: `What is ${a} plus ${b}?`, a: a + b, o: near(a + b, [10, -10, 1, -1]), why: `${a} plus ${b} is ${a + b}.`}; });
step('g2_sub', 'Take away to 100', '2.NBT.5', () => { const a = R(40, 98), b = R(12, a - 8); return {ask: `${a} − ${b} = ___`, say: `What is ${a} minus ${b}?`, a: a - b, o: near(a - b, [10, -10, 1, -1, 2]), why: `${a} minus ${b} is ${a - b}.`}; });
step('g2_hund', 'Hundreds', '2.NBT.1', () => { const h = R(1, 4), t = R(1, 9), o = R(1, 9), n = h * 100 + t * 10 + o, f = h * 100 + o * 10 + t; return {ask: 'What number is this?', say: 'Each big square is one hundred. What number is this?', html: blocks(h, t, o), a: n, o: [f !== n ? f : n + 1, n + 100], why: `${h} hundreds, ${t} tens and ${o} ones. ${n}.`}; });
step('g2_comp', 'Compare big numbers', '2.NBT.4', () => { const a = R(101, 989), b = one([a, a + R(1, 9), a - R(10, 90), R(101, 989)]), s = a > b ? '>' : a < b ? '<' : '='; return {ask: `${a} ___ ${b}`, say: 'Which sign goes in the middle?', a: s, o: ['>', '<', '='].filter(x => x !== s), why: a === b ? 'They are equal.' : `${a} is ${a > b ? 'greater' : 'less'} than ${b}.`}; });
step('g2_skip', 'Skip count', '2.NBT.2', () => { const by = one([5, 10, 100]), n = R(1, 5) * by + (by === 5 ? R(0, 12) * 5 : by === 10 ? R(0, 30) * 10 : 0), a = n + by * 3; return {ask: `${n}, ${n + by}, ${n + by * 2}, ___`, say: 'What comes next?', a, o: [a + 1, a + by], why: `You're counting by ${by === 100 ? 'hundreds' : by === 10 ? 'tens' : 'fives'}. ${a}.`}; });
step('g2_even', 'Odd or even', '2.OA.3', () => { const n = R(3, 20); return {ask: `Is ${n} odd or even?`, html: many('star', n), a: n % 2 ? 'odd' : 'even', o: [n % 2 ? 'even' : 'odd'], why: n % 2 ? `${n} is odd. One is left without a partner.` : `${n} is even. Everyone has a partner.`}; });
step('g2_word', 'Story problems', '2.OA.1', () => { const n = one(['Mia', 'Leo', 'Ana', 'Sam', 'Zoe', 'Omar']), t = one(['stickers', 'marbles', 'shells', 'cards']), a = R(21, 55), b = R(11, 30), up = R(0, 1); return up ? {ask: `${n} has ${a} ${t}. A friend gives ${b} more. How many now?`, a: a + b, o: near(a + b, [10, -10, 1]), why: `${a} plus ${b} is ${a + b}.`} : {ask: `${n} has ${a + b} ${t} and gives away ${b}. How many are left?`, a, o: near(a, [10, -10, 1]), why: `${a + b} minus ${b} is ${a}.`}; }, {still: 1});
on(3, 'shape');
step('g2_money', 'Count money', '2.MD.8', () => { let l, n; do { l = Array.from({length: R(3, 5)}, () => one(['quarter', 'dime', 'dime', 'nickel', 'penny'])); n = l.reduce((s, c) => s + COIN[c][0], 0); } while (n > 99); l.sort((a, b) => COIN[b][0] - COIN[a][0]); return {ask: 'How much money?', html: coins(l), a: `${n}¢`, o: near(n, [1, -1, 5, -5, 10], 1).map(x => `${x}¢`), why: `That's ${n} cents.`}; });
step('g2_time', 'Time to five minutes', '2.MD.7', () => { const h = R(1, 12), m = one([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]); return {ask: 'What time is it?', html: clock(h, m), a: at(h, m), o: [at(h, m > 30 ? m - 30 : m + 30), at(h % 12 + 1, m)], why: `It's ${at(h, m)}.`}; });
step('g2_ruler', 'Measure it', '2.MD.1', () => { const n = R(3, 10); return {ask: 'How many inches long is the arrow?', html: ruler(n), a: n, o: near(n, [1, -1, 2], 1), why: `It's ${n} inches long.`}; });
step('g2_third', 'Halves, thirds, fourths', '2.G.3', () => { const [n, w] = one([[2, 'one half'], [3, 'one third'], [4, 'one fourth']]); return {ask: 'How much is red?', html: part(n, 1), a: w, o: ['one half', 'one third', 'one fourth'].filter(x => x !== w), why: `There are ${n} equal parts. ${w[0].toUpperCase() + w.slice(1)} is red.`}; });
on(3, 'sci');
step('g2_matter', 'Solids and liquids', '2-PS1-1', `
Which one is a liquid? ~ milk ~ a brick ~ a spoon ~ Milk flows and takes the shape of its cup.
Which one is a solid? ~ a rock ~ juice ~ rain ~ A rock keeps its own shape. ~ rock
Ice gets warm. What does it become? ~ water ~ wood ~ sand ~ Ice melts into water. ~ ice
Which change can you undo? ~ melting ice ~ burning paper ~ baking a cake ~ You can freeze the water again. ~ ice
Which is best for a raincoat? ~ something waterproof ~ paper ~ a sponge ~ A raincoat has to keep water out. ~ raincoat
Which one would soak up a spill? ~ a towel ~ a plate ~ a window ~ A towel soaks up water.`);
step('g2_plants', 'How plants live', '2-LS2-1', `
What two things do most plants need? ~ sun and water ~ milk and bread ~ sand and salt ~ Most plants need sunlight and water. ~ sprout
A plant sits in a dark closet for weeks. What happens? ~ it gets weak ~ it blooms ~ it flies ~ Without light it gets weak. ~ leaf
How do bees help flowers? ~ they move pollen ~ they bring snow ~ they eat roots ~ Bees carry pollen from flower to flower. ~ bee
How can a sticky seed travel? ~ on an animal's fur ~ by phone ~ it walks ~ It sticks to fur and gets a ride. ~ seed
What helps a dandelion seed float away? ~ the wind ~ a rock ~ the dark ~ The wind carries it.
What part of a plant takes in water? ~ roots ~ petals ~ seeds ~ The roots take in water. ~ tree`);
step('g2_habitat', 'Habitats', '2-LS4-1', `
Which place is dry and gets little rain? ~ a desert ~ a pond ~ a rain forest ~ A desert is dry.
Where would you find a frog and lily pads? ~ a pond ~ a desert ~ a mountaintop ~ You'd find them at a pond.
Where do whales live? ~ the ocean ~ a forest ~ a desert ~ Whales live in the ocean.
Which place gets rain almost every day? ~ a rain forest ~ a desert ~ a parking lot ~ A rain forest is very wet.
Which plant stores water in its stem? ~ a cactus ~ a rose ~ grass ~ A cactus stores water for dry days.
Where do the most kinds of plants live? ~ a rain forest ~ a desert ~ an ice sheet ~ Rain forests have the most kinds.`);
step('g2_earth', 'Land and water', '2-ESS2-3', `
Which change to land is fast? ~ an earthquake ~ a river cutting rock ~ wind wearing a hill ~ An earthquake is fast.
Which change to land is slow? ~ water wearing away rock ~ a landslide ~ a volcano erupting ~ Water wears rock away slowly. ~ rock
Where is most of Earth's water? ~ the ocean ~ lakes ~ rivers ~ Most of it is in the ocean. ~ globe
Which water is salty? ~ the ocean ~ a river ~ rain ~ Ocean water is salty.
What do we call water frozen in huge, slow sheets? ~ a glacier ~ a puddle ~ a cloud ~ That's a glacier. ~ ice
What can slow wind from blowing soil away? ~ planting trees ~ digging it up ~ nothing ~ Roots hold the soil. ~ tree`);
on(3, 'people');
step('g2_family', 'Family history', 'HSS 2.1', `
Your mother's mother is your ___ ~ grandmother ~ aunt ~ cousin ~ She's your grandmother.
Your father's brother is your ___ ~ uncle ~ grandfather ~ cousin ~ He's your uncle.
How can you learn how your grandma lived as a girl? ~ ask her ~ ask a baby ~ guess ~ Ask her. That's how history gets passed down.
Which shows your family from long ago to now? ~ a family tree ~ a menu ~ a ruler ~ A family tree shows that. ~ tree
Which came first? ~ grandpa's childhood ~ your birthday ~ today ~ Grandpa was a child long before you.
What is an old family photo good for? ~ seeing the past ~ telling time ~ cooking ~ Photos show us the past.`);
step('g2_maps', 'Maps of the world', 'HSS 2.2', `
Which continent do we live on in California? ~ North America ~ Africa ~ Asia ~ California is in North America. ~ globe
How many continents do most maps show? ~ 7 ~ 3 ~ 50 ~ There are seven continents. ~ globe
Which ocean touches California? ~ the Pacific ~ the Atlantic ~ the Arctic ~ The Pacific Ocean. ~ boat
What tells you what the pictures on a map mean? ~ the map key ~ the title ~ the edge ~ The map key explains the symbols.
What does a compass rose show? ~ directions ~ the weather ~ the time ~ It shows north, south, east and west.
Which country is north of the United States? ~ Canada ~ Mexico ~ Brazil ~ Canada is to the north. ~ globe`);
step('g2_gov', 'Laws and leaders', 'HSS 2.3', `
What is a law? ~ a rule for everyone ~ a kind of game ~ a song ~ A law is a rule everyone follows.
Who leads a city? ~ a mayor ~ a coach ~ a pilot ~ A mayor leads a city.
Who leads our whole country? ~ the president ~ a mayor ~ a principal ~ The president leads the country. ~ flag
Who decides in court if a law was broken? ~ a judge or jury ~ a chef ~ a driver ~ A judge or a jury decides.
How do Americans choose leaders? ~ they vote ~ they race ~ they flip a coin ~ They vote.
What does a stop sign law do? ~ keeps people safe ~ makes cars faster ~ costs a dollar ~ It keeps people safe.`);
step('g2_makers', 'Makers and buyers', 'HSS 2.4', `
Who makes or grows things to sell? ~ a producer ~ a consumer ~ a visitor ~ A producer makes or grows things. ~ tractor
Who buys and uses things? ~ a consumer ~ a producer ~ a judge ~ A consumer buys things.
A farmer grows grapes and sells them. She is a ___ ~ producer ~ consumer ~ customer ~ She is a producer. ~ grapes
You buy grapes at the store. You are a ___ ~ consumer ~ producer ~ farmer ~ You are a consumer. ~ grapes
What does corn need before it gets to a store? ~ a farmer to grow it ~ a movie ~ a map ~ A farmer grows it first. ~ tractor
There is one toy left and ten people want it. What is that called? ~ scarce ~ free ~ extra ~ When there isn't enough, it's scarce.`);
step('g2_heroes', 'People who made a difference', 'HSS 2.5', `
Who gave the "I Have a Dream" speech? ~ Martin Luther King Jr. ~ George Washington ~ Neil Armstrong ~ Dr. King spoke for equal rights.
Who worked for fair treatment of farm workers? ~ Cesar Chavez ~ Ben Franklin ~ Sally Ride ~ Cesar Chavez, with Dolores Huerta and many others.
Who was the first American woman in space? ~ Sally Ride ~ Harriet Tubman ~ Betsy Ross ~ Sally Ride, in 1983.
Who led many people from slavery to freedom? ~ Harriet Tubman ~ Amelia Earhart ~ Sally Ride ~ Harriet Tubman, again and again.
Who was the first president of the United States? ~ George Washington ~ Abraham Lincoln ~ Martin Luther King Jr. ~ George Washington.
Whose work helped make milk safe to drink? ~ Louis Pasteur ~ Abraham Lincoln ~ Cesar Chavez ~ Louis Pasteur, a scientist.
Who would not give up her bus seat in Montgomery? ~ Rosa Parks ~ Betsy Ross ~ Sally Ride ~ Rosa Parks, in 1955.`);

// ==================== 3rd grade ====================
on(4, 'read');
step('g3_suffix', 'Word endings', 'RF.3.3a', `
Which word means without fear? ~ fearless ~ fearful ~ refear ~ Less means without.
Which word means full of care? ~ careful ~ careless ~ uncare ~ Ful means full of.
Which word means able to be washed? ~ washable ~ washless ~ rewash ~ Able means can be.
Which word means one who teaches? ~ teacher ~ teachable ~ reteach ~ Er can mean a person who does it.
Which word means to not agree? ~ disagree ~ agreeable ~ reagree ~ Dis means not.
Which word means heat before? ~ preheat ~ reheat ~ heater ~ Pre means before.
Which word means spell wrong? ~ misspell ~ respell ~ speller ~ Mis means wrongly.`);
step('g3_long', 'Break up long words', 'RF.3.3c', `
How many syllables are in fantastic? ~ 3 ~ 2 ~ 4 ~ Fan, tas, tic. Three.
How many syllables are in watermelon? ~ 4 ~ 3 ~ 5 ~ Wa, ter, mel, on. Four. ~ watermelon
How many syllables are in rainbow? ~ 2 ~ 1 ~ 3 ~ Rain, bow. Two. ~ rainbow
How many syllables are in information? ~ 4 ~ 3 ~ 5 ~ In, for, ma, tion. Four.
How many syllables are in umbrella? ~ 3 ~ 2 ~ 4 ~ Um, brel, la. Three. ~ umbrella
How many syllables are in through? ~ 1 ~ 2 ~ 3 ~ Through. Just one.
How many syllables are in caterpillar? ~ 4 ~ 3 ~ 2 ~ Cat, er, pil, lar. Four. ~ caterpillar`);
step('g3_odd', 'Tricky spellings', 'RF.3.3d', `
Find the word though. ~ though ~ through ~ thought ~ Though.
Find the word enough. ~ enough ~ although ~ rough ~ Enough.
Find the word island. ~ island ~ Iceland ~ inland ~ Island. The S is silent.
Find the word quite. ~ quite ~ quiet ~ quit ~ Quite.
Find the word listen. ~ listen ~ lesson ~ listed ~ Listen. The T is silent.
Find the word weigh. ~ weigh ~ weight ~ weird ~ Weigh.
Find the word breathe. ~ breathe ~ breath ~ breadth ~ Breathe.`, {hush: 1});
step('ladder4', 'Reading Ladder', 'RF.3.3');
on(4, 'story');
step('g3_story', 'Why characters act', 'RL.3.3', [
  T('The Last Slice', 'cake', 'Nadia had waited all day for the last slice of cake. When she opened the fridge, her brother Sol sat nearby, chin in his hands. He had struck out three times at his game. Nadia looked at the plate for a long moment. Then she got two forks.', 'Why was Sol sad? ~ his game went badly ~ he hated cake ~ he was sick', 'What do the two forks show? ~ Nadia will share ~ one fork broke ~ Sol left'),
  T('The Bridge', 'tree', 'Everyone crossed the rope bridge but Wen. It swayed over the creek. “I’ll go when it stops moving,” he said. It never stopped. At last he fixed his eyes on the far side and took one step, then another. His knees shook the whole way, and he grinned the whole way back.', 'How did Wen feel at first? ~ scared ~ bored ~ angry', 'What did he learn? ~ he could be brave ~ bridges are easy ~ creeks are deep'),
  T('A Quiet Trade', 'umbrella', 'Every rainy morning, Mr. Okoro swept leaves from the drain in front of Priya’s shop. He never said why. One winter his heater broke. The next day, a new one sat by his door with a note: “For the leaves.”', 'Who left the heater? ~ Priya ~ Mr. Okoro ~ a stranger', 'Why was it left? ~ to thank him ~ by mistake ~ to sell it'),
  T('The Map Maker', 'star', 'Ines drew a map of her street for a contest. She added every tree, every crack, even the spot where the ice cream truck stops. The judge frowned. “Too much detail.” Ines thought about it. She kept the truck and erased the cracks. Her map won second place, and the neighbors asked for copies.', 'What did Ines do after the judge frowned? ~ changed her map ~ quit ~ argued', 'Who liked the finished map? ~ the neighbors ~ nobody ~ the truck driver'),
  T('Night Watch', 'moon', 'Tomas promised to watch the sick calf until midnight. His eyes grew heavy at ten. He splashed his face. At eleven he sang every song he knew. When Grandpa came at midnight, the calf was standing, and Tomas was still singing, quietly.', 'Why did Tomas splash his face? ~ to stay awake ~ to play ~ to cool the calf', 'Which word fits Tomas? ~ dependable ~ lazy ~ sneaky')]);
step('g3_facts', 'Cause and effect', 'RI.3.3', [
  T('The Golden Gate Bridge', 'car', 'Before 1937, people crossed the Golden Gate by ferry. Builders faced strong wind, cold water and thick fog. They hung a huge net under the bridge, and it saved the lives of nineteen workers. The bridge opened in May 1937.', 'How did people cross before the bridge? ~ by ferry ~ by train ~ by plane', 'Why did builders hang a net? ~ to catch falling workers ~ to catch fish ~ to block wind'),
  T('Redwoods', 'tree', 'Coast redwoods are the tallest trees on Earth. Fog helps them live through dry summers. Water drips from the needles to the ground, where the roots drink it. Their thick bark helps protect them from fire.', 'How does fog help redwoods? ~ it gives them water ~ it feeds the birds ~ it warms them', 'What protects them from fire? ~ thick bark ~ fog horns ~ thin leaves'),
  T('The Gold Rush', 'rock', 'In 1848, gold was found at a mill in California. News spread. By 1849, thousands of people were rushing west. San Francisco grew from a small town into a busy city in just a few years. Most miners never got rich, but many shopkeepers did well.', 'What caused people to rush west? ~ gold was found ~ a big storm ~ a new school', 'What happened to San Francisco? ~ it grew fast ~ it got smaller ~ nothing'),
  T('Whales on the Move', 'octopus', 'Each year, gray whales swim from cold Arctic water to warm lagoons in Mexico, and back again. They feed in the north and have their babies in the south. A round trip is about 10,000 miles or more.', 'Why do they go south? ~ to have babies ~ to find ice ~ to hide', 'Where do they mostly feed? ~ in the north ~ in the south ~ on land'),
  T('Earthquakes', 'house', 'Earth’s outer shell is broken into giant pieces called plates. They move slowly, about as fast as fingernails grow. When rock at a plate edge slips suddenly, the ground shakes. That is an earthquake.', 'What causes the shaking? ~ rock slips suddenly ~ loud thunder ~ heavy cars', 'How fast do plates usually move? ~ very slowly ~ like a train ~ like the wind')]);
step('g3_figure', 'Sayings', 'L.3.5a', `
"It's raining cats and dogs" means ___ ~ it's raining hard ~ pets are falling ~ it's sunny ~ It just means it's raining hard. ~ rain
"Break a leg" before a show means ___ ~ good luck ~ get hurt ~ run away ~ It means good luck.
"She has a heart of gold" means ___ ~ she's very kind ~ she's rich ~ she's sick ~ It means she's very kind.
"I'm all ears" means ___ ~ I'm listening ~ I have big ears ~ I'm asleep ~ It means I'm listening.
"That test was a piece of cake" means ___ ~ it was easy ~ it was sweet ~ it was long ~ It means it was easy. ~ cake
"Hold your horses" means ___ ~ wait ~ go riding ~ run fast ~ It means wait.
"He let the cat out of the bag" means ___ ~ he told a secret ~ he lost a pet ~ he went shopping ~ It means he told a secret. ~ cat`);
on(4, 'words');
step('g3_parts', 'Parts of speech', 'L.3.1a', `
The dog ran quickly. Which word tells how? ~ quickly ~ dog ~ ran ~ Quickly is an adverb. ~ dog
The tiny mouse hid. Which word describes the mouse? ~ tiny ~ hid ~ the ~ Tiny is an adjective. ~ mouse
Maria painted a fence. Which word is the verb? ~ painted ~ fence ~ Maria ~ Painted is the action.
Give the book to her. Which word is a pronoun? ~ her ~ book ~ give ~ Her stands for a person. ~ book
The happy baby laughed. Which word is a noun? ~ baby ~ happy ~ laughed ~ Baby names a person.
We walked slowly home. Which word is an adverb? ~ slowly ~ we ~ walked ~ Slowly tells how we walked.
Honesty matters. Which word names an idea? ~ honesty ~ matters ~ both ~ Honesty is a noun for an idea.`);
step('g3_er', 'Good, better, best', 'L.3.1g', `
A bear is ___ than a dog. ~ bigger ~ biggest ~ more big ~ Compare two with bigger. ~ bear
This is the ___ day of the year. ~ hottest ~ hotter ~ most hot ~ Compare many with hottest. ~ sun
My soup is good, but yours is ___. ~ better ~ gooder ~ best ~ Good, better, best.
Of all three, this kite flies the ___. ~ highest ~ higher ~ more high ~ Compare three or more with highest. ~ kite
This puzzle is ___ than that one. ~ more difficult ~ difficulter ~ most difficult ~ Long words use more.
That was the ___ storm ever. ~ worst ~ baddest ~ worse ~ Bad, worse, worst. ~ rain
She runs ___ than I do. ~ faster ~ fastest ~ more fast ~ Compare two with faster.`);
step('g3_join', 'Joining words', 'L.3.1h', `
I wore a coat ___ it was cold. ~ because ~ but ~ or ~ Because tells why. ~ raincoat
I like soup, ___ I don't like onions. ~ but ~ because ~ so ~ But shows a change.
It was late, ___ we went home. ~ so ~ or ~ but ~ So tells what happened next. ~ moon
Do you want milk ___ juice? ~ or ~ so ~ because ~ Or gives a choice.
___ it rains, we will stay inside. ~ If ~ But ~ Or ~ If tells when it depends on something. ~ rain
We played ___ the sun went down. ~ until ~ or ~ but ~ Until tells how long. ~ sun`);
step('g3_own', 'Who owns it', 'L.3.2d', `
The tail of the cat is the ___ tail. ~ cat's ~ cats ~ cats's ~ One cat. Apostrophe, then S. ~ cat
The toys of two dogs are the ___ toys. ~ dogs' ~ dog's ~ dogs ~ More than one dog. S, then the apostrophe. ~ dog
The hat of Lena is ___ hat. ~ Lena's ~ Lenas ~ Lenas' ~ One Lena. Apostrophe, then S. ~ hat
The nests of many birds are the ___ nests. ~ birds' ~ bird's ~ birds ~ Many birds. S, then the apostrophe. ~ nest
The toys of the children are the ___ toys. ~ children's ~ childrens' ~ childrens ~ Children is already more than one. Add apostrophe S.
The roof of the house is the ___ roof. ~ house's ~ houses ~ houses' ~ One house. Apostrophe, then S. ~ house`);
on(4, 'num');
step('g3_times', 'Multiply', '3.OA.7', () => { const a = R(2, 9), b = R(2, 9); return {ask: `${a} × ${b} = ___`, say: `What is ${a} times ${b}?`, a: a * b, o: near(a * b, [a, -a, b, -b, 1], 1), why: `${a} times ${b} is ${a * b}.`}; });
step('g3_divide', 'Divide', '3.OA.7', () => { const a = R(2, 9), b = R(2, 9); return {ask: `${a * b} ÷ ${a} = ___`, say: `What is ${a * b} divided by ${a}?`, a: b, o: near(b, [1, -1, 2, -2], 1), why: `${a * b} divided by ${a} is ${b}, because ${a} times ${b} is ${a * b}.`}; });
step('g3_two', 'Two-step problems', '3.OA.8', () => { const n = one(['Kai', 'Rosa', 'Eli', 'Noor']), a = R(3, 8), b = R(3, 9), c = R(2, 9); return {ask: `${n} buys ${a} packs of ${b} cards and gives away ${c}. How many cards are left?`, a: a * b - c, o: near(a * b - c, [c, 1, -1, b], 1).map(x => x), why: `${a} times ${b} is ${a * b}. Take away ${c}, and it's ${a * b - c}.`}; }, {still: 1});
step('g3_round', 'Rounding', '3.NBT.1', () => { const h = R(0, 1); let n; do n = R(112, 989); while (n % (h ? 100 : 10) === 0); const u = h ? 100 : 10, a = Math.round(n / u) * u, lo = Math.floor(n / u) * u, other = a === lo ? lo + u : lo; return {ask: `Round ${n} to the nearest ${h ? 'hundred' : 'ten'}.`, a, o: [other, h ? a + 200 : a + 20], why: `${n} is closest to ${a}.`}; });
step('g3_big', 'Add and subtract to 1,000', '3.NBT.2', () => { const up = R(0, 1), a = R(215, 640), b = R(118, up ? 340 : a - 80), v = up ? a + b : a - b; return {ask: `${a} ${up ? '+' : '−'} ${b} = ___`, say: `What is ${a} ${up ? 'plus' : 'minus'} ${b}?`, a: v, o: near(v, [10, -10, 100, 1], 1), why: `It's ${v}.`}; });
step('g3_frac', 'Fractions', '3.NF.1', () => { const n = one([3, 4, 6, 8]), k = R(1, n - 1); return {ask: 'What fraction is red?', html: part(n, k), a: `${k}/${n}`, o: [`${k}/${n + 1}`, k === n - k ? `${k + 1}/${n}` : `${n - k}/${n}`], why: `${k} out of ${n} equal parts.`}; });
step('g3_fcomp', 'Compare fractions', '3.NF.3d', () => { const same = R(0, 1), ds = [2, 3, 4, 6, 8]; if (same) { const d = one([4, 6, 8]), [x, y, z] = shuffle([...Array(d - 1).keys()].map(i => i + 1)).slice(0, 3).sort((a, b) => a - b); return {ask: 'Which fraction is the greatest?', a: `${z}/${d}`, o: [`${x}/${d}`, `${y}/${d}`], why: 'The parts are the same size, so more parts is greater.'}; } const [x, y, z] = shuffle(ds).slice(0, 3).sort((a, b) => a - b); return {ask: 'Which fraction is the greatest?', a: `1/${x}`, o: [`1/${y}`, `1/${z}`], why: 'Fewer parts means each part is bigger.'}; });
on(4, 'shape');
step('g3_elapse', 'How much time', '3.MD.1', () => { const h = R(1, 9), m = R(0, 5) * 5, d = one([15, 20, 25, 30, 35, 40, 45]), e = h * 60 + m + d; return {ask: `It starts at ${at(h, m)} and ends at ${at(Math.floor(e / 60), e % 60)}. How many minutes?`, a: d, o: near(d, [5, -5, 10, -10], 5), why: `It takes ${d} minutes.`}; }, {still: 1});
step('g3_area', 'Area', '3.MD.7', () => { const w = R(3, 9), h = R(2, 5); return {ask: 'What is the area in squares?', say: 'What is the area? Count the squares, or multiply.', html: grid(w, h), a: w * h, o: near(w * h, [w, -w, 2 * (w + h) - w * h, 1], 1), why: `${h} rows of ${w} is ${w * h}.`}; });
step('g3_perim', 'Perimeter', '3.MD.8', () => { const w = R(4, 11), h = R(3, 6), p = 2 * (w + h); return {ask: 'What is the perimeter?', say: 'What is the perimeter? Add all four sides.', html: box_(w, h, 'ft'), a: `${p} ft`, o: near(p, [w * h - p, 2, -2, -(w + h)], 1).map(x => `${x} ft`), why: `Add all four sides. ${p} feet.`}; });
step('g3_graph', 'Graphs that skip count', '3.MD.3', () => { const by = one([5, 10]), ps = shuffle(['apple', 'pear', 'grapes', 'watermelon']).slice(0, 3), v = shuffle([1, 2, 3, 4, 5]).slice(0, 3).map(x => x * by), rows = ps.map((p, i) => [p, v[i]]), [hi, , lo] = [...rows].sort((a, b) => b[1] - a[1]), nm = p => p === 'grapes' ? p : p + 's'; return {ask: `How many more ${nm(hi[0])} than ${nm(lo[0])}?`, html: graph(rows, by), a: hi[1] - lo[1], o: near(hi[1] - lo[1], [by, -by, 1], 0), why: `${hi[1]} minus ${lo[1]} is ${hi[1] - lo[1]}.`}; });
step('g3_quad', 'Four-sided shapes', '3.G.1', `
Which shape is a quadrilateral? ~ square ~ triangle ~ hexagon ~ A quadrilateral has four sides. ~ square
What do all quadrilaterals have? ~ four sides ~ equal sides ~ no corners ~ Quadrilaterals have four sides.
A square is also a ___ ~ rectangle ~ triangle ~ circle ~ A square is a special rectangle. ~ square
Which shape always has four equal sides? ~ a rhombus ~ a rectangle ~ a triangle ~ A rhombus has four equal sides.
Which shape is not a quadrilateral? ~ pentagon ~ rectangle ~ rhombus ~ A pentagon has five sides.
What kind of corners does a rectangle have? ~ square corners ~ round corners ~ no corners ~ A rectangle has four square corners. ~ rectangle`);
on(4, 'sci');
step('g3_force', 'Forces and magnets', '3-PS2-1', `
Two teams pull a rope equally hard. What happens? ~ it stays still ~ it flies up ~ it melts ~ The forces are balanced.
What will a magnet pull? ~ an iron nail ~ a wood block ~ a paper cup ~ Magnets pull iron.
Two north poles of magnets meet. What happens? ~ they push apart ~ they stick ~ nothing ~ Poles that are the same push apart.
You push a box harder. What happens? ~ it speeds up more ~ it slows down ~ it shrinks ~ A bigger force changes its motion more. ~ box
What slows a ball rolling on grass? ~ friction ~ light ~ sound ~ Friction slows it down. ~ ball
What pulls a dropped ball down? ~ gravity ~ wind ~ magnets ~ Gravity pulls it down. ~ ball`);
step('g3_cycle', 'Life cycles', '3-LS1-1', `
What comes right after an egg in a butterfly's life? ~ caterpillar ~ butterfly ~ chrysalis ~ Egg, caterpillar, chrysalis, butterfly. ~ caterpillar
What comes right before the butterfly? ~ chrysalis ~ egg ~ caterpillar ~ The chrysalis comes right before. ~ butterfly
What is a young frog called? ~ a tadpole ~ a kitten ~ a cub ~ A young frog is a tadpole.
What do all life cycles have? ~ birth and death ~ wings ~ flowers ~ All living things are born, grow and die.
What part of a plant makes seeds? ~ the flower ~ the root ~ the bark ~ Flowers make seeds. ~ sunflower
What comes right after a seed in a plant's life? ~ a sprout ~ a flower ~ a fruit ~ The seed sprouts. ~ seed`);
step('g3_traits', 'Traits', '3-LS3-1', `
Which trait comes from your parents? ~ eye color ~ knowing songs ~ a haircut ~ Eye color is passed down.
Which one is learned, not passed down? ~ riding a bike ~ eye color ~ dimples ~ You learn to ride a bike.
Two brown puppies have the same parents. Will they be exactly alike? ~ no ~ yes ~ always ~ They share traits but differ, too. ~ dog
A plant got little water and stayed small. What caused that? ~ its surroundings ~ its parents ~ its name ~ Where it lives can change it, too. ~ sprout
Which is a trait of a zebra? ~ stripes ~ a saddle ~ a name tag ~ Stripes are a trait. ~ zebra
A dog learns to sit. Will her puppies be born knowing it? ~ no ~ yes ~ sometimes ~ Learned tricks are not passed down. ~ dog`);
step('g3_adapt', 'Living in a place', '3-LS4-3', `
Why does thick fur help a polar bear? ~ it keeps heat in ~ it helps it fly ~ it scares fish ~ Thick fur keeps it warm. ~ bear
A brown moth sits on brown bark. How does that help? ~ it's hard to see ~ it's warmer ~ it's louder ~ It blends in. That's camouflage. ~ tree
What do fossils tell us? ~ what lived long ago ~ tomorrow's weather ~ the time ~ Fossils show life from long ago. ~ rock
You find a fish fossil in a dry desert. What was there long ago? ~ water ~ a city ~ snow ~ It was once under water. ~ fish
A pond dries up. What must the frogs do? ~ move or die ~ grow fur ~ nothing ~ When a place changes, animals must move, change or die.
Why do some fish swim in groups? ~ to stay safer ~ to get dry ~ to sleep ~ A group can be safer. ~ fish`);
step('g3_climate', 'Weather and climate', '3-ESS2-2', `
What is climate? ~ weather over many years ~ today's rain ~ a big storm ~ Climate is the usual weather over many years.
Which tool measures temperature? ~ a thermometer ~ a ruler ~ a scale ~ A thermometer measures temperature.
Which place has a cold climate all year? ~ Antarctica ~ Hawaii ~ Florida ~ Antarctica is cold all year. ~ ice
What protects a house from lightning? ~ a lightning rod ~ a doormat ~ a window ~ A lightning rod carries it to the ground. ~ house
What does a rain gauge measure? ~ how much rain fell ~ the wind ~ the heat ~ It measures rainfall. ~ rain
Which months are winter in California? ~ December to February ~ June to August ~ March to May ~ Winter is December to February.`);
on(4, 'people');
step('g3_land', 'Land around us', 'HSS 3.1', `
What do we call low land between mountains? ~ a valley ~ an island ~ a beach ~ That's a valley.
What is land with water all around it? ~ an island ~ a valley ~ a desert ~ That's an island.
What is a bay? ~ water partly circled by land ~ a tall hill ~ dry land ~ Like San Francisco Bay. ~ boat
Which one did nature make? ~ a mountain ~ a dam ~ a bridge ~ Nature made the mountain.
Which one did people make? ~ a bridge ~ a river ~ a hill ~ People built the bridge.
What does a map scale help you find? ~ distance ~ weather ~ names ~ It tells how far apart things are.`);
step('g3_first', 'First peoples', 'HSS 3.2', `
Whose homeland is much of the San Francisco Bay Area? ~ the Ohlone ~ the Vikings ~ the Romans ~ The Ohlone have lived here for thousands of years.
What did many Bay Area peoples weave boats from? ~ tule reeds ~ steel ~ plastic ~ They tied bundles of tule reeds. ~ boat
Which food did many California peoples grind into flour? ~ acorns ~ pizza ~ candy ~ They ground acorns. ~ tree
Do Ohlone people live here today? ~ yes ~ no, never ~ only in books ~ Yes. They keep their languages and traditions alive.
What are Pomo weavers famous for? ~ baskets ~ rockets ~ trains ~ Pomo baskets are famous around the world.
Why did coastal peoples eat many shellfish? ~ they lived by the water ~ they lived in a desert ~ stores sold them ~ People used what the land and water gave them.`);
step('g3_local', 'Our city long ago', 'HSS 3.3', `
What was San Francisco called before 1847? ~ Yerba Buena ~ Los Angeles ~ New York ~ It was called Yerba Buena.
What brought thousands of people to California in 1849? ~ gold ~ oil ~ movies ~ They came for gold.
What happened in San Francisco in April 1906? ~ a great earthquake ~ a snowstorm ~ a world's fair ~ A great earthquake, and then fires.
Which country ruled California right before the United States? ~ Mexico ~ Canada ~ France ~ California was part of Mexico.
Which old thing helps us learn about a town's past? ~ a photo ~ a new phone ~ a cloud ~ Old photos show us the past.
Why was the Ferry Building so busy long ago? ~ boats brought people ~ it was a zoo ~ it sold gold ~ Before the bridges, people came by ferry. ~ boat`);
step('g3_gov', 'Our government', 'HSS 3.4', `
What is the highest law of our country? ~ the Constitution ~ a school rule ~ a map ~ The Constitution is the highest law.
Which branch makes the laws? ~ legislative ~ judicial ~ executive ~ The legislative branch, called Congress.
Which branch does the president lead? ~ executive ~ legislative ~ judicial ~ The executive branch carries out the laws.
Which branch decides what laws mean? ~ judicial ~ executive ~ legislative ~ The judicial branch. Those are the courts.
What is one duty of a good citizen? ~ obeying laws ~ being famous ~ being rich ~ Good citizens obey laws and take part.
What is California's capital? ~ Sacramento ~ San Francisco ~ San Diego ~ Sacramento is the capital.`);
step('g3_econ', 'Choices and costs', 'HSS 3.5', `
Fish from the bay are an example of ___ resources. ~ natural ~ human ~ capital ~ They come from nature. ~ fish
A baker's oven is an example of ___ resources. ~ capital ~ natural ~ human ~ Tools and machines are capital. ~ cake
A nurse's work is an example of ___ resources. ~ human ~ natural ~ capital ~ People's work is a human resource. ~ ambulance
You choose a book over a toy. What did it cost you? ~ the toy ~ the book ~ nothing ~ What you give up is part of the cost. ~ book
Goods made in another country and brought here are ___ ~ imported ~ local ~ lost ~ They are imported. ~ boat
You earn 10 dollars and save 4. How much can you spend? ~ 6 dollars ~ 4 dollars ~ 14 dollars ~ Ten minus four is six.`);

// Made-up questions come from fixed sets, so every one has its own recording. Each set number always gives the same question
const SETS = 16; { const seeded = (n, f) => { const real = Math.random; let a = n * 2654435761 >>> 0; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { return f(); } finally { Math.random = real; } };
  STEPS.forEach((s, i) => { if (!s.gen) return; const make = s.gen; s.set = n => seeded(i * 1000 + n + 1, make); s.gen = () => s.set(Math.floor(Math.random() * SETS)); }); }
