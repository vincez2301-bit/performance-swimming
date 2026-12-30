/* Plan engine: calculation only, no interface code. Times in seconds, distances in meters. */
const Swim = (() => {
const pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const SRC = {
  can: ['Swimming Canada', 'https://www.swimming.ca/en/masters/fitness/drills/'],
  usms: ['U.S. Masters Swimming', 'https://www.usms.org/fitness-and-training/articles-and-videos/videos/freestyle-evolution-drill-progression'],
  hinge: ['U.S. Masters Swimming', 'https://www.usms.org/fitness-and-training/articles-and-videos/videos/try-this-drill-to-improve-your-freestyle-technique'],
  back: ['U.S. Masters Swimming', 'https://www.usms.org/fitness-and-training/articles-and-videos/articles/how-to-fix-three-common-backstroke-mistakes'],
  tri: ['TRI247', 'https://www.tri247.com/guides/front-crawl-swim-drills'],
  misca: ['MISCA, 2026 butterfly lecture', 'https://www.gomotionapp.com/misca/UserFiles/File/Clinic/butterfly-lecture-misca-2026_095015.pdf']
};
const STROKES = { free: 'Freestyle', back: 'Backstroke', breast: 'Breaststroke', fly: 'Butterfly' };
/* id: [stroke, name, how to, right feel, source (empty = common coaching practice)] */
const DRILLS = {
  scull: ['free', 'Front scull', 'Lie face down, arms forward, elbows high, fingers pointing down. Sweep the forearms out and in with a light kick.', 'Steady water pressure on your palms and forearms.', 'usms'],
  fist: ['free', 'Closed fist', 'Swim normal freestyle with closed fists. Open your hands for the second half of each 50 m.', 'The forearm is the paddle. The water feels much thicker once you open your hands.', 'can'],
  dog: ['free', 'Long dog paddle', 'Pull as in freestyle but recover under the water. Reach fully before you bend the elbow.', 'Fingers tip down first while the elbow stays high and still.', 'usms'],
  hinge: ['free', 'Hinge drill', 'Like catch-up, split into three beats: reach long, hinge the elbow, pull through. Pause very briefly between beats.', 'The forearm is vertical before the shoulder starts to pull.', 'hinge'],
  catchup: ['free', 'Catch-up', 'Keep one arm straight out front until the other finishes a full stroke, then switch.', 'Your body stays long and the pull is never rushed.', 'tri'],
  side: ['free', 'Side kick', 'Lie on your side, lower arm extended, face down. Turn your chin slightly to breathe, then look down again.', 'Hips near the surface, head and spine in one line.', 'can'],
  six: ['free', '6-kick switch', 'Kick six beats on your side, take one stroke and roll to the other side. Repeat.', 'The roll starts from the hips, not the shoulders.', 'can'],
  onearm: ['free', 'One-arm free', 'Hold one arm at your hip, swim with the other and breathe toward the stroking arm. Switch every 25 m.', 'A full roll on the resting side too.', 'can'],
  finger: ['free', 'Finger trail', 'As the arm recovers, let your fingertips skim the surface close to your body.', 'High elbow, loose hand, entry in line with the shoulder.', 'can'],
  dolfree: ['free', 'Free with dolphin kick', 'Swim freestyle arms with one dolphin kick at each hand entry.', 'Quick stroke rate and an early catch.', 'can'],
  vkick: ['free', 'Vertical kick', 'Stay upright in deep water with arms crossed. Kick small and fast for 20 seconds, rest 20 seconds. Have someone next to you.', 'Power from the hips, loose ankles, equal effort both ways.', ''],
  bthree: ['free', 'Breath pattern 3-5-3', 'Breathe every 3 strokes, then 5, then 3 within a 50 m rep. Exhale steadily under water and breathe whenever you need air.', 'One goggle lens stays in the water as you breathe.', ''],

  cup: ['back', 'Cup on head', 'Balance a half-full cup on your forehead and kick on your back. Every six kicks roll the shoulders a quarter turn, then add the arms.', 'The head stays still while the shoulders roll around it.', 'can'],
  twelve: ['back', '12-kick switch', 'Lie on your side with your face out of the water. Kick 12 beats, then pull with one arm to roll to the other side.', 'As long as you can be, with a tight core.', 'can'],
  twostep: ['back', 'Two-step recovery', 'Stop with the arm vertical, count to five, lower it, then complete the recovery and entry.', 'Little finger enters first, arm straight from the shoulder.', 'can'],
  elev: ['back', '11 and 1 entry', 'Swim easy backstroke and place each hand wider than the shoulder, at 11 and 1 on a clock face.', 'If it feels too wide, it is usually right.', 'back'],
  backone: ['back', 'Single-arm back', 'One arm at your side, swim with the other. The resting shoulder clears the water before the other hand catches.', 'Hips and shoulders roll together.', ''],
  backkick: ['back', 'Streamline back kick', 'Arms in streamline behind your head, kick on your back. Knees stay under the surface.', 'Toes make the surface boil and hips stay high.', ''],

  wiper: ['breast', 'Windshield wiper', 'Lie face down, elbows near the surface, wrists below elbows. Sweep the forearms outward, then let them return.', 'Elbows stay still and only the forearms work.', 'can'],
  glide: ['breast', 'Glide and rock', 'Practice the glide position and the breathing position, spending twice as long in the glide.', 'Hips move forward toward the hands and the body is straight as you kick.', 'can'],
  brback: ['breast', 'Breast kick on back', 'Lie on your back, knees shoulder-width apart. Bring your heels to your hands, then sweep the legs together.', 'Knees stay inside the feet and under the water.', 'can'],
  brfist: ['breast', 'Fist breaststroke', 'Swim breaststroke with closed fists, elbows high through the outsweep.', 'Pressure on the forearms, and the hands never pull past the shoulders.', 'can'],
  twokick: ['breast', '2 kicks 1 pull', 'One arm cycle, two kicks. Stay straight under the surface for the second kick.', 'Finish the kick before the hands separate.', ''],
  pullout: ['breast', 'Pullout', 'Push off, glide, pull down to your thighs with one dolphin kick, recover the hands close to your body, kick and surface.', 'You surface while you still have speed.', ''],

  bodyfly: ['fly', 'Surface dolphin kick', 'Arms at your sides, legs together. Undulate from the chest down with nearly straight knees.', 'As the chest presses down, the hips rise.', 'can'],
  onefly: ['fly', 'Single-arm fly', 'One arm forward, swim with the other, breathe to the front, two kicks per cycle.', 'First kick as the hand enters, second as it leaves.', 'can'],
  rlb: ['fly', '2-2-2', 'Two strokes with the right arm, two with the left, two with both.', 'The rhythm does not change when you go to both arms.', 'misca'],
  fourk: ['fly', '4 kicks 1 pull', 'Four kicks with arms extended, then one full arm cycle.', 'A full second kick as you push the water back.', 'misca'],
  skip: ['fly', 'Pause on entry', 'Pause for a beat after the hands enter, let the chest slide forward, then catch.', 'You slide forward, not down.', 'misca'],
  varfly: ['fly', 'Variable entry', 'Try entries with the hands 50 cm apart, then 25 cm, then touching.', 'Pick the width that gives the quickest catch.', 'can'],

  stream: ['all', 'Streamline push', 'One hand over the other, upper arms against your ears, chin tucked. Push off, glide and start stroking only once you surface.', 'No bubbles around your head and shoulders.', 'can'],
  uw: ['all', 'Underwater dolphin', 'After the push, take 4 to 6 small fast kicks and surface. Never strain to hold your breath, and always have someone watching.', 'Equal force on the up-kick and the down-kick.', ''],
  turn: ['all', 'Fast turns', 'Swim into the wall from 7 to 10 m out at race pace, turn, surface and swim another 5 m.', 'No breath on the last stroke in or the first stroke out.', '']
};
const FAULTS = {
  free: [['catch', 'Dropped elbow, slipping catch', ['scull', 'dog', 'fist', 'hinge']], ['sink', 'Sinking legs and hips', ['side', 'six', 'vkick']], ['rot', 'Too little or uneven roll', ['six', 'onearm', 'side']], ['cross', 'Hand crosses over at entry', ['finger', 'six', 'dog']], ['breath', 'Head lifts to breathe', ['side', 'bthree', 'onearm']], ['rush', 'Short, rushed stroke', ['catchup', 'hinge', 'finger']], ['rate', 'Slow rate, long glide', ['dolfree', 'dog', 'fist']], ['kick', 'Weak or costly kick', ['vkick', 'side', 'dolfree']]],
  back: [['head', 'Moving head', ['cup', 'backkick']], ['cross', 'Hand crosses behind the head', ['elev', 'twostep']], ['rot', 'Too little shoulder roll', ['twelve', 'backone', 'cup']], ['sink', 'Hips sink, sitting in the water', ['backkick', 'twelve']], ['catch', 'Shallow catch', ['backone', 'elev']]],
  breast: [['kick', 'Wide knees, weak kick', ['brback', 'twokick']], ['time', 'Arms and legs overlap, no glide', ['glide', 'twokick']], ['pull', 'Pull too wide or past the shoulders', ['wiper', 'brfist']], ['pout', 'Weak pullout', ['pullout', 'stream']]],
  fly: [['second', 'Missing second kick', ['fourk', 'onefly']], ['deep', 'Diving too deep, too much bounce', ['skip', 'varfly', 'bodyfly']], ['breath', 'Lifting high to breathe, hips drop', ['onefly', 'rlb']], ['rhythm', 'Rhythm breaks when tired', ['rlb', 'fourk', 'bodyfly']]]
};
const COMMON = [['turn', 'Slow turns', ['turn', 'stream']], ['uw', 'Short underwaters', ['uw', 'stream']]];
const faultsFor = st => FAULTS[st].concat(COMMON);

/* ---------- coaching styles ----------
   ev: suitable events. orig: the original set from the source. ours: how this site scales it down (site convention). */
const COACHES = {
  bowman: { name: 'Bob Bowman', who: 'Coach of Michael Phelps and Léon Marchand, now leading the University of Texas', ev: [100, 200, 400, 800, 1500],
    idea: ['Set the energy systems for the week first, then fit strokes and skills around them.', 'Control the send-off, because rest decides which system you train: about 10 seconds after 100 m, 20 seconds after 200 to 300 m.', 'Time your kick sets and progress them just like swimming.', 'Lift after swimming so the pool work stays sharp.'],
    orig: '10 × 300 m, descending 1 to 3 and then holding; 100 m fast plus 100 m easy every 4 minutes, 4, 8 or 10 times.', ours: 'Threshold sessions use descending 300s. Every other week after the base phase, race pace sessions use 3 to 8 rounds of 100 fast, 100 easy. Kick comes right after the main set.',
    warn: 'The original structure is 9 sessions a week for Olympians, so the volume here is much lower.',
    src: [['SwimSpam, notes from a Bowman talk', 'https://www.swimspam.com/p/bob-bowman-s-weekly-energy-zone-structure-example-workouts/'], ['OpenLane, 12 Bowman sets', 'https://www.tryopenlane.com/legendary-sets/people/bob-bowman']] },
  urbanchek: { name: 'Jon Urbanchek', who: 'Longtime head coach at the University of Michigan and creator of the color system', ev: [200, 400, 800, 1500],
    idea: ['Each color is an intensity: white and pink are aerobic, red is threshold, blue is above threshold, purple is race pace.', 'Early season is mostly white, pink and red. Blue and purple come in mid-season.', 'Purple is about 7% faster than red and needs 30 to 90 seconds of rest.'],
    orig: 'Red rests 15 to 20 seconds, blue 20 to 30, purple 30 or more. A set that mixes colors is called a rainbow.', ours: 'The base phase uses red only. After that each round is 4 × 100 red, 2 × 100 blue and 1 × 100 purple, with red set to your CSS.',
    warn: 'The source gives no pace for blue. This site sets it 3.5% faster than red, between red and purple.',
    src: [['Swim Like A. Fish, the Urbanchek color system', 'https://swimlikeafish.org/jon-urbancheks-workouts-learning-the-color-system']] },
  salo: { name: 'Dave Salo', who: 'Former head coach at the University of Southern California, author of SprintSalo', ev: [100, 200, 400],
    idea: ['To race fast, do most of your training at race pace.', 'Swap long, slow sets for short, fast ones.', 'Build fatigue with 25s first, then try to hold race pace for 75 m.'],
    orig: '25s on 5 to 10 seconds of rest to build fatigue, then 75 m at 200 m race pace.', ours: 'Each round is 4 × 25 m fast, then 75 m at your race pace. Endurance sets become many 50s on short rest.',
    warn: 'The source shows rep counts only in an image, so this site chose the number of rounds. Some principles come from a coach who worked with him.',
    src: [['YourSwimLog, a Salo 200 m set', 'https://yourswimlog.com/?p=20584'], ['Asphalt Green, Matt Donovan on Salo', 'https://asphaltgreen.org/blog/masters-coach-matt-shares-experience-working-with-olympic-coach']] },
  marshall: { name: 'Mel Marshall', who: 'Coach of Adam Peaty', ev: [50, 100, 200],
    idea: ['Three things make a good breaststroker: kick, timing and power.', 'Very short sprints, near-full recovery, many repeats.', 'Every movement in the water starts from the core.'],
    orig: '40 × 25 m every 60 seconds; and 20 × 100 m in blocks of 4 threshold, 1 recovery, 3 near VO2 max, 2 recovery.', ours: 'Speed sessions have 10 to 24 × 25 m on 60 seconds or more. Threshold sessions have 1 or 2 blocks of 10 × 100 m.',
    warn: 'Peaty was swimming about 50 km a week at the time. Do not try to match all 40 reps.',
    src: [["Men's Health UK, 2020", 'https://www.pressreader.com/uk/mens-health-uk/20200701/282574495310893'], ['Swim England, Mel Marshall', 'https://swimming.org/sport/mel-marshall-blogs-coaching-career']] },
  hawke: { name: 'Brett Hawke', who: 'Coach of César Cielo and Bruno Fratus', ev: [50, 100],
    idea: ['Train first-50 speed and back-half speed separately.', 'Mix 100 m race pace with fast kicking in the same round.', 'A good turn is free speed.'],
    orig: '4 rounds: 8 × 25 at 100 pace every 30 seconds, 100 fast kick, 75 fast from the block, 100 easy (yards).', ours: '1 to 3 rounds with the same structure, in meters. Send-offs adjust to your speed, with no paddles.',
    warn: 'This is a very hard speed endurance set. Once a week at most.',
    src: [['SwimSwam, sprint workouts', 'https://swimswam.com/sprint-swim-workouts/'], ['Brett Hawke blog', 'https://bretthawke.squarespace.com/blog/mastering-sprint-freestyle-tips-for-coaches-and-elite-swimmers']] },
  lane: { name: 'Tim Lane and Cam McEvoy', who: 'Coach and swimmer behind the Paris Olympic 50 m freestyle gold', ev: [50],
    idea: ['Sprint technique has to be practiced at sprint speed.', 'Build strength in the gym, then carry it into the water with resisted swimming.', 'Very little volume, with planned recovery so every session is high quality.'],
    orig: '5 to 6 efforts of 15 to 20 m building from 70% to max, 3 starts, plus resisted 10s. About 2 km a week at most.', ours: 'Speed sessions follow this pattern. Aerobic fill is removed, and threshold and endurance sessions become technique. Total volume is still far above McEvoy because you need the drills. Add 2 to 3 gym sessions.',
    warn: 'McEvoy had years of aerobic base before he cut volume. It suits the 50 m only, and not beginners.',
    src: [['YourSwimLog, how McEvoy trains', 'https://www.yourswimlog.com/?p=44270'], ['Swim Smooth, analysis', 'https://blog.swimsmooth.com/p/cameron-mcevoy-the-worlds-fastest']] }
};
const coachOf = p => { const c = COACHES[p.coach]; return c && c.ev.includes(p.event) && !(p.coach === 'lane' && p.level === 1) ? p.coach : ''; };

/* ---------- age groups ----------
   days, mins, gym: upper limits. rest: rest factor. rp: race pace volume factor. */
const STAGES = [
  { id: 'a1', min: 18, max: 39, name: 'Adult', days: 6, mins: 120, gym: 3, rest: 1, rp: 1, idea: 'The full plan, based on your event, goal and progress.' },
  { id: 'a2', min: 40, max: 59, name: 'Masters', days: 6, mins: 120, gym: 3, rest: 1.15, rp: .9, idea: 'Keeps intensity and strength, with longer rest between fast reps and at most three hard sessions a week.' },
  { id: 'a3', min: 60, max: 99, name: 'Masters 60+', days: 5, mins: 90, gym: 2, rest: 1.4, rp: .75, idea: 'At most two hard sessions a week, more frequent easy weeks, added balance work and no jumps.' }
];
const stageOf = age => STAGES.find(x => age >= x.min && age <= x.max) || null;

/* ---------- time ---------- */
const parse = s => {
  /* accepts 1:08,5 · 1.08.5 · 1'08"5 · 1m08 · 30.2 s */
  s = String(s ?? '').trim().toLowerCase().replace(/\s*(seconds|sec|s)$/, '').replace(/\s*(min|m|p|['’′])\s*/, ':').replace(/["”″,]/g, '.').replace(/^(\d+)\.(\d{2})\.(\d+)$/, '$1:$2.$3');
  if (!/^(\d+:)?\d{1,3}(\.\d+)?$/.test(s)) return NaN;
  const a = s.split(':').map(Number);
  return a.length === 2 ? (a[1] < 60 ? a[0] * 60 + a[1] : NaN) : a[0];
};
const fmt = (s, dec = 0) => {
  const k = 10 ** dec; s = Math.round(s * k) / k;
  const m = Math.floor(s / 60), r = (s - m * 60).toFixed(dec);
  return m ? m + ':' + r.padStart(dec ? 3 + dec : 2, '0') : r + (dec ? '' : ' s');
};
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const day = (s, n = 0) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d + n); };
const monday = s => { const d = day(s); return iso(day(s, -((d.getDay() + 6) % 7))); };

/* ---------- intensity zones ---------- */
const TOFREE = { free: 1, back: 1.12, breast: 1.25, fly: 1.07 };
function metrics(p) {
  const pb = parse(p.pb), tg = parse(p.target), a = parse(p.t200), b = parse(p.t400), err = [], G = stageOf(p.age);
  if (!G) return { pb, tg, css: 120, est: true, gain: 0, err: ['Enter an age from 18 to 99.'] };
  if (!(pb > 0)) err.push('Enter your current time, for example 1:08.5.');
  if (!(tg > 0)) err.push('Enter your goal time, for example 1:05.');
  if (pb > 0 && p.event / pb > 2.4) err.push('Your current time is faster than the world record. Check the number.');
  if (tg > 0 && p.event / tg > 2.4) err.push('Your goal is faster than the world record. Check the number.');
  if (tg > pb) err.push('Your goal is slower than your current time.');
  let css, est = false;
  if (p.t200 || p.t400) {
    if (!(a > 0 && b > 0)) err.push('The CSS test needs both times, 200 m and 400 m freestyle. If you have not tested, leave both empty.');
    else if (b <= 2 * a) err.push('The 400 m time must be more than twice the 200 m time. The 200 m may not have been all out.');
    else css = (b - a) / 2;
  }
  if (!css && pb > 0) { est = true; css = pb / TOFREE[p.stroke] * (1500 / p.event) ** 1.07 / 15; }
  if (css && (css < 50 || css > 240)) err.push('The calculated CSS pace looks wrong (' + fmt(css) + '/100 m). Check your times.');
  return { pb, tg, css, est, err, gain: (pb - tg) / pb * 100 };
}
const ZONES = [
  ['Z1', 'Recovery', 1.18, 1.3, 'Warm-up, cool-down, drills', '2-3'],
  ['Z2', 'Aerobic base', 1.07, 1.14, 'Long swims, you can speak in short sentences at rest', '4-5'],
  ['Z3', 'Threshold (CSS)', 0.99, 1.03, 'Sets of 100 to 400 m, short rest', '6-7'],
  ['Z4', 'Above threshold', 0.92, 0.97, 'Hard 50s to 100s', '8'],
  ['Z5', 'Race pace and max', 0, 0.91, '15 to 50 m, full rest', '9-10']
];
const zones = css => ZONES.map(z => ({ id: z[0], name: z[1], lo: css * z[2], hi: css * z[3], use: z[4], rpe: z[5] }));
/* Race pace: add back the 1.5 s start advantage, then split evenly, like averaging the laps without a start. */
const racePace = (t, D, d) => (t + 1.5) / D * d;
const group = e => e <= 100 ? 'sprint' : e <= 400 ? 'mid' : 'dist';

/* ---------- cycle ---------- */
const PH = { base: 'Base', build: 'Build', spec: 'Specific', taper: 'Taper' };
/* Monday to Wednesday races: race week is too short, so the taper peaks in the week before. */
function season(W, every = 4, stub = false) {
  if (stub && W > 1) return season(W - 1, every).concat({ i: W - 1, ph: 'taper', deload: false, vol: .42 });
  const tp = W >= 8 ? 2 : 1, rest = W - tp, b = Math.max(1, Math.round(rest * .4)), c = Math.max(1, Math.round(rest * .35)), out = [];
  for (let i = 0; i < W; i++) {
    const ph = i >= rest ? 'taper' : i < b ? 'base' : i < b + c ? 'build' : 'spec';
    const deload = ph !== 'taper' && (i + 1) % every === 0 && i < rest - 1;
    let vol = ph === 'base' ? .85 + .15 * Math.min(1, i / Math.max(1, b - 1)) : ph === 'build' ? 1 : .92;
    if (deload) vol *= .7;
    if (ph === 'taper') vol = i === W - 1 ? .42 : .6;
    out.push({ i, ph, deload, vol });
  }
  return out;
}
const TYPES = {
  SPD: ['Speed and power', 'hard'], RP: ['Race pace', 'hard'], THR: ['Threshold', 'mid'],
  AER: ['Aerobic endurance', 'easy'], TECH: ['Technique', 'easy'], TEST: ['Time trial', 'hard'], ACT: ['Race primer', 'easy']
};
const MIX = {
  sprint: [['RP'], ['SPD', 'RP'], ['SPD', 'TECH', 'RP'], ['SPD', 'THR', 'RP', 'TECH'], ['SPD', 'TECH', 'RP', 'THR', 'SPD'], ['SPD', 'THR', 'RP', 'TECH', 'SPD', 'AER']],
  mid: [['RP'], ['THR', 'RP'], ['THR', 'TECH', 'RP'], ['THR', 'SPD', 'TECH', 'RP'], ['THR', 'SPD', 'TECH', 'RP', 'AER'], ['THR', 'SPD', 'TECH', 'RP', 'AER', 'THR']],
  dist: [['THR'], ['THR', 'AER'], ['THR', 'RP', 'AER'], ['THR', 'TECH', 'RP', 'AER'], ['THR', 'TECH', 'RP', 'SPD', 'AER'], ['THR', 'TECH', 'RP', 'SPD', 'THR', 'AER']]
};
/* Short on endurance: add a threshold session, but the 50 and 100 m never lose their only speed session. */
const keepSpd = (m, p) => group(p.event) === 'sprint' && m.filter(x => x === 'SPD').length < 2;
const addThr = (m, p, swap) => { if (m.includes('SPD') && !keepSpd(m, p)) swap(['SPD'], 'THR'); else if (!m.includes('THR')) swap(['TECH', 'AER'], 'THR'); };
function mix(p, wk, A) {
  const G = stageOf(p.age), n = Math.min(6, p.days.length), m = MIX[group(p.event)][n - 1].slice();
  const easy = x => x === 'AER' || x === 'TECH';
  /* with 4 or more sessions, always keep at least one easy */
  const swap = (from, to) => { for (const f of from) { const i = m.lastIndexOf(f); if (i >= 0 && m.length > 2 && !(m.length > 3 && easy(f) && !easy(to) && m.filter(easy).length < 2)) { m[i] = to; return; } } };
  if (p.focus === 'tech' && !(m.filter(x => x === 'TECH').length > 1)) swap(['AER', 'THR', 'SPD'], 'TECH');
  if (p.focus === 'speed') swap(['AER', 'TECH', 'THR'], 'SPD');
  if (p.focus === 'endur') swap(['TECH', 'SPD'], 'AER');
  if (p.focus === 'bal' && A.lim && coachOf(p) !== 'lane' && (wk.ph === 'base' || wk.ph === 'build') && wk.i % 2 === 0) A.lim === 'endur' ? addThr(m, p, swap) : swap(['AER', 'TECH', 'THR'], 'SPD');
  if (wk.ph === 'base' && n >= 5 && group(p.event) !== 'sprint') { const i = m.indexOf('RP'); if (i >= 0) m[i] = 'THR'; }
  if (coachOf(p) === 'lane') m.forEach((x, i) => { if (x === 'THR' || x === 'AER') m[i] = 'TECH'; });
  /* masters: cap hard sessions, dropping threshold first, then speed */
  const top = G.id === 'a3' ? 2 : G.id === 'a2' ? 3 : 9;
  for (const f of ['THR', 'SPD', 'THR', 'SPD', 'SPD']) if (m.filter(x => /THR|SPD|RP/.test(x)).length > top && m.includes(f)) m[m.lastIndexOf(f)] = m.includes('TECH') ? 'AER' : 'TECH';
  if (wk.deload) { const i = m.indexOf('THR') >= 0 ? m.lastIndexOf('THR') : top < 9 && m.includes('SPD') ? m.lastIndexOf('SPD') : top < 9 && m.includes('RP') ? m.lastIndexOf('RP') : m.length - 1; m[i] = 'TEST'; }
  return order(m, p.days);
}
/* Order session types by the gaps between days, including Sunday to Monday, to avoid back-to-back hard sessions.
   If that is not possible, speed goes before threshold. Penalty scores are a site convention. */
const HARD = /THR|SPD|RP|TEST/, NEAR = { 'SPD>THR': 6, 'SPD>RP': 8, 'RP>THR': 8, 'SPD>TEST': 9, 'THR>SPD': 9, 'RP>SPD': 9 };
const memo = {};
function order(m, days) {
  const n = m.length, key = m + '|' + days; if (n < 2) return m; if (memo[key]) return memo[key].slice();
  let best = null, low = Infinity;
  const cost = a => {
    let c = 0;
    a.forEach((x, i) => {
      const y = a[(i + 1) % n], g = (days[(i + 1) % n] - days[i] + 7) % 7 || 7;
      if (HARD.test(x) && HARD.test(y)) c += g === 1 ? (x === y ? 14 : NEAR[x + '>' + y] || 10) : g === 2 ? (x === y ? 1.5 : 1) : 0;
      else if (x === y && g === 1) c += 1;
    });
    return c;
  };
  const rec = (a, left, moved) => {
    if (!left.length) { const c = cost(a) + moved * .01; if (c < low - 1e-9) { low = c; best = a; } return; }
    left.forEach((x, i) => { if (left.findIndex(y => y === x) === i) rec(a.concat(x), left.filter((_, k) => k !== i), moved + i); });
  };
  rec([], m, 0); memo[key] = best; return best.slice();
}

/* ---------- body and progress analysis ----------
   The direction of each change comes from research; the thresholds are a site convention. Missing numbers are skipped. */
const DROP = { 100: 1.15, 200: 1.145, 400: 1.13, 800: 1.11, 1500: 1.10 }; // speed fade exponent from 50 m, estimated from world records
const REACH = { free: [1.05, 1.3, 2], back: [.95, 1.2, 2], breast: [.75, 1.05, 1], fly: [.85, 1.1, 1] }; // distance per cycle over arm span; arms per cycle
const vn = (x, d = 1) => x.toFixed(d);
const resultsOf = p => (p.results || []).filter(x => x.stroke === p.stroke && x.event === p.event && parse(x.time) > 0 && /^\d{4}-\d\d-\d\d$/.test(x.date)).sort((a, b) => a.date < b.date ? -1 : 1);
const dayNo = d => { const [y, m, k] = d.split('-').map(Number); return Date.UTC(y, m - 1, k) / 864e5; };
function trend(p) {
  const R = resultsOf(p), n = R.length; if (n < 3) return { n };
  const x = R.map(a => dayNo(a.date)), y = R.map(a => Math.log(parse(a.time))), mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n, span = x[n - 1] - x[0];
  if (span < 56) return { n, span };
  const b = x.reduce((a, v, i) => a + (v - mx) * (y[i] - my), 0) / x.reduce((a, v) => a + (v - mx) ** 2, 0), rate = -b * 30 * 100, total = -b * span * 100;
  const kind = total <= -.7 ? 'down' : total >= .5 ? (rate >= [.8, .5, .3][p.level - 1] ? 'fast' : 'up') : span >= 84 ? 'flat' : 'unclear';
  return { n, span, rate, total, kind, at: d => Math.exp(my + b * (dayNo(d) - mx)), last: R[n - 1].date };
}
function analyse(p, m) {
  const G = stageOf(p.age), F = [], o = { stage: G, vol: 1, rp: G.rp || 1, up: true, drill: null, stroke: '', lim: '', jump: true, deload: 4, end: m.tg, factors: F, t: trend(p) };
  const add = (k, title, fact, change) => F.push({ k, title, fact, change });
  const span = +p.span > 0 ? +p.span : +p.height, S = REACH[p.stroke], cm = v => v >= 110 && v <= 240;
  add('stage', G.name + (G.max > 90 ? '' : ', ' + G.min + ' to ' + G.max) , 'You are ' + p.age + '.', G.idea);
  if (G.id === 'a3') { o.deload = 3; o.jump = false; }
  const cut = []; if (p.days0 > G.days) cut.push(G.days + ' swims a week'); if (p.min0 > G.mins) cut.push(G.mins + ' minutes a session'); if (p.gym0 > G.gym) cut.push(G.gym + ' dryland sessions a week');
  if (cut.length) add('cap', 'Kept under the limit for your age', 'You chose more than this site allows for your group.', 'The plan stops at ' + cut.join(', ') + '.');
  /* 1. swimmer type */
  const t50 = parse(p.pb50);
  if (p.event > 50 && t50 > 0) {
    const k = Math.log(m.pb / t50) / Math.log(p.event / 50), d = k - DROP[p.event], ideal = t50 * (p.event / 50) ** DROP[p.event];
    if (k < 1 || k > 1.4 || 50 / t50 > 2.45) add('type', 'Speed or endurance', 'Your 50 m time does not fit your time for ' + p.event + ' m.', 'This number is not used yet. Check the time.');
    else if (d > .03) { o.lim = 'endur'; add('type', 'Speed type', 'Your 50 m suggests a ' + p.event + ' m of about ' + fmt(ideal, 1) + ', faster than your current time.', p.focus === 'bal' ? (group(p.event) === 'sprint' && p.days.length === 4 ? 'Your week already has a threshold session, so the plan keeps both that and the max speed session.' : p.days.length < 3 ? 'A threshold session can be added once you swim at least 3 times a week.' : 'In the base and build phases, every other week gets an extra threshold session to help you hold speed longer.') : 'The plan keeps the focus you chose.'); }
    else if (d < -.03) { o.lim = 'speed'; add('type', 'Endurance type', 'You hold speed well. What is missing is raw 50 m speed.', p.focus === 'bal' ? 'In the base and build phases, every other week gets an extra max speed session.' : 'The plan keeps the focus you chose.'); }
    else add('type', 'Balanced speed and endurance', 'The ratio between your 50 m and ' + p.event + ' m is close to the reference.', 'Keeps the standard session mix.');
  }
  /* 2. stroke length against arm span */
  if (cm(span)) {
    const per = r => 20 / (r * span / 100) * S[2], lo = Math.round(per(S[1])), hi = Math.round(per(S[0])), c = +p.sc25, unit = S[2] === 2 ? 'strokes' : 'cycles';
    o.count = [lo, hi, unit];
    const ref = 'With ' + (+p.span > 0 ? 'an arm span of ' : 'a height of ') + span + ' cm, the reference range is ' + lo + ' to ' + hi + ' ' + unit + ' per 25 m.';
    if (c >= 4 && c <= 45) {
      if (c > hi) { o.stroke = 'short'; o.drill = { free: 'rush', back: 'catch', breast: 'time', fly: 'rhythm' }[p.stroke]; add('stroke', 'Stroke still short', ref + ' You take ' + c + '.', 'Adds drills for a longer stroke. Technique sets work on lowering your stroke count.'); }
      else if (c < lo) { o.stroke = 'long'; o.drill = p.stroke === 'free' ? 'rate' : null; add('stroke', 'Long stroke, maybe too much glide', ref + ' You take ' + c + '.', 'Technique sets switch to raising stroke rate without losing much length.'); }
      else add('stroke', 'Stroke length fits your body', ref + ' You take ' + c + '.', 'Hold your stroke count and raise speed gradually.');
    } else add('stroke', 'Your stroke count range', ref, 'Count your strokes over 25 m at race pace and add it to your profile so the plan can pick drills.');
  }
  /* 3. pulling strength */
  const pu = p.pulls === '' || p.pulls == null ? NaN : +p.pulls, bw = +p.weight, lim = p.level === 1;
  if (pu >= 0 && pu <= 60) {
    if (pu < 4) { o.pull = () => ['Band-assisted pull-ups', '3 × 5-8', 'Pick a band that leaves 2 reps in reserve']; add('pull', 'Build basic pulling strength', 'Your pull-up max: ' + pu + '.', 'Pulling work uses a band or slow lowering instead of heavy weight.'); }
    else if (pu < 10 || lim || !(bw >= 30 && bw <= 200)) { o.pull = ph => ph === 'taper' ? ['Pull-ups', '2 × 3', 'Fast, no fatigue'] : ['Pull-ups', '4 × ' + Math.max(2, Math.round(pu * .6)), 'Bodyweight, a few reps in reserve']; add('pull', 'Bodyweight pull-ups', 'Your pull-up max: ' + pu + '.', 'Each set is about 60% of your max reps and goes up when you retest.'); }
    else {
      const rm = bw * (1 + pu / 30), kg = q => Math.max(0, Math.floor((rm * q - bw) / 2.5) * 2.5);
      o.pull = ph => { const [q, d] = { base: [.7, '3 × 8'], build: [.82, '3 × 6'], spec: [.87, '4 × 4'], taper: [.7, '2 × 3'] }[ph], k = kg(q); return [k ? 'Weighted pull-ups, ' + vn(k, k % 1 ? 1 : 0) + ' kg' : 'Pull-ups', d, '2 reps in reserve; drop weight if form breaks']; };
      add('pull', 'Strong enough to add weight', 'At ' + bw + ' kg with ' + pu + ' pull-ups, your estimated max pull is about ' + Math.round(rm) + ' kg including bodyweight.', 'Weighted pull-ups with about ' + vn(kg(.82), kg(.82) % 1 ? 1 : 0) + ' kg in the build phase and ' + vn(kg(.87), kg(.87) % 1 ? 1 : 0) + ' kg in the specific phase.');
    }
  }
  /* 4. progress trend */
  const T = o.t;
  if (T.kind) {
    const wk = vn(T.span / 7, 0) + ' weeks', w = vn(Math.abs(T.total)) + '%', race = p.raceDate, mon = Math.max(0, (dayNo(race) - dayNo(T.last)) / 30);
    /* progress slows over time, so only 70% of the past trend counts */
    o.proj = Math.min(m.pb, T.at(T.last)) * (1 - Math.max(0, T.rate) * .7 * mon / 100);
    const cap = [5, 3, 1.5][p.level - 1] * Math.min(1.3, Math.sqrt(p.weeks / 12)), best = m.pb * (1 - Math.min(12, Math.max(cap, (m.pb - o.proj) / m.pb * 150)) / 100);
    if (m.tg < best - .05) o.end = best;
    if (T.kind === 'fast') { o.up = false; add('trend', 'Improving fast', w + ' faster in ' + wk + '.', 'Your current training works, so volume holds and does not rise automatically.'); }
    else if (T.kind === 'up') add('trend', 'Steady progress', w + ' faster in ' + wk + '.', 'Load rises at the standard rate.');
    else if (T.kind === 'flat') { o.vol *= .92; o.rp *= 1.25; add('trend', 'Plateau', 'Only ' + w + ' change in ' + wk + '.', 'A new stimulus: 25% more race pace reps and 8% less total volume.'); }
    else if (T.kind === 'down') { o.vol *= .85; o.up = false; o.deload = 3; add('trend', 'Times are getting slower', w + ' slower in ' + wk + '.', 'Volume drops 15%, with an easy week every three weeks. Check your sleep and food. If it lasts or you feel worn out, see a doctor.'); }
    else add('trend', 'No clear trend yet', w + ' change in ' + wk + ', within normal variation.', 'Keeps the standard plan. Keep logging results.');
    if (o.end !== m.tg) add('goal', 'Goal is ahead of your trend', 'Your trend suggests about ' + fmt(o.proj, 1) + ' on race day; your goal is ' + fmt(m.tg, 1) + '.', 'Training pace at the end of the cycle is set to ' + fmt(o.end, 1) + ', so race pace sets stay doable.');
  } else if (T.n) add('trend', 'Not enough progress data', 'Results so far: ' + T.n + (T.span != null ? ', over ' + pl(Math.round(T.span / 7), 'week') : '') + '.', 'Needs at least 3 results in the same event, spread over 8 weeks.');
  return o;
}

/* ---------- building a swim session ---------- */
const up5 = x => Math.ceil(x / 5) * 5;
const NOFX = {};
/* where the extra main sets come from; the others are this site's own */
const SETSRC = {
  pyr: ['U.S. Masters Swimming, 2000-yard workouts', 'https://www.usms.org/fitness-and-training/articles-and-videos/articles/the-5-best-2000-yard-swim-workouts'],
  lad: ['U.S. Masters Swimming, long distance workouts', 'https://www.usms.org/fitness-and-training/articles-and-videos/articles/pool-long-distance-workouts'],
  blk: ['Threshold Training for Development', 'https://static1.squarespace.com/static/516b1c87e4b0fdc6c2413691/t/5ab94b43562fa7a50580521a/1522092869426/Threshold+Training+for+Development+at+All+Distances.pdf'],
};
function maker(css, LC, back) {
  const M = { fx: NOFX };
  M.it = (n, d, txt, z, o = {}) => {
    const c = o.tgt ? 'rp' : /Z[234]/.test(z) && d >= 25 && n > 1 && !(o.rest >= 45) ? 'css' : '', F = M.fx[c] || { k: 1, r: 0 }, td = LC && (d === 25 || d === 75) ? d : 0; // 25 and 75 m reps would end mid-pool: swim 25 m easy to the wall, counted in the send-off
    const sw0 = o.tgt ?? (o.per ?? css * (o.f ?? { Z1: 1.22, Z2: 1.1, Z3: 1, Z4: .95, Z5: .88 }[z])) * d / 100, sw = sw0 * F.k, rest = o.rest ?? 15, sc = c === 'css' ? Math.sqrt(d / 100) * (z === 'Z2' ? .5 : 1) : 1, min = td ? back + 5 : 5;
    let int = td ? Math.max(o.int ?? up5(sw + rest), up5(sw + min)) : o.int ?? (n > 1 || o.rest ? up5(sw + rest) : null);
    const base = int; if (F.r && int) int = Math.max(up5(sw + min), Math.round((int + F.r * sc) / 5) * 5);
    const x = { n, d: td ? d + 25 : d, txt: td ? 'First ' + d + ' m: ' + txt.charAt(0).toLowerCase() + txt.slice(1) + '; last 25 m very easy to the wall' : txt, z, tgt: o.show || o.tgt ? sw : null, int, note: o.note || '', drill: o.drill || null, mix: td ? (z === 'Z1' ? null : { [z]: d, Z1: 25 }) : o.mix || null, secs: n * (int ?? sw) };
    if (td) x.td = d; if (c && int) x.fit = { c, sw0, k: F.k, gap: o.int ? null : td ? Math.max(rest, min) : rest, base, sc, min }; return x;
  };
  return M;
}
/* ---------- the set library ---------- */
const LIBRARY = typeof require === 'function' && typeof module !== 'undefined' ? require('./sets.js') : Sets;
const IM = 1.13, FALL = { 50: .76, 100: .83, 200: .9, 400: .95 };
/* a recipe as items for this swimmer; ok(items) says if they fit. Whole rounds first, then a smaller version of one round. */
function recipe(L, p, css, it, pace, ok) {
  const G = stageOf(p.age) || STAGES[0], old = G.id === 'a3', LC = p.pool === '50', lvl = p.level || 1, hard = [400, 700, 1000][lvl - 1] * (G.id === 'a2' ? .8 : old ? .65 : 1), Z5 = a => a.reduce((t, x) => t + x.n * (x.mix ? x.mix.Z5 || 0 : x.z === 'Z5' ? x.d : 0), 0);
  const line = ([n, d, x]) => {
    const [words, z, f, , ex] = LIBRARY.CODE[x.c]; let st = x.st || (L.st === 'own' ? p.stroke : L.st), c = x.c, mix = null; const kick = /^(k|kf|u)$/.test(c);
    if (p.pain && st === 'fly' && !kick) st = 'free'; if (kick && st === 'im') st = 'free';
    if (LC && (c === 'bk' || d === 125)) d = c === 'bk' ? Math.max(50, d) : 150;
    if (LC && c === 'e') d = Math.ceil(d / 50) * 50;
    if (st === 'im') { const u = LC ? 200 : 100; if (d % u) { const e = Math.ceil(d / u) * u; n = Math.max(1, Math.round(n * d / e)); d = e; } }
    if (z === 'Z5' && ex && typeof ex === 'object') mix = c === 'bk' ? { Z5: 15, Z1: d - 15 } : { Z5: d / 2, Z1: d / 2 };
    const sf = st === 'im' ? IM : TOFREE[st], name = c === 'u' ? 'Dolphin kick' : kick ? { free: 'Freestyle kick', back: 'Backstroke kick', breast: 'Breaststroke kick', fly: 'Dolphin kick' }[st] : st === 'im' ? 'Medley' : STROKES[st];
    const race = /^r\d/.test(c), rest = x.rest * (z === 'Z5' ? (G.id === 'a2' && p.age >= 50 ? 1.25 : G.rest) : 1), o = { rest };
    const txt = name + ', ' + (p.pain && c === 'p' ? 'steady, relaxed breathing' : c === 'm' && old ? 'fast, about 90% effort' : words);
    if (race) { o.tgt = pace && f === p.event && st === p.stroke ? pace * d : css * FALL[f] * sf * d / 100; o.note = 'Miss the target once: skip the next rep to rest, then continue. Third miss: stop the set.'; }
    else { o.per = css * f * (kick ? (st === 'breast' ? 1.12 : 1) : sf) * (c === 'm' && old ? 1.07 : 1); o.show = /^(t|v|w|a|ds|n)$/.test(c); if (mix) o.mix = mix; if (c === 'm') o.note = 'Stop when you are 5% slower than your best.'; if (c === 'u') o.note = 'Come up whenever you need air. Never train breath-holding.'; if (c === 'w') o.note = 'The first and last rep should be within 2 s of each other.'; }
    return it(n, d, txt, z, o);
  };
  const one = L.items.map(x => [x.n, x.d, x]), fits = a => Z5(a) <= hard && ok(a);
  for (let k = L.max; k; k--) { const a = Array.from({ length: k }, () => one.map(line)).flat(); if (fits(a)) return a; }
  let best = null; const len = a => a.reduce((t, x) => t + x.n * x.d, 0);
  for (const q of [.8, .65, .5, .35, .25, .15]) for (const w of [0, 1]) { const a = one.map(([n, d, x]) => line([n > 1 ? Math.max(1, Math.round(n * q)) : 1, w && d >= 200 ? Math.max(100, Math.round(d * q / 100) * 100) : d, x])); if (fits(a) && (!best || len(a) > len(best))) best = a; }
  /* shorter recipe, first lines only */
  for (let k = one.length - 1; k; k--) { const a = one.slice(0, k).map(line); if (fits(a) && (!best || len(a) > len(best) * 1.3)) { best = a; break; } }
  return best;
}
/* A whole session from the library: rounds are cut or added, send-offs follow the swimmer's own pace. */
function whole(L, p, css, it, M, maxS) {
  const G = stageOf(p.age) || STAGES[0], old = G.id === 'a3', cap = [400, 700, 1000][(p.level || 1) - 1] * (G.id === 'a2' ? .8 : old ? .65 : 1), name = STROKES[p.pain && p.stroke === 'fly' ? 'free' : p.stroke], gear = { fins: 'with fins', paddles: 'with paddles' };
  const item = (n, d, txt, z, f, rest, x = {}) => { const own = txt.startsWith('{S}'), has = (x.gear || '').split(' ').filter(g => gear[g] && (p.gear || []).includes(g) && !(g === 'paddles' && p.pain)); let t = txt.replace('{S}', name); if (old) t = t.replace(/all out/, 'about 90% effort');
    return it(n, d, t + (has.length ? ', ' + (has.length > 1 ? 'with fins and paddles' : gear[has[0]]) : ''), z, { per: css * f * (own ? TOFREE[p.stroke] : 1) * (old && z === 'Z5' ? 1.07 : 1), rest: rest * (z === 'Z5' ? G.rest : 1), note: x.note, mix: x.mix ? { Z5: x.mix, Z1: d - x.mix } : null, show: /^Z2|^Z5/.test(z) && d >= 50 && f < 1.2 }); };
  const len = a => a.reduce((t, x) => t + x.n * x.d, 0), all = B => B.flatMap(b => b.items); let best = null;
  for (let skip = 0; skip < 3 && !best; skip++) for (let q = 1.34; q > .1; q -= .08) {
    const B = L.full.slice(0, L.full.length - skip).map(([k, r, rounds]) => { const warm = /^(Warm-up|Build speed)$/.test(k), R = Math.max(1, Math.round(r * q)); return { k, ...(/^Main set/.test(k) ? { lib: L.id } : {}), items: Array.from({ length: R }, (_, i) => rounds[i % rounds.length].map(([n, d, ...o]) => item(warm && n > 1 ? Math.max(2, Math.round(n * Math.min(1, q))) : n, warm && d > 100 ? Math.max(100, Math.round(d * Math.min(1, q) / 100) * 100) : d, ...o))).flat() }; });
    const a = all(B), z5 = a.reduce((t, x) => t + x.n * (x.mix ? x.mix.Z5 || 0 : x.z === 'Z5' ? x.d : 0), 0); if (z5 > cap || len(a) + 100 > M + 100 || a.reduce((t, x) => t + x.secs, 0) > maxS * .95) continue;
    best = B; break;
  }
  if (!best) return null; const left = () => M - len(all(best)); if (left() >= 500) best.push({ k: 'Aerobic swim', items: [it(Math.floor((left() - 200) / 200), 200, 'Freestyle, easy and long', 'Z2', { rest: 15, show: 1 })] });
  best.push({ k: 'Cool-down', items: [it(1, Math.max(100, Math.min(300, Math.round(left() / 50) * 50)), 'Easy swim, any stroke', 'Z1')] }); return best;
}
/* A full session around a library set: about `meters` long, inside the time limit for the age. */
function library(id, p, m, meters, { F = NOFX, pace = 0 } = {}) {
  const L = LIBRARY.get(id); if (!L) return null;
  const css = m.css || 120, LC = p.pool === '50', G = stageOf(p.age), mk = maker(css, LC, css * 1.3 * Math.sqrt(TOFREE[p.stroke]) / 4), it = mk.it, maxS = (G?.id === 'a3' ? 90 : 150) * 60, type = LIBRARY.GOAL[L.goal][1]; mk.fx = F;
  if (!pace && m.pb > 0) pace = racePace(m.pb, p.event, 1);
  const len = a => a.reduce((t, x) => t + x.n * x.d, 0), sec = a => a.reduce((t, x) => t + x.secs, 0), share = { end: .74, thr: .62, im: .55, race: .5, spd: .42, tech: .6, kick: .55 }[L.goal];
  let s = null;
  for (let M = meters; M >= 1000; M -= 250) {
    if (L.full) { const bl = whole(L, p, css, it, M, maxS); if (!bl) continue; const a = bl.flatMap(b => b.items), z = {}; for (const x of a) for (const [k, v] of Object.entries(x.mix || { [x.z]: x.d })) z[k] = (z[k] || 0) + x.n * v; s = { type, title: L.name, load: TYPES[type][1], blocks: bl, dist: len(a), secs: sec(a), z, c: '', lib: id }; if (s.secs <= maxS * 1.02) return s; continue; }
    const warm = [it(1, M > 4000 ? 400 : M > 2400 ? 300 : 200, 'Relaxed freestyle, steady breathing', 'Z1'), it(4, 50, 'Freestyle, build speed within each rep', 'Z2', { rest: 15 })], top = M * share;
    let main = recipe(L, p, css, it, pace, a => len(a) <= top); if (!main) continue;
    const bl = [{ k: 'Warm-up', items: warm }, { k: 'Main set: ' + low1(L.name), items: main, lib: id }]; let left = M - len(warm) - len(main) - 100;
    const add = (k, x) => { bl.push({ k, items: [x] }); left -= x.n * x.d; };
    if (L.goal !== 'kick' && left >= 500) add('Kick', it(M > 3500 ? 8 : 4, 50, 'Freestyle kick, 25 m strong, 25 m easy', 'Z2', { f: 1.45, rest: 15 }));
    if (left >= 1200 && L.goal !== 'end') { const n = Math.min(8, Math.floor(left / 2 / 100)); add('Pull', it(n, 100, 'Freestyle, keep high elbows', 'Z2', { rest: 15, show: 1 })); }
    if (left >= 200) { const n = Math.floor(left / 200); add('Aerobic swim', n > 6 ? it(Math.floor(n / 2), 400, 'Freestyle, easy and long', 'Z2', { rest: 20, show: 1 }) : it(n, 200, 'Freestyle, easy and long', 'Z2', { rest: 15, show: 1 })); }
    bl.push({ k: 'Cool-down', items: [it(1, 100 + Math.max(0, Math.min(300, Math.round(left / 50) * 50)), 'Easy swim, any stroke', 'Z1')] });
    const all = bl.flatMap(b => b.items), z = {}; for (const x of all) for (const [a, b] of Object.entries(x.mix || { [x.z]: x.d })) z[a] = (z[a] || 0) + x.n * b;
    s = { type, title: L.name, load: TYPES[type][1], blocks: bl, dist: len(all), secs: sec(all), z, c: main.find(x => x.fit)?.fit.c || '', lib: id };
    if (s.secs <= maxS * 1.02) return s;
  }
  return s;
}
const low1 = s => /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;

function builder(p, m, wk, prog, A) {
  const css = m.css, st = p.stroke, S = STROKES[st].toLowerCase(), pain = p.pain, has = g => p.gear.includes(g) && !(p.age >= 60 && /chute|band/.test(g)), G = stageOf(p.age), slow = G.id === 'a2' && p.age >= 50 ? 1.25 : G.rest;
  const sf = TOFREE[st];
  const LC = p.pool === '50', back = css * 1.3 * Math.sqrt(sf) / 4; // 50 m pool: 25 m easy to reach the wall
  /* fx: the swimmer's own fit. css covers sets paced from CSS, rp covers race pace sets.
     k scales the pace, r adds seconds to the send-off: per 100 m for css, per rep for rp. */
  const mk = maker(css, LC, back), it = mk.it;
  const sum = b => b.items.reduce((a, x) => a + x.secs, 0);
  const cnt = (budget, one, lo, hi, step = 1) => Math.max(lo, Math.min(hi, Math.floor(budget / one / step) * step));
  const pace = racePace(m.pb + (A.end - m.pb) * prog, p.event, 1);

  const warm = B => {
    const long = B > 3000, items = [it(1, B > 4200 ? 400 : long ? 300 : 200, 'Relaxed freestyle, steady breathing', 'Z1')];
    items.push(it(4, 50, (st === 'free' ? 'Freestyle' : 'Odds freestyle, evens ' + S) + ', build speed within each rep', 'Z2', { rest: 15 }));
    return { k: 'Warm-up', items };
  };
  const cool = B => ({ k: 'Cool-down', items: [it(1, B > 3600 ? 200 : 100, 'Easy swim, any stroke', 'Z1')] });

  const fl = faultsFor(st), chosen = p.faults.filter(f => fl.some(x => x[0] === f));
  const use = chosen.length ? chosen.slice() : [fl[0][0], fl[Math.min(2, fl.length - 1)][0]];
  if (A.drill && !use.includes(A.drill)) use.unshift(A.drill);
  const drills = (B, si, many) => {
    const f = fl.find(x => x[0] === use[(wk.i + si) % use.length]), f2 = fl.find(x => x[0] === use[(wk.i + si + 1) % use.length]);
    let ids = f[2].slice(); const off = (wk.i >> 1) % ids.length; ids = ids.slice(off).concat(ids.slice(0, off));
    let list = ids.slice(0, many ? 3 : 2); if (many) for (const x of f2[2]) if (!list.includes(x) && list.length < 4) list.push(x);
    const items = [], one = up5(css * .5 * 1.3 * Math.sqrt(sf) + 15);
    const each = cnt(B / list.length, one, 2, many ? 8 : 6, 2);
    for (const id of list) {
      const D = DRILLS[id];
      if (id === 'vkick') items.push({ n: 6, d: 0, txt: D[1] + ': 20 s on, 20 s off', z: 'Z2', tgt: null, int: 40, note: '', drill: id, secs: 240 });
      else if (id === 'turn') items.push(it(LC ? each / 2 : each, LC ? 100 : 50, D[1] + ', fast only around the wall', 'Z2', { rest: 20, drill: id }));
      else items.push(it(each, 50, '25 m ' + D[1].charAt(0).toLowerCase() + D[1].slice(1) + ', 25 m ' + (D[0] === 'all' ? S : STROKES[D[0]].toLowerCase()) + ' keeping the feel', 'Z1', { f: 1.3 * Math.sqrt(sf), rest: 15, drill: id }));
    }
    return { k: 'Technique: ' + f[1].charAt(0).toLowerCase() + f[1].slice(1), items };
  };

  const main = {
    THR(B, v) {
      const L = [[100, 15, 0], [200, 20, .01], [400, 30, .02]], o = L[Math.min(v % 3, B < 1200 ? 1 : 2)], per = css * (1 + o[2]);
      const one = up5(per * o[0] / 100 + o[1]), n = cnt(B, one, o[0] === 400 ? 2 : 3, Math.floor([1600, 2400, 3200][p.level - 1] / o[0]));
      const items = [it(n, o[0], 'Freestyle, even pace on every rep', 'Z3', { per, rest: o[1], show: 1, note: 'The last rep should be no more than 2 s per 100 m slower than the first.' })];
      if (st !== 'free') items.push(it(4, 50, S.charAt(0).toUpperCase() + S.slice(1) + ', same stroke count every length', 'Z3', { per: css * sf, rest: 20, show: 1 }));
      return { k: 'Main set: CSS threshold', items };
    },
    AER(B, v) {
      const c = css * 1.1, sets = [[400, 25], [300, 20], [600, 30], [200, 15]], o = sets[v % 4], one = up5(c * o[0] / 100 + o[1]);
      const n = Math.max(1, Math.floor(B / one)), d = n === 1 ? Math.max(200, Math.floor(B / c * 100 / 100) * 100) : o[0];
      return { k: 'Main set: aerobic endurance', items: [it(n, n === 1 ? Math.min(d, 600) : d, st === 'free' || o[0] > 300 ? 'Freestyle, breathing to both sides' : 'Freestyle, with 25 m of each 100 m ' + S, 'Z2', { rest: o[1], show: 1, note: 'Go easier than feels like training. Second half equal to or faster than the first.' })] };
    },
    RP(B, v) {
      const E = p.event, d = E <= 100 ? 25 : E === 200 ? 50 : E === 400 ? (wk.ph === 'base' ? 50 : 100) : 100, t = pace * d;
      if (E === 50) {
        const n = cnt(B, up5(t + 60 * slow), 6, wk.ph === 'base' ? 8 : wk.ph === 'build' ? 12 : 10, 2);
        return { k: 'Main set: 50 m race pace', items: [it(n, 25, STROKES[st] + ' at race pace', 'Z5', { tgt: t, rest: 60 * slow, note: 'Stop the set if you miss the target by 0.5 s twice in a row.' })] };
      }
      if (wk.ph === 'spec' && wk.i % 2 && E <= 400) {
        const parts = LC && E === 100 ? 2 : 4, dd = E / parts, tt = pace * dd, rounds = cnt(B, parts * (tt + 10) + 240, 1, 3), items = [];
        for (let r = 0; r < rounds; r++) items.push(it(parts, dd, STROKES[st] + ', broken ' + E + ' m', 'Z5', { tgt: tt, rest: 10, note: 'Add up the ' + (parts === 2 ? 'two' : 'four') + ' parts and compare with the target ' + fmt(A.end, 1) + '.' }), it(1, 100, 'Very easy swim between rounds', 'Z1', { rest: 60 }));
        return { k: 'Main set: broken race swims', items };
      }
      const k = { base: 2.5, build: 4, spec: 5, taper: 2 }[wk.ph] * (E <= 200 ? 1 : E === 400 ? .7 : .28) * [.75, 1, 1.15][p.level - 1] * A.rp;
      const rest = (d === 100 ? 20 : d === 50 ? 20 : 20) * slow, one = LC && d === 25 ? up5(t + Math.max(rest, back + 5)) : up5(t + rest), n = cnt(B, one, 6, Math.max(6, Math.round(k * E / d)), 2);
      return { k: 'Main set: race pace for ' + E + ' m', items: [it(n, d, STROKES[st] + ' at race pace', E >= 800 ? 'Z4' : 'Z5', { tgt: t, rest, note: 'Miss the target once: skip the next rep to rest, then continue. Third miss: stop the set.' })] };
    },
    SPD(B, v) {
      const hardTxt = G.id === 'a3' ? 'fast, about 90% effort' : 'max effort';
      const res = (has('chute') || has('band')) && !pain && wk.ph !== 'taper', items = [], r = 75 * slow;
      const a = cnt(B * .4, up5(12 + r), 4, 8, 2), b = cnt(B * .6, up5(css * .22 * sf + r + 15), 4, 10, 2);
      items.push(it(a, 15, res ? STROKES[st] + ' resisted (' + (has('chute') ? 'parachute' : 'band') + '), max effort' : STROKES[st] + (p.age >= 60 ? ' from a push, ' + hardTxt : ' from a start or push, max effort'), 'Z5', { per: 75, rest: r, note: res ? 'Keep your technique. If your stroke breaks down, reduce the resistance.' : 'Only the 15 m counts. Swim back easy to the start.' }));
      items.push(it(b, 25, STROKES[st] + (G.id === 'a3' ? ' fast, about 90% effort' : ' max effort') + (has('fins') && v % 3 === 2 ? ', fins on half the reps' : ''), 'Z5', { f: .85 * sf, rest: r + 15, note: 'Time every rep. Stop when you are 5% slower than your best.' }));
      return { k: 'Main set: max speed', items };
    },
    TECH(B, v) {
      const c = css * (v % 2 ? 1.12 : 1.06) * sf, n = cnt(B, up5(c / 2 + 20), 4, 12, 2);
      const ct = A.count ? ' Your range: ' + A.count[0] + ' to ' + A.count[1] + ' ' + A.count[2] + ' per 25 m' + (LC ? ', counted from the push to the mid-pool mark.' : '.') : '';
      if (A.stroke === 'long') return { k: 'Main set: stroke rate', items: [it(n, 50, STROKES[st] + ', in groups of 4: raise your stroke rate a little each rep', 'Z2', { per: c, rest: 25, show: 1, note: 'Catch early and cut the dead glide. Add no more than 1 or 2 strokes per 25 m.' + ct })] };
      const less = A.stroke === 'short' || v % 2;
      return { k: 'Main set: stroke efficiency', items: [it(n, 50, STROKES[st] + (less ? ', one stroke fewer every two reps' : ', hold your stroke count and descend in groups of 4'), 'Z2', { per: c, rest: 20, show: 1, note: 'Log seconds plus strokes (SWOLF). The goal is to lower that total.' + ct })] };
    }
  };
  /* more main sets, one a week in turn; null means it does not fit the time */
  const Sx = S.charAt(0).toUpperCase() + S.slice(1), lap = (n, d, txt, z, o) => it(n, d, txt, z, { rest: d >= 300 ? 30 : d === 200 ? 20 : 15, show: 1, ...o });
  const pack = (B, L) => { const c = L.find(x => one(...x) <= B * 1.05); return c ? rep(c, B * 1.05, 8) : null; };
  const more = {
    THR: [
      ['descending pyramid', 'pyr', B => { const st = [[400, 1.03], [300, 1.015], [200, 1], [100, .98]], mk = a => a.map(([d, f], i) => lap(1, d, i ? 'Freestyle, a little faster than the one before' : 'Freestyle, controlled start', 'Z3', { per: css * f })); return pack(B, [mk(st), mk(st.slice(1)), mk(st.slice(2))]); }],
      ['threshold blocks, 100s and 200s', 'blk', B => pack(B, [[lap(4, 100, 'Freestyle at threshold', 'Z3', { per: css }), lap(2, 200, 'Freestyle at threshold', 'Z3', { per: css * 1.01 })], [lap(2, 100, 'Freestyle at threshold', 'Z3', { per: css }), lap(1, 200, 'Freestyle at threshold', 'Z3', { per: css * 1.01 })]])],
      ['long, short, long', 'gold', B => { const a = lap(1, 300, 'Freestyle, find the pace', 'Z3', { per: css * 1.02, rest: 20 }), z = lap(1, 400, 'Freestyle, hold the same pace', 'Z3', { per: css * 1.02, rest: 20 }), u = lap(1, 100, 'x', 'Z3', { per: css, rest: 20 }).secs, n = Math.floor((B - a.secs - z.secs) / u); return n >= 2 ? [a, lap(Math.min(n, 12), 100, 'Freestyle at threshold', 'Z3', { per: css, rest: 20 }), z] : null; }],
      ['best average 100s', 'avg', B => { const n = cnt(B, up5(css * .98 + 25), 4, Math.round(12 * cap) + 2, 2); return [lap(n, 100, 'Freestyle, the fastest pace you can repeat on every rep', 'Z4', { per: css * .98, rest: 25, note: 'The first and last rep should be within 2 s of each other.' })]; }]
    ],
    AER: [
      ['ladder up and down', 'lad', B => { const mk = L => L.map(d => lap(1, d, 'Freestyle, one steady pace', 'Z2')); return pack(B, [mk([100, 200, 300, 400, 300, 200, 100]), mk([100, 200, 300, 400]), mk([100, 200, 300, 200, 100]), mk([100, 200, 300]), mk([100, 200, 100])]); }],
      ['negative split 200s', 'neg', B => [lap(cnt(B, up5(css * 2.2 + 20), 3, 16), 200, 'Freestyle, second 100 m faster than the first', 'Z2', { rest: 20 })]],
      ['pull and swim, alternating', 'mix', B => pack(B, [[lap(1, 200, 'Freestyle' + (has('buoy') ? ' with pull buoy' : '') + ', keep high elbows', 'Z2'), lap(2, 100, st === 'free' ? 'Freestyle, long stroke, tidy rhythm' : 'Odds freestyle, evens ' + S, 'Z2')]])]
    ],
    RP: p.event < 100 || p.event > 200 ? [] : [
      ['race pace with easy swimming between', 'act', B => { const d = p.event === 100 ? 25 : 50, r = [it(4, d, St + ' at race pace', 'Z5', { tgt: pace * d, rest: 20 * slow, note: 'Miss the target once: skip the next rep to rest, then continue. Third miss: stop the set.' }), it(1, 100, 'Very easy swim between rounds', 'Z1', { rest: 30 })]; return rep(r, B, Math.max(2, Math.round((p.event === 100 ? 4 : 5) * cap * A.rp))); }]
    ],
    SPD: [
      ['fast and easy 50s', 'var', B => { const t = up5(css * (.22 * sf + .33) + 45 * slow); return [it(cnt(B, t, 6, Math.max(6, Math.round(12 * cap)), 2), 50, '25 m ' + S + (G.id === 'a3' ? ' fast' : ' all out') + ', 25 m very easy', 'Z5', { int: t, mix: { Z5: 25, Z1: 25 }, note: 'Time every rep. Stop when you are 5% slower than your best.' })]; }],
      ['descending 25s', 'desc', B => { const t = up5(css * .22 * sf + 35 * slow), n = cnt(B, t, 8, 16, 4); return [it(n, 25, St + ', in groups of 4: from 80% to ' + (G.id === 'a3' ? '90%' : 'max'), 'Z5', { f: .9 * sf, int: t, note: 'Keep your technique. If your stroke breaks down, ease off.' })]; }]
    ],
    TECH: [
      ['swim golf', 'golf', B => { const c = css * 1.08 * sf; return [it(cnt(B, up5(c / 2 + 25), 6, 14, 2), 50, Sx + ', fewer strokes and seconds each rep', 'Z2', { per: c, rest: 25, show: 1, note: 'Log seconds plus strokes (SWOLF). The goal is to lower that total.' })]; }]
    ]
  };
  /* main sets adapted from coaches; null falls back to the default set */
  const cid = wk.ph === 'taper' || wk.deload ? '' : coachOf(p), cap = [.6, .8, 1][p.level - 1] * (G.id === 'a2' ? .8 : G.id === 'a3' ? .65 : 1), St = STROKES[st], one = (...a) => a.reduce((t, x) => t + x.secs, 0);
  const rep = (items, B, max) => { const n = Math.max(1, Math.min(max, Math.floor(B / one(...items)))); return Array.from({ length: n }, () => items).flat(); };
  const own = {
    bowman: {
      THR(B) { const per = css * 1.02, n = cnt(B, up5(per * 3 + 20), 3, Math.max(3, Math.round(10 * cap))); return ['descending threshold', [it(n, 300, 'Freestyle, descend reps 1 to 3, then hold', 'Z3', { per, rest: 20, show: 1, note: 'Rep 1 about 6 s slower than target, rep 3 on target, then hold.' })]]; },
      RP(B) { if (wk.ph === 'base' || wk.i % 2 === 0) return null; const fast = css * .9 * sf, t = Math.max(240, up5(fast + css * 1.25 + 45)), n = cnt(B, t, 3, Math.max(3, Math.round(8 * cap))); return ['lactate tolerance, 100 fast, 100 easy', [it(n, 200, '100 m ' + S + ' at the fastest pace you can hold, then 100 m very easy', 'Z5', { int: t, mix: { Z5: 100, Z1: 100 }, note: 'Time the fast 100s. Stop when you fade by more than 3%.' })]]; }
    },
    urbanchek: {
      THR(B) {
        const red = n => it(n, 100, 'Red: freestyle at CSS', 'Z3', { per: css, rest: 15, show: 1 });
        if (wk.ph === 'base') return ['red, holding threshold', [red(cnt(B, up5(css + 15), 6, Math.round(24 * cap), 2))]];
        return ['red, blue, purple rainbow', rep([red(4), it(2, 100, 'Blue: above threshold', 'Z4', { per: css * .965, rest: 25, show: 1 }), it(1, 100, 'Purple: race pace', 'Z5', { per: css * .93, rest: 60, show: 1 })], B, Math.max(1, Math.round(4 * cap)))];
      }
    },
    salo: {
      RP(B) { return ['fatigue first, then hold race pace', rep([LC ? it(2, 50, St + ' fast, very short rest', 'Z4', { per: css * .94 * sf, rest: 15 }) : it(4, 25, St + ' fast, very short rest', 'Z4', { per: css * .92 * sf, rest: 10 }), it(1, 75, St + ' at race pace for ' + p.event + ' m', 'Z5', { tgt: pace * 75 * (p.event === 100 ? 1.03 : 1), rest: 75 * slow, note: 'Keep your stroke length when tired.' })], B, Math.max(2, Math.round(7 * cap)))]; },
      AER(B) { return ['many short reps instead of long swims', [it(cnt(B, up5(css * .52 + 10), 8, Math.round(36 * cap), 2), 50, st === 'free' ? 'Freestyle, long stroke, tidy rhythm' : 'Odds freestyle, evens ' + S, 'Z2', { per: css * 1.04 * Math.sqrt(sf), rest: 10, show: 1 })]]; }
    },
    marshall: {
      SPD(B) { const per = css * .85 * sf, t = Math.max(60, up5(per / 4 + 35 * slow)); return ['25 m sprints, near-full recovery', [it(cnt(B, t, 10, Math.max(10, Math.round(12 * cap) * 2), 2), 25, St + ' sprint', 'Z5', { per, int: t, note: 'Stop when you are 5% slower than your best.' })]]; },
      THR(B) { const e = n => it(n, 100, 'Recovery, very easy', 'Z1', { rest: 15 }); return ['threshold and VO2 max blocks', rep([it(4, 100, 'Freestyle at threshold', 'Z3', { per: css, rest: 20, show: 1 }), e(1), it(3, 100, 'Freestyle near VO2 max', 'Z4', { per: css * .95, rest: 30, show: 1 }), e(2)], B, p.level === 1 ? 1 : 2)]; }
    },
    hawke: {
      RP(B) { if (wk.ph === 'base') return null; const pc = p.event === 100 ? pace : css * .88 * sf / 100, t = Math.max(30, up5(pc * 25 + 12)); return ['speed endurance rounds', rep([it(8, 25, St + ' at 100 m pace', 'Z5', { tgt: pc * 25, int: t }), it(1, 100, 'Fast kick', 'Z4', { f: 1.3, rest: 20 }), it(1, 75, St + ' fast, from the block if allowed', 'Z5', { f: .88 * sf, rest: 20 }), it(1, 100, 'Very easy swim', 'Z1', { rest: 40 })], B, [1, 2, 3][p.level - 1])]; }
    },
    lane: {
      SPD() { const R = (has('chute') || has('band')) && !pain; return ['quality sprints, low volume', [it(6, 15, St + ', building from 70% to max', 'Z5', { per: 75, rest: 90 }), it(3, 25, 'Start, breakout and sprint', 'Z5', { f: .85 * sf, rest: 180 }), it(R ? 6 : 4, 10, R ? St + ' resisted, about 85% effort' : St + ' from a float, explosive', 'Z5', { per: 90, rest: 90 }), it(2, 25, St + ' max effort', 'Z5', { f: .85 * sf, rest: 240, note: 'If the second rep is slower, end the session.' })]]; }
    }
  };
  const extra = {
    kick: B => { const f = 1.45 * (st === 'breast' ? 1.12 : 1), one = up5(css * .5 * f + 15), n = cnt(B, one, 2, 10, 2); return { k: 'Kick', items: [it(n, 50, (st === 'breast' ? 'Breaststroke kick' : st === 'fly' ? 'Dolphin kick' : st === 'back' ? 'Backstroke kick' : 'Freestyle kick') + ', 25 m strong, 25 m easy', 'Z2', { f, rest: 15 })] }; },
    pull: B => { const one = up5(css * 1.1 + 15), n = cnt(B, one, 2, 12); return { k: 'Pull', items: [it(n, 100, 'Freestyle' + (has('buoy') ? ' with pull buoy' : '') + (has('paddles') && !pain && wk.ph !== 'taper' ? ', small paddles on even reps' : ', keep high elbows'), 'Z2', { rest: 15, show: 1 })] }; },
    aero: B => { const one = up5(css * 2.2 + 15), n = cnt(B, one, 1, 12); return { k: 'Aerobic swim', items: [n > 8 ? it(Math.floor(Math.min(B, 6000) / up5(css * 4.4 + 20)), 400, 'Freestyle, easy and long', 'Z2', { rest: 20, show: 1 }) : it(n, 200, 'Freestyle, easy and long', 'Z2', { rest: 15, show: 1 })] }; },
    skill: B => { const n = cnt(B, up5(css * .55 + 25), 2, 8, 2), id = wk.i % 2 || G.id === 'a3' ? 'turn' : 'uw'; return { k: 'Starts, turns, underwaters', items: [it(LC && id === 'turn' ? n / 2 : n, LC && id === 'turn' ? 100 : 50, DRILLS[id][1] + (LC ? (id === 'turn' ? ' at the 50 m wall' : ' at the start of each rep') : ' at the start of each 25 m') + ', the rest easy', 'Z1', { rest: 25, drill: id })] }; }
  };
  /* sets from the library take their turn after this site's own */
  for (const [t, L] of Object.entries(LIBRARY.PLAN)) if (coachOf(p) !== 'lane') for (const id of L) { const x = LIBRARY.get(id); more[t].push([low1(x.name), null, B => recipe(x, p, css, it, pace, a => one(...a) <= B * 1.05), id]); }
  const total = bl => bl.reduce((a, b) => a + sum(b), 0);

  const make = (type, si, f, q) => {
    const B = p.minutes * 60 * f;
    let bl;
    if (type === 'TEST') {
      bl = [warm(B), { k: 'Preparation', items: [it(4, 50, 'Freestyle, 25 m fast, 25 m easy', 'Z4', { rest: 25 })] },
        { k: 'CSS test', items: [it(1, 400, G.id === 'a3' ? 'Freestyle, fast and even, about 90% effort' : 'Freestyle all out, push start', 'Z4', { per: css * .96, rest: 60, note: 'Write down the time. Pace it evenly and do not go out too fast in the first 100 m.' }), it(1, 200, 'Very easy, then rest until fully recovered', 'Z1', { rest: 180 }), it(1, 200, G.id === 'a3' ? 'Freestyle, fast and even, about 90% effort' : 'Freestyle all out', 'Z5', { per: css * .9, note: 'Enter both results in Progress to update all your paces.' })] }, cool(0)];
    } else if (type === 'ACT') {
      const d = p.event <= 100 ? 25 : 50;
      bl = [warm(0), { k: 'Primer', items: [it(4, d, STROKES[st] + ' at race pace, long rest', 'Z5', { tgt: racePace(A.end, p.event, d), rest: 60 }), it(2, 15, p.age >= 60 ? 'Push and breakout, crisp' : 'Start and breakout, crisp', 'Z5', { per: 75, rest: 90 })] }, cool(0)];
    } else {
      const w = warm(B), c = cool(B), left = B - sum(w) - sum(c);
      const dr = drills(q * left * (type === 'TECH' ? .5 : p.focus === 'tech' ? .3 : .2), si, type === 'TECH');
      const L2 = left - sum(dr), MB = Math.min(L2 * ({ AER: .85, THR: .8, RP: .75, SPD: .7, TECH: .6 }[type]), Math.max(45 * 60, p.byKm || B > p.minutes * 63.6 ? B * (type === 'AER' ? .62 : type === 'THR' ? .5 : 0) : 0)) * q;
      let co = own[cid]?.[type]?.(MB); if (co && one(...co[1]) > Math.max(L2, MB) * 1.02) co = null;
      /* week by week through the default set and the others; the swimmer can step to the next one with alt */
      const X = coachOf(p) === 'lane' ? [] : more[type], N = X.length + 1, own2 = co ? 1 : 0, alt = mk.fx.alt || 0, fixed = wk.ph === 'taper' || type === 'RP' && wk.ph === 'spec' && wk.i % 2 || type === 'TECH' && A.stroke === 'long', turn = co || fixed ? 0 : type === 'RP' ? +!(wk.i % N) : wk.i % N;
      const pick = ((turn + alt) % (N + own2) + N + own2) % (N + own2); let mn = null;
      if (co && !pick) mn = { k: 'Main set: ' + co[0], items: co[1], by: COACHES[cid].name };
      else { const j = pick - own2; if (j > 0) { const m = X[j - 1], L = m[2](MB); if (L && one(...L) <= Math.max(L2, MB) * 1.05) mn = { k: 'Main set: ' + m[0], items: L, ...(m[3] ? { lib: m[3] } : { src: m[1] }) }; } mn ||= main[type](MB, Math.floor(wk.i / N) + si); }
      if (N + own2 > 1) mn.alts = N + own2;
      bl = [w, dr, mn, c];
      const order = { SPD: ['skill', 'kick', 'aero'], RP: ['kick', 'aero', 'pull'], THR: ['kick', 'pull', 'aero'], AER: ['pull', 'kick', 'aero'], TECH: ['kick', 'aero', 'skill'] }[type].slice();
      if (cid === 'bowman' || cid === 'marshall') order.sort((a, b) => (b === 'kick') - (a === 'kick'));
      if (coachOf(p) === 'lane') order.length = type === 'TECH' ? 1 : 0;
      for (const e of order) {
        const room = B - total(bl); if (room < 200) break;
        const x = extra[e](e === 'aero' ? room : Math.min(room, 14 * 60)); if (sum(x) <= room * 1.05) bl.splice(bl.length - 1, 0, x);
      }
    }
    const items = bl.flatMap(b => b.items), dist = items.reduce((a, x) => a + x.n * x.d, 0), z = {};
    for (const x of items) for (const [a, b] of Object.entries(x.mix || { [x.z]: x.d })) z[a] = (z[a] || 0) + x.n * b;
    const ms = bl.find(b => /^Main set/.test(b.k));
    return { type, title: TYPES[type][0], load: TYPES[type][1], blocks: bl, dist, secs: total(bl), z, c: ms?.items.find(x => x.fit)?.fit.c || '' };
  };
  /* longer send-offs mean fewer reps, so the session keeps its length in minutes */
  return (type, si, f, F = NOFX) => {
    const fx = mk.fx = /TEST|ACT/.test(type) ? NOFX : F; let s = make(type, si, f, 1); const B = p.minutes * 60 * f;
    if (fx.css?.r || fx.rp?.r || (fx.css?.k ?? 1) !== 1 || (fx.rp?.k ?? 1) !== 1) for (let q = 1, i = 0; i < 6 && s.secs > B * 1.03; i++) { q *= B / s.secs * .98; s = make(type, si, f, q); }
    return s;
  };
}

/* A session of a chosen length in meters: search the time budget, then let the cool-down absorb the last meters. */
function fit(build, type, si, meters, maxSecs, unit, F) {
  if (type === 'TEST' || type === 'ACT') return build(type, si, 1);
  let lo = 900, hi = maxSecs, best = null;
  const gap = s => Math.abs(s.dist - meters);
  for (let k = 0; k < 14; k++) { const t = k ? (lo + hi) / 2 : hi, s = build(type, si, t / unit, F); if (s.secs <= maxSecs * 1.03 && (!best || gap(s) < gap(best))) best = s; if (!k && s.dist <= meters) break; if (s.dist < meters) lo = t; else hi = t; }
  best = best || build(type, si, lo / unit, F);
  const c = best.blocks.at(-1).items[0], d = Math.max(100, Math.min(400, c.d + Math.round((meters - best.dist) / 50) * 50)), add = d - c.d;
  if (add) { const sec = c.secs / c.d * d; best.secs += sec - c.secs; best.dist += add; best.z[c.z] += add; c.secs = sec; c.d = d; }
  return best;
}
/* Session length in distance mode: from what you swim now, at most 10% more each normal week. */
const STEPS = [2, 3, 4, 5, 6];

/* ---------- dryland ---------- */
function gym(p, wk, A) {
  const G = stageOf(p.age), row = L => L.map(x => ({ name: x[0], dose: x[1], note: x[2] }));
  if (G.id === 'a3') { const w = p.gym === 'gym', t = wk.ph === 'taper', q = [t ? '1 × 8' : wk.ph === 'base' ? '2 × 10' : '3 × 8', 'Moderate, 3 reps in reserve, do not hold your breath']; return row([['Band external rotation', '2 × 15', 'Light, pain free'], ['Band pull-aparts at chest height', '2 × 12', 'Squeeze the shoulder blades'], [w ? 'Leg press or box squat' : 'Sit to stand from a chair', ...q], [w ? 'Lat pulldown' : 'Band row', ...q], ...(p.pain ? [] : [[w ? 'Machine chest press' : 'Wall push-ups', ...q]]), ['Single-leg stand next to a wall', '3 × 20 s per side', 'Keep a hand ready to hold on'], ['Dead bug', '2 × 8 per side', 'Lower back pressed to the floor']]); }
  const g = p.gym === 'gym', nov = p.level === 1, ph = wk.ph, sp = group(p.event) === 'sprint', lim = nov;
  const dose = ph === 'base' ? ['3 × 10', '60-70% 1RM, stop with 3 reps in reserve'] : ph === 'build' ? (lim ? ['3 × 8', '70-75% 1RM, 2 to 3 reps in reserve'] : ['3 × 6', '80-85% 1RM, 2 reps in reserve']) : ph === 'spec' ? (lim ? ['3 × 6', '75-80% 1RM, 2 reps in reserve'] : ['4 × 4', '85-90% 1RM, lift as fast as you can']) : ['2 × 3', 'Moderate weight, very fast, no fatigue'];
  const bw = ph === 'taper' ? ['2 × 5', 'Fast, no fatigue'] : ph === 'base' ? ['3 × 12', 'Lower slowly, 3 s'] : ['4 × 6-8', 'Harder variation, fast on the way up'];
  const L = [];
  L.push(['Band external rotation', '2 × 15', 'Light, elbow at your side'], ['Prone Y-T-W raises', '2 × 10', 'Shoulder blades down and back']);
  if (g) {
    L.push([p.pain ? 'Seated row, neutral grip' : 'Pull-ups or lat pulldown', ...dose], ['Squat', ...dose]);
    if (!p.pain) L.push(['Bench press', ...dose]);
    if (ph !== 'taper') L.push(['Romanian deadlift', ph === 'base' ? '3 × 10' : '3 × 6', 'Flat back, hinge at the hips']);
  } else {
    L.push([p.pain ? 'Band row' : 'Pull-ups or band swim pulls', ...bw], ['Single-leg box squat', ...bw]);
    if (!p.pain) L.push(['Push-ups', ...bw]);
  }
  if (A.pull && !p.pain) L[2] = A.pull(ph);
  if (A.jump && (ph !== 'base' || sp)) L.push(G.id === 'a2' ? ['Low box jumps', ph === 'taper' ? '2 × 3' : '3 × 4', 'Step down, do not jump down; skip if your knees hurt'] : ['Jumps (box or broad)', ph === 'taper' ? '2 × 3' : '4 × 5', 'Rest 90 s, land softly']);
  if (ph !== 'taper') L.push(['Plank, then hollow hold', '3 × 40 s', 'Rest 20 s, keep hips low'], ['Dead bug', '3 × 8 per side', 'Lower back pressed to the floor']);
  return L.map(x => ({ name: x[0], dose: x[1], note: x[2] }));
}
function gymDays(p, types, k) {
  if (!k) return [];
  const has = Object.fromEntries(p.days.map((d, i) => [d, types[i]])), all = [];
  const rec = (s, a) => { if (a.length === k) return all.push(a); for (let d = s; d < 7; d++) rec(d + 1, a.concat(d)); };
  rec(0, []);
  /* from age 60: always keep at least one full rest day */
  if (p.age >= 60) { const ok = all.filter(a => new Set([...p.days, ...a]).size <= 6); all.length = 0; all.push(...ok); }
  const score = a => {
    let s = 0;
    a.forEach((d, i) => {
      const gap = k === 1 ? 7 : ((a[(i + 1) % k] - d + 7) % 7); s += Math.min(gap, 3) * 3; if (gap === 1) s -= 12;
      const nx = has[(d + 1) % 7]; if (nx === 'RP' || nx === 'SPD' || nx === 'TEST') s -= 4;
      const t = has[d]; s += t === 'SPD' ? 4 : t === 'THR' ? 2 : t === 'RP' || t === 'TEST' ? -1 : t ? 1 : 2;
    });
    const busy = new Set([...p.days, ...a]); if (busy.size === 7) s -= 8; return s;
  };
  return all.sort((x, y) => score(y) - score(x))[0];
}

/* ---------- the swimmer's own fit ----------
   Base: the 100 m send-off and paces chosen by the swimmer. Then each logged answer moves it (site rule of thumb):
   kept twice in a row, 5 s less; missed some, 5 s more; missed most, 10 s more. */
const lim = (x, a, b) => Math.max(a, Math.min(b, x)), K = x => +x > 0 ? lim(+x, .85, 1.35) : 1;
const stdOff = (css, k = 1) => up5(css * k + 15);
function fitting(p, m, logs) {
  /* a send-off typed in the profile only ever adds rest; less rest has to be chosen in the pace dialog (sox) */
  const so = parse(p.so), ez = m.est && p.level === 1 ? 10 : 0, k = K(p.fk), css = { k, r: so > 0 ? lim(so - stdOff(m.css, k), p.sox ? -10 : ez, 75) : ez }, rp = { k: K(p.rk), r: lim(+p.rr || 0, -10, 75) };
  const L = Object.keys(logs).filter(d => /^\d{4}-\d\d-\d\d$/.test(d) && d >= (p.fitAt || '') && /^(css|rp)$/.test(logs[d].fc) && [1, 2, 3].includes(+logs[d].fit)).sort();
  return (date, one) => {
    const B = { css, rp }, ad = { css: 0, rp: 0 }, run = { css: 0, rp: 0 };
    for (const d of L) { if (d >= date) break; const c = logs[d].fc, v = +logs[d].fit; let s = 0; if (v > 1) { s = v === 3 ? 10 : 5; run[c] = 0; } else if (++run[c] === 2) { s = -5; run[c] = 0; } ad[c] = lim(B[c].r + ad[c] + s, Math.min(0, B[c].r), 75) - B[c].r; }
    const o = { ad }; for (const c of ['css', 'rp']) o[c] = { k: B[c].k, r: B[c].r + ad[c] };
    if (one && B[one.c]) o[one.c] = { k: K(one.k), r: lim(+one.r || 0, -20, 90) };
    return o;
  };
}

/* ---------- the whole plan ---------- */
const MAXW = 24;
function plan(p0, logs = {}) {
  const G = stageOf(p0.age), p = { ...p0, days: [...p0.days].sort((a, b) => a - b), days0: p0.days.length, min0: p0.minutes, gym0: p0.gymDays }, m = metrics(p);
  if (G) {
    /* drop days next to other days first, so sessions spread out */
    while (p.days.length > G.days) { const D = p.days, gap = i => Math.min((D[i] - D[(i + D.length - 1) % D.length] + 7) % 7 || 7, (D[(i + 1) % D.length] - D[i] + 7) % 7 || 7); let b = D.length - 1; for (let i = D.length - 1; i > 0; i--) if (gap(i) < gap(b)) b = i; D.splice(b, 1); }
    p.minutes = Math.min(p.minutes, G.mins); p.gymDays = Math.min(p.gymDays, G.gym);
  }
  const isDay = d => /^\d{4}-\d\d-\d\d$/.test(d || '');
  if (!isDay(p.raceDate)) m.err.push('Enter your race day.');
  else if (!isDay(p.start)) m.err.push('Enter your start date.');
  else if (p.raceDate <= p.start) m.err.push('Race day must be after the start date.');
  if (![1, 2, 3].includes(p.level)) m.err.push('Choose your level.');
  p.byKm = +p.sesGoal >= 1.5 && +p.sesGoal <= 7; const ses = +p.sesNow > 0 && +p.sesNow <= 10 ? +p.sesNow : 0;
  if ((p.kmNow === '' || p.kmNow == null) && ses) p.kmNow = Math.round(ses * p.days.length * 10) / 10;
  if (p.kmNow === '' || p.kmNow == null || !(+p.kmNow >= 0 && +p.kmNow <= 120)) m.err.push('Enter how many km you swim a week, or 0 if you are just coming back.');
  if (!p.days.length) m.err.push('Choose at least one swim day.');
  if (m.err.length) return { p, m, weeks: [] };
  /* count back from race day; beyond 24 weeks, use only the last 24 */
  const end = monday(p.raceDate), rd = dayNo(p.raceDate) - dayNo(end);
  p.weeks = (dayNo(end) - dayNo(monday(p.start))) / 7 + 1;
  if (p.weeks > MAXW) { p.weeks = MAXW; p.start = iso(day(end, -7 * (MAXW - 1))); p.late = true; }
  const A = analyse(p, m), start = monday(p.start), S = season(p.weeks, A.deload, rd < 3), W = S.length, nHard = S.filter(x => x.ph !== 'taper').length;
  const dates = S.flatMap(w => p.days.map(d => iso(day(start, w.i * 7 + d)))).filter(d => d >= p.start && d < p.raceDate), act = dates[dates.length - 1];
  /* volume: week one at most 110% of current, then at most 10% more each week */
  const now = +p.kmNow * 1000; let ref = Math.max(now, 800 * p.days.length, p.byKm ? ses * 1000 * p.days.length : 0), held = 0, tight = false;
  const unit = p.minutes * 60, maxS = (G.id === 'a3' ? 90 : 150) * 60, goal = +p.sesGoal * 1000, from = ses ? ses * 1000 : Math.max(800, now / p.days.length), builds = []; let len = Math.min(goal, from), hit = 0;
  const fxOn = fitting(p, m, logs), weeks = []; let prev = null;
  for (const wk of S) {
    let adj = 1; const why = [];
    if (prev) {
      const L = prev.sessions.map(s => logs[s.date]).filter(Boolean), dn = L.filter(x => x.done), r = dn.filter(x => x.rpe).map(x => +x.rpe);
      if (r.length >= 2) {
        const avg = r.reduce((a, b) => a + b, 0) / r.length;
        if (avg >= 8.5) { adj = .88; why.push('Last week was too hard (average RPE ' + vn(avg) + '), so volume drops 12% this week.'); }
        else if (avg <= 5 && dn.length === prev.sessions.length && wk.ph !== 'taper' && !wk.deload && A.up) { adj = 1.05; why.push('Last week was easy and complete, so volume rises 5% this week.'); }
      }
    }
    const prog = Math.min(1, wk.i / Math.max(1, nHard - 1)), build = builder(p, m, wk, prog, A), types = mix(p, wk, A);
    const date = d => iso(day(start, wk.i * 7 + d)), use = p.days.map((d, i) => [d, i]).filter(([d]) => date(d) >= p.start && date(d) < p.raceDate);
    const load = wk.ph !== 'taper' && !wk.deload; builds.push([build, types]);
    if (p.byKm && load) len = Math.min(goal, len * 1.1);
    const make = f => use.map(([d, i]) => { const t = date(d) === act ? 'ACT' : types[i]; return { d, date: date(d), ...(p.byKm ? fit(build, t, i, len * f, maxS, unit, fxOn(date(d))) : build(t, i, f, fxOn(date(d)))) }; }), km = L => L.reduce((a, s) => a + s.dist, 0);
    let f = Math.min(1.05, (p.byKm && load ? 1 : wk.vol) * adj * Math.max(.65, A.vol * (p.pain ? .8 : 1))), sessions = make(f);
    const top = p.byKm ? Infinity : ref * (load ? 1.1 : wk.deload ? .75 : Math.min(1, wk.vol + .1)) * use.length / p.days.length;
    let capped = false;
    for (let k = 0; k < 12 && km(sessions) > top && f > .25; k++) { f = Math.max(.25, f * Math.max(.6, Math.min(.97, top / km(sessions)))); sessions = make(f); capped = true; }
    if (p.byKm && load && !hit && sessions.some(s => s.dist >= goal * .99)) hit = wk.i + 1;
    if (p.byKm && !wk.i && km(sessions) > now * 1.15) why.push('This week is ' + vn(km(sessions) / 1000) + ' km, more than the ' + vn(+p.kmNow, +p.kmNow % 1 ? 1 : 0) + ' km you swim now. If it feels heavy, start with fewer days.');
    if (capped && load) { held++; why.push(km(sessions) > top * 1.1 ? 'Sessions are already shortened, but ' + pl(use.length, 'session') + ' is still more than you swim now. If it feels heavy, drop a session.' : 'Volume is held here so it does not rise too fast from the ' + vn(+p.kmNow, +p.kmNow % 1 ? 1 : 0) + ' km you swim each week now.'); if (km(sessions) > top * 1.1) tight = true; }
    if (load && use.length === p.days.length) ref = Math.max(ref, Math.min(km(sessions), top));
    /* completed sessions stay as they were when marked done, even if the profile or schedule changes */
    for (let d = 0; d < 7; d++) { const l = logs[date(d)]; if (l && l.done && l.snap) { sessions = sessions.filter(s => s.d !== d).concat({ ...l.snap, d, date: date(d) }); } }
    /* a set picked from the library for one day, also on a rest day */
    for (let d = 0; d < 7; d++) { const t = date(d), l = logs[t]; if (!l?.lib || l.done && l.snap || +l.ez === 2 || t >= p.raceDate) continue; const was = sessions.find(s => s.d === d), x = library(l.lib, p, m, (+l.km > 0 ? +l.km * 1000 : Math.max(2000, Math.round((was?.dist || 3000) / 500) * 500)) * (+l.ez === 1 ? .85 : 1), { F: fxOn(t, l.fx), pace: racePace(m.pb + (A.end - m.pb) * prog, p.event, 1) }); if (x) sessions = sessions.filter(s => s.d !== d).concat({ ...x, d, date: t, ...(was ? { plan: was.dist, was: was.title } : { extra: true }) }); }
    /* a different length picked for one day; it does not change the weeks after it */
    sessions = sessions.map(s => { const l = logs[s.date], i = p.days.indexOf(s.d); if (!l || !(+l.km > 0 || +l.ez > 0 || l.fx || l.alt) || l.done && l.snap || s.lib || i < 0 || /TEST|ACT/.test(s.type)) return s; const ez = +l.ez || 0, F = { ...fxOn(s.date, l.fx), alt: +l.alt || 0 }; if (!(+l.km > 0 || ez)) return { d: s.d, date: s.date, ...(p.byKm ? fit(build, s.type, i, len * f, maxS, unit, F) : build(s.type, i, f, F)) }; return { d: s.d, date: s.date, ...fit(build, ez === 2 && TYPES[s.type][1] !== 'easy' ? 'TECH' : s.type, i, +l.km > 0 ? +l.km * 1000 : s.dist * (ez === 2 ? .7 : .85), maxS, unit, F), plan: s.dist, was: s.title }; });
    sessions.forEach(s => { s.ad = s.c && !logs[s.date]?.fx ? fxOn(s.date).ad[s.c] : 0; });
    sessions.sort((a, b) => a.d - b.d);
    /* race week: at most one dryland session, at least 3 days before the race */
    const left = dayNo(p.raceDate) - dayNo(date(0)), final = left < 10, k = final ? Math.min(1, p.gymDays) : wk.ph === 'taper' || wk.deload ? Math.min(2, p.gymDays) : p.gymDays;
    const gd = (final && k ? [p.days.includes(1) && left > 3 ? 1 : 0] : gymDays(p, types, k)).filter(d => date(d) >= p.start && dayNo(p.raceDate) - dayNo(date(d)) >= 3), GY = gd.map(d => ({ d, date: date(d), items: gym(p, wk, A) }));
    const z = {}; sessions.forEach(s => Object.entries(s.z).forEach(([a, b]) => z[a] = (z[a] || 0) + b));
    const o = { ...wk, sessions, gym: GY, z, dist: km(sessions), secs: sessions.reduce((a, s) => a + s.secs, 0), adj, why: why.join(' '), from: date(0), to: date(6), rp: racePace(m.pb + (A.end - m.pb) * prog, p.event, 50) };
    weeks.push(o); prev = o;
  }
  const own = fxOn('9999').css; if (own.r || own.k !== 1) A.factors.unshift({ k: 'fit', title: 'Your send-off', fact: 'You leave every ' + fmt(up5(m.css * own.k + 15) + Math.round(own.r / 5) * 5) + ' on 100 m now.', change: 'Two sessions kept in a row take 5 s off. Missing some reps adds 5 s, missing most adds 10 s.' });
  const peak = Math.max(...weeks.map(w => w.dist));
  if (p.byKm) { const K = x => vn(x / 1000, Math.round(x / 100) % 10 ? 1 : 0) + ' km', best = Math.max(...weeks.flatMap(w => w.sessions.map(s => s.plan || s.dist))); A.factors.splice(1, 0, { k: 'load', title: 'Your session length', fact: from < goal * .97 ? 'From ' + K(from) + ' to ' + K(goal) + ' a session.' : 'About ' + K(goal) + ' a session.',
    change: from >= goal * .97 ? 'Normal weeks stay at this length. Easy weeks and the taper are shorter.' : 'Each normal week adds at most 10%. ' + (hit ? 'You reach ' + K(goal) + ' in week ' + hit + '.' : 'This cycle gets to about ' + K(best) + '. ' + (coachOf(p) === 'lane' ? 'The Lane and McEvoy style keeps sessions short. For longer ones, choose another style.' : 'For the full distance, start earlier or choose a smaller step.')) }); }
  else if (held) A.factors.splice(1, 0, { k: 'load', title: 'Building up from where you are', fact: 'You swim about ' + vn(now / 1000) + ' km a week.', change: 'Volume grows at most 10% a week, so ' + (held === 1 ? 'week one is' : 'the first ' + held + ' weeks are') + ' shorter than the minutes you chose.' + (tight ? ' It is still a lot of sessions. One swim day fewer would fit better.' : '') });
  else if (now > peak * 1.15) A.factors.splice(1, 0, { k: 'load', title: 'Less volume than you swim now', fact: 'You swim about ' + vn(now / 1000) + ' km a week.', change: 'The days and minutes you chose only allow about ' + vn(peak / 1000) + ' km. To keep your current volume, add days or minutes.' });
  /* the same week at every length: one row per session type, one column per distance */
  const matrix = i => { const [b, types] = builds[i], steps = [...new Set([...STEPS, ...(p.byKm ? [goal / 1000] : [])])].sort((x, y) => x - y).slice(0, 6);
    return { steps, rows: ['SPD', 'RP', 'THR', 'TECH', 'AER'].map(t => ({ type: t, title: TYPES[t][0], cells: steps.map(k => { const s = fit(b, t, Math.max(0, types.indexOf(t)), k * 1000, maxS, unit, fxOn(weeks[i].from)); return { km: k, ok: s.dist >= k * 930, s }; }) })) }; };
  return { p, m, A, G, weeks, matrix, maxMin: maxS / 60, hit, race: p.raceDate, raceDay: rd };
}
/* Ambition level: a site convention, not a forecast. */
function verdict(p, m) {
  const cap = [5, 3, 1.5][p.level - 1] * Math.min(1.3, Math.sqrt(p.weeks / 12)), g = m.gain;
  if (g <= 0) return ['Hold', 'Your goal equals your current time.'];
  return g <= cap ? ['Realistic', 'You need to go ' + g.toFixed(1) + '% faster in ' + pl(p.weeks, 'week') + '.'] : g <= cap * 2 ? ['Ambitious', 'You need to go ' + g.toFixed(1) + '% faster. Set a stepping stone at about ' + fmt(m.pb * (1 - cap / 100), 1) + '.'] : ['Hard in one cycle', 'You need to go ' + g.toFixed(1) + '% faster. A more realistic mark for this cycle is ' + fmt(m.pb * (1 - cap / 100), 1) + '.'];
}
/* before a session: go, trim (fewer reps), easy (technique instead) or stop. A site rule of thumb, not a tested formula. */
const ready = ({ sleep, sh, feel }) => { const has = x => x !== '' && x != null; if (has(sh) && +sh >= 7 || +feel === 4) return 'stop'; if (has(sh) && +sh >= 4) return 'easy'; if (!feel && !has(sleep)) return ''; const n = (+feel === 3) + (has(sleep) && +sleep < 6); return n > 1 ? 'easy' : n ? 'trim' : 'go'; };
return { ready, stdOff, SETSRC, MAXW, STAGES, stageOf, analyse, resultsOf, dayNo, COACHES, coachOf, SRC, STROKES, DRILLS, FAULTS, COMMON, faultsFor, PH, TYPES, parse, fmt, iso, day, monday, metrics, zones, racePace, group, plan, library, LIBRARY, verdict };
})();
if (typeof module !== 'undefined') module.exports = Swim;
