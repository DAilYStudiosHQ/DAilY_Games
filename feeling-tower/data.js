// Who lives here, what each size of feeling is called, what they get up to, and everything the guide says.
const LIVES = [
  {id: 'bibi', name: 'Bibi', feel: 'happy', hue: '#f2a51f', love: 'music', eye: '#6a3a12'},
  {id: 'dew', name: 'Dew', feel: 'sad', hue: '#3a6fc0', love: 'hug', eye: '#1c3566', hard: 1},
  {id: 'rumbo', name: 'Rumbo', feel: 'mad', hue: '#c93a20', love: 'breathe', eye: '#5a160a', hard: 1},
  {id: 'wibble', name: 'Wibble', feel: 'scared', hue: '#7d5fc4', love: 'blanket', eye: '#38246b', hard: 1},
  {id: 'bazoo', name: 'Bazoo', feel: 'silly', hue: '#3f9a2c', love: 'ball', eye: '#1f4a14'},
  {id: 'fenny', name: 'Fenny', feel: 'shy', hue: '#cf5f88', love: 'snack', eye: '#6b2440'},
  {id: 'nodd', name: 'Nodd', feel: 'sleepy', hue: '#444ca8', love: 'blanket', eye: '#20255e'},
  {id: 'tadaa', name: 'Tadaa', feel: 'proud', hue: '#0f857b', love: 'music', eye: '#0b3f3b'}];
// 0 is calm. 1 to 5 is how big it is. Every step has a word of its own, and the third one is the word everybody knows
const STEPS = {
  happy: ['content', 'glad', 'happy', 'joyful', 'overjoyed'],
  sad: ['blue', 'gloomy', 'sad', 'tearful', 'heartbroken'],
  mad: ['frustrated', 'grouchy', 'mad', 'furious', 'exploding mad'],
  scared: ['uneasy', 'nervous', 'scared', 'frightened', 'terrified'],
  silly: ['giggly', 'goofy', 'silly', 'wild', 'totally bonkers'],
  shy: ['quiet', 'bashful', 'shy', 'timid', 'frozen'],
  sleepy: ['wide awake', 'drowsy', 'sleepy', 'exhausted', 'fast asleep'],
  proud: ['pleased', 'confident', 'proud', 'triumphant', 'on top of the world'],
  lonely: ['apart', 'left out', 'lonely', 'all alone', 'forgotten'],
  frustrated: ['stuck', 'bothered', 'frustrated', 'fed up', 'ready to scream'],
  excited: ['eager', 'bouncy', 'excited', 'thrilled', 'bursting'],
  disappointed: ['let down', 'bummed out', 'disappointed', 'discouraged', 'crushed'],
  jealous: ['wishing', 'envious', 'jealous', 'resentful', 'green with envy'],
  worried: ['unsure', 'fidgety', 'worried', 'anxious', 'panicking'],
  surprised: ['curious', 'startled', 'surprised', 'amazed', 'shocked'],
  bored: ['restless', 'blah', 'bored', 'tired of waiting', 'bored stiff']};
const SIZE = (f, n) => n ? STEPS[f][n - 1] : 'calm';
const SAYS = (f, n) => n ? SIZE(f, n).replace(/^./, c => c.toUpperCase()) + (n === 5 ? '!' : '.') : 'Calm.';
// Things they do on their own, by size. The moves themselves are in life.js
const DOES = {
  bibi: [['rest', 'look'], ['sway', 'water'], ['game', 'balloon'], ['toss', 'dance'], ['bounce', 'dance'], ['ballflip', 'party']],
  dew: [['rest', 'look'], ['window', 'sitlow'], ['teddy', 'sitlow'], ['teddycry', 'trudge'], ['sob', 'trudge'], ['flood', 'flood']],
  rumbo: [['rest', 'look'], ['tapfoot', 'look'], ['pace', 'tapfoot'], ['stomp', 'paper'], ['drum', 'stomp'], ['blow', 'drumwild']],
  wibble: [['rest', 'look'], ['peep', 'look'], ['tiptoe', 'peep'], ['shiver', 'tiptoe'], ['underblanket', 'torch'], ['dash', 'torchwild']],
  bazoo: [['rest', 'look'], ['wobble', 'sway'], ['juggle', 'wobble'], ['cartwheel', 'juggle'], ['ceiling', 'cartwheel'], ['walls', 'ceilingwild']],
  fenny: [['rest', 'look'], ['smallwave', 'look'], ['read', 'smallwave'], ['readhide', 'turnaway'], ['inbox', 'turnaway'], ['inboxdeep', 'inboxdeep']],
  nodd: [['rest', 'look'], ['yawn', 'cocoa'], ['cocoa', 'nodoff'], ['nodoff', 'yawn'], ['bed', 'bed'], ['beddeep', 'beddeep']],
  tadaa: [['rest', 'look'], ['tall', 'sway'], ['bow', 'tall'], ['strut', 'bow'], ['trophy', 'strut'], ['star', 'star']]};
const HELP = [['hug', 'Hug'], ['snack', 'Snack'], ['breathe', 'Breathe'], ['music', 'Music'], ['blanket', 'Blanket'], ['ball', 'Ball']];
// Short stories. More than one answer is right, because people feel different things
const TALES = [
  ['Your ice cream fell on the ground.', ['sad', 'mad']], ['It is your birthday party today.', ['happy', 'silly', 'shy', 'proud']], ['Somebody knocked down your blocks.', ['mad', 'sad']],
  ['You hear a loud boom of thunder.', ['scared']], ['You stayed up very, very late.', ['sleepy']], ['You learned to ride a bike.', ['proud', 'happy']],
  ['You meet a big group of new people.', ['shy', 'scared', 'happy']], ['You put your pants on your head.', ['silly', 'happy']], ['Your best friend moved far away.', ['sad', 'mad']],
  ['Somebody cut in front of you in line.', ['mad', 'sad']], ['You finished a very hard puzzle.', ['proud', 'happy']], ['It is dark, and you can’t find the light.', ['scared']],
  ['Everybody turns to look at you.', ['shy', 'proud', 'scared']], ['Grandma is coming to visit.', ['happy', 'shy', 'silly']]];
const LINE = {
  hello: 'Eight little rooms. Tap somebody, and watch the feeling grow.', bigger: 'Bigger. Tap a room to make the feeling bigger.', softer: 'Softer. Tap a room to help the feeling get smaller.', visit: 'Visit. Tap a room to go inside.', all: 'Everybody!',
  okay: 'Every feeling is okay. Big feelings get smaller again.', in: 'Breathe in.', out: 'And breathe out.', nice: 'That helped.', love: 'Oh, that is just the right thing.', gift: 'Look! Something new for the room.',
  biggest: 'Who has the biggest feeling?', smallest: 'Who has the smallest feeling?', copy: 'Watch. Then tap them in the same order.', might: 'Who might feel like that?', toobig: 'Oh, that is too big. Let’s start small again.', order: 'Look closely. Which one is it?',
  y1: 'Yes!', y2: 'You got it.', y3: 'That is right.', y4: 'You looked so closely.', n1: 'Not that one. Look at their faces.', n2: 'Good try. Look again.', pass: 'Three in a row! On to the next game.', done: 'You know a lot about feelings.', over: 'Nice playing. Everybody is happy you came.'};
const ALL_LINES = () => { const o = {...LINE}; LIVES.forEach(l => { for (let n = 1; n < 6; n++) o[`${l.feel}${n}`] = SAYS(l.feel, n); o['who-' + l.feel] = `Who is ${l.feel}?`; o['name-' + l.id] = `This is ${l.name}.`; o['might-' + l.feel] = `Yes. Somebody could feel ${l.feel}.`; for (const n of [2, 3, 4]) o[`make-${l.id}-${n}`] = `Make ${l.name} ${SIZE(l.feel, n)}.`; }); o.calm = 'Calm.'; TALES.forEach((t, i) => o['tale-' + i] = t[0]); return o; };
