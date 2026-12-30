/* The set library. Each row is one main set by a coach, a swimmer or a program, written as a short recipe.
   The engine turns a recipe into a full session with the swimmer's own paces, pool and rest.
   Recipe: "reps*meters code/rest" joined by "; ". Codes are in CODE. A trailing :free, :fly... fixes the stroke of one line.
   `orig` keeps the published numbers, `src` the page they come from; ? before it means only a search summary was read, not the page. */
const Sets = (() => {
/* code: [words, zone, pace against CSS, rest in seconds, extra] */
const CODE = {
  e: ['very easy', 'Z1', 1.25, 15], a: ['steady, relaxed breathing', 'Z2', 1.1, 15], n: ['second half faster than the first', 'Z2', 1.07, 20],
  b: ['build speed within each rep', 'Z2', 1.05, 20], ds: ['each rep faster than the last', 'Z3', 1.02, 20], t: ['at threshold pace', 'Z3', 1, 15],
  v: ['hard, just under race effort', 'Z4', .95, 30], w: ['the fastest pace you can repeat on every rep', 'Z4', .97, 25],
  r50: ['at 50 m race pace', 'Z5', 50, 60], r100: ['at 100 m race pace', 'Z5', 100, 30], r200: ['at 200 m race pace', 'Z5', 200, 25], r400: ['at 400 m race pace', 'Z4', 400, 20],
  m: ['all out', 'Z5', .84, 90, 'max'], h: ['fast, on short rest', 'Z4', .9, 12], fe: ['25 m fast, 25 m very easy', 'Z5', 1.02, 25, { Z5: 25, Z1: 25 }],
  ef: ['first half easy, second half fast', 'Z3', 1.02, 20], bk: ['first 15 m all out, the rest very easy', 'Z5', 1.05, 35, { Z5: 15, Z1: 10 }],
  eb: ['first 25 m easy, second 25 m fast', 'Z5', 1.02, 35, { Z5: 25, Z1: 25 }],
  k: ['steady', 'Z2', 1.45, 15], kf: ['fast', 'Z4', 1.3, 20], p: ['arms only, high elbows', 'Z2', 1.1, 15], d: ['drill, slow and clean', 'Z1', 1.45, 15],
  u: ['underwater for as long as you are comfortable, then easy', 'Z2', 1.2, 30], c: ['fewest strokes you can', 'Z1', 1.2, 20], x: ['last 25 m breaststroke', 'Z3', 1.04, 18],
};
const OL = 'https://www.tryopenlane.com/legendary-sets/', EP = 'http://www.yourswimlog.com/wp-content/uploads/2016/06/33-Epic-Swimming-Workouts.pdf', SP = 'https://www.swimspam.com/p/swim-workouts-with-bob-bowman-michael-bohl-vince-raleigh-denis-cotterell';
/* goals: end endurance, thr threshold, race, spd speed, tech technique, kick, im medley */
/* id | name | from whom | country | goal | stroke (own = the swimmer's) | most rounds | recipe | original | source */
const RAW = `
hackett30 | 30 × 100 in three steps | Grant Hackett, Denis Cotterell | AUS | end | free | 3 | 3*100 a/20; 3*100 t/15; 3*100 v/15 | 30 × 100 m every 1:40, ten at each of three heart rates | o:grant-hackett-cotterell-30x100
perkins30 | 30 × 100, long hold | Kieren Perkins | AUS | end | free | 3 | 3*100 a/25; 6*100 t/20 | 10 × 100 m every 2:00, then 20 × 100 m every 1:40 | o:kieren-perkins-30x100
well1500 | Long repeats | Florian Wellbrock | GER | end | free | 3 | 1*1500 a/60 | 6 × 1,500 m, one every 20:00 | o:wellbrock-6x1500
well100 | Hundreds without a break | Bernd Berkhahn | GER | end | free | 1 | 40*100 a/10 | 100 × 100 m every 1:15 | https://swimsportnews.de/12026-brutale-serie-wellbrock-co-schwimmen-100x100-mit-1-15-abgang
dutch | Pyramid from 50 up and back | Netherlands squad | NED | end | free | 1 | 4*50 a; 2*100 a; 1*200 a; 1*400 a; 1*800 a; 1*400 a; 1*200 a; 2*100 a; 4*50 a | From 16 × 50 m up to 1,500 m and back, inside 3 hours | o:dutch-national-team-pyramid
guy1000 | Three steady thousands | James Guy | GBR | end | free | 3 | 1*1000 a/45 | 3 × 1,000 m, steady | o:guy-3x1000-aerobic
popov | 400 steady, 100 fast | Alexander Popov, Gennadi Touretski | RUS | end | free | 8 | 1*400 a/25; 1*100 v/40 | 10 rounds: 400 m every 6:00, 100 m fast every 2:00 | o:popov-touretski-400-100
lecat | Negative split swim | Stéphane Lecat | FRA | end | free | 2 | 1*1000 n/45 | 25,000 m, second half faster than the first | o:stephane-lecat-25k-negative-split
morini | 600, 300, 200 with 50s between | Stefano Morini | ITA | end | free | 3 | 1*600 a/20; 4*50 t/15; 1*300 t/20; 4*50 b/20:fly; 1*200 t/20; 4*50 b/20:back | 600 + 4 × 50 + 300 + 4 × 50 butterfly + 200 + 4 × 50 backstroke | ?https://www.federnuoto.it/images/pdf/sit/tdn/tdn_n1_2015.pdf
schmidty | Swim 200, kick 150 | Bob Bowman | USA | kick | free | 8 | 1*200 a/20; 1*150 kf/20 | 12 rounds of 200 m swim and 150 m kick, every 2:00 down to 1:50 | o:bowman-schmidty-set
finke | Cruise 100, kick 50 | Bobby Finke | USA | kick | free | 14 | 1*100 a/15; 1*50 kf/20 | 20 rounds of 100 m easy cruise and 50 m fast kick | o:bobby-finke-finisher
short | Down the ladder | Sam Short | AUS | end | free | 2 | 1*400 a/15; 1*500 a/15; 1*400 t/15; 1*300 t/15; 1*200 t/15; 1*100 v/30 | 400, 500, 400, 300, 200, 100 m on almost no rest | o:short-descending-500-to-100
wiffen800 | Three 100s and a long one | Daniel Wiffen | IRL | end | free | 3 | 3*100 ds/25; 1*800 a/60 | 4 rounds: 3 × 100 m getting faster, then 800 m | o:wiffen-100s-and-800s
phelps | 800, 600, 400, 200 with descending sets | Michael Phelps, Grant Hackett | USA/AUS | end | free | 1 | 1*800 p/30; 4*200 ds/25; 1*600 a/30; 4*150 ds/20; 1*400 a/25; 4*100 ds/20; 1*200 a/20; 4*50 ds/20 | 800 + 4 × 200, 600 + 4 × 150, 400 + 4 × 100, 200 + 4 × 50 m | epic
sloman | 400s on a falling clock | Nick Sloman | AUS | thr | free | 3 | 1*400 a/30; 1*400 t/25; 1*400 t/15 | 9 × 400 m, 10 s less on the clock each time in every round of three | o:sloman-nine-400s-descending-sendoffs
ledecky | Cruise 100s, strong 300 | Katie Ledecky, Bruce Gemmell | USA | thr | free | 5 | 3*100 a/10; 1*300 t/25 | 5 rounds of 3 × 100 m cruise, 300 m strong, twice | o:ledecky-gemmell-threshold-300s
troy | Beat your own split | Gregg Troy | USA | thr | free | 3 | 1*500 a/30; 1*400 t/30; 1*300 t/30; 1*200 v/30; 1*100 v/60 | 500, 400, 300, 200, 100 m, each faster than the split before, 3 to 5 rounds | o:gregg-troy-split-buster
wiffen30 | Best average 100s | Daniel Wiffen | IRL | thr | free | 1 | 30*100 w/25 | 30 × 100 m, best average | o:wiffen-30x100-best-average
wiffen300 | Red 300s, white 100s | Daniel Wiffen | IRL | thr | free | 3 | 2*300 t/25; 3*100 a/10 | 300 m strong and 100 m easy, ending with 3 × 300 m strong | o:wiffen-threshold-tuesday
mcintosh | Best average at altitude | Summer McIntosh, Fred Vergnoux | CAN/FRA | thr | free | 1 | 36*100 w/20 | 36 × 100 m every 1:30, best average | o:mcintosh-36x100-best-average
maurer | White, pink, red | Rex Maurer, Bob Bowman | USA | thr | free | 1 | 5*200 a/15; 5*200 t/20; 5*200 v/30 | 15 × 200 m: five easy, five moderate, five strong | o:maurer-15x200-colors
coetze | Descending 200s | Pieter Coetzé | RSA | thr | free | 1 | 3*200 a/30; 3*200 t/30; 3*200 v/30 | 9 × 200 m with 30 s rest, each one faster | o:coetze-9x200-free-descend
murasa | Pace plus one, on pace, minus one | Tatsuya Murasa | JPN | thr | free | 2 | 4*100 t/20; 4*100 r400/25; 4*100 v/35 | 3 rounds of 4 × 100 m around 400 m pace | o:murasa-altitude-400-pace-100s
peaty20 | Freestyle with a breaststroke finish | Adam Peaty, Mel Marshall | GBR | thr | free | 5 | 4*100 x/18 | 20 × 100 m: 75 m freestyle, 25 m breaststroke, every 1:25 to 1:30 | o:peaty-threshold-20x100
peaty3 | Short-rest breaststroke rounds | Adam Peaty, Mel Marshall | GBR | thr | breast | 3 | 1*400 a/20:free; 6*50 w/15; 1*200 a/20:free; 1*100 c/30 | 3 rounds: 400 m freestyle, 6 × 50 m breaststroke every 1:00, 200 m freestyle, 100 m breaststroke | o:peaty-ac3-breast-rounds
nowacki | Breaststroke threshold | Filip Nowacki | GBR | thr | breast | 1 | 4*200 t/20; 8*100 t/20; 8*50 t/12 | 2,400 m of breaststroke, the last 8 × 50 m every 0:45 | o:nowacki-breast-threshold-2400
kos400fly | Butterfly with a strong second half | Hubert Kós | HUN | thr | fly | 4 | 1*100 n/25; 1*100 a/20:free | 8 × 400 m butterfly, second half faster | o:kos-8x400-fly-hungary
swimde | 100s and 200s with real rest | swim.de | GER | thr | own | 1 | 8*100 t/90; 4*200 t/180:free | 8 × 100 m with 90 s rest, then 4 × 200 m with 3 min rest | https://swim.de/training/8x100-8x200-68969/
cvl | Short, long, short at best average | Ligue Centre-Val de Loire | FRA | thr | free | 1 | 2*100 w/15; 4*75 w/15; 2*100 w/15; 2*50 bk/30; 8*100 a/15 | 2 × 100, 4 × 75, 2 × 100 m at best average, 2 × 50 m with a fast 15 m, 8 × 100 m relaxed | https://natation-cvl.fr/la-box/sport-performance/la-vma-et-la-vo%C2%B2-max/
xlab | 8 × 100 on a fixed clock | X Lab Singapore | SGP | thr | free | 2 | 8*100 t/15 | 8 × 100 m every 1:45 for the Silver squad, every 1:30 for Gold | ?https://xlab.com.sg/competitive-swim-squad/
yeshiwen | 100s, then sprint 50s | Ye Shiwen, Xu Guoyi | CHN | race | own | 4 | 4*100 v/20; 8*50 h/15; 1*100 e/60 | 4 × 100 m and 8 × 50 m sprint, 3 to 4 rounds | https://paper.people.com.cn/mszk/html/2018-04/16/content_1852091.htm
zhihu | Ten medleys on one clock | China, coaching exam | CHN | im | im | 1 | 10*100 v/15 | 10 × 100 m medley every 1:30, each under 1:20 | ?https://zhuanlan.zhihu.com/p/565736702
popovici200 | Six-week 200 build | David Popovici, Adrian Rădulescu | ROU | race | own | 3 | 4*50 r200/30; 1*200 e/60 | From 6 rounds of 2 × 50 m to full rounds of 4 × 50 m at 200 m pace | o:popovici-radulescu-200-race-pace-progression
popovici100 | Both halves of a 100 | David Popovici, Adrian Rădulescu | ROU | race | own | 4 | 3*50 r100/60; 1*200 e/60 | 4 rounds of 3 × 50 m, about 1 min rest | o:popovici-favorite-100-race-rehearsal
popovicivo2 | VO2 pyramid | David Popovici, Adrian Rădulescu | ROU | thr | free | 1 | 1*100 v/20; 1*100 e/20; 1*200 v/20; 1*100 e/20; 1*300 v/20; 1*200 e/20; 1*400 v/30; 1*200 e/20; 5*100 v/30; 1*100 m/60 | 100, 200, 300, 400, 500 m hard with easy swimming between, then back down | o:popovici-chernobyl-vo2-pyramid
cejka | Four blocks of 8 × 50 | Jan Čejka | CZE | race | own | 4 | 4*50 b/25; 4*50 r200/25; 1*200 e/30 | 4 rounds of 8 × 50 m every 1:20 at 200 m pace | o:cejka-four-rounds-8x50
colbert | First part of a 200, longer each time | Freya Colbert | GBR | race | own | 2 | 1*50 r200/20; 1*100 e/30; 1*75 r200/30; 1*125 e/30; 1*100 r200/40; 1*150 e/30; 1*125 r200/60; 1*75 e/60 | 50, 75, 100, 125 m at 200 m pace, easy swimming between | o:colbert-200-front-end-speed
richards | Same pace, less and less rest | Matt Richards | GBR | race | own | 1 | 6*50 r200/35; 6*50 r200/30; 6*50 r200/25; 6*50 r200/20 | 24 × 50 m at 200 m pace, every 1:00 down to 0:45 | o:richards-24x50-200-pace
shortt | Aerobic ladder, then pace | John Shortt | IRL | race | own | 3 | 1*300 a/10:free; 1*200 a/10:free; 1*100 t/20:free; 3*50 r200/25 | 300, 200, 100 m steady, then 2 to 4 × 50 m at 200 m pace | o:shortt-aerobic-pace-ladder
hackett50 | More pace every round | Grant Hackett | AUS | race | free | 1 | 3*50 a/15; 1*50 r200/15; 3*50 a/15; 1*50 r200/15; 2*50 a/15; 1*50 r200/20; 2*50 a/15; 1*50 r200/20; 1*50 a/15; 1*50 r200/25; 1*50 a/15; 1*50 r200/25; 4*50 r200/30 | 16, 12, 8 and 4 × 50 m: every 4th, 3rd, 2nd, then every one at 200 m pace | o:grant-hackett-style-200-pace-50s
fivepace | Five rounds with a rival | Michael Phelps, Grant Hackett | USA/AUS | race | free | 5 | 6*50 r400/20; 3*100 e/20 | 5 rounds of 6 × 50 m at pace every 0:50, 3 × 100 m easy | epic
looze | Hold your stroke count | Ray Looze | USA | race | own | 4 | 1*50 r200/35; 1*50 r200/30; 1*50 r200/25; 1*50 r200/20; 1*100 e/30 | 4 rounds of 4 × 50 m at 200 m pace, every 1:00 down to 0:45 | o:ray-looze-200-breast-pace
raleigh | Three gears, then race pace | Vince Raleigh, Zac Stubblety-Cook | AUS | race | breast | 3 | 3*100 a/20:free; 2*100 t/20:free; 1*100 v/20:free; 6*50 r200/20; 1*100 e/30 | 3 to 4 rounds: 6 × 100 m up the zones, 6 × 50 m at 200 m pace | swimspam
bohl | Front-end speed | Michael Bohl, Emma McKeon | AUS | race | own | 4 | 1*50 fe/30; 1*50 bk/30; 1*50 r100/40; 1*300 a/30:free | 4 rounds: 3 × 50 m with longer and longer fast parts, 300 m easy | swimspam
campbell | Sprint pace into 200 pace | Clark Campbell, Kansas | USA | race | own | 4 | 4*25 r100/25; 3*50 r200/25; 2*25 r100/25; 1*100 e/40 | 4 rounds: 4 × 25 m, 3 × 50 m, 2 × 25 m, 100 m easy | epic
vergnoux | Max 100, strong 300 | Fred Vergnoux, Summer McIntosh | FRA/CAN | race | free | 5 | 1*100 v/60; 1*300 t/60 | 6 rounds of 100 m all out and 300 m | o:vergnoux-mcintosh-100-300-rounds
salo | Broken 400s | Dave Salo | USA | race | free | 5 | 1*200 r400/15; 1*200 a/30 | 5 × 400 m, the fast part gets shorter each time | o:dave-salo-broken-400s
bowman100 | 100 fast, 100 easy | Bob Bowman | USA | race | own | 8 | 1*100 v/30; 1*100 e/60 | 8 to 10 × 100 m fast and 100 m easy, every 4:00 | o:bowman-fast-easy-100s
dean | All-out 50s | Tom Dean | GBR | spd | own | 1 | 10*50 m/120 | 10 to 16 × 50 m all out, full rest | o:dean-lactate-tolerance-50s
ponti50 | 12 × 50 off the blocks | Noè Ponti | SUI | spd | own | 1 | 12*50 m/110 | 12 × 50 m from the block, all out every 2:30 | o:ponti-12x50-off-the-blocks
kos8 | 8 × 50 on long rest | Hubert Kós | HUN | spd | own | 1 | 8*50 m/150 | 8 × 50 m all out, from a dive and from a push in turn | o:kos-8x50-all-out-long-rest
morgan | Saturday 100s | Oliver Morgan | GBR | spd | own | 1 | 6*100 m/240 | 6 × 100 m all out every 6:00 | o:morgan-6x100-max-on-6
wasick | Sprint 25s | Katarzyna Wasick | POL | spd | own | 1 | 20*25 m/40 | 20 × 25 m sprint from a dive every 0:30, no breathing. Breathe normally here | o:wasick-20x25-no-breath-dives
tribuntsov | Easy out, fast back | Ralf Tribuntsov | EST | spd | own | 4 | 3*50 eb/35; 1*200 e/60 | Rounds of 3 × 50 m: easy out, back at 80, 90 and 100% | o:tribuntsov-3x50-build-rounds
kato | Forty points | Kotomi Kato | JPN | spd | own | 1 | 4*50 m/150 | Up to 4 × 50 m against the clock, done at 40 points | o:kato-point-dash-50s
schneider | Two fast 50s | Josh Schneider | USA | spd | own | 5 | 2*50 m/60; 1*100 e/90 | 6 to 8 rounds of 2 × 50 m fast, 3 min rest | o:schneider-dive-50s
behm | Countdown 25s | Herbie Behm | USA | spd | own | 1 | 3*25 e/10; 1*25 r50/20; 3*25 e/10; 1*25 r50/20; 3*25 e/10; 1*50 r100/60; 2*25 e/10; 1*25 r50/20; 2*25 e/10; 1*25 r50/20; 1*50 r100/60; 1*25 e/10; 1*25 r50/20; 1*25 e/10; 1*25 r50/20; 1*50 r100/60 | 16, 12 and 8 × 25 m: every 4th, 3rd, 2nd fast, each block ending with 50 m all out | o:behm-100-countdown-25s
kredich | Easy speed | Matt Kredich | USA | spd | own | 1 | 12*25 r100/50 | 12 × 25 m just under top speed, as relaxed as possible | o:kredich-easy-speed-25s
bowman2468 | 2, 4, 6, 8 fast 50s | Bob Bowman | USA | spd | own | 1 | 2*50 e/15; 2*50 h/20; 2*50 e/15; 4*50 h/20; 2*50 e/15; 6*50 h/20; 2*50 e/15; 8*50 h/20 | 2, 4, 6 and 8 × 50 m fast every 0:50, 2 × 50 m easy between | o:bowman-2-4-6-8-speed-50s
hawke | Breakouts | Brett Hawke | AUS/USA | spd | own | 3 | 8*25 bk/35; 1*100 e/30 | Rounds of 10 × 25 m, 5 s less on the clock each round | epic
kds | Kick, drill, swim | Bob Bowman, Hubert Kós | USA/HUN | tech | own | 8 | 1*50 kf/40; 1*50 d/30; 1*50 h/40 | 8 rounds of 50 m kick, drill and swim, each every 1:30 | o:bowman-kds-speed-rounds
gemmell | Hundreds, then 50s in three parts | Erin Gemmell | USA | tech | own | 1 | 3*100 k/20; 3*100 d/20; 3*100 ds/25; 4*50 k/15; 4*50 d/15; 4*50 h/25 | 3 × (100 kick, 100 drill, 100 swim), 8 × (50 kick, 50 drill, 50 fast) | o:gemmell-kick-drill-swim
rate | Fast arms, long arms | YourSwimLog | CAN | tech | free | 3 | 8*25 h/25; 5*100 c/15; 1*300 e/30 | 3 rounds: 8 × 25 m quick strokes, 5 × 100 m long strokes, 300 m very slow | epic
pontiuw | Underwater 25s | Noè Ponti | SUI | kick | own | 1 | 12*25 u/40 | 16 × 25 m underwater with fins | o:ponti-16x25-underwater-fins
murphy | Eight good dolphin kicks | Ryan Murphy | USA | kick | own | 2 | 8*25 u/40; 1*100 e/30 | 8 × 25 m dolphin kick, smaller and quicker | o:ryan-murphy-underwater-8x25
swkick | Kick down the distances | Swimming World | USA | kick | own | 1 | 6*100 k/20; 6*75 k/20; 6*50 kf/20; 6*25 kf/20 | 6 × 100, 6 × 75, 6 × 50, 6 × 25 m kick | https://www.swimmingworldmagazine.com/news/swimming-world-set-of-the-week-descend-and-hold-kick-pace/
kick30 | Thirty kicking 50s | YourSwimLog | CAN | kick | own | 1 | 4*50 k/20; 1*50 kf/20; 4*50 k/20; 1*50 kf/20; 4*50 k/20; 1*50 kf/20; 4*50 k/20; 1*50 kf/20 | 30 × 50 m kick every 0:55, every 5th all out | epic
kosim | Medley on a short clock | Hubert Kós | HUN | im | im | 1 | 6*200 t/30 | 12 × 400 m medley every 5:30 | o:kos-12x400-im
wesley | Medleys on a falling clock | Phoebe Bacon | USA | im | im | 1 | 3*200 a/35; 3*200 t/30; 2*200 v/30 | 10 × 200 m medley, less rest every time | o:phoebe-bacon-the-wesley
lochte | Butterfly to medley | Ryan Lochte, Gregg Troy | USA | im | im | 3 | 2*50 h/30:fly; 2*50 b/20:back; 1*100 a/20:free; 1*200 v/60 | 4 rounds: 2 × 100 m butterfly, 2 × 50 m backstroke, 100 m freestyle, 400 m medley | o:lochte-troy-brutal-im
four50 | One stroke at a time | Bob Bowman | USA | im | own | 1 | 6*50 b/20:fly; 1*100 e/20:free; 6*50 b/20:back; 1*100 e/20:free; 6*50 b/20:breast; 1*100 e/20:free; 6*50 b/20:free | 2 × (6 × 50 m, 3 × 100 m easy) in each stroke | o:bowman-four-stroke-50s
flyfree | Five freestyle, five butterfly | Bob Bowman | USA | im | own | 3 | 5*50 a/12:free; 5*50 h/20:fly | 30 × 50 m every 0:35, five freestyle and five butterfly in turn | o:bowman-30x50-free-fly-finisher
backlad | 300, 200, 100 strong | Claire Curzan | USA | race | own | 1 | 1*300 v/60; 1*200 e/40; 1*200 v/60; 1*200 e/40; 1*100 v/60; 1*100 e/40 | 300, 200, 100 m backstroke fast, easy swimming between | o:curzan-300-200-100-back
`;
const url = s => s === 'epic' ? EP : s === 'swimspam' ? SP : s.startsWith('o:') ? OL + s.slice(2) : s;
const LIST = RAW.trim().split('\n').map(l => { const [id, name, who, at, goal, st, max, rec, orig, src0] = l.split(' | '), src = src0.replace(/^\?/, ''); return { half: src !== src0, id, name, who, at: at.split('/'), goal, st, max: +max, rec, orig, src: url(src), web: src.startsWith('o:') ? 'Openlane' : src === 'epic' ? 'YourSwimLog' : src === 'swimspam' ? 'SwimSpam' : new URL(src).hostname.replace(/^(www|paper|zhuanlan)\./, '') }; });
const items = r => r.split('; ').map(x => { const m = /^(\d+)\*(\d+) ([a-z]+\d*)(?:\/(\d+))?(?::(\w+))?$/.exec(x); if (!m || !CODE[m[3]]) throw Error('recipe: ' + x); return { n: +m[1], d: +m[2], c: m[3], rest: m[4] ? +m[4] : CODE[m[3]][3], st: m[5] || '' }; });
for (const s of LIST) s.items = items(s.rec);
const GOAL = { end: ['Endurance', 'AER'], thr: ['Threshold', 'THR'], race: ['Race pace', 'RP'], spd: ['Speed', 'SPD'], tech: ['Technique', 'TECH'], kick: ['Kick', 'TECH'], im: ['Medley', 'AER'] };
const LAND = { AUS: 'Australia', USA: 'United States', GER: 'Germany', NED: 'Netherlands', GBR: 'Great Britain', RUS: 'Russia', FRA: 'France', ITA: 'Italy', IRL: 'Ireland', CAN: 'Canada', RSA: 'South Africa', JPN: 'Japan', HUN: 'Hungary', SGP: 'Singapore', CHN: 'China', ROU: 'Romania', CZE: 'Czechia', SUI: 'Switzerland', POL: 'Poland', EST: 'Estonia' };
/* weekly variety for the plan: these join the plan's own main sets */
const PLAN = { THR: ['ledecky', 'coetze', 'wiffen300', 'cvl'], AER: ['popov', 'morini', 'guy1000', 'hackett30'], SPD: ['tribuntsov', 'kredich'], TECH: ['kds', 'rate'] };
return { CODE, LIST, GOAL, LAND, PLAN, get: id => LIST.find(s => s.id === id) };
})();
/* Whole sessions, not only a main set. Each block is [name, rounds]; a round is [n, d, words, zone, pace, rest, extra].
   {S} is the swimmer's stroke. gear: named only if the swimmer has it. When scaled, rounds are cut or repeated. */
const UP = 'Come up whenever you need air. Never train breath-holding.', kicks = n => `${n} dolphin kicks, then `;
Sets.LIST.unshift({ id: 'uwk29', name: 'Underwater speed', who: 'Club session, 29 December 2026', at: ['USA'], goal: 'spd', st: 'own', max: 1, half: false, src: '', web: 'the session sheet you sent', items: [],
  orig: '3,450 in total: 1,000 warm-up, 900 kick, 600 underwater, 300 all-out efforts, 450 fast finish, 200 easy',
  full: [
    ['Warm-up', 1, [[[1, 300, 'Any stroke, relaxed', 'Z1', 1.22, 15], [6, 50, 'Kick, drill and swim in turn', 'Z1', 1.4, 15]]]],
    ['Wake-up speed', 2, [[[2, 25, 'Freestyle, change speed within each rep', 'Z2', 1.1, 15], [1, 25, 'Dolphin kick, underwater for as long as you are comfortable, then easy', 'Z2', 1.3, 20, { note: UP }], [1, 25, 'Freestyle, fast', 'Z5', .9, 20]]]],
    ['Build speed', 1, [[[4, 50, 'Freestyle, build speed within each rep', 'Z2', 1.08, 15]]]],
    ['Kick', 3, [[[1, 150, '25 m dolphin kick, 25 m swim with 5 underwater kicks off the wall', 'Z2', 1.35, 25], [3, 50, 'Underwater kick to 12.5 m, then strong kick: one rep on your side, one on your back, one on your front', 'Z3', 1.4, 15, { note: UP }]]]],
    ['Main set: underwater speed', 2, [[[4, 25, 'Quick underwater kicks, then a drill you choose: 9, 7, 7, 5 kicks', 'Z3', 1.2, 25, { gear: 'fins', note: UP }], [4, 25, 'Underwater kick all out, break out with one stroke, then easy: 9, 7, 7, 5 kicks', 'Z5', 1.1, 30, { mix: 15, note: UP }], [1, 100, 'Freestyle, long strokes', 'Z1', 1.18, 45]]]],
    ['Power', 3, [8, 6, 4].map((k, r) => [[3, 25, kicks(k) + (4 + r) + ' stroke cycles all out, easy to the wall', 'Z5', 1, 60, { mix: 20, gear: r < 2 ? 'fins' : 'fins paddles' }], [2, 25, '{S}, all out from a push, no gear', 'Z5', .85, 30], [1, 50, 'Freestyle, very easy', 'Z1', 1.35, 25]])],
    ['Fast finish', 2, [[[1, 75, '{S}, fast, hold your speed off every wall', 'Z5', .88, 45, { note: 'Round 2 should be faster than round 1.' }], [1, 100, 'Freestyle, moderate and even', 'Z2', 1.06, 15], [1, 50, 'Freestyle, very easy', 'Z1', 1.35, 25]]]],
  ] });
if (typeof module !== 'undefined') module.exports = Sets;
