// Miss Olive, the teacher. One short lesson for every step: key ~ what goes on the board ~ what she says.
// She teaches it before the first try, any time Teach me is pressed, and when a child has missed the same thing twice she says the tip again.
const TEACHER = 'Miss Olive';
const LESSONS = Object.fromEntries(`
letters ~ B b ~ Every word starts with a letter. Say the word slowly, and listen to the very first sound.
pop ~ A B C ~ Every letter has a name. Look at its shape. Find the one that matches the name you hear.
rhymes ~ cat   hat ~ Words that rhyme sound the same at the end. Cat, hat. Listen to the ending.
sounds ~ ball   bee ~ Listen to how a word begins. Ball. Bee. Your lips do the same thing both times.
t_story ~ Listen ~ When I read, make a picture in your head. Who is in the story? What happens?
t_facts ~ True! ~ Some books tell us true things. Listen for what is real.
trace ~ A ~ Put your finger on the red dot. Go slowly, and stay on the line.
myname ~ my name ~ Your name is made of letters. We write them one at a time, from this side to that side.
t_groups ~ dog   cat   fish ~ Some things belong together. A dog, a cat and a fish are all animals. Ask, what is it for?
t_size ~ big   little ~ Think of the real thing, not the picture. Could you hold it in your hand?
counting ~ 1  2  3 ~ Touch each one, and say one number each time. The last number tells how many.
t_numeral ~ 1 2 3 4 5 ~ Numbers have shapes, too. If you're not sure, count up from one.
t_more ~ 3   6 ~ More means a bigger group. Count one side, then count the other side.
adding ~ 2 + 1 = 3 ~ Put the two groups together, then count them all.
t_shapes ~ △  □  ○ ~ Count the sides with your finger. Three sides is a triangle. A circle has none.
t_pattern ~ ★ ● ★ ● ~ A pattern does the same thing over and over. Say it out loud, and hear what comes next.
t_tall ~ tall   short ~ Look at the tops. The one that goes up highest is the tallest.
t_alive ~ It grows! ~ Living things eat or drink, and they grow. A rock does not.
t_home ~ home ~ Every animal needs a home that fits it. Can it swim? Can it fly?
t_weather ~ sun   rain   snow ~ Look outside! The weather tells us what to wear and what to do.
t_helpers ~ helpers ~ Lots of people help us. Think about what each person does all day.
t_kind ~ be kind ~ Stop and think. How would you feel? Then do the kind thing.
t_order ~ first   last ~ Things happen in order. Ask, what has to come before?
match ~ A a ~ Every letter has a big one and a small one. They have the same name.
sight ~ the ~ Some words we just know by looking. Look at the whole word, and say it.
k_middle ~ c a t ~ Say the word. Then say each sound by itself. Listen for the sound in the middle.
dashread ~ I see a cat ~ We read from left to right, one word at a time.
k_story ~ who?   where? ~ Listen for who is in the story, and where they are.
k_facts ~ What did it say? ~ The answer is in the words I read. If you're not sure, hear it again.
small ~ a ~ Small letters sit on the bottom line. Start at the red dot.
dash ~ c-a-t ~ Say the word slowly. Put down the first sound, then the middle, then the end.
k_plural ~ one cat, two cats ~ When there is more than one, we usually add an S sound at the end.
k_opposite ~ hot   cold ~ Opposites are as different as they can be. Hot and cold.
k_after ~ 7, 8, 9 ~ To find what comes next, say the numbers in order and keep going.
k_tens ~ 10  20  30 ~ Counting by tens is like counting by ones. Ten, twenty, thirty. One, two, three.
k_compare ~ 3   8 ~ The number you say later when you count is the bigger one.
away ~ 5 − 2 = 3 ~ Taking away means some go. Count the ones that are still here.
k_ten ~ 7 + 3 = 10 ~ Look at the empty boxes. They show how many more make ten.
k_teen ~ 10 + 4 = 14 ~ The long stick is already ten. Start at ten, and count on.
k_solid ~ ball   box   can ~ Flat shapes lie on paper. Solid shapes you can hold, like a ball or a box.
k_heavy ~ heavy   light ~ Imagine picking it up. Would it be hard, or easy?
k_sort ~ 1 kind at a time ~ Look for only one kind. Touch each one as you count.
k_push ~ push →   ← pull ~ A push moves something away from you. A pull brings it closer.
k_needs ~ water   food   light ~ All living things need water. Animals need food. Plants need light.
k_weather ~ the sun warms us ~ The sun warms the ground, the water and the air. Shade is cooler.
k_rules ~ safe and fair ~ Good rules keep everybody safe, and make things fair.
k_symbols ~ a symbol ~ A symbol is a picture or thing that stands for a big idea, like our flag.
k_jobs ~ jobs ~ Listen to what the person does. That tells you the job.
k_days ~ Mon Tue Wed ~ Days go in order, again and again. Say them until you get there.
g1_team ~ sh   ch   th ~ Sometimes two letters work together to make one new sound. S and H say, shhh.
g1_silent ~ cap → cape ~ An E at the end is quiet, but it makes the other vowel say its own name. Cap. Cape.
g1_sight ~ said ~ Some words don't follow the rules. Look at every letter, not just the first one.
g1_story ~ first, next, last ~ Remember what happened in order. Then ask why it happened.
g1_facts ~ the big idea ~ Ask, what is almost every sentence about? That's the big idea.
g1_end ~ .   ? ~ A question asks something. It ends with a question mark. Telling ends with a period.
g1_verb ~ jump   jumped ~ An action word is something you can do. The ending can tell us when.
g1_sort ~ red blue green ~ Ask what the words have in common. Then find one more that fits.
g1_add ~ 8 + 5 = 8 + 2 + 3 ~ Make a ten first. Eight needs two more to be ten. Then add what is left.
g1_sub ~ 13 − 5 = 13 − 3 − 2 ~ Go back to ten first. Then take away the rest.
g1_miss ~ 6 + ? = 10 ~ Start at the first number, and count up until you reach the last one.
g1_tens ~ 34 = 3 tens 4 ones ~ Count the long sticks by tens. Then count on the little ones.
g1_compare ~ 5 < 9 ~ Look at the tens first. The open side of the sign faces the bigger number.
g1_ten ~ 34 → 44 ~ Ten more changes only the tens digit. The ones stay the same.
g1_time ~ 3:00   3:30 ~ The short red hand tells the hour. When the long hand points to six, it's half past.
g1_sides ~ side   corner ~ A side is a straight line. A corner is where two sides meet.
g1_half ~ ◐ ~ Halves are two equal parts. Fourths are four equal parts.
g1_graph ~ count up ~ Put your finger on top of the bar, and slide across to the number.
g1_light ~ shake → sound ~ Sound happens when things shake. We need light to see.
g1_parts ~ What is it for? ~ Each body part has a job. Think about how the animal uses it.
g1_young ~ like, but not the same ~ Babies look a lot like their parents, but not exactly the same.
g1_sky ~ east → west ~ The sun seems to rise in the east and set in the west. That's a pattern we see every day.
g1_fair ~ one vote each ~ When everyone gets one vote, everyone has a say.
g1_map ~ N up, S down ~ On this map, north is up and south is down. East is right, and west is left.
g1_then ~ then   now ~ Ask, did they have electricity? Did they have cars?
g1_money ~ need   want ~ A need is something you must have, like food. A want is something nice to have.
poptwo ~ ai   ay ~ Two vowels can team up to make one sound. Listen for the sound, then find its team.
spell ~ r ai n ~ Say the word slowly. Which part has the long sound? That's where the team goes.
dashtwo ~ tr ai n ~ Spell the word in chunks, from the first sound to the last.
g2_prefix ~ un + happy ~ Look at the beginning. Un means not. Re means again.
stories ~ Look back ~ Read it once for the story. Then look back to find the answer.
g2_lesson ~ What did they learn? ~ Ask what changed for the character. That's usually the lesson.
g2_facts ~ Find the words ~ Pick the key word in the question. Then find that same word in the text.
past ~ run → ran ~ Many words add E D for yesterday. Some change completely, like run and ran.
poppast ~ jumped   went ~ Put yesterday in front. Yesterday I went. If it sounds right, pop it.
plural ~ mouse → mice ~ Most words add S. Some add E S. A few change completely.
pairs ~ rain + bow ~ Two small words can join to make a new one. Rain and bow make rainbow.
sentences ~ The dog ran. ~ Start with the word that has a capital letter. The word with the end mark goes last.
g2_short ~ do not → don't ~ The little mark goes where the letters were taken out.
g2_add ~ 34 + 25 = 50 + 9 ~ Add the tens, then add the ones. Then put them together.
g2_sub ~ 63 − 20 − 5 ~ Take away the tens first. Then take away the ones.
g2_hund ~ 243 = 200 + 40 + 3 ~ Big squares are hundreds. Sticks are tens. Little ones are ones. Count them in that order.
g2_comp ~ 352 < 381 ~ Compare the hundreds first. If they match, look at the tens. Then the ones.
g2_skip ~ 5, 10, 15 ~ Find how much it jumps each time. Then jump one more.
g2_even ~ ●● ●● ● ~ Make pairs. If one is left over, the number is odd.
g2_word ~ more?   left? ~ Picture the story. Are they getting more, or giving some away?
g2_money ~ 25  10  5  1 ~ Start with the biggest coins, and count up from there.
g2_time ~ 5, 10, 15 ~ The long blue hand tells the minutes. Count by fives from the top.
g2_ruler ~ 0 → ? ~ Start at zero, not at one. Read the number at the tip.
g2_third ~ ½  ⅓  ¼ ~ Count all the equal parts. That tells you the name of each part.
g2_matter ~ solid   liquid ~ A solid keeps its shape. A liquid flows, and takes the shape of its cup.
g2_plants ~ sun + water ~ Plants use sunlight and water to live. Seeds need a way to travel.
g2_habitat ~ a habitat ~ A habitat gives a living thing its food, water and shelter. Is it wet, or dry?
g2_earth ~ fast   slow ~ Some changes take seconds, like an earthquake. Some take thousands of years.
g2_family ~ then → now ~ Your parents' parents are your grandparents. Go back one step at a time.
g2_maps ~ N S E W ~ A map is a picture from above. The key tells you what the symbols mean.
g2_gov ~ laws ~ A law is a rule for everyone. We choose leaders by voting.
g2_makers ~ make → buy ~ A producer makes it. A consumer buys it.
g2_heroes ~ They helped ~ Think about what each person did that helped others.
g3_suffix ~ fear + less ~ Find the word you know, then look at what was added. Less means without.
g3_long ~ fan-tas-tic ~ Clap it. Every syllable has one vowel sound.
g3_odd ~ is-land ~ Some letters are quiet. Look closely at the middle and the end.
g3_story ~ What do they do? ~ Watch what characters do, not just what they say. That shows how they feel.
g3_facts ~ why → what ~ Look for the cause, and then what happened because of it.
g3_figure ~ not really! ~ A saying doesn't mean exactly what the words say. Think about when people say it.
g3_parts ~ noun  verb  adjective ~ A noun names. A verb does. An adjective describes a noun. An adverb can tell how.
g3_er ~ big bigger biggest ~ Use E R for two things. Use E S T for three or more.
g3_join ~ because  but  so ~ Because tells why. But shows a change. So tells what happened next.
g3_own ~ dog's   dogs' ~ One owner? Apostrophe, then S. Many owners ending in S? Just add the apostrophe.
g3_times ~ 4 × 3 = 3+3+3+3 ~ Four times three means four groups of three. Use a fact you know, and add one more group.
g3_divide ~ 12 ÷ 3 → 3 × ? = 12 ~ Turn it around. Three times what makes twelve?
g3_two ~ first ×, then − ~ Do one step at a time. Find how many there are in all, and then take some away.
g3_round ~ 47 → 50 ~ Look at the next digit to the right. Five or more goes up. Four or less stays.
g3_big ~ 300 + 40 + 5 ~ Line up hundreds, tens and ones. Work one place at a time.
g3_frac ~ 3/4 ~ The bottom number tells how many equal parts. The top tells how many are red.
g3_fcomp ~ 1/2 > 1/4 ~ If the bottoms match, the bigger top wins. If the tops match, the smaller bottom wins.
g3_elapse ~ 3:40 → 4:00 → 4:15 ~ Jump to the next hour first. Then add the rest.
g3_area ~ 4 × 6 ~ Area is the space inside. Multiply the rows by how many are in each row.
g3_perim ~ add 4 sides ~ Perimeter is the walk around the outside. Add every side.
g3_graph ~ count by 5 or 10 ~ Check what the graph counts by. Then subtract the small bar from the big one.
ladder1 ~ a  i  o  u ~ We climb ten rungs. We hear a sound, build a word, read it, then spell it.
ladder2 ~ sh  ch  th ~ Two letters can work as a team and make one new sound. We'll hear it, read it, then spell it.
ladder3 ~ ai  oa  igh ~ Vowel teams stick together and make one sound. We'll hear it, read it, then spell it.
ladder4 ~ re + build ~ Long words are made of parts. Find a part you know, read it, then add the rest.
g3_quad ~ 4 sides ~ Quad means four. Any flat shape with four straight sides is a quadrilateral.
g3_force ~ push  pull ~ When forces are equal, nothing moves. A stronger force makes a bigger change.
g3_cycle ~ egg → adult ~ Living things are born, grow, have young, and die. Put the stages in order.
g3_traits ~ born with?  learned? ~ Eye color is passed down. Riding a bike is learned.
g3_adapt ~ How does it help? ~ Ask how it helps the animal stay alive in that place.
g3_climate ~ today   every year ~ Weather is today. Climate is what it's usually like over many years.
g3_land ~ made by nature? ~ Picture the place from above. Did nature make it, or did people?
g3_first ~ then and now ~ People have lived here for thousands of years, and their families still do.
g3_local ~ long ago here ~ Think of what came first: ships and gold, then the earthquake, then the bridges.
g3_gov ~ make  carry out  decide ~ One branch makes laws. One carries them out. One decides what they mean.
g3_econ ~ nature  people  tools ~ Natural comes from nature. Human is people's work. Capital is tools and machines.
`.trim().split('\n').map(l => { const [k, board, say] = l.split(' ~ '); return [k.trim(), {board, say}]; }));
