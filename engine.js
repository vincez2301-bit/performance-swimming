/* Bộ máy sinh giáo án: thuần tính toán, không đụng tới giao diện. Thời gian tính bằng giây, quãng đường bằng mét. */
const Swim = (() => {
const SRC = {
  can: ['Swimming Canada', 'https://www.swimming.ca/en/masters/fitness/drills/'],
  usms: ['U.S. Masters Swimming', 'https://www.usms.org/fitness-and-training/articles-and-videos/videos/freestyle-evolution-drill-progression'],
  hinge: ['U.S. Masters Swimming', 'https://www.usms.org/fitness-and-training/articles-and-videos/videos/try-this-drill-to-improve-your-freestyle-technique'],
  back: ['U.S. Masters Swimming', 'https://www.usms.org/fitness-and-training/articles-and-videos/articles/how-to-fix-three-common-backstroke-mistakes'],
  tri: ['TRI247', 'https://www.tri247.com/guides/front-crawl-swim-drills'],
  misca: ['MISCA, bài giảng bơi bướm 2026', 'https://www.gomotionapp.com/misca/UserFiles/File/Clinic/butterfly-lecture-misca-2026_095015.pdf']
};
const STROKES = { free: 'Tự do', back: 'Ngửa', breast: 'Ếch', fly: 'Bướm' };
/* id: [kiểu bơi, tên, tên tiếng Anh, cách làm, cảm giác đúng, nguồn (bỏ trống = kinh nghiệm huấn luyện phổ biến)] */
const DRILLS = {
  scull: ['free', 'Quạt nước phía trước', 'Front scull', 'Nằm sấp, tay duỗi trước, khuỷu cao, ngón tay chúc xuống. Đưa cẳng tay ra vào nhịp nhàng, chân đập nhẹ.', 'Nước đè đều lên lòng bàn tay và cẳng tay.', 'usms'],
  fist: ['free', 'Bơi nắm tay', 'Closed fist', 'Bơi tự do bình thường nhưng nắm chặt bàn tay. Nửa sau của 50 m mở tay ra.', 'Cẳng tay làm mái chèo. Khi mở tay thấy "dày" nước hơn hẳn.', 'can'],
  dog: ['free', 'Chó bơi sải dài', 'Long dog paddle', 'Kéo tay như tự do nhưng thu tay dưới nước. Với hết tầm rồi mới gập khuỷu.', 'Ngón tay chúc xuống trước, khuỷu đứng yên ở trên.', 'usms'],
  hinge: ['free', 'Với, gập, kéo', 'Hinge drill', 'Như bơi đuổi tay nhưng tách ba nhịp: với dài, gập khuỷu, kéo hết. Dừng rất ngắn giữa mỗi nhịp.', 'Cẳng tay dựng đứng trước khi vai kéo về sau.', 'hinge'],
  catchup: ['free', 'Đuổi tay', 'Catch-up', 'Một tay giữ thẳng phía trước, chờ tay kia hoàn thành trọn một chu kỳ rồi mới đổi.', 'Người luôn dài, không vội kéo.', 'tri'],
  side: ['free', 'Đập chân nghiêng', 'Side kick', 'Nằm nghiêng, tay dưới duỗi thẳng, mặt úp. Xoay cằm nhẹ để thở rồi úp lại.', 'Hông sát mặt nước, đầu và cột sống một đường.', 'can'],
  six: ['free', '6 chân đổi bên', '6-kick switch', 'Đập 6 nhịp chân khi nằm nghiêng, quạt một tay và lăn sang bên kia. Lặp lại.', 'Lực xoay bắt đầu từ hông, không phải vai.', 'can'],
  onearm: ['free', 'Tự do một tay', 'One-arm free', 'Một tay ép sát hông, bơi bằng tay còn lại, thở về phía tay đang quạt. Đổi tay mỗi 25 m.', 'Xoay đủ cả bên không quạt.', 'can'],
  finger: ['free', 'Kéo lê ngón tay', 'Finger trail', 'Khi thu tay, để đầu ngón tay lướt trên mặt nước sát thân.', 'Khuỷu cao, bàn tay thả lỏng, vào nước thẳng vai.', 'can'],
  dolfree: ['free', 'Tay tự do, chân cá heo', 'Free with dolphin kick', 'Tay bơi tự do, mỗi lần tay vào nước đá một nhịp cá heo.', 'Nhịp tay nhanh, bắt nước sớm.', 'can'],
  vkick: ['free', 'Đập chân đứng', 'Vertical kick', 'Đứng thẳng ở chỗ nước sâu, tay khoanh ngực, đập chân biên độ nhỏ 20 giây rồi nghỉ 20 giây. Cần có người bên cạnh.', 'Lực từ hông, cổ chân lỏng, đá đều cả hai chiều.', ''],
  bthree: ['free', 'Thở 3-5-3', 'Breath pattern 3-5-3', 'Thở mỗi 3 tay, rồi 5 tay, rồi 3 tay trong một lượt 50 m. Thở ra liên tục dưới nước, thiếu hơi thì thở ngay.', 'Một mắt kính vẫn trong nước khi thở.', ''],

  cup: ['back', 'Cốc nước trên trán', 'Cup on head', 'Đặt cốc nước lưng nửa lên trán, đập chân ngửa. Sáu nhịp thì lăn vai một phần tư vòng, sau đó thêm tay.', 'Đầu đứng yên, vai lăn quanh đầu.', 'can'],
  twelve: ['back', '12 chân đổi bên', '12-kick switch', 'Nằm nghiêng, mặt khỏi nước, đập 12 nhịp rồi kéo một tay để lăn sang bên kia.', 'Tư thế dài nhất có thể, bụng siết.', 'can'],
  twostep: ['back', 'Thu tay hai bước', 'Two-step recovery', 'Dừng tay thẳng đứng, đếm đến năm, hạ tay rồi mới hoàn tất động tác vào nước.', 'Ngón út vào nước trước, tay thẳng khớp vai.', 'can'],
  elev: ['back', 'Vào nước hướng 11 và 1 giờ', '11 and 1 entry', 'Bơi ngửa chậm, chủ động đặt tay vào nước rộng hơn vai, ở hướng 11 giờ và 1 giờ.', 'Cảm giác "quá rộng" thường là đúng.', 'back'],
  backone: ['back', 'Ngửa một tay', 'Single-arm back', 'Một tay để dọc thân, tay kia bơi. Vai bên nghỉ phải nhô khỏi mặt nước trước khi tay kia bắt nước.', 'Hông và vai cùng lăn.', ''],
  backkick: ['back', 'Chân ngửa tay khép', 'Streamline back kick', 'Hai tay khép sau đầu, đập chân ngửa. Gối không nhô khỏi mặt nước.', 'Ngón chân làm sủi mặt nước, hông cao.', ''],

  wiper: ['breast', 'Gạt nước', 'Windshield wiper', 'Nằm sấp, khuỷu gần mặt nước, cổ tay thấp hơn khuỷu. Gạt cẳng tay ra ngoài rồi thả về.', 'Khuỷu đứng yên, chỉ cẳng tay làm việc.', 'can'],
  glide: ['breast', 'Lướt và lắc', 'Glide and rock', 'Tập tư thế lướt và tư thế thở, thời gian lướt gấp đôi thời gian thở.', 'Hông tiến qua tay, người thẳng khi đạp.', 'can'],
  brback: ['breast', 'Đạp ếch ngửa', 'Breast kick on back', 'Nằm ngửa, gối rộng bằng vai, gót tìm về bàn tay rồi quét khép lại.', 'Gối nằm trong bàn chân và không nhô khỏi nước.', 'can'],
  brfist: ['breast', 'Ếch nắm tay', 'Fist breaststroke', 'Bơi ếch nắm tay, giữ khuỷu cao suốt pha gạt ra.', 'Cẳng tay ép được nước, tay không kéo quá vai.', 'can'],
  twokick: ['breast', '2 đạp 1 tay', '2 kicks 1 pull', 'Một chu kỳ tay, hai lần đạp. Lần đạp thứ hai giữ người thẳng dưới mặt nước.', 'Đạp xong mới tách tay.', ''],
  pullout: ['breast', 'Kéo dưới nước', 'Pullout', 'Đạp thành, lướt, kéo tay xuống đùi kèm một nhịp cá heo, thu tay sát thân, đạp ếch rồi nổi lên.', 'Nổi lên khi vẫn còn đà.', ''],

  bodyfly: ['fly', 'Lượn thân sát mặt nước', 'Surface dolphin kick', 'Tay dọc thân, hai chân khép, lượn từ ngực xuống chân, gối gần như thẳng.', 'Ngực ấn xuống thì hông lên.', 'can'],
  onefly: ['fly', 'Bướm một tay', 'Single-arm fly', 'Một tay duỗi trước, bơi bằng tay kia, thở về phía trước, hai nhịp chân mỗi chu kỳ.', 'Chân một khi tay vào, chân hai khi tay ra.', 'can'],
  rlb: ['fly', 'Phải, trái, cả hai', '2-2-2', 'Hai lần tay phải, hai lần tay trái, hai lần cả hai tay.', 'Nhịp không đổi khi chuyển sang hai tay.', 'misca'],
  fourk: ['fly', '4 chân 1 tay', '4 kicks 1 pull', 'Bốn nhịp chân ở tư thế duỗi, rồi một chu kỳ tay trọn vẹn.', 'Đủ nhịp chân thứ hai lúc đẩy nước ra sau.', 'misca'],
  skip: ['fly', 'Dừng khi vào nước', 'Pause on entry', 'Tay vào nước thì dừng một nhịp, ngực trượt về trước rồi mới bắt nước.', 'Trượt tới, không cắm xuống.', 'misca'],
  varfly: ['fly', 'Đổi độ rộng tay vào', 'Variable entry', 'Lần lượt vào nước với hai tay cách 50 cm, 25 cm, rồi chạm nhau.', 'Chọn độ rộng bắt nước nhanh nhất.', 'can'],

  stream: ['all', 'Đạp thành và lướt', 'Streamline push', 'Hai tay chồng nhau, bắp tay ép tai, cằm thu. Đạp thành và lướt, nổi hẳn lên mới quạt tay.', 'Không có bọt quanh đầu và vai.', 'can'],
  uw: ['all', 'Cá heo dưới nước', 'Underwater dolphin', 'Sau khi đạp thành, đá 4 đến 6 nhịp nhỏ và nhanh rồi nổi lên. Không cố nín thở, luôn có người quan sát.', 'Đá đều cả chiều lên lẫn chiều xuống.', ''],
  turn: ['all', 'Quay vòng tốc độ', 'Fast turns', 'Bơi vào thành từ 7 đến 10 m ở tốc độ đua, quay, nổi lên và bơi hết 5 m.', 'Không thở ở tay cuối trước thành và tay đầu sau thành.', '']
};
const FAULTS = {
  free: [['catch', 'Rớt khuỷu, bắt nước trượt', ['scull', 'dog', 'fist', 'hinge']], ['sink', 'Chân và hông chìm', ['side', 'six', 'vkick']], ['rot', 'Xoay thân ít hoặc lệch bên', ['six', 'onearm', 'side']], ['cross', 'Tay vào nước chéo giữa thân', ['finger', 'six', 'dog']], ['breath', 'Ngóc đầu khi thở', ['side', 'bthree', 'onearm']], ['rush', 'Sải ngắn, quạt vội', ['catchup', 'hinge', 'finger']], ['rate', 'Nhịp tay chậm, lướt quá lâu', ['dolfree', 'dog', 'fist']], ['kick', 'Chân yếu, tốn sức', ['vkick', 'side', 'dolfree']]],
  back: [['head', 'Đầu lắc', ['cup', 'backkick']], ['cross', 'Tay vào nước chéo sau đầu', ['elev', 'twostep']], ['rot', 'Lăn vai ít', ['twelve', 'backone', 'cup']], ['sink', 'Hông chìm, ngồi trong nước', ['backkick', 'twelve']], ['catch', 'Bắt nước nông', ['backone', 'elev']]],
  breast: [['kick', 'Gối mở rộng, đạp yếu', ['brback', 'twokick']], ['time', 'Tay chân chồng nhịp, thiếu lướt', ['glide', 'twokick']], ['pull', 'Kéo tay quá rộng, quá vai', ['wiper', 'brfist']], ['pout', 'Kéo dưới nước kém', ['pullout', 'stream']]],
  fly: [['second', 'Mất nhịp chân thứ hai', ['fourk', 'onefly']], ['deep', 'Cắm xuống, nhấp nhô nhiều', ['skip', 'varfly', 'bodyfly']], ['breath', 'Ngóc cao khi thở, hông rơi', ['onefly', 'rlb']], ['rhythm', 'Vỡ nhịp khi mệt', ['rlb', 'fourk', 'bodyfly']]]
};
const COMMON = [['turn', 'Quay vòng chậm', ['turn', 'stream']], ['uw', 'Đoạn dưới nước ngắn', ['uw', 'stream']]];
const faultsFor = st => FAULTS[st].concat(COMMON);

/* ---------- phong cách huấn luyện viên ----------
   ev: cự ly phù hợp. orig: bài gốc theo nguồn. ours: cách trang rút gọn (quy ước của trang). */
const COACHES = {
  bowman: { name: 'Bob Bowman', who: 'Thầy của Michael Phelps và Léon Marchand, hiện dẫn dắt Đại học Texas', ev: [100, 200, 400, 800, 1500],
    idea: ['Dựng khung hệ năng lượng của tuần trước, rồi mới ghép kiểu bơi và kỹ năng vào.', 'Kiểm soát giờ xuất phát, vì thời gian nghỉ quyết định bài đang tập hệ nào: khoảng 10 giây sau 100 m, 20 giây sau 200 đến 300 m.', 'Tập chân phải bấm giờ và tăng tiến như bơi.', 'Tập tạ sau khi bơi để không hỏng chất lượng dưới nước.'],
    orig: '10 × 300 m nhanh dần từ lượt 1 đến 3 rồi giữ; 100 m nhanh cộng 100 m nhẹ mỗi 4 phút, lặp 4, 8 hoặc 10 lần.', ours: 'Buổi ngưỡng dùng 300 m nhanh dần, buổi tốc độ đua cứ cách tuần lại dùng 100 nhanh, 100 nhẹ với 3 đến 8 lần (sau giai đoạn nền). Phần chân được xếp ngay sau bài chính.',
    warn: 'Khung gốc là 9 buổi mỗi tuần cho vận động viên Olympic, nên lượng ở đây ít hơn nhiều.',
    src: [['SwimSpam, tổng hợp bài giảng của Bowman', 'https://www.swimspam.com/p/bob-bowman-s-weekly-energy-zone-structure-example-workouts/'], ['OpenLane, 12 bài của Bowman', 'https://www.tryopenlane.com/legendary-sets/people/bob-bowman']] },
  urbanchek: { name: 'Jon Urbanchek', who: 'Huấn luyện viên trưởng lâu năm của Đại học Michigan, người tạo hệ màu cường độ', ev: [200, 400, 800, 1500],
    idea: ['Mỗi màu là một cường độ: trắng và hồng là nền, đỏ là ngưỡng, xanh cao hơn ngưỡng, tím là tốc độ đua.', 'Đầu mùa chủ yếu trắng, hồng, đỏ. Giữa mùa thêm xanh và tím.', 'Tím nhanh hơn đỏ khoảng 7% và cần nghỉ 30 đến 90 giây.'],
    orig: 'Đỏ nghỉ 15 đến 20 giây, xanh nghỉ 20 đến 30 giây, tím nghỉ 30 giây trở lên. Chuỗi trộn nhiều màu gọi là "cầu vồng".', ours: 'Giai đoạn nền chỉ có đỏ. Sau đó mỗi vòng gồm 4 × 100 đỏ, 2 × 100 xanh và 1 × 100 tím, với đỏ bằng CSS của bạn.',
    warn: 'Nguồn không ghi tốc độ của màu xanh. Trang đặt nhanh hơn đỏ 3,5%, nằm giữa đỏ và tím.',
    src: [['Swim Like A. Fish, hệ màu Urbanchek', 'https://swimlikeafish.org/jon-urbancheks-workouts-learning-the-color-system']] },
  salo: { name: 'Dave Salo', who: 'Cựu huấn luyện viên trưởng Đại học Nam California, tác giả SprintSalo', ev: [100, 200, 400],
    idea: ['Muốn đua nhanh thì phần lớn bài tập nên ở tốc độ đua.', 'Thay chuỗi dài và chậm bằng chuỗi ngắn, nhanh.', 'Tạo mệt bằng các đoạn 25 m trước, rồi mới thử giữ tốc độ đua trong 75 m.'],
    orig: 'Các đoạn 25 m nghỉ 5 đến 10 giây cho thấm mệt, sau đó 75 m ở tốc độ đua 200 m.', ours: 'Mỗi vòng 4 × 25 m nhanh rồi 75 m đúng tốc độ đua của bạn. Bài sức bền đổi thành nhiều đoạn 50 m nghỉ ngắn.',
    warn: 'Nguồn chỉ có số lượt trong ảnh, nên số vòng do trang đặt. Một phần nguyên tắc đến từ lời kể của huấn luyện viên từng làm cùng ông.',
    src: [['YourSwimLog, bài 200 m của Salo', 'https://yourswimlog.com/?p=20584'], ['Asphalt Green, Matt Donovan kể về Salo', 'https://asphaltgreen.org/blog/masters-coach-matt-shares-experience-working-with-olympic-coach']] },
  marshall: { name: 'Mel Marshall', who: 'Thầy của Adam Peaty', ev: [50, 100, 200],
    idea: ['Ba thứ làm nên người bơi ếch giỏi: chân, nhịp phối hợp và lực.', 'Nước rút thật ngắn, hồi phục gần đủ, lặp nhiều lần.', 'Thân giữa là gốc của mọi động tác dưới nước.'],
    orig: '40 × 25 m mỗi 60 giây; và 20 × 100 m theo cụm 4 lượt ngưỡng, 1 hồi phục, 3 lượt gần VO2 max, 2 hồi phục.', ours: 'Buổi tốc độ có 10 đến 24 × 25 m, giờ xuất phát tối thiểu 60 giây. Buổi ngưỡng có 1 đến 2 cụm 10 × 100 m.',
    warn: 'Peaty khi đó bơi khoảng 50 km mỗi tuần. Đừng cố theo đủ 40 lượt.',
    src: [["Men's Health UK, 2020", 'https://www.pressreader.com/uk/mens-health-uk/20200701/282574495310893'], ['Swim England, Mel Marshall', 'https://swimming.org/sport/mel-marshall-blogs-coaching-career']] },
  hawke: { name: 'Brett Hawke', who: 'Thầy của César Cielo và Bruno Fratus', ev: [50, 100],
    idea: ['Tập riêng tốc độ của 50 m đầu và khả năng giữ tốc độ ở 50 m sau.', 'Trộn bơi đúng tốc độ 100 m với đập chân nhanh trong cùng một vòng.', 'Quay vòng tốt là tốc độ không mất sức.'],
    orig: '4 vòng: 8 × 25 ở tốc độ 100 m mỗi 30 giây, 100 chân nhanh, 75 nhanh từ bục, 100 nhẹ (yard).', ours: '1 đến 3 vòng cùng cấu trúc, tính bằng mét. Giờ xuất phát nới theo tốc độ của bạn, không dùng bàn quạt.',
    warn: 'Đây là bài sức bền tốc độ rất nặng, mỗi tuần tối đa một lần.',
    src: [['SwimSwam, bài tập nước rút', 'https://swimswam.com/sprint-swim-workouts/'], ['Blog của Brett Hawke', 'https://bretthawke.squarespace.com/blog/mastering-sprint-freestyle-tips-for-coaches-and-elite-swimmers']] },
  lane: { name: 'Tim Lane và Cam McEvoy', who: 'Thầy trò giành vàng Olympic Paris 50 m tự do', ev: [50],
    idea: ['Kỹ thuật nước rút phải tập ở tốc độ nước rút.', 'Xây sức mạnh trong phòng gym rồi chuyển xuống nước bằng bơi kháng lực.', 'Lượng bơi rất ít, hồi phục được xếp lịch để buổi nào cũng chất lượng.'],
    orig: '5 đến 6 đoạn 15 đến 20 m tăng từ 70% đến tối đa, 3 lần xuất phát, thêm các đoạn 10 m có kháng lực. Cả tuần nhiều nhất khoảng 2 km.', ours: 'Buổi tốc độ theo mẫu này, bỏ bơi nền, buổi ngưỡng và sức bền đổi thành kỹ thuật. Tổng lượng vẫn cao hơn McEvoy nhiều vì bạn còn cần drill. Nên kèm 2 đến 3 buổi gym.',
    warn: 'McEvoy đã có nhiều năm nền hiếu khí trước khi giảm lượng. Chỉ hợp với 50 m, và không hợp khi bạn mới tập.',
    src: [['YourSwimLog, cách McEvoy tập', 'https://www.yourswimlog.com/?p=44270'], ['Swim Smooth, phân tích', 'https://blog.swimsmooth.com/p/cameron-mcevoy-the-worlds-fastest']] }
};
const coachOf = p => { const c = COACHES[p.coach]; return c && p.age >= 15 && !(p.coach === 'lane' && p.age < 18) && c.ev.includes(p.event) && !(p.coach === 'lane' && p.level === 1) ? p.coach : ''; };

/* ---------- nhóm tuổi ----------
   Mốc tuổi theo khung phát triển dài hạn của Swim England và Swimming Canada, gộp cho cả nam và nữ.
   days, mins, gym: mức trần. rest: hệ số nghỉ. rp: hệ số lượng bơi ở tốc độ đua. */
const STAGES = [
  { id: 'k1', min: 6, max: 8, name: 'Làm quen và vui chơi', days: 3, mins: 45, gym: 2, kid: 1, rest: 1, rp: 0, ex: { age: 7, days: [1, 5], minutes: 45, gymDays: 1, level: 1, weeks: 8 }, idea: 'Trò chơi, nổi, lướt và làm quen bốn kiểu bơi. Không bấm giờ, không giáo án sức bền.' },
  { id: 'k2', min: 9, max: 11, name: 'Kỹ năng bơi', days: 5, mins: 75, gym: 2, kid: 1, rest: 1, rp: 0, ex: { age: 10, days: [0, 2, 4], minutes: 60, gymDays: 1, level: 1, weeks: 12 }, idea: 'Đủ bốn kiểu, quay vòng và bơi nhẹ nhiều đoạn ngắn. Tốc độ chỉ là các đoạn 15 m.' },
  { id: 'k3', min: 12, max: 14, name: 'Xây nền tảng', days: 6, mins: 90, gym: 2, rest: 1.1, rp: .6, ex: { age: 13, days: [0, 2, 3, 5], minutes: 75, gymDays: 2, level: 2, weeks: 12 }, idea: 'Sức bền nền và kỹ thuật đi trước. Ít bài tốc độ đua, không dùng dụng cụ kháng lực, tập cạn nhẹ có người hướng dẫn.' },
  { id: 'k4', min: 15, max: 17, name: 'Tập để thi đấu', days: 6, mins: 120, gym: 3, rest: 1, rp: .85, ex: { age: 16, days: [0, 1, 3, 4, 5], minutes: 90, gymDays: 2, level: 2, weeks: 12 }, idea: 'Bắt đầu chuyên theo cự ly. Tạ tăng dần tới mức vừa, chưa dùng tạ gần tối đa.' },
  { id: 'a1', min: 18, max: 39, name: 'Người lớn', days: 6, mins: 120, gym: 3, rest: 1, rp: 1, ex: { age: 28, days: [0, 1, 3, 5], minutes: 75, gymDays: 2, level: 2, weeks: 12 }, idea: 'Giáo án đầy đủ theo cự ly, mục tiêu và đà tiến bộ.' },
  { id: 'a2', min: 40, max: 59, name: 'Masters', days: 6, mins: 120, gym: 3, rest: 1.15, rp: .9, ex: { age: 48, days: [0, 2, 5], minutes: 60, gymDays: 2, level: 2, weeks: 12 }, idea: 'Giữ cường độ và sức mạnh, nghỉ dài hơn giữa các lượt nhanh, mỗi tuần nhiều nhất ba buổi nặng.' },
  { id: 'a3', min: 60, max: 99, name: 'Masters 60+', days: 5, mins: 90, gym: 2, rest: 1.4, rp: .75, ex: { age: 66, days: [0, 2, 4], minutes: 60, gymDays: 2, level: 1, weeks: 12 }, idea: 'Nhiều nhất hai buổi nặng mỗi tuần, tuần nhẹ thường xuyên hơn, thêm bài thăng bằng và bỏ bật nhảy.' }
];
const stageOf = age => STAGES.find(x => age >= x.min && age <= x.max) || null;
/* Kỹ năng của trẻ: id, tên buổi, tiêu chí làm được, kiểu bơi, drill, bài chính */
const SKILLS = {
  k1: [
    ['float', 'Nổi, thở và lướt', 'Nổi ngửa và nổi sấp 5 giây, tự đứng dậy', 'free', ['stream'], 'Sao biển rồi tên lửa: nổi 3 giây, khép tay và lướt', 10],
    ['kick', 'Đôi chân tạo bọt', 'Đập chân có phao 15 m, gối không gập nhiều', 'free', [], 'Đập chân với phao, làm bọt nhỏ và đều', 15],
    ['back', 'Bơi ngửa ngắm trần', 'Bơi ngửa 15 m, bụng nổi', 'back', ['backkick'], 'Đập chân ngửa, tay dọc thân, mắt nhìn trần', 15],
    ['breath', 'Thở nghiêng', 'Bơi tự do 15 m, thở nghiêng không ngóc đầu', 'free', ['side'], 'Đập chân nghiêng, một tai trong nước, thở rồi úp mặt', 15],
    ['frog', 'Chân ếch', 'Đạp ếch 15 m, hai chân cùng nhịp', 'breast', ['brback'], 'Đạp ếch có phao: co, mở, khép rồi lướt', 15],
    ['dolphin', 'Cá heo nhỏ', 'Lượn sóng 10 m, hai chân khép', 'fly', ['bodyfly'], 'Lượn sóng như cá heo, thở bất cứ khi nào cần', 10],
    ['wall', 'Chạm thành và đạp đi', 'Chạm, co gối, đạp thành và lướt', 'free', ['stream'], 'Bơi vào thành, chạm, co gối, đạp ra như tên lửa', 10]],
  k2: [
    ['free1', 'Tự do: sải dài, tay thu gọn', 'Bơi tự do 50 m, tay vào nước thẳng vai', 'free', ['catchup', 'finger'], 'Tự do, sải dài và nhẹ', 50],
    ['back1', 'Ngửa: đầu yên, hông cao', 'Bơi ngửa 50 m, đầu không lắc', 'back', ['backkick', 'twelve'], 'Bơi ngửa, vai lăn quanh đầu', 50],
    ['breast1', 'Ếch: đạp rồi lướt', 'Bơi ếch 50 m, có đoạn lướt sau mỗi lần đạp', 'breast', ['brback', 'glide'], 'Bơi ếch, đếm một nhịp khi lướt', 50],
    ['free2', 'Tự do: thở và xoay thân', 'Thở được cả hai bên trong 50 m', 'free', ['side', 'six'], 'Tự do, đổi bên thở mỗi 25 m', 50],
    ['fly1', 'Bướm: nhịp lượn', 'Bơi bướm 15 m đúng nhịp hai chân một tay', 'fly', ['bodyfly', 'onefly'], '15 m bướm đẹp, còn lại tự do nhẹ', 25],
    ['turn1', 'Quay vòng và lướt', 'Quay vòng nhào và chạm hai tay đúng luật', 'free', ['turn', 'stream'], 'Tự do, chú ý mỗi lần quay và lướt', 50],
    ['pace1', 'Đều nhịp', 'Bơi 4 × 50 m với số lần quạt gần bằng nhau', 'free', ['fist', 'catchup'], 'Đếm số lần quạt, giữ bằng nhau ở mọi lượt', 50],
    ['im1', 'Nối bốn kiểu', 'Bơi 100 m hỗn hợp đúng thứ tự', 'free', ['onefly', 'glide'], '25 m bướm, ngửa, ếch, tự do theo thứ tự hỗn hợp', 100]]
};
const GAMES = ['Đèn xanh đèn đỏ: bơi khi nghe "xanh", nổi khi nghe "đỏ"', 'Tiếp sức chuyền phao theo đội', 'Bắt chước con vật: cua, cá heo, ếch, mực', 'Kéo tàu: một bạn đập chân, một bạn giữ phao', 'Chở bóng: đẩy bóng bằng mũi hoặc trán về đích', 'Đoán kiểu bơi: một bạn bơi, cả nhóm gọi tên'];

/* ---------- thời gian ---------- */
const parse = s => {
  /* nhận cả 1:08,5 · 1.08.5 · 1'08"5 · 1p08 · 30.2 giây */
  s = String(s ?? '').trim().toLowerCase().replace(/\s*(giây|s)$/, '').replace(/\s*(phút|p|['’′])\s*/, ':').replace(/["”″,]/g, '.').replace(/^(\d+)\.(\d{2})\.(\d+)$/, '$1:$2.$3');
  if (!/^(\d+:)?\d{1,3}(\.\d+)?$/.test(s)) return NaN;
  const a = s.split(':').map(Number);
  return a.length === 2 ? (a[1] < 60 ? a[0] * 60 + a[1] : NaN) : a[0];
};
const fmt = (s, dec = 0) => {
  const k = 10 ** dec; s = Math.round(s * k) / k;
  const m = Math.floor(s / 60), r = (s - m * 60).toFixed(dec);
  return m ? m + ':' + r.padStart(dec ? 3 + dec : 2, '0') : r + (dec ? '' : ' giây');
};
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const day = (s, n = 0) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d + n); };
const monday = s => { const d = day(s); return iso(day(s, -((d.getDay() + 6) % 7))); };

/* ---------- vùng cường độ ---------- */
const TOFREE = { free: 1, back: 1.12, breast: 1.25, fly: 1.07 };
function metrics(p) {
  const pb = parse(p.pb), tg = parse(p.target), a = parse(p.t200), b = parse(p.t400), err = [], G = stageOf(p.age);
  if (!G) return { pb, tg, css: 120, est: true, gain: 0, err: [p.age < 6 ? 'Trang này dành cho người từ 6 tuổi đã bơi được 25 m. Trẻ nhỏ hơn nên học ở lớp bơi có giáo viên.' : 'Nhập tuổi từ 6 đến 99.'] };
  if (G.kid) { const v = b > 2 * a ? (b - a) / 2 : pb > 0 ? pb / TOFREE[p.stroke] * (1500 / p.event) ** 1.07 / 15 : 0; return { pb, tg, err, est: true, gain: 0, css: v >= 65 && v <= 240 ? v : G.id === 'k1' ? 190 : 135 }; }
  if (!(pb > 0)) err.push('Nhập thành tích hiện tại, ví dụ 1:08.5.');
  if (!(tg > 0)) err.push('Nhập mục tiêu, ví dụ 1:05.');
  if (pb > 0 && p.event / pb > 2.4) err.push('Thành tích hiện tại nhanh hơn cả kỷ lục thế giới. Kiểm tra lại số.');
  if (tg > 0 && p.event / tg > 2.4) err.push('Mục tiêu nhanh hơn cả kỷ lục thế giới. Kiểm tra lại số.');
  if (tg > pb) err.push('Mục tiêu đang chậm hơn thành tích hiện tại.');
  let css, est = false;
  if (p.t200 || p.t400) {
    if (!(a > 0 && b > 0)) err.push('Bài đo CSS cần cả hai số: 200 m và 400 m tự do. Chưa đo thì để trống cả hai.');
    else if (b <= 2 * a) err.push('Thời gian 400 m phải dài hơn hai lần 200 m. Có thể lượt 200 m chưa bơi hết sức.');
    else css = (b - a) / 2;
  }
  if (!css && pb > 0) { est = true; css = pb / TOFREE[p.stroke] * (1500 / p.event) ** 1.07 / 15; }
  if (css && (css < 50 || css > 240)) err.push('Tốc độ CSS tính ra không hợp lý (' + fmt(css) + '/100 m). Kiểm tra lại thời gian.');
  return { pb, tg, css, est, err, gain: (pb - tg) / pb * 100 };
}
const ZONES = [
  ['Z1', 'Hồi phục', 1.18, 1.3, 'Khởi động, thả lỏng, drill', '2–3'],
  ['Z2', 'Nền hiếu khí', 1.07, 1.14, 'Bơi dài, nói được câu ngắn khi nghỉ', '4–5'],
  ['Z3', 'Ngưỡng (CSS)', 0.99, 1.03, 'Chuỗi 100 đến 400 m, nghỉ ngắn', '6–7'],
  ['Z4', 'Trên ngưỡng', 0.92, 0.97, 'Đoạn 50 đến 100 m nặng', '8'],
  ['Z5', 'Tốc độ đua và tối đa', 0, 0.91, '15 đến 50 m, nghỉ đủ', '9–10']
];
const zones = css => ZONES.map(z => ({ id: z[0], name: z[1], lo: css * z[2], hi: css * z[3], use: z[4], rpe: z[5] }));
/* Tốc độ đua: cộng 1,5 giây lợi thế xuất phát rồi chia đều, tương đương lấy trung bình các đoạn không có xuất phát. */
const racePace = (t, D, d) => (t + 1.5) / D * d;
const group = e => e <= 100 ? 'sprint' : e <= 400 ? 'mid' : 'dist';

/* ---------- chu kỳ ---------- */
const PH = { fun: 'Kỹ năng và vui chơi', base: 'Nền tảng', build: 'Phát triển', spec: 'Đặc thù', taper: 'Giảm tải' };
function season(W, every = 4) {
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
  SPD: ['Tốc độ và sức mạnh', 'hard'], RP: ['Tốc độ đua', 'hard'], THR: ['Ngưỡng CSS', 'mid'],
  AER: ['Sức bền nền', 'easy'], TECH: ['Kỹ thuật', 'easy'], TEST: ['Kiểm tra', 'hard'], ACT: ['Kích hoạt trước thi', 'easy'], KID: ['Kỹ năng', 'easy'], SHOW: ['Buổi trình diễn', 'easy']
};
const MIX = {
  sprint: [['RP'], ['SPD', 'RP'], ['SPD', 'TECH', 'RP'], ['SPD', 'THR', 'RP', 'TECH'], ['SPD', 'TECH', 'RP', 'THR', 'SPD'], ['SPD', 'THR', 'RP', 'TECH', 'SPD', 'AER']],
  mid: [['RP'], ['THR', 'RP'], ['THR', 'TECH', 'RP'], ['THR', 'SPD', 'TECH', 'RP'], ['THR', 'SPD', 'TECH', 'RP', 'AER'], ['THR', 'SPD', 'TECH', 'RP', 'AER', 'THR']],
  dist: [['THR'], ['THR', 'AER'], ['THR', 'RP', 'AER'], ['THR', 'TECH', 'RP', 'AER'], ['THR', 'TECH', 'RP', 'SPD', 'AER'], ['THR', 'TECH', 'RP', 'SPD', 'THR', 'AER']]
};
function mix(p, wk, A) {
  const G = stageOf(p.age), n = Math.min(6, p.days.length), m = MIX[p.age < 15 && group(p.event) === 'sprint' ? 'mid' : group(p.event)][n - 1].slice();
  const swap = (from, to) => { for (const f of from) { const i = m.lastIndexOf(f); if (i >= 0 && m.length > 2) { m[i] = to; return; } } };
  if (p.focus === 'tech' && !(m.filter(x => x === 'TECH').length > 1)) swap(['AER', 'THR', 'SPD'], 'TECH');
  if (p.focus === 'speed') swap(['AER', 'TECH', 'THR'], 'SPD');
  if (p.focus === 'endur') swap(['TECH', 'SPD'], 'AER');
  if (p.focus === 'bal' && A.lim && coachOf(p) !== 'lane' && (wk.ph === 'base' || wk.ph === 'build') && wk.i % 2 === 0) A.lim === 'endur' ? swap(m.includes('SPD') ? ['SPD'] : ['TECH'], 'THR') : swap(['AER', 'TECH', 'THR'], 'SPD');
  if (wk.ph === 'base' && n >= 5 && group(p.event) !== 'sprint') { const i = m.indexOf('RP'); if (i >= 0) m[i] = 'THR'; }
  if (coachOf(p) === 'lane') m.forEach((x, i) => { if (x === 'THR' || x === 'AER') m[i] = 'TECH'; });
  /* masters: giới hạn số buổi nặng, bớt buổi ngưỡng trước rồi tới tốc độ */
  const top = G.id === 'a3' ? 2 : G.id === 'a2' ? 3 : 9;
  for (const f of ['THR', 'SPD', 'THR', 'SPD', 'SPD']) if (m.filter(x => /THR|SPD|RP/.test(x)).length > top && m.includes(f)) m[m.lastIndexOf(f)] = m.includes('TECH') ? 'AER' : 'TECH';
  if (wk.deload) { const i = m.indexOf('THR') >= 0 ? m.lastIndexOf('THR') : top < 9 && m.includes('SPD') ? m.lastIndexOf('SPD') : top < 9 && m.includes('RP') ? m.lastIndexOf('RP') : m.length - 1; m[i] = 'TEST'; }
  return m;
}

/* ---------- phân tích cơ thể và đà tiến bộ ----------
   Hướng điều chỉnh lấy từ nghiên cứu; các ngưỡng số là quy ước của trang. Thiếu số nào thì bỏ qua yếu tố đó. */
const DROP = { 100: 1.15, 200: 1.145, 400: 1.13, 800: 1.11, 1500: 1.10 }; // số mũ hụt tốc từ 50 m, ước theo kỷ lục thế giới
const REACH = { free: [1.05, 1.3, 2], back: [.95, 1.2, 2], breast: [.75, 1.05, 1], fly: [.85, 1.1, 1] }; // quãng mỗi chu kỳ chia sải tay; số tay mỗi chu kỳ
const vn = (x, d = 1) => x.toFixed(d).replace('.', ',');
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
  const G = stageOf(p.age), F = [], o = { stage: G, vol: 1, rp: G.rp || 1, up: true, drill: null, stroke: '', lim: '', jump: true, heavy: true, deload: 4, end: m.tg, factors: F, t: trend(p) };
  const add = (k, title, fact, change) => F.push({ k, title, fact, change });
  const span = +p.span > 0 ? +p.span : +p.height, S = REACH[p.stroke], cm = v => v >= 110 && v <= 240;
  add('stage', G.name + ', ' + G.min + (G.max > 90 ? '+' : ' đến ' + G.max) + ' tuổi', 'Hồ sơ này ' + p.age + ' tuổi.', G.idea);
  if (G.id === 'a3') { o.deload = 3; o.jump = false; }
  const cut = []; if (p.days0 > G.days) cut.push(G.days + ' buổi bơi mỗi tuần'); if (p.min0 > G.mins) cut.push(G.mins + ' phút mỗi buổi'); if (p.gym0 > G.gym) cut.push(G.gym + ' buổi tập cạn');
  if (cut.length) add('cap', 'Đã giữ dưới mức trần của tuổi', 'Bạn chọn nhiều hơn mức trang đặt cho nhóm này.', 'Giáo án dừng ở ' + cut.join(', ') + '.');
  if (G.kid) { o.t = { n: resultsOf(p).length }; o.up = false; }
  /* 1. kiểu người bơi */
  const t50 = parse(p.pb50);
  if (!G.kid && p.event > 50 && t50 > 0) {
    const k = Math.log(m.pb / t50) / Math.log(p.event / 50), d = k - DROP[p.event], ideal = t50 * (p.event / 50) ** DROP[p.event];
    if (k < 1 || k > 1.4 || 50 / t50 > 2.45) add('type', 'Nhanh hay bền', 'Thành tích 50 m không khớp với ' + p.event + ' m.', 'Chưa dùng số này. Kiểm tra lại thời gian.');
    else if (d > .03) { o.lim = 'endur'; add('type', 'Thiên về tốc độ', '50 m của bạn gợi ý ' + p.event + ' m khoảng ' + fmt(ideal, 1) + ', nhanh hơn thành tích hiện tại.', p.focus === 'bal' ? 'Giai đoạn nền và phát triển, cách tuần thêm một buổi ngưỡng để giữ tốc độ lâu hơn.' : 'Trang giữ nguyên trọng tâm bạn đã chọn.'); }
    else if (d < -.03) { o.lim = 'speed'; add('type', 'Thiên về sức bền', 'Bạn giữ tốc độ tốt; phần thiếu là tốc độ gốc ở 50 m.', p.focus === 'bal' ? 'Giai đoạn nền và phát triển, cách tuần thêm một buổi tốc độ tối đa.' : 'Trang giữ nguyên trọng tâm bạn đã chọn.'); }
    else add('type', 'Tốc độ và sức bền cân nhau', 'Tỷ lệ giữa 50 m và ' + p.event + ' m nằm gần mốc tham chiếu.', 'Giữ tỷ lệ buổi tập chuẩn.');
  }
  /* 2. sải tay so với chiều dài tay */
  if (!G.kid && cm(span)) {
    const per = r => 20 / (r * span / 100) * S[2], lo = Math.round(per(S[1])), hi = Math.round(per(S[0])), c = +p.sc25, unit = S[2] === 2 ? 'tay' : 'chu kỳ';
    o.count = [lo, hi, unit];
    const ref = 'Với ' + (+p.span > 0 ? 'sải tay ' : 'chiều cao ') + span + ' cm, khoảng tham chiếu là ' + lo + ' đến ' + hi + ' ' + unit + ' mỗi 25 m.';
    if (c >= 4 && c <= 45) {
      if (c > hi) { o.stroke = 'short'; o.drill = { free: 'rush', back: 'catch', breast: 'time', fly: 'rhythm' }[p.stroke]; add('stroke', 'Sải tay còn ngắn', ref + ' Bạn đang dùng ' + c + '.', 'Thêm drill kéo dài sải; bài kỹ thuật tập giảm dần số lần quạt.'); }
      else if (c < lo) { o.stroke = 'long'; o.drill = p.stroke === 'free' ? 'rate' : null; add('stroke', 'Sải dài, có thể đang lướt nhiều', ref + ' Bạn đang dùng ' + c + '.', 'Bài kỹ thuật chuyển sang tăng nhịp tay mà không mất nhiều chiều dài sải.'); }
      else add('stroke', 'Sải tay hợp với cơ thể', ref + ' Bạn đang dùng ' + c + '.', 'Giữ số lần quạt và nâng dần tốc độ.');
    } else add('stroke', 'Mốc sải tay riêng', ref, 'Đếm số lần quạt trong 25 m ở tốc độ đua rồi nhập vào hồ sơ để trang chọn drill.');
  }
  /* 3. sức kéo */
  const pu = p.pulls === '' || p.pulls == null ? NaN : +p.pulls, bw = +p.weight, lim = p.age < 18 || p.level === 1;
  if (!G.kid && p.age >= 15 && pu >= 0 && pu <= 60) {
    if (pu < 4) { o.pull = () => ['Hít xà có dây trợ lực', '3 × 5–8', 'Chọn dây để còn dư 2 lần']; add('pull', 'Sức kéo cần xây nền', 'Bạn hít xà được ' + pu + ' lần.', 'Bài kéo dùng dây trợ lực hoặc hạ chậm, thay cho tạ nặng.'); }
    else if (pu < 10 || lim || !(bw >= 30 && bw <= 200)) { o.pull = ph => ph === 'taper' ? ['Hít xà', '2 × 3', 'Nhanh, không mỏi'] : ['Hít xà', '4 × ' + Math.max(2, Math.round(pu * .6)), 'Trọng lượng cơ thể, còn dư vài lần']; add('pull', 'Hít xà bằng trọng lượng cơ thể', 'Bạn hít xà được ' + pu + ' lần.', 'Mỗi hiệp khoảng 60% số lần tối đa, tăng khi bạn đo lại.'); }
    else {
      const rm = bw * (1 + pu / 30), kg = q => Math.max(0, Math.floor((rm * q - bw) / 2.5) * 2.5);
      o.pull = ph => { const [q, d] = { base: [.7, '3 × 8'], build: [.82, '3 × 6'], spec: [.87, '4 × 4'], taper: [.7, '2 × 3'] }[ph], k = kg(q); return [k ? 'Hít xà đeo tạ ' + vn(k, k % 1 ? 1 : 0) + ' kg' : 'Hít xà', d, 'Còn dư 2 lần; giảm tạ nếu kỹ thuật vỡ']; };
      add('pull', 'Sức kéo đủ để thêm tải', bw + ' kg và ' + pu + ' lần hít xà, ước tính kéo tối đa khoảng ' + Math.round(rm) + ' kg tính cả cơ thể.', 'Hít xà đeo tạ khoảng ' + vn(kg(.82), kg(.82) % 1 ? 1 : 0) + ' kg ở giai đoạn phát triển, ' + vn(kg(.87), kg(.87) % 1 ? 1 : 0) + ' kg ở giai đoạn đặc thù.');
    }
  }
  /* 4. giai đoạn lớn nhanh */
  const g = p.grow === '' || p.grow == null ? NaN : +p.grow;
  if (p.age < 18 && g >= 0 && g <= 20) {
    if (g > 7.2) { o.vol *= .85; o.jump = o.heavy = o.up = false; add('grow', 'Đang lớn rất nhanh', 'Cao thêm ' + vn(g) + ' cm trong 12 tháng.', 'Giảm 15% lượng bơi, bỏ bật nhảy và tạ nặng, không tự tăng khối lượng. Nên có huấn luyện viên và phụ huynh theo dõi.'); }
    else add('grow', 'Tốc độ lớn vừa phải', 'Cao thêm ' + vn(g) + ' cm trong 12 tháng.', 'Chưa cần giảm tải. Đo lại chiều cao sau 3 tháng.');
  }
  /* 5. đà tiến bộ */
  const T = o.t;
  if (T.kind && !G.kid) {
    const wk = vn(T.span / 7, 0) + ' tuần', w = vn(Math.abs(T.total)) + '%', race = iso(day(monday(p.start), p.weeks * 7 - 1)), mon = Math.max(0, (dayNo(race) - dayNo(T.last)) / 30);
    /* tiến bộ chậm dần nên chỉ tính 70% đà cũ */
    o.proj = Math.min(m.pb, T.at(T.last)) * (1 - Math.max(0, T.rate) * .7 * mon / 100);
    const cap = [5, 3, 1.5][p.level - 1] * Math.min(1.3, Math.sqrt(p.weeks / 12)), best = m.pb * (1 - Math.min(12, Math.max(cap, (m.pb - o.proj) / m.pb * 150)) / 100);
    if (m.tg < best - .05) o.end = best;
    if (T.kind === 'fast') { o.up = false; add('trend', 'Đang tiến bộ nhanh', 'Nhanh hơn ' + w + ' trong ' + wk + '.', 'Cách tập hiện tại đang có tác dụng, nên giữ khối lượng và không tự tăng thêm.'); }
    else if (T.kind === 'up') add('trend', 'Tiến bộ đều', 'Nhanh hơn ' + w + ' trong ' + wk + '.', 'Tăng tải theo nhịp chuẩn.');
    else if (T.kind === 'flat') { o.vol *= .92; o.rp *= 1.25; add('trend', 'Đang chững lại', 'Thay đổi chỉ ' + w + ' trong ' + wk + '.', 'Đổi kích thích: tăng 25% số lượt ở tốc độ đua và giảm 8% tổng lượng.'); }
    else if (T.kind === 'down') { o.vol *= .85; o.up = false; o.deload = 3; add('trend', 'Thành tích đang đi xuống', 'Chậm đi ' + w + ' trong ' + wk + '.', 'Giảm 15% khối lượng và nghỉ nhẹ mỗi ba tuần. Xem lại giấc ngủ, ăn uống; kéo dài hoặc kèm mệt mỏi thì nên gặp bác sĩ.'); }
    else add('trend', 'Chưa rõ xu hướng', 'Thay đổi ' + w + ' trong ' + wk + ', còn nằm trong dao động bình thường.', 'Giữ giáo án chuẩn và ghi thêm kết quả.');
    if (o.end !== m.tg) add('goal', 'Mục tiêu đi trước đà hiện tại', 'Đà này gợi ý khoảng ' + fmt(o.proj, 1) + ' vào ngày thi; mục tiêu là ' + fmt(m.tg, 1) + '.', 'Đích tập ở cuối chu kỳ đặt là ' + fmt(o.end, 1) + ', để bài tốc độ đua còn hoàn thành được.');
  } else if (T.n && !G.kid) add('trend', 'Chưa đủ dữ liệu tiến bộ', 'Có ' + T.n + ' kết quả' + (T.span != null ? ' trong ' + Math.round(T.span / 7) + ' tuần' : '') + '.', 'Cần ít nhất 3 kết quả cùng cự ly, trải trên 8 tuần.');
  return o;
}

/* ---------- dựng buổi bơi ---------- */
const up5 = x => Math.ceil(x / 5) * 5;
function builder(p, m, wk, prog, A) {
  const css = m.css, st = p.stroke, S = STROKES[st].toLowerCase(), pain = p.pain, has = g => p.gear.includes(g) && !((p.age < 15 && /paddles|chute|band/.test(g)) || (p.age >= 60 && /chute|band/.test(g))), G = stageOf(p.age), slow = G.id === 'a2' && p.age >= 50 ? 1.25 : G.rest;
  const sf = TOFREE[st];
  const it = (n, d, txt, z, o = {}) => {
    const per = o.per ?? css * (o.f ?? { Z1: 1.22, Z2: 1.1, Z3: 1, Z4: .95, Z5: .88 }[z]);
    const sw = o.tgt ?? per * d / 100, int = o.int ?? (n > 1 || o.rest ? up5(sw + (o.rest ?? 15)) : null);
    return { n, d, txt, z, tgt: o.show || o.tgt ? sw : null, int, note: o.note || '', drill: o.drill || null, mix: o.mix || null, secs: n * (int ?? sw) };
  };
  const sum = b => b.items.reduce((a, x) => a + x.secs, 0);
  const cnt = (budget, one, lo, hi, step = 1) => Math.max(lo, Math.min(hi, Math.floor(budget / one / step) * step));
  const pace = racePace(m.pb + (A.end - m.pb) * prog, p.event, 1);

  const warm = B => {
    const long = B > 3000, items = [it(1, B > 4200 ? 400 : long ? 300 : 200, 'Tự do thả lỏng, thở đều', 'Z1')];
    items.push(it(4, 50, (st === 'free' ? 'Tự do' : 'Lẻ tự do, chẵn ' + S) + ', mỗi lượt nhanh dần', 'Z2', { rest: 15 }));
    return { k: 'Khởi động', items };
  };
  const cool = B => ({ k: 'Thả lỏng', items: [it(1, B > 3600 ? 200 : 100, 'Bơi nhẹ, kiểu tự chọn', 'Z1')] });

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
      if (id === 'vkick') items.push({ n: 6, d: 0, txt: D[1] + ': 20 giây đập, 20 giây nghỉ', z: 'Z2', tgt: null, int: 40, note: '', drill: id, secs: 240 });
      else if (id === 'turn') items.push(it(each, 50, D[1] + ', chỉ nhanh ở đoạn quanh thành', 'Z2', { rest: 20, drill: id }));
      else items.push(it(each, 50, '25 m ' + D[1].charAt(0).toLowerCase() + D[1].slice(1) + ', 25 m bơi ' + (D[0] === 'all' ? S : STROKES[D[0]].toLowerCase()) + ' giữ cảm giác', 'Z1', { f: 1.3 * Math.sqrt(sf), rest: 15, drill: id }));
    }
    return { k: 'Kỹ thuật: ' + f[1].charAt(0).toLowerCase() + f[1].slice(1), items };
  };

  const main = {
    THR(B, v) {
      const L = [[100, 15, 0], [200, 20, .01], [400, 30, .02]], o = L[Math.min(v % 3, B < 1200 ? 1 : 2)], per = css * (1 + o[2]);
      const one = up5(per * o[0] / 100 + o[1]), n = cnt(B, one, o[0] === 400 ? 2 : 3, Math.floor([1600, 2400, 3200][p.level - 1] / o[0]));
      const items = [it(n, o[0], 'Tự do, đều từng lượt', 'Z3', { per, rest: o[1], show: 1, note: 'Lượt cuối không chậm hơn lượt đầu quá 2 giây mỗi 100 m.' })];
      if (st !== 'free') items.push(it(4, 50, S.charAt(0).toUpperCase() + S.slice(1) + ', giữ số lần quạt tay cố định', 'Z3', { per: css * sf, rest: 20, show: 1 }));
      return { k: 'Bài chính: ngưỡng CSS', items };
    },
    AER(B, v) {
      const c = css * 1.1, sets = [[400, 25], [300, 20], [600, 30], [200, 15]], o = sets[v % 4], one = up5(c * o[0] / 100 + o[1]);
      const n = Math.max(1, Math.floor(B / one)), d = n === 1 ? Math.max(200, Math.floor(B / c * 100 / 100) * 100) : o[0];
      return { k: 'Bài chính: sức bền nền', items: [it(n, n === 1 ? Math.min(d, 600) : d, st === 'free' || o[0] > 300 ? 'Tự do, thở đều hai bên' : 'Tự do, mỗi 100 m có 25 m ' + S, 'Z2', { rest: o[1], show: 1, note: 'Bơi nhẹ hơn cảm giác "đang tập". Nửa sau bằng hoặc nhanh hơn nửa đầu.' })] };
    },
    RP(B, v) {
      const E = p.event, d = E <= 100 ? 25 : E === 200 ? 50 : E === 400 ? (wk.ph === 'base' ? 50 : 100) : 100, t = pace * d;
      if (E === 50) {
        const n = cnt(B, up5(t + 60 * slow), 6, wk.ph === 'base' ? 8 : wk.ph === 'build' ? 12 : 10, 2);
        return { k: 'Bài chính: tốc độ đua 50 m', items: [it(n, 25, STROKES[st] + ' đúng tốc độ đua', 'Z5', { tgt: t, rest: 60 * slow, note: 'Chậm hơn đích 0,5 giây ở hai lượt liền thì dừng bài.' })] };
      }
      if (wk.ph === 'spec' && v % 2 && E <= 400 && p.age >= 15) {
        const parts = 4, dd = E / 4, tt = pace * dd, rounds = cnt(B, 4 * (tt + 10) + 240, 1, 3), items = [];
        for (let r = 0; r < rounds; r++) items.push(it(parts, dd, STROKES[st] + ', chia nhỏ cự ly ' + E + ' m', 'Z5', { tgt: tt, rest: 10, note: 'Cộng bốn đoạn lại rồi so với mục tiêu ' + fmt(A.end, 1) + '.' }), it(1, 100, 'Bơi rất nhẹ giữa hai vòng', 'Z1', { rest: 60 }));
        return { k: 'Bài chính: bơi chia nhỏ cự ly thi', items };
      }
      const k = { base: 2.5, build: 4, spec: 5, taper: 2 }[wk.ph] * (E <= 200 ? 1 : E === 400 ? .7 : .28) * [.75, 1, 1.15][p.level - 1] * A.rp;
      const rest = (d === 100 ? 20 : d === 50 ? 20 : 20) * slow, one = up5(t + rest), n = cnt(B, one, 6, Math.max(6, Math.round(k * E / d)), 2);
      return { k: 'Bài chính: tốc độ đua ' + E + ' m', items: [it(n, d, STROKES[st] + ' đúng tốc độ đua', E >= 800 ? 'Z4' : 'Z5', { tgt: t, rest, note: 'Trượt đích một lượt: bỏ lượt kế để nghỉ rồi tiếp. Trượt lần thứ ba: dừng bài.' })] };
    },
    SPD(B, v) {
      const hardTxt = G.id === 'a3' ? 'nhanh, khoảng 90% sức' : 'gắng sức tối đa';
      const res = (has('chute') || has('band')) && !pain && wk.ph !== 'taper', items = [], r = 75 * slow;
      const a = cnt(B * .4, up5(12 + r), 4, 8, 2), b = cnt(B * .6, up5(css * .22 * sf + r + 15), 4, 10, 2);
      items.push(it(a, 15, res ? STROKES[st] + ' kháng lực (' + (has('chute') ? 'dù cản' : 'dây chun') + '), gắng sức tối đa' : STROKES[st] + (p.age < 15 || p.age >= 60 ? ' từ tư thế đạp thành, ' + hardTxt : ' xuất phát hoặc đạp thành, gắng sức tối đa'), 'Z5', { per: 75, rest: r, note: res ? 'Giữ nguyên kỹ thuật. Dáng bơi vỡ thì giảm lực cản.' : 'Chỉ tính đoạn 15 m, bơi nhẹ về chỗ xuất phát.' }));
      items.push(it(b, 25, STROKES[st] + (G.id === 'a3' ? ' nhanh, khoảng 90% sức' : ' tối đa') + (has('fins') && v % 3 === 2 ? ', nửa số lượt đeo chân vịt' : ''), 'Z5', { f: .85 * sf, rest: r + 15, note: 'Bấm giờ từng lượt. Chậm hơn lượt tốt nhất 5% thì dừng.' }));
      return { k: 'Bài chính: tốc độ tối đa', items };
    },
    TECH(B, v) {
      const c = css * (v % 2 ? 1.12 : 1.06) * sf, n = cnt(B, up5(c / 2 + 20), 4, 12, 2);
      const ct = A.count ? ' Mốc của bạn: ' + A.count[0] + ' đến ' + A.count[1] + ' ' + A.count[2] + ' mỗi 25 m.' : '';
      if (A.stroke === 'long') return { k: 'Bài chính: nhịp tay', items: [it(n, 50, STROKES[st] + ', theo nhóm 4: mỗi lượt nhịp tay nhanh hơn một chút', 'Z2', { per: c, rest: 25, show: 1, note: 'Bắt nước sớm, bỏ đoạn lướt chết. Chỉ thêm tối đa 1 đến 2 lần quạt mỗi 25 m.' + ct })] };
      const less = A.stroke === 'short' || v % 2;
      return { k: 'Bài chính: hiệu quả sải tay', items: [it(n, 50, STROKES[st] + (less ? ', giảm một lần quạt tay mỗi hai lượt' : ', giữ số lần quạt tay, nhanh dần theo nhóm 4'), 'Z2', { per: c, rest: 20, show: 1, note: 'Ghi số giây cộng số lần quạt tay (SWOLF). Mục tiêu là hạ tổng này.' + ct })] };
    }
  };
  /* bài chính phỏng theo huấn luyện viên; trả về null thì dùng bài mặc định */
  const cid = wk.ph === 'taper' || wk.deload ? '' : coachOf(p), cap = [.6, .8, 1][p.level - 1] * (G.id === 'k4' || G.id === 'a2' ? .8 : G.id === 'a3' ? .65 : 1), St = STROKES[st], one = (...a) => a.reduce((t, x) => t + x.secs, 0);
  const rep = (items, B, max) => { const n = Math.max(1, Math.min(max, Math.floor(B / one(...items)))); return Array.from({ length: n }, () => items).flat(); };
  const own = {
    bowman: {
      THR(B) { const per = css * 1.02, n = cnt(B, up5(per * 3 + 20), 3, Math.max(3, Math.round(10 * cap))); return ['ngưỡng nhanh dần', [it(n, 300, 'Tự do, ba lượt đầu nhanh dần rồi giữ', 'Z3', { per, rest: 20, show: 1, note: 'Lượt 1 chậm hơn đích khoảng 6 giây, lượt 3 chạm đích, các lượt sau giữ nguyên.' })]]; },
      RP(B) { if (wk.ph === 'base' || wk.i % 2 === 0) return null; const fast = css * .9 * sf, t = Math.max(240, up5(fast + css * 1.25 + 45)), n = cnt(B, t, 3, Math.max(3, Math.round(8 * cap))); return ['chịu lactate 100 nhanh, 100 nhẹ', [it(n, 200, '100 m ' + S + ' nhanh nhất có thể giữ đều, rồi 100 m rất nhẹ', 'Z5', { int: t, mix: { Z5: 100, Z1: 100 }, note: 'Bấm giờ 100 m nhanh. Chậm dần quá 3% thì dừng.' })]]; }
    },
    urbanchek: {
      THR(B) {
        const red = n => it(n, 100, 'Đỏ: tự do ở CSS', 'Z3', { per: css, rest: 15, show: 1 });
        if (wk.ph === 'base') return ['đỏ, giữ ngưỡng', [red(cnt(B, up5(css + 15), 6, Math.round(24 * cap), 2))]];
        return ['cầu vồng đỏ, xanh, tím', rep([red(4), it(2, 100, 'Xanh: trên ngưỡng', 'Z4', { per: css * .965, rest: 25, show: 1 }), it(1, 100, 'Tím: tốc độ đua', 'Z5', { per: css * .93, rest: 60, show: 1 })], B, Math.max(1, Math.round(4 * cap)))];
      }
    },
    salo: {
      RP(B) { return ['mệt trước, rồi giữ tốc độ đua', rep([it(4, 25, St + ' nhanh, nghỉ rất ngắn', 'Z4', { per: css * .92 * sf, rest: 10 }), it(1, 75, St + ' đúng tốc độ đua ' + p.event + ' m', 'Z5', { tgt: pace * 75 * (p.event === 100 ? 1.03 : 1), rest: 75 * slow, note: 'Giữ độ dài sải tay khi đã mệt.' })], B, Math.max(2, Math.round(7 * cap)))]; },
      AER(B) { return ['nhiều đoạn ngắn thay bơi dài', [it(cnt(B, up5(css * .52 + 10), 8, Math.round(36 * cap), 2), 50, st === 'free' ? 'Tự do, sải dài, nhịp gọn' : 'Lẻ tự do, chẵn ' + S, 'Z2', { per: css * 1.04 * Math.sqrt(sf), rest: 10, show: 1 })]]; }
    },
    marshall: {
      SPD(B) { const per = css * .85 * sf, t = Math.max(60, up5(per / 4 + 35 * slow)); return ['25 m nước rút, hồi gần đủ', [it(cnt(B, t, 10, Math.max(10, Math.round(12 * cap) * 2), 2), 25, St + ' nước rút', 'Z5', { per, int: t, note: 'Chậm hơn lượt tốt nhất 5% thì dừng.' })]]; },
      THR(B) { const e = n => it(n, 100, 'Hồi phục, bơi rất nhẹ', 'Z1', { rest: 15 }); return ['cụm ngưỡng và VO2 max', rep([it(4, 100, 'Tự do ở ngưỡng', 'Z3', { per: css, rest: 20, show: 1 }), e(1), it(3, 100, 'Tự do gần VO2 max', 'Z4', { per: css * .95, rest: 30, show: 1 }), e(2)], B, p.level === 1 ? 1 : 2)]; }
    },
    hawke: {
      RP(B) { if (wk.ph === 'base') return null; const pc = p.event === 100 ? pace : css * .88 * sf / 100, t = Math.max(30, up5(pc * 25 + 12)); return ['sức bền tốc độ theo vòng', rep([it(8, 25, St + ' ở tốc độ 100 m', 'Z5', { tgt: pc * 25, int: t }), it(1, 100, 'Đập chân nhanh', 'Z4', { f: 1.3, rest: 20 }), it(1, 75, St + ' nhanh, xuất phát từ bục nếu được phép', 'Z5', { f: .88 * sf, rest: 20 }), it(1, 100, 'Bơi rất nhẹ', 'Z1', { rest: 40 })], B, [1, 2, 3][p.level - 1])]; }
    },
    lane: {
      SPD() { const R = (has('chute') || has('band')) && !pain; return ['nước rút chất lượng, lượng ít', [it(6, 15, St + ', tăng từ 70% đến tối đa', 'Z5', { per: 75, rest: 90 }), it(3, 25, 'Xuất phát, nổi lên và nước rút', 'Z5', { f: .85 * sf, rest: 180 }), it(R ? 6 : 4, 10, R ? St + ' kháng lực, khoảng 85% sức' : St + ' từ tư thế nổi, bùng nổ', 'Z5', { per: 90, rest: 90 }), it(2, 25, St + ' tối đa', 'Z5', { f: .85 * sf, rest: 240, note: 'Lượt sau chậm hơn thì kết thúc buổi.' })]]; }
    }
  };
  const extra = {
    kick: B => { const f = 1.45 * (st === 'breast' ? 1.12 : 1), one = up5(css * .5 * f + 15), n = cnt(B, one, 2, 10, 2); return { k: 'Chân', items: [it(n, 50, (st === 'breast' ? 'Đạp ếch' : st === 'fly' ? 'Cá heo' : st === 'back' ? 'Chân ngửa' : 'Chân tự do') + ', 25 m mạnh, 25 m nhẹ', 'Z2', { f, rest: 15 })] }; },
    pull: B => { const one = up5(css * 1.1 + 15), n = cnt(B, one, 2, 12); return { k: 'Tay', items: [it(n, 100, 'Tự do' + (has('buoy') ? ' kẹp phao' : '') + (has('paddles') && !pain && wk.ph !== 'taper' ? ', lượt chẵn đeo bàn quạt nhỏ' : ', chú ý khuỷu cao'), 'Z2', { rest: 15, show: 1 })] }; },
    aero: B => { const one = up5(css * 2.2 + 15), n = cnt(B, one, 1, 12); return { k: 'Bơi nền', items: [it(n, 200, 'Tự do nhẹ và dài', 'Z2', { rest: 15, show: 1 })] }; },
    skill: B => { const n = cnt(B, up5(css * .55 + 25), 2, 8, 2), id = wk.i % 2 || G.id === 'a3' ? 'turn' : 'uw'; return { k: 'Xuất phát, quay vòng, dưới nước', items: [it(n, 50, DRILLS[id][1] + ' ở đầu mỗi 25 m, còn lại nhẹ', 'Z1', { rest: 25, drill: id })] }; }
  };
  const total = bl => bl.reduce((a, b) => a + sum(b), 0);

  return (type, si, f) => {
    const B = p.minutes * 60 * f;
    let bl;
    if (type === 'TEST') {
      bl = [warm(B), { k: 'Chuẩn bị', items: [it(4, 50, 'Tự do, 25 m nhanh, 25 m nhẹ', 'Z4', { rest: 25 })] },
        { k: 'Đo CSS', items: [it(1, 400, G.id === 'a3' ? 'Tự do nhanh đều, khoảng 90% sức' : 'Tự do hết sức, đạp thành xuất phát', 'Z4', { per: css * .96, rest: 60, note: 'Ghi giờ. Chia đều sức, không bung ở 100 m đầu.' }), it(1, 200, 'Bơi rất nhẹ, nghỉ thêm tới khi hồi hẳn', 'Z1', { rest: 180 }), it(1, 200, G.id === 'a3' ? 'Tự do nhanh đều, khoảng 90% sức' : 'Tự do hết sức', 'Z5', { per: css * .9, note: 'Nhập hai kết quả vào mục Tiến độ để cập nhật mọi mốc tốc độ.' })] }, cool(0)];
    } else if (type === 'ACT') {
      const d = p.event <= 100 ? 25 : 50;
      bl = [warm(0), { k: 'Kích hoạt', items: [it(4, d, STROKES[st] + ' đúng tốc độ đua, nghỉ dài', 'Z5', { tgt: racePace(A.end, p.event, d), rest: 60 }), it(2, 15, p.age < 15 || p.age >= 60 ? 'Đạp thành và nổi lên, dứt khoát' : 'Xuất phát và nổi lên, dứt khoát', 'Z5', { per: 75, rest: 90 })] }, cool(0)];
    } else {
      const w = warm(B), c = cool(B), left = B - sum(w) - sum(c);
      const dr = drills(left * (type === 'TECH' ? .5 : p.focus === 'tech' ? .3 : .2), si, type === 'TECH');
      const L2 = left - sum(dr), MB = Math.min(L2 * ({ AER: .85, THR: .8, RP: .75, SPD: .7, TECH: .6 }[type]), 45 * 60);
      let co = own[cid]?.[type]?.(MB); if (co && one(...co[1]) > Math.max(L2, MB) * 1.02) co = null;
      const mn = co ? { k: 'Bài chính: ' + co[0], items: co[1], by: COACHES[cid].name } : main[type](MB, wk.i + si);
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
    return { type, title: TYPES[type][0], load: TYPES[type][1], blocks: bl, dist, secs: total(bl), z };
  };
}

/* ---------- tập cạn ---------- */
function gym(p, wk, A) {
  const G = stageOf(p.age), row = L => L.map(x => ({ name: x[0], dose: x[1], note: x[2] }));
  if (G.id === 'k1') return row([['Đi kiểu gấu', '4 × 10 m', 'Tay và chân chạm sàn, mông cao'], ['Nhảy ếch', '3 × 5', 'Tiếp đất êm, gối hướng theo mũi chân'], ['Đứng một chân', '3 × 20 giây mỗi bên', 'Thử nhắm mắt khi đã quen'], ['Siêu nhân', '3 × 10 giây', 'Nằm sấp, nâng nhẹ tay và chân'], ['Ném và bắt bóng', '5 phút', 'Đổi tay, đổi khoảng cách']]);
  if (G.id === 'k2') return row([['Nhảy dây', '5 × 30 giây', 'Nghỉ 30 giây'], ['Squat tay không', '2 × 10', 'Gót chạm sàn, lưng thẳng'], ['Hít đất, chống gối nếu cần', '2 × 8', 'Người thành một đường thẳng'], ['Xoay vai ngoài với dây nhẹ', '2 × 12', 'Khuỷu sát thân'], ['Plank', '3 × 20 giây', 'Thở đều'], ['Ném bóng nhẹ vào tường', '3 × 6', 'Xoay hông rồi mới ném']]);
  if (G.id === 'k3') { const w = p.gym === 'gym', t = wk.ph === 'taper', q = [t ? '1 × 8' : wk.ph === 'base' ? '2 × 12' : '2 × 10', w ? 'Tạ nhẹ, 50–70% 1RM ước tính, có người hướng dẫn' : 'Chậm khi hạ, dừng khi sai tư thế']; return row([['Xoay vai ngoài với dây', '2 × 12', 'Nhẹ, khuỷu sát thân'], ['Chữ Y-T-W nằm sấp', '2 × 8', 'Kéo bả vai xuống và ra sau'], [w ? 'Goblet squat' : 'Squat tay không', ...q], ...(p.pain ? [] : [['Hít đất', ...q]]), [w ? 'Chèo cáp ngồi' : 'Chèo với dây', ...q], ['Plank', '3 × 30 giây', 'Hông không võng'], ...(A.jump && !t ? [['Bật nhảy tại chỗ', '2 × 5', 'Tiếp đất êm, nghỉ đủ']] : [])]); }
  if (G.id === 'a3') { const w = p.gym === 'gym', t = wk.ph === 'taper', q = [t ? '1 × 8' : wk.ph === 'base' ? '2 × 10' : '3 × 8', 'Mức vừa, còn dư 3 lần, không nín thở']; return row([['Xoay vai ngoài với dây', '2 × 15', 'Nhẹ, không đau'], ['Kéo dây ngang tầm ngực', '2 × 12', 'Ép hai bả vai'], [w ? 'Leg press hoặc squat với ghế' : 'Ngồi xuống đứng lên từ ghế', ...q], [w ? 'Kéo xô' : 'Chèo với dây', ...q], ...(p.pain ? [] : [[w ? 'Đẩy ngực máy' : 'Chống đẩy vào tường', ...q]]), ['Đứng một chân cạnh tường', '3 × 20 giây mỗi bên', 'Tay sẵn sàng vịn'], ['Dead bug', '2 × 8 mỗi bên', 'Lưng dưới ép sàn']]); }
  const g = p.gym === 'gym', young = p.age < 18, nov = p.level === 1 || !A.heavy, ph = wk.ph, sp = group(p.event) === 'sprint', lim = young || nov;
  const dose = ph === 'base' ? ['3 × 10', '60–70% 1RM, dừng khi còn 3 lần'] : ph === 'build' ? (lim ? ['3 × 8', '70–75% 1RM, còn 2 đến 3 lần'] : ['3 × 6', '80–85% 1RM, còn 2 lần']) : ph === 'spec' ? (lim ? ['3 × 6', '75–80% 1RM, còn 2 lần'] : ['4 × 4', '85–90% 1RM, đẩy nhanh hết sức']) : ['2 × 3', 'Tạ vừa, thật nhanh, không mỏi'];
  const bw = ph === 'taper' ? ['2 × 5', 'Nhanh, không mỏi'] : ph === 'base' ? ['3 × 12', 'Chậm khi hạ, 3 giây'] : ['4 × 6–8', 'Biến thể khó hơn, bật nhanh khi lên'];
  const L = [];
  L.push(['Xoay vai ngoài với dây', '2 × 15', 'Nhẹ, khuỷu sát thân'], ['Chữ Y-T-W nằm sấp', '2 × 10', 'Kéo bả vai xuống và ra sau']);
  if (g) {
    L.push([p.pain ? 'Chèo ngồi tay trung tính' : 'Hít xà hoặc kéo xô', ...dose], ['Squat', ...dose]);
    if (!p.pain) L.push(['Đẩy ngực với tạ', ...dose]);
    if (ph !== 'taper') L.push(['Romanian deadlift', ph === 'base' ? '3 × 10' : '3 × 6', 'Lưng thẳng, gập từ hông']);
  } else {
    L.push([p.pain ? 'Chèo với dây kháng lực' : 'Hít xà hoặc kéo dây kiểu bơi', ...bw], ['Squat một chân có ghế', ...bw]);
    if (!p.pain) L.push(['Hít đất', ...bw]);
  }
  if (A.pull && !p.pain) L[2] = A.pull(ph);
  if (A.jump && (ph !== 'base' || sp)) L.push(G.id === 'a2' ? ['Bật nhảy lên bục thấp', ph === 'taper' ? '2 × 3' : '3 × 4', 'Bước xuống, không nhảy xuống; bỏ nếu đau gối'] : ['Bật nhảy (hộp hoặc xa)', ph === 'taper' ? '2 × 3' : '4 × 5', 'Nghỉ 90 giây, tiếp đất êm']);
  if (ph !== 'taper') L.push(['Plank rồi hollow hold', '3 × 40 giây', 'Nghỉ 20 giây, giữ hông thấp'], ['Dead bug', '3 × 8 mỗi bên', 'Lưng dưới ép sàn']);
  return L.map(x => ({ name: x[0], dose: x[1], note: x[2] }));
}
function gymDays(p, types, k) {
  if (!k) return [];
  const has = Object.fromEntries(p.days.map((d, i) => [d, types[i]])), all = [];
  const rec = (s, a) => { if (a.length === k) return all.push(a); for (let d = s; d < 7; d++) rec(d + 1, a.concat(d)); };
  rec(0, []);
  /* dưới 18 và từ 60 tuổi: luôn chừa ít nhất một ngày nghỉ hoàn toàn */
  if (p.age < 18 || p.age >= 60) { const ok = all.filter(a => new Set([...p.days, ...a]).size <= 6); all.length = 0; all.push(...ok); }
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

/* ---------- buổi bơi cho trẻ 6 đến 11 tuổi ---------- */
function kidOrder(p, G) { const L = SKILLS[G.id], done = p.skills || []; return L.filter(x => !done.includes(x[0])).concat(L.filter(x => done.includes(x[0]))); }
function kidSession(p, m, wk, no, f, show) {
  const G = stageOf(p.age), L = kidOrder(p, G), T = L[no % L.length], one = G.id === 'k1', B = p.minutes * 60 * Math.min(1, f), css = m.css;
  const it = (n, d, txt, rest, o = {}) => ({ n, d, txt, z: 'Z1', tgt: null, int: null, rest, note: o.note || '', drill: o.drill || null, mix: null, lab: '', secs: n * (css * (o.f || 1.25) * d / 100 + rest) });
  const play = (min, txt, note) => ({ n: 1, d: 0, lab: min + ' phút', txt, z: 'Z1', tgt: null, int: null, rest: 0, note: note || '', drill: null, mix: null, secs: min * 60 });
  const g = GAMES[(no * 5 + wk.i) % GAMES.length], g2 = GAMES[(no * 5 + wk.i + 3) % GAMES.length], bl = [];
  if (show) {
    bl.push({ k: 'Khởi động', items: [play(5, g)] }, { k: 'Trình diễn kỹ năng', items: L.slice(0, one ? 5 : 6).map(x => it(2, Math.min(x[6], 50), x[5], 40)) }, { k: 'Tiếp sức', items: [play(8, 'Tiếp sức theo đội, đổi kiểu bơi mỗi lượt', 'Khen kỹ năng đẹp, không xếp hạng từng bé.')] }, { k: 'Thả lỏng', items: [it(1, 25, 'Nổi và bơi thật nhẹ', 0)] });
  } else {
    const extra = T[3] === p.stroke ? faultsFor(p.stroke).filter(x => p.faults.includes(x[0])).flatMap(x => x[2]) : [], bad = one ? /vkick|uw|bthree|turn|pullout|dolfree/ : /vkick|uw|bthree|pullout/;
    const dr = [...new Set([...extra, ...T[4]])].filter(x => !bad.test(x)).slice(0, one ? 1 : 2);
    bl.push({ k: 'Khởi động', items: one ? [play(5, g, 'Ở chỗ nước trẻ đứng được.')] : [it(1, 100, 'Bơi nhẹ, kiểu bé thích', 20), it(4, 25, 'Mỗi lượt một kiểu bơi', 15)] });
    bl.push({ k: 'Kỹ năng hôm nay: ' + T[1].charAt(0).toLowerCase() + T[1].slice(1), items: [...(one ? [it(6, T[6], T[5], 30, { f: 1.6, note: 'Dừng để khen và sửa một điểm duy nhất.' })] : []), ...dr.map(x => it(one ? 4 : 6, one ? 10 : 25, DRILLS[x][1], one ? 30 : 20, { drill: x, f: 1.6 }))] });
    const sum = () => bl.flatMap(b => b.items).reduce((a, x) => a + x.secs, 0), tail = one ? 13 * 60 : 11 * 60;
    if (one) { const x = it(1, 15, '', 35), n = Math.max(2, Math.min(10, Math.floor((B - sum() - tail) / x.secs))); bl.push({ k: 'Bơi ngắn', items: [it(n, 15, (T[3] === 'free' ? 'Tự do' : STROKES[T[3]]) + ', đẹp nhất có thể', 35)] }); }
    else {
      const d = T[6], x = it(1, d, '', 20), left = Math.max(240, B - sum() - tail), n = Math.max(3, Math.min(Math.round(600 / d), Math.floor(left * .6 / x.secs)));
      bl.push({ k: 'Bài chính', items: [it(n, d, T[5], 20, { note: 'Sai kỹ thuật thì nghỉ thêm, không cần bơi cho đủ.' })] });
      const y = it(1, 50, '', 15, { f: 1.5 }), k = Math.min(8, Math.floor((B - sum() - tail) / y.secs)); if (k >= 2) bl.push({ k: 'Chân', items: [it(k, 50, 'Đập chân, đổi kiểu mỗi lượt', 15, { f: 1.5 })] });
      const z = it(1, 100, '', 20), q = Math.min(6, Math.floor((B - sum() - tail) / z.secs)); if (q >= 1) bl.push({ k: 'Bơi nền nhẹ', items: [it(q, 100, 'Tự do hoặc ngửa, thở thoải mái', 20)] });
    }
    bl.push({ k: 'Nhanh và vui', items: [it(4, one ? 10 : 15, one ? 'Đua cùng bạn hoặc bố mẹ' : 'Thật nhanh nhưng vẫn đẹp', one ? 40 : 45, { f: .9 })] });
    bl.push({ k: 'Trò chơi', items: [play(one ? 7 : 5, g2)] }, { k: 'Thả lỏng', items: [it(1, one ? 25 : 100, 'Bơi thật nhẹ', 0)] });
  }
  const items = bl.flatMap(b => b.items), dist = items.reduce((a, x) => a + x.n * x.d, 0), type = show ? 'SHOW' : 'KID';
  return { type, title: show ? TYPES.SHOW[0] : T[1], skill: T[0], load: 'easy', blocks: bl, dist, secs: items.reduce((a, x) => a + x.secs, 0), z: { Z1: dist } };
}
/* Trẻ nhỏ không có đỉnh phong độ hay giảm tải: tăng nhẹ, mỗi tuần thứ tư chơi nhiều hơn. */
const kidSeason = W => Array.from({ length: W }, (_, i) => ({ i, ph: 'fun', deload: (i + 1) % 4 === 0 && i < W - 1, vol: (i + 1) % 4 === 0 && i < W - 1 ? .8 : Math.min(1, .88 + i * .03) }));

/* ---------- toàn bộ kế hoạch ---------- */
function plan(p0, logs = {}) {
  const G = stageOf(p0.age), p = { ...p0, days: [...p0.days].sort((a, b) => a - b), days0: p0.days.length, min0: p0.minutes, gym0: p0.gymDays }, m = metrics(p);
  if (G) {
    /* bớt ngày nằm sát ngày khác trước, để buổi tập được giãn ra */
    while (p.days.length > G.days) { const D = p.days, gap = i => Math.min((D[i] - D[(i + D.length - 1) % D.length] + 7) % 7 || 7, (D[(i + 1) % D.length] - D[i] + 7) % 7 || 7); let b = D.length - 1; for (let i = D.length - 1; i > 0; i--) if (gap(i) < gap(b)) b = i; D.splice(b, 1); }
    p.minutes = Math.min(p.minutes, G.mins); p.gymDays = Math.min(p.gymDays, G.gym);
  }
  if (!p.days.length) m.err.push('Chọn ít nhất một ngày bơi.');
  if (m.err.length) return { p, m, weeks: [] };
  const A = analyse(p, m), start = monday(p.start), S = G.kid ? kidSeason(p.weeks) : season(p.weeks, A.deload), W = S.length, nHard = S.filter(x => x.ph !== 'taper').length;
  const weeks = []; let prev = null, no = 0;
  for (const wk of S) {
    let adj = 1, why = '';
    if (prev) {
      const L = prev.sessions.map(s => logs[s.date]).filter(Boolean), dn = L.filter(x => x.done), r = dn.filter(x => x.rpe).map(x => +x.rpe);
      if (L.length) {
        const avg = r.reduce((a, b) => a + b, 0) / r.length;
        if (r.length >= 2 && avg >= 8.5) { adj = .88; why = 'Tuần trước quá nặng (RPE trung bình ' + avg.toFixed(1).replace('.', ',') + '), nên khối lượng tuần này giảm 12%.'; }
        else if (r.length >= 2 && avg <= 5 && dn.length === prev.sessions.length && wk.ph !== 'taper' && !wk.deload && A.up) { adj = 1.05; why = 'Tuần trước nhẹ và đủ buổi, nên khối lượng tuần này tăng 5%.'; }
      }
    }
    const prog = Math.min(1, wk.i / Math.max(1, nHard - 1)), build = G.kid ? null : builder(p, m, wk, prog, A), types = G.kid ? p.days.map(() => 'KID') : mix(p, wk, A), last = wk.i === W - 1;
    const f = Math.min(1.05, wk.vol * adj * Math.max(.65, A.vol * (p.pain ? .8 : 1))), sessions = [];
    p.days.forEach((d, i) => {
      if (G.kid) { sessions.push({ d, date: iso(day(start, wk.i * 7 + d)), ...kidSession(p, m, wk, no++, f, last && i === p.days.length - 1) }); return; }
      if (last && d === 6) return;
      const type = last && (d === 5 || (i === p.days.length - 1 && d === 4)) ? 'ACT' : types[i];
      sessions.push({ d, date: iso(day(start, wk.i * 7 + d)), ...build(type, i, f) });
    });
    const k = last && !G.kid ? Math.min(1, p.gymDays) : wk.ph === 'taper' || wk.deload ? Math.min(2, p.gymDays) : p.gymDays;
    const gd = last && k && !G.kid ? [p.days.includes(1) ? 1 : 0] : gymDays(p, types, k), GY = gd.map(d => ({ d, date: iso(day(start, wk.i * 7 + d)), items: gym(p, wk, A) }));
    const z = {}; sessions.forEach(s => Object.entries(s.z).forEach(([a, b]) => z[a] = (z[a] || 0) + b));
    const o = { ...wk, sessions, gym: GY, z, dist: sessions.reduce((a, s) => a + s.dist, 0), secs: sessions.reduce((a, s) => a + s.secs, 0), adj, why, from: iso(day(start, wk.i * 7)), to: iso(day(start, wk.i * 7 + 6)), rp: racePace(m.pb + (A.end - m.pb) * prog, p.event, 50) };
    weeks.push(o); prev = o;
  }
  return { p, m, A, G, kid: !!G.kid, weeks, race: weeks[W - 1].to };
}
/* Mức tham vọng: quy ước của trang, không phải dự báo. */
function verdict(p, m) {
  const cap = [5, 3, 1.5][p.level - 1] * Math.min(1.3, Math.sqrt(p.weeks / 12)), g = m.gain;
  if (stageOf(p.age)?.kid) return ['Kỹ năng trước, thời gian sau', 'Ở tuổi này giáo án đo tiến bộ bằng kỹ năng làm được. Thành tích và mục tiêu không bắt buộc.'];
  if (g <= 0) return ['giữ', 'Mục tiêu bằng thành tích hiện tại.'];
  return g <= cap ? ['Hợp lý', 'Cần nhanh hơn ' + g.toFixed(1).replace('.', ',') + '% trong ' + p.weeks + ' tuần.'] : g <= cap * 2 ? ['Tham vọng', 'Cần nhanh hơn ' + g.toFixed(1).replace('.', ',') + '%. Nên đặt một mốc trung gian khoảng ' + fmt(m.pb * (1 - cap / 100), 1) + '.'] : ['Khó trong một chu kỳ', 'Cần nhanh hơn ' + g.toFixed(1).replace('.', ',') + '%. Mốc khả thi hơn cho chu kỳ này là ' + fmt(m.pb * (1 - cap / 100), 1) + '.'];
}
return { STAGES, SKILLS, stageOf, analyse, resultsOf, dayNo, COACHES, coachOf, SRC, STROKES, DRILLS, FAULTS, COMMON, faultsFor, PH, TYPES, parse, fmt, iso, day, monday, metrics, zones, racePace, group, plan, verdict };
})();
if (typeof module !== 'undefined') module.exports = Swim;
