// What a Roamling can bring home: name, what it says about it, and the picture (drawn for these games)
const FINDS = {
 "starfish": {
  "name": "Starfish",
  "says": "It waved at me. I waved back five times.",
  "art": "<path d=\"M60 6c8 0 10 24 16 30s34 2 36 10-20 18-22 26 10 32 3 37-24-14-33-14-26 19-33 14 5-29 3-37S6 54 8 46s30-4 36-10S52 6 60 6z\" fill=\"#ff8a5c\"/><path d=\"M60 6c8 0 10 24 16 30s34 2 36 10-20 18-22 26 10 32 3 37-24-14-33-14z\" fill=\"#e86a3f\"/><circle cx=\"60\" cy=\"24\" r=\"4\" fill=\"#ffd9c4\"/><circle cx=\"30\" cy=\"48\" r=\"4\" fill=\"#ffd9c4\"/><circle cx=\"90\" cy=\"48\" r=\"4\" fill=\"#ffd9c4\"/><circle cx=\"40\" cy=\"94\" r=\"4\" fill=\"#ffd9c4\"/><circle cx=\"80\" cy=\"94\" r=\"4\" fill=\"#ffd9c4\"/><circle cx=\"50\" cy=\"58\" r=\"5\" fill=\"#3b2a3f\"/><circle cx=\"48.5\" cy=\"56.25\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"70\" cy=\"58\" r=\"5\" fill=\"#3b2a3f\"/><circle cx=\"68.5\" cy=\"56.25\" r=\"1.6\" fill=\"#fff\"/><path d=\"M52 70q8 8 16 0\" fill=\"none\" stroke=\"#3b2a3f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>"
 },
 "leaf": {
  "name": "Leaf",
  "says": "The tree let go of it, so I caught it.",
  "art": "<path d=\"M100 14C50 12 14 34 16 78c0 10 6 18 12 22C76 104 106 70 100 14z\" fill=\"#5fae57\"/><path d=\"M100 14c6 56-24 90-72 86C64 82 84 52 100 14z\" fill=\"#438f41\"/><path d=\"M94 22C66 46 40 74 14 112\" stroke=\"#2d6b30\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M66 48l-2-20M50 64l-18-10M74 40l20 8M56 62l20 14\" stroke=\"#2d6b30\" stroke-width=\"3.500\" stroke-linecap=\"round\"/>"
 },
 "nest": {
  "name": "Old nest",
  "says": "Nobody was home. I left a thank-you note.",
  "art": "<g fill=\"#8fd0e8\"><ellipse cx=\"38\" cy=\"54\" rx=\"14\" ry=\"19\"/><ellipse cx=\"82\" cy=\"54\" rx=\"14\" ry=\"19\"/><ellipse cx=\"60\" cy=\"48\" rx=\"15\" ry=\"21\" fill=\"#b7e4f2\"/></g><path d=\"M8 58c14 10 90 10 104 0 0 30-20 46-52 46S8 88 8 58z\" fill=\"#9a6535\"/><path d=\"M12 72c20 12 76 10 98-2M20 88c22 10 58 10 80-2M30 62l22 34M88 62L62 98M54 64l26 26\" stroke=\"#d09a5c\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M4 62l18 4M116 60l-18 6\" stroke=\"#6b4226\" stroke-width=\"5\" stroke-linecap=\"round\"/>"
 },
 "rock": {
  "name": "Good rock",
  "says": "I looked at forty rocks. This is the best one.",
  "art": "<path d=\"M10 92l14-44 32-22 38 12 18 54z\" fill=\"#9b93a3\"/><path d=\"M56 26l38 12 18 54H74z\" fill=\"#7d7487\"/>"
 },
 "seed": {
  "name": "Seed",
  "says": "It is asleep. Shh.",
  "art": "<path d=\"M60 24c26 14 32 44 14 66-10 10-24 8-32-2-14-22-6-50 18-64z\" fill=\"#a96f3c\"/><path d=\"M54 42c-10 12-12 26-6 38\" stroke=\"#e0b27c\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/>"
 },
 "sprout": {
  "name": "Sprout",
  "says": "It was growing in a sidewalk crack. Very brave.",
  "art": "<path d=\"M10 90h100v20H10z\" fill=\"#8a5a34\"/><path d=\"M60 92V52\" stroke=\"#4c9b3f\" stroke-width=\"8\"/><path d=\"M60 56C54 30 34 24 16 28c2 22 22 34 44 28zM60 50c4-24 22-32 42-28-2 22-20 34-42 28z\" fill=\"#5fae57\"/>"
 },
 "sunflower": {
  "name": "Sunflower",
  "says": "It is taller than me and it knows it.",
  "art": "<path d=\"M56 66h8v50h-8z\" fill=\"#4c9b3f\"/><path d=\"M60 98c10-14 26-12 32-8-6 14-20 18-32 8zM60 106c-10-12-24-10-30-6 6 12 18 16 30 6z\" fill=\"#5fae57\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(0 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(25.7 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(51.4 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(77.1 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(102.8 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(128.5 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(154.2 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(179.9 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(205.6 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(231.29999999999998 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(257 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(282.7 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffd43b\" transform=\"rotate(308.4 60 42)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8\" ry=\"15\" fill=\"#ffb52e\" transform=\"rotate(334.09999999999997 60 42)\"/><circle cx=\"60\" cy=\"42\" r=\"18\" fill=\"#7a4a2a\"/><circle cx=\"55\" cy=\"37\" r=\"3\" fill=\"#a87044\"/><circle cx=\"66\" cy=\"42\" r=\"3\" fill=\"#a87044\"/><circle cx=\"57\" cy=\"49\" r=\"3\" fill=\"#a87044\"/>"
 },
 "butterfly": {
  "name": "Butterfly friend",
  "says": "It rode on my head for three blocks.",
  "art": "<path d=\"M60 58C48 16 12 14 10 40c-2 18 20 26 50 18zM60 58c12-42 48-44 50-18 2 18-20 26-50 18z\" fill=\"#ff9d2e\"/><path d=\"M60 60c-28 0-42 16-34 34 10 16 30 2 34-34zM60 60c28 0 42 16 34 34-10 16-30 2-34-34z\" fill=\"#e2574c\"/><path d=\"M60 38v62\" stroke=\"#3b2a3f\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M58 38L46 20M62 38l12-18\" stroke=\"#3b2a3f\" stroke-width=\"3\"/>"
 },
 "kite": {
  "name": "Lost kite",
  "says": "It was stuck in the sky. I asked it down.",
  "art": "<path d=\"M64 6L100 46 60 92 26 42z\" fill=\"#2f9fd1\"/><path d=\"M64 6l-4 86-34-50z\" fill=\"#ffc22e\"/><path d=\"M63 44L100 46 60 92z\" fill=\"#e23b35\"/><path d=\"M60 92c-14 4-2 12-14 16s-20-4-32 4\" fill=\"none\" stroke=\"#3b2a3f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M48 98l-8 12 12 2zM28 106l-10-6v12z\" fill=\"#3aa66a\"/>"
 },
 "umbrella": {
  "name": "Umbrella",
  "says": "I used it as a boat. It is not a boat.",
  "art": "<path d=\"M60 58v38a10 10 0 0 0 20 0\" fill=\"none\" stroke=\"#6b4226\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M6 64a54 52 0 0 1 108 0c-6-8-20-8-27 0-6-8-20-8-27 0-7-8-21-8-27 0-7-8-21-8-27 0z\" fill=\"#e23b35\"/><path d=\"M33 64C36 36 48 18 60 12c12 6 24 24 27 52-6-8-20-8-27 0-7-8-21-8-27 0z\" fill=\"#ffc22e\"/><path d=\"M60 4v10\" stroke=\"#6b4226\" stroke-width=\"6\" stroke-linecap=\"round\"/>"
 },
 "hat": {
  "name": "Straw hat",
  "says": "Too big for me. Just right for a cat.",
  "art": "<ellipse cx=\"60\" cy=\"88\" rx=\"54\" ry=\"14\" fill=\"#d9a441\"/><path d=\"M26 84c0-36 8-56 34-56s34 20 34 56c-18 8-50 8-68 0z\" fill=\"#f2c45c\"/><path d=\"M94 84c0-36-8-56-26-55 8 14 10 36 6 60 8-1 15-3 20-5z\" fill=\"#d9a441\"/><path d=\"M26 72c20 8 48 8 68 0v12c-18 8-50 8-68 0z\" fill=\"#d8433b\"/><circle cx=\"34\" cy=\"76\" r=\"9\" fill=\"#fff6e4\"/><circle cx=\"34\" cy=\"76\" r=\"3.5\" fill=\"#ffc22e\"/>"
 },
 "book": {
  "name": "Tiny library book",
  "says": "It is about a creature who goes for a walk.",
  "art": "<path d=\"M60 30Q36 14 8 24v72q28-10 52 6z\" fill=\"#fff6e4\"/><path d=\"M60 30q24-16 52-6v72q-28-10-52 6z\" fill=\"#efe0c0\"/><path d=\"M60 30v72\" stroke=\"#c9a566\" stroke-width=\"4\"/><path d=\"M18 42q16-4 32 4M18 58q16-4 32 4M18 74q16-4 32 4M102 42q-16-4-32 4M102 58q-16-4-32 4\" stroke=\"#8a7f94\" stroke-width=\"4\" fill=\"none\"/>"
 },
 "spoon": {
  "name": "Spoon",
  "says": "I can see a long version of me in it.",
  "art": "<path d=\"M56 58h9l4 48a8.500 8.500 0 0 1-17 0z\" fill=\"#aeb9c6\"/><path d=\"M61 58h4l4 48a8.500 8.500 0 0 1-8 8z\" fill=\"#8593a3\"/><ellipse cx=\"60\" cy=\"36\" rx=\"23\" ry=\"30\" fill=\"#c9d3de\"/><ellipse cx=\"62\" cy=\"38\" rx=\"16\" ry=\"22\" fill=\"#97a5b5\"/><path d=\"M48 22c-5 7-6 15-5 22\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/>"
 },
 "boat": {
  "name": "Toy boat",
  "says": "It sailed across a whole puddle.",
  "art": "<path d=\"M62 8v66\" stroke=\"#6b4226\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M66 12c26 14 38 34 40 56H66z\" fill=\"#fff6e4\"/><path d=\"M56 20C40 32 26 48 20 68h36z\" fill=\"#ffc22e\"/><path d=\"M8 76h104c-6 20-16 28-26 28H34C22 104 12 94 8 76z\" fill=\"#d8433b\"/><path d=\"M8 76h104l-3 9H11z\" fill=\"#fff6e4\"/><path d=\"M0 104q10-8 20 0t20 0 20 0 20 0 20 0 20 0v14H0z\" fill=\"#3f9fd8\"/>"
 },
 "train": {
  "name": "Train ticket stub",
  "says": "I sat by the window the entire time.",
  "art": "<path d=\"M8 28h40v56H8z\" fill=\"#d8433b\"/><path d=\"M4 20h48v10H4z\" fill=\"#8f2a26\"/><path d=\"M16 38h24v18H16z\" fill=\"#cdeefa\"/><path d=\"M48 50h48q12 0 12 14v20H48z\" fill=\"#2f7fd1\"/><path d=\"M48 70h60v14H48z\" fill=\"#215c9c\"/><path d=\"M78 30h16l-3 20H81z\" fill=\"#3b2a3f\"/><path d=\"M104 84h12l-8-14z\" fill=\"#ffc22e\"/><circle cx=\"22\" cy=\"92\" r=\"13\" fill=\"#3b2a3f\"/><circle cx=\"22\" cy=\"92\" r=\"5\" fill=\"#ffc22e\"/><circle cx=\"58\" cy=\"92\" r=\"13\" fill=\"#3b2a3f\"/><circle cx=\"58\" cy=\"92\" r=\"5\" fill=\"#ffc22e\"/><circle cx=\"90\" cy=\"92\" r=\"13\" fill=\"#3b2a3f\"/><circle cx=\"90\" cy=\"92\" r=\"5\" fill=\"#ffc22e\"/><circle cx=\"86\" cy=\"18\" r=\"8\" fill=\"#fff\"/><circle cx=\"98\" cy=\"9\" r=\"6\" fill=\"#fff\"/>"
 },
 "cupcake": {
  "name": "Cupcake",
  "says": "I saved you half. Then I ate that half. Then I got another.",
  "art": "<path d=\"M26 66h68l-9 44q-1 4-5 4H40q-4 0-5-4z\" fill=\"#3f9fd8\"/><path d=\"M42 66l4 48M60 66v48M78 66l-4 48\" stroke=\"#2b7ab0\" stroke-width=\"5\"/><path d=\"M18 62c-4-14 8-18 14-18-2-14 12-20 18-18 4-12 22-10 24 0 14-2 18 10 16 18 10 2 16 10 12 18-14 10-70 10-84 0z\" fill=\"#ffc9d6\"/><path d=\"M90 44c10 2 16 10 12 18-14 10-50 10-70 6 40-2 54-10 58-24z\" fill=\"#f29ab2\"/><circle cx=\"62\" cy=\"14\" r=\"10\" fill=\"#e23b35\"/><path d=\"M36 54l6 4M58 40l7-3M78 54l6-4\" stroke=\"#fff6e4\" stroke-width=\"5\" stroke-linecap=\"round\"/>"
 },
 "rainbow": {
  "name": "Bit of rainbow",
  "says": "It was the end part. No gold. Still good.",
  "art": "<path d=\"M10 84a50 50 0 0 1 100 0\" fill=\"none\" stroke=\"#e23b35\" stroke-width=\"8.500\"/><path d=\"M18 84a42 42 0 0 1 84 0\" fill=\"none\" stroke=\"#ff9d2e\" stroke-width=\"8.500\"/><path d=\"M26 84a34 34 0 0 1 68 0\" fill=\"none\" stroke=\"#ffd43b\" stroke-width=\"8.500\"/><path d=\"M34 84a26 26 0 0 1 52 0\" fill=\"none\" stroke=\"#5fae57\" stroke-width=\"8.500\"/><path d=\"M42 84a18 18 0 0 1 36 0\" fill=\"none\" stroke=\"#3f9fd8\" stroke-width=\"8.500\"/><path d=\"M4 98a13 13 0 0 1 8-22 16 16 0 0 1 28 6 9 9 0 0 1 0 16zM76 98a13 13 0 0 1 8-22 16 16 0 0 1 28 6 9 9 0 0 1 0 16z\" fill=\"#fff\"/>"
 },
 "moon": {
  "name": "Moon shape",
  "says": "I found it in a puddle at night.",
  "art": "<circle cx=\"60\" cy=\"60\" r=\"52\" fill=\"#26356e\"/><path d=\"M76 14a48 48 0 1 0 28 66A42 42 0 0 1 76 14z\" fill=\"#ffe08a\"/><path d=\"M42 98a48 48 0 0 0 62-18 42 42 0 0 1-62 18z\" fill=\"#e8b94a\"/><circle cx=\"36\" cy=\"52\" r=\"6\" fill=\"#e8c25c\"/><circle cx=\"46\" cy=\"78\" r=\"8\" fill=\"#e8c25c\"/><path d=\"M90 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z\" fill=\"#fff\"/>"
 },
 "star": {
  "name": "Fallen star",
  "says": "It was still warm.",
  "art": "<path d=\"M60 8l16 34 37 5-27 26 7 37-33-18-33 18 7-37L7 47l37-5z\" fill=\"#ffc22e\"/><path d=\"M60 8l16 34 37 5-27 26 7 37-33-18z\" fill=\"#f0a01e\"/>"
 },
 "ice": {
  "name": "Ice cube",
  "says": "Hurry, look at it now.",
  "art": "<path d=\"M26 36l34-18 34 18v46l-34 20-34-20z\" fill=\"#cdeefa\"/><path d=\"M26 36l34 18 34-18M60 54v48\" stroke=\"#8cc9e4\" stroke-width=\"5\" fill=\"none\"/>"
 },
 "mailbox": {
  "name": "Postcard",
  "says": "I mailed it to you, and then I got here first.",
  "art": "<path d=\"M54 70h12v44H54z\" fill=\"#8a5a34\"/><path d=\"M18 72V46a22 22 0 0 1 22-22h42a22 22 0 0 1 22 22v26z\" fill=\"#3f9fd8\"/><path d=\"M18 72V46a22 22 0 0 1 44 0v26z\" fill=\"#2b7ab0\"/><path d=\"M26 48h28v18H26z\" fill=\"#fff6e4\"/><path d=\"M26 48l14 10 14-10\" stroke=\"#8a7f94\" stroke-width=\"3\" fill=\"none\"/><path d=\"M92 46V22h14v10H96\" fill=\"#e23b35\"/>"
 },
 "globe": {
  "name": "Marble",
  "says": "There is a very small world inside.",
  "art": "<circle cx=\"60\" cy=\"58\" r=\"44\" fill=\"#3f9fd8\"/><path d=\"M34 26c16-6 30 0 28 12s-20 8-20 22-22 6-22-8 4-22 14-26zM70 52c16-6 30 2 28 16s-16 24-24 22-4-14-10-20 0-16 6-18z\" fill=\"#5fae57\"/>"
 },
 "yarn": {
  "name": "Ball of yarn",
  "says": "A cat traded it to me for the hat.",
  "art": "<circle cx=\"56\" cy=\"56\" r=\"44\" fill=\"#e0527a\"/><path d=\"M22 34c22-6 52 4 68 30M14 50c24-6 56 8 66 38M16 72c18-6 36 2 46 26M44 14c-14 22-14 56 2 84M66 13c-12 22-10 58 6 82M86 26C74 44 74 66 84 88\" stroke=\"#ff9db8\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M78 92c10 10 20 0 28 8s0 14-10 12\" fill=\"none\" stroke=\"#e0527a\" stroke-width=\"6\" stroke-linecap=\"round\"/>"
 },
 "snowman": {
  "name": "Snow friend",
  "says": "He says he can only stay a minute.",
  "art": "<circle cx=\"60\" cy=\"86\" r=\"30\" fill=\"#fff\"/><path d=\"M90 86a30 30 0 0 1-52 20c26 4 44-10 42-42 6 5 10 13 10 22z\" fill=\"#cfe2ef\"/><circle cx=\"60\" cy=\"42\" r=\"21\" fill=\"#fff\"/><path d=\"M42 20h36v6H42zM48 2h24v20H48z\" fill=\"#3b2a3f\"/><path d=\"M48 14h24v5H48z\" fill=\"#e23b35\"/><path d=\"M42 56q18 12 36 0l2 8q-20 12-40 0z\" fill=\"#e23b35\"/><path d=\"M72 62l10 20-9 2-7-20z\" fill=\"#b7252c\"/><path d=\"M60 42l18 5-18 4z\" fill=\"#ff9d2e\"/><path d=\"M30 78L6 62M12 66l-2-10M90 78l24-16M108 66l2-10\" stroke=\"#6b4226\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"80\" r=\"3.500\" fill=\"#3b2a3f\"/><circle cx=\"60\" cy=\"94\" r=\"3.500\" fill=\"#3b2a3f\"/><circle cx=\"52\" cy=\"36\" r=\"3.8\" fill=\"#3b2a3f\"/><circle cx=\"50.86\" cy=\"34.67\" r=\"1.216\" fill=\"#fff\"/><circle cx=\"68\" cy=\"36\" r=\"3.8\" fill=\"#3b2a3f\"/><circle cx=\"66.86\" cy=\"34.67\" r=\"1.216\" fill=\"#fff\"/>"
 }
};
