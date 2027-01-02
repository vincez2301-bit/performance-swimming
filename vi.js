/* Vietnamese. The app and the plan engine speak English; this file translates what is on screen, whole sentences at a time.
   One line per sentence: English ¦ Vietnamese. # is a number, @ is a stroke, ~ is any text (translated in turn); $1, $2... put them back. */
const Lang = (() => {
const TABLE = String.raw`
Race times ¦ Thành tích
Menu ¦ Menu
Open menu ¦ Mở menu
Close ¦ Đóng
Home ¦ Trang chủ
Today ¦ Hôm nay
Plan ¦ Giáo án
Progress ¦ Tiến độ
Profile ¦ Hồ sơ
Drills ¦ Bài bổ trợ
Coaches ¦ Huấn luyện viên
Science ¦ Khoa học
Main sections ¦ Các mục chính
Language ¦ Ngôn ngữ
Weekly volume ¦ Khối lượng từng tuần
Choose a day ¦ Chọn ngày
Your training ¦ Tập luyện của bạn
Pause film ¦ Tạm dừng phim
Play film ¦ Phát phim
Four strokes, one plan ¦ Bốn kiểu bơi, một giáo án
Drills by stroke ¦ Bài bổ trợ theo kiểu bơi
Distance ¦ Cự ly
Start ¦ Xuất phát
Turn ¦ Quay vòng
Swim ¦ Bơi
Finish ¦ Về đích
A hand holding a stopwatch by the pool ¦ Bàn tay cầm đồng hồ bấm giờ bên hồ bơi
Whose style? ¦ Tập theo ai?
The coaches are not involved with this site. ¦ Các huấn luyện viên không tham gia trang này.
Previous week ¦ Tuần trước
Next week ¦ Tuần sau
Intensity this week ¦ Cường độ tuần này
Copy week ¦ Chép cả tuần
Download calendar (.ics) ¦ Tải lịch (.ics)
Swimmer ¦ Người bơi
Age ¦ Tuổi
Goal ¦ Mục tiêu
Stroke ¦ Kiểu bơi
Event ¦ Cự ly
Current time ¦ Thành tích hiện tại
Goal time ¦ Thành tích mục tiêu
Race day ¦ Ngày thi
Training starts ¦ Ngày bắt đầu tập
Current fitness ¦ Thể lực hiện tại
Current weekly volume (km) ¦ Khối lượng mỗi tuần (km)
Average of the last 4 weeks ¦ Trung bình 4 tuần gần nhất
# m freestyle, all out ¦ $1 m tự do, bơi hết sức
Level ¦ Trình độ
Choose ¦ Chọn
Swim regularly, never raced ¦ Bơi thường xuyên, chưa thi đấu
Raced at amateur or masters level ¦ Từng thi phong trào hoặc masters
Competitive team swimmer ¦ Vận động viên đội tuyển
50 m in the same stroke ¦ 50 m cùng kiểu bơi
Shows whether you lean to speed or endurance ¦ Cho biết bạn thiên về tốc độ hay sức bền
If you have not tested 200 and 400 m, leave both empty. The plan estimates from your race time and reminds you to test. ¦ Chưa đo 200 và 400 m thì để trống cả hai. Giáo án sẽ ước tính từ thành tích thi đấu và nhắc bạn đo sau.
Body measurements ¦ Số đo cơ thể
Leave blank anything you do not know. Your numbers stay private, and your weight is never judged. ¦ Số nào không rõ thì để trống. Số liệu chỉ mình bạn thấy, và trang không nhận xét cân nặng của bạn.
Height (cm) ¦ Chiều cao (cm)
Arm span (cm) ¦ Sải tay (cm)
Arms out wide, fingertip to fingertip ¦ Dang ngang hai tay, đo từ đầu ngón này đến đầu ngón kia
Weight (kg) ¦ Cân nặng (kg)
Max pull-ups ¦ Kéo xà tối đa (lần)
Schedule and focus ¦ Lịch tập và trọng tâm
Days you can swim (up to 6) ¦ Những ngày bạn bơi được (tối đa 6)
Minutes per session ¦ Số phút mỗi buổi
Focus ¦ Trọng tâm
Balanced ¦ Cân bằng
Technique ¦ Kỹ thuật
Speed and power ¦ Tốc độ và sức mạnh
Endurance ¦ Sức bền
Coaching style ¦ Phong cách huấn luyện
Pool ¦ Bể bơi
Dryland per week ¦ Tập trên cạn mỗi tuần
None ¦ Không tập
# session(s) ¦ $1 buổi
Dryland location ¦ Nơi tập trên cạn
Gym ¦ Phòng gym
Faults to fix ¦ Lỗi cần sửa
Choose 1 to 3. Your drills rotate around them. Underwater video is the surest way to spot a fault. ¦ Chọn 1 đến 3 lỗi. Các bài bổ trợ sẽ xoay quanh những lỗi này. Quay phim dưới nước là cách phát hiện lỗi chắc chắn nhất.
Gear and injuries ¦ Dụng cụ và chấn thương
Fins ¦ Chân vịt
Pull buoy ¦ Phao kẹp chân
Paddles ¦ Bàn quạt tay
Parachute ¦ Dù cản nước
Resistance band ¦ Dây kháng lực
Shoulder hurts or is just recovering ¦ Vai đang đau hoặc vừa hồi phục
The plan now leaves out paddles, resistance and bench press, and volume is 20% lower. This is not a treatment plan. If pain lasts or wakes you at night, see a doctor or physical therapist before you train again. ¦ Giáo án đã bỏ bàn quạt tay, bài kháng lực và đẩy ngực, khối lượng giảm 20%. Đây không phải phác đồ điều trị. Nếu đau kéo dài hoặc đau đến mức thức giấc, hãy khám bác sĩ hoặc chuyên viên vật lý trị liệu rồi mới tập lại.
See the plan ¦ Xem giáo án
Your paces ¦ Tốc độ tập của bạn
Backup ¦ Sao lưu
Your data lives only in this browser and is lost if you clear site data. Keep a copy somewhere else, or use it to move to another device. ¦ Dữ liệu chỉ nằm trong trình duyệt này và sẽ mất nếu bạn xóa dữ liệu trang. Hãy giữ một bản ở nơi khác, hoặc dùng bản đó để chuyển sang máy khác.
Export data (.json) ¦ Xuất dữ liệu (.json)
Copy data ¦ Chép dữ liệu
Import from file ¦ Nhập từ tệp
Import by pasting ¦ Nhập bằng cách dán
Paste your copy here ¦ Dán bản sao vào đây
Import this copy ¦ Nhập bản này
Race times, ¦ Thành tích
Race times over time, with projection and goal ¦ Thành tích theo thời gian, kèm dự báo và mục tiêu
Add a result ¦ Thêm thành tích
Add old results too. With 3 or more over 8 weeks, the plan adapts to your trend. ¦ Thêm cả thành tích cũ. Có từ 3 kết quả trở lên trong 8 tuần, giáo án sẽ điều chỉnh theo đà tiến bộ của bạn.
Date ¦ Ngày
Time ¦ Thời gian
Save time ¦ Lưu thành tích
Swum against plan ¦ Đã bơi so với giáo án
Retest CSS ¦ Đo lại CSS
Enter your test results. All paces are recalculated. ¦ Nhập kết quả đo. Mọi tốc độ tập sẽ được tính lại.
# m freestyle ¦ $1 m tự do
Save results ¦ Lưu kết quả
Completed sessions ¦ Các buổi đã xong
Sets are adapted from public sources with less volume. The coaches are not involved with this site and do not endorse it. This is experience with elite swimmers, not proof that it is best for you. ¦ Các bài được phỏng theo nguồn công khai và giảm khối lượng. Các huấn luyện viên không tham gia và không bảo trợ trang này. Đây là kinh nghiệm với vận động viên đỉnh cao, không phải bằng chứng rằng cách đó tốt nhất cho bạn.
Over 60, or with heart or blood pressure problems: ¦ Trên 60 tuổi, hoặc có bệnh tim, huyết áp:
ask a doctor before you do fast sets. ¦ hỏi bác sĩ trước khi tập các bài bơi nhanh.
Pick your distance ¦ Chọn cự ly mỗi buổi
Each box shows the main set and the total time at your pace. Tap one to see the full session. ¦ Mỗi ô ghi bài chính và tổng thời gian theo tốc độ của bạn. Chạm vào ô để xem cả buổi.
goal ¦ mục tiêu
you now ¦ hiện tại
max ¦ tối đa
~, # km ¦ $1, $2 km
~, # km, # min ¦ $1, $2 km, $3 phút
About # minutes at your pace. ¦ Khoảng $1 phút theo tốc độ của bạn.
This is the longest version your style and time limit allow. ¦ Đây là bản dài nhất mà phong cách và giới hạn thời gian của bạn cho phép.
# km is the longest version your style and time limit allow. ¦ $1 km là bản dài nhất mà phong cách và giới hạn thời gian của bạn cho phép.
This is your goal ¦ Đang là mục tiêu
Build up to # km ¦ Tăng dần lên $1 km
Distance today ¦ Cự ly buổi này
Plan: # km ¦ Giáo án: $1 km
Longer than planned. Keep the next session easy and stop if your technique breaks down. ¦ Dài hơn giáo án. Buổi sau hãy bơi nhẹ, và dừng khi không còn giữ được kỹ thuật.
Only this day changes. The rest of the plan stays the same. ¦ Chỉ buổi này thay đổi. Phần còn lại của giáo án giữ nguyên.
Distance per session now (km) ¦ Mỗi buổi đang bơi (km)
A normal session, not your longest ¦ Buổi bình thường, không phải buổi dài nhất
Session length ¦ Độ dài mỗi buổi
Set by minutes ¦ Tính theo số phút
Your session length ¦ Độ dài buổi tập
From # km to # km a session. ¦ Từ $1 km lên $2 km mỗi buổi.
About # km a session. ¦ Khoảng $1 km mỗi buổi.
Normal weeks stay at this length. Easy weeks and the taper are shorter. ¦ Tuần thường giữ độ dài này. Tuần nhẹ và giai đoạn giảm tải ngắn hơn.
Each normal week adds at most 10%. ¦ Mỗi tuần thường tăng tối đa 10%.
Up to # km a session in this plan. ¦ Trong giáo án này, mỗi buổi dài nhất $1 km.
You reach # km in week #. ¦ Bạn đạt $1 km ở tuần $2.
This cycle gets to about # km. ¦ Chu kỳ này lên được khoảng $1 km.
For the full distance, start earlier or choose a smaller step. ¦ Muốn đủ cự ly, hãy bắt đầu sớm hơn hoặc chọn mức thấp hơn.
The Lane and McEvoy style keeps sessions short. ¦ Phong cách Lane và McEvoy giữ buổi tập ngắn.
For longer ones, choose another style. ¦ Muốn buổi dài hơn, hãy chọn phong cách khác.
This week is # km, more than the # km you swim now. ¦ Tuần này $1 km, nhiều hơn mức $2 km bạn đang bơi.
If it feels heavy, start with fewer days. ¦ Nếu thấy nặng, hãy bắt đầu với ít ngày hơn.
Dashboard ¦ Tổng quan
Sleep ¦ Giấc ngủ
Food ¦ Ăn uống
Costs ¦ Chi phí
Your training, sleep, food and costs in one place. ¦ Tập luyện, giấc ngủ, ăn uống và chi phí ở cùng một chỗ.
No swim today. ¦ Hôm nay không có buổi bơi.
Today: ~, # km. ¦ Hôm nay: $1, $2 km.
Last 28 days ¦ 28 ngày qua
swim ¦ buổi bơi
swims ¦ buổi bơi
Shoulder ¦ Vai
Note for the day ¦ Lưu ý trong ngày
Shoulder pain was # out of 10 on ~. ¦ Vai đau $1/10 vào $2.
Leave the paddles out and shorten the session if it hurts. ¦ Đừng dùng bàn quạt, và rút ngắn buổi tập nếu còn đau.
# days to race day. ¦ Còn $1 ngày nữa là thi.
Keep food, gear and bedtime the same as usual. ¦ Giữ nguyên đồ ăn, dụng cụ và giờ ngủ quen thuộc.
Race day. ¦ Ngày thi.
Eat what you know and warm up well. ¦ Ăn món quen và khởi động kỹ.
You slept # hours and today is a hard session. ¦ Bạn ngủ $1 giờ và hôm nay là buổi nặng.
If the warm-up feels heavy, swim it easy instead. ¦ Nếu khởi động đã thấy mệt, hãy chuyển sang bơi nhẹ.
Last night is not logged yet. ¦ Bạn chưa ghi giấc ngủ đêm qua.
It takes ten seconds. ¦ Chỉ mất mười giây.
This month is ~ over budget. ¦ Tháng này vượt ngân sách $1.
You swim # m today. ¦ Hôm nay bạn bơi $1 m.
Everything is logged. ¦ Bạn đã ghi đủ.
Enjoy the swim. ¦ Chúc bạn bơi vui.
Rest day. ¦ Ngày nghỉ.
You get stronger while you recover. ¦ Cơ thể khỏe lên trong lúc hồi phục.
Add ¦ Thêm
Hours, bedtime, quality ¦ Số giờ, giờ đi ngủ, chất lượng
7-day average # h ¦ Trung bình 7 ngày: $1 giờ
Budget ~ ¦ Ngân sách $1
Spent this month ¦ Đã chi tháng này
Swum this week ¦ Đã bơi tuần này
Plan # km ¦ Giáo án $1 km
From your session log ¦ Lấy từ nhật ký buổi tập
Shoulder pain ¦ Đau vai
Logged on ~ ¦ Ghi ngày $1
Enter your times, goal and race day. ¦ Nhập thành tích, mục tiêu và ngày thi.
The plan fills this space. ¦ Giáo án sẽ hiện ở đây.
Set up your plan ¦ Lập giáo án
Week # of #, ~ ¦ Tuần $1/$2, $3
Swims this week ¦ Số buổi tuần này
CSS pace ¦ Tốc độ CSS
This week ¦ Tuần này
# km planned ¦ Giáo án $1 km
# to go ¦ còn $1 buổi
# / # swims ¦ $1/$2 buổi
Next swim ¦ Buổi kế tiếp
All swims done ¦ Đã bơi đủ các buổi
# s to find ¦ cần nhanh hơn $1 giây
days to race day ¦ ngày nữa là thi
day to race day ¦ ngày nữa là thi
Last night ¦ Đêm qua
Night before ~ ¦ Đêm trước $1
In bed at ¦ Đi ngủ lúc
Up at ¦ Dậy lúc
Hours slept ¦ Số giờ ngủ
Resting heart rate ¦ Nhịp tim lúc nghỉ
How did you sleep? ¦ Bạn ngủ thế nào?
Sleep quality ¦ Chất lượng giấc ngủ
Poor ¦ Kém
Fair ¦ Tạm
OK ¦ Ổn
Good ¦ Ngon
Great ¦ Tuyệt
Last 14 nights ¦ 14 đêm gần nhất
Sleep goal (hours) ¦ Mục tiêu ngủ (giờ)
Sleep and effort ¦ Ngủ nhiều hay ít, bơi thấy nặng hay nhẹ
7-day average ¦ trung bình 7 ngày
nights of # h or more ¦ đêm ngủ từ $1 giờ
bedtime spread ¦ chênh lệch giờ đi ngủ
resting heart rate ¦ nhịp tim lúc nghỉ
Goal # h ¦ Mục tiêu $1 giờ
Log a night and the chart starts here. ¦ Ghi một đêm là biểu đồ bắt đầu hiện.
after less than # h ¦ sau đêm ngủ dưới $1 giờ
after # h or more ¦ sau đêm ngủ từ $1 giờ
Average RPE of your swims. ¦ RPE trung bình của các buổi bơi.
This shows a pattern, not a cause. ¦ Đây là xu hướng, chưa phải nguyên nhân.
Needs 3 rated swims after short nights and 3 after full ones. ¦ Cần 3 buổi có chấm RPE sau đêm ngủ thiếu và 3 buổi sau đêm ngủ đủ.
You have # and #. ¦ Bạn đang có $1 và $2 buổi.
no entry ¦ chưa ghi
Show as table ¦ Xem dạng bảng
Adults are advised to sleep 7 hours or more a night. Source: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/">AASM and SRS, 2015</a>. If poor sleep lasts for weeks, see a doctor. ¦ Người lớn nên ngủ từ 7 giờ mỗi đêm. Nguồn: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/">AASM và SRS, 2015</a>. Nếu mất ngủ kéo dài nhiều tuần, hãy đi khám.
Water ¦ Nước
glass ¦ ly
glasses ¦ ly
One glass less ¦ Bớt một ly
One glass more ¦ Thêm một ly
Name ¦ Tên món
Enter a name. ¦ Nhập tên món.
Deleted. ¦ Đã xóa.
Rice noodles ¦ Bún, bánh phở
Bread ¦ Bánh mì
Oats ¦ Yến mạch
Sweet potato ¦ Khoai lang
# g ¦ $1 g
Banana ¦ Chuối
Chicken breast ¦ Ức gà
Fish ¦ Cá
Add a cost ¦ Thêm khoản chi
Category ¦ Loại chi
Amount ¦ Số tiền
Note ¦ Ghi chú
Last 6 months ¦ 6 tháng gần nhất
Where it goes ¦ Chi vào việc gì
This month ¦ Tháng này
Settings ¦ Cài đặt
Monthly budget ¦ Ngân sách mỗi tháng
Currency ¦ Đơn vị tiền
Changing the currency does not convert past amounts. ¦ Đổi đơn vị tiền không quy đổi các khoản đã ghi.
Pool entry ¦ Vé bể bơi
Coaching ¦ Học phí
Gear ¦ Dụng cụ
Race fees ¦ Lệ phí thi
Travel ¦ Đi lại
Food and supplements ¦ Đồ ăn, thực phẩm bổ sung
Other ¦ Khác
~ over a budget of ~ ¦ Vượt $1 so với ngân sách $2
~ left of ~ ¦ Còn $1 trong $2
No budget set ¦ Chưa đặt ngân sách
per swim this month ¦ mỗi buổi bơi tháng này
spent in # ¦ đã chi năm $1
Nothing spent this month. ¦ Tháng này chưa chi gì.
Add a cost and the chart starts here. ¦ Thêm một khoản là biểu đồ bắt đầu hiện.
Enter an amount. ¦ Nhập số tiền.
Choose a date. ¦ Chọn ngày.
Cost added. ¦ Đã thêm khoản chi.
Main ¦ Chính
Training ¦ Tập luyện
Daily log ¦ Ghi hằng ngày
Learn ¦ Tìm hiểu
Collapse menu ¦ Thu gọn menu
Expand menu ¦ Mở rộng menu
Weeks shown ¦ Số tuần hiển thị
6 weeks ¦ 6 tuần
All weeks ¦ Tất cả
Swum ¦ Đã bơi
Planned ¦ Theo giáo án
# km swum so far ¦ Đã bơi $1 km từ đầu chu kỳ
Week #: # km of # km ¦ Tuần $1: $2/$3 km
Poolside view ¦ Chế độ bên hồ
Close poolside view ¦ Đóng chế độ bên hồ
Start at the pool ¦ Bắt đầu tại hồ bơi
Set # of # ¦ Bài $1/$2
Sound on ¦ Âm thanh: bật
Sound off ¦ Âm thanh: tắt
rep ¦ lượt
Back ¦ Bài trước
Go ¦ Xuất phát
End ¦ Kết thúc
Ready when you are ¦ Sẵn sàng thì bấm
Rest, then go again ¦ Nghỉ rồi bơi tiếp
Next rep ¦ Lượt tiếp
to the next set ¦ nữa sang bài sau
to the next start ¦ nữa đến lượt sau
Resting ¦ Đang nghỉ
Tap when you touch the wall ¦ Chạm thành thì bấm
At the wall ¦ Chạm thành
Session done ¦ Đã tập xong
leave every ¦ xuất phát mỗi
Reps on target ¦ Lượt đạt mục tiêu
Distance swum ¦ Quãng đường
The pace held. Keep this target next time. ¦ Bạn giữ được tốc độ. Lần sau cứ giữ mục tiêu này.
Close. Next time, start the first reps a little easier. ¦ Gần đạt. Lần sau, bơi mấy lượt đầu nhẹ hơn một chút.
The target was too fast today. Hold your technique first, then the pace. ¦ Hôm nay mục tiêu hơi nhanh so với sức. Giữ kỹ thuật trước, rồi mới tới tốc độ.
How hard was it? 1 is very easy, 10 is all out. ¦ Buổi này nặng cỡ nào? 1 là rất nhẹ, 10 là hết sức.
Back to sets ¦ Quay lại bài
Save session ¦ Lưu buổi tập
Session saved. ¦ Đã lưu buổi tập.
Ready to swim? ¦ Hôm nay bạn thế nào?
Three quick answers, then swim the right session. ¦ Trả lời ba câu để chọn đúng buổi cho hôm nay.
Swim it as planned ¦ Bơi theo giáo án
Sleep, shoulder and body all look fine. ¦ Giấc ngủ, vai và cơ thể đều ổn.
Same pace, fewer reps ¦ Giữ tốc độ, bớt số lượt
One warning sign. Keep the target pace and cut about 15%. ¦ Có một dấu hiệu mệt. Giữ tốc độ mục tiêu, bớt khoảng 15% quãng đường.
Make it an easy technique day ¦ Đổi sang buổi kỹ thuật nhẹ
Your shoulder comes first. Shorter, easy, no paddles. ¦ Ưu tiên cho vai: bơi ngắn, nhẹ, không dùng bàn quạt.
Little sleep and a heavy body. Hard sets will not give much today. ¦ Bạn ngủ ít và đang mệt. Hôm nay tập nặng cũng không hiệu quả.
Do not swim today ¦ Hôm nay đừng bơi
Shoulder pain this strong needs rest. If it lasts or wakes you at night, see a doctor. ¦ Vai đau mức này thì cần nghỉ. Nếu đau kéo dài hoặc làm bạn thức giấc, hãy đi khám.
Body ¦ Cơ thể
Fresh ¦ Khỏe
Normal ¦ Bình thường
Heavy ¦ Mệt
Back to the plan ¦ Trở lại giáo án
Cut 15% today ¦ Bớt 15% hôm nay
Switch to easy ¦ Đổi sang buổi nhẹ
This session is fixed. Decide after the warm-up. ¦ Buổi này giữ nguyên. Khởi động xong rồi hãy quyết định.
# m to find ¦ Còn cách $1 m
That is how far you would be from the wall when the goal time comes up. It is # s for every 25 m. ¦ Khi đồng hồ chạm thời gian mục tiêu, bạn còn cách thành hồ chừng đó. Tức là mỗi 25 m cần nhanh hơn $1 giây.
Goal at the wall, you # m behind ¦ Mục tiêu đã chạm thành, bạn còn cách $1 m
You now ¦ Bạn hiện tại
The lanes show the last # m. ¦ Hình vẽ $1 m cuối.
from the start ¦ kể từ xuất phát
Goal splits ¦ Thời gian từng chặng theo mục tiêu
Even pace, with 1.5 s gained from the start. A site rule, not a measured split. ¦ Tính theo tốc độ đều, xuất phát lợi 1,5 giây. Đây là quy ước của trang, không phải số đo thật.
More about this ¦ Xem thêm
Open full menu ¦ Mở menu đầy đủ
Close full menu ¦ Thu gọn menu
# days to race day ¦ $1 ngày nữa là thi
# day to race day ¦ $1 ngày nữa là thi
Not tested 200 and 400 m? Leave both empty. ¦ Chưa đo 200 và 400 m thì để trống.
Leave blank what you do not know. ¦ Số nào không rõ thì để trống.
Choose 1 to 3. ¦ Chọn 1 đến 3 lỗi.
Your data lives only in this browser. Keep a copy. ¦ Dữ liệu chỉ nằm trong trình duyệt này. Hãy giữ một bản sao.
Fingertip to fingertip ¦ Đo từ đầu ngón tay này sang đầu ngón tay kia
The coaches are not involved with this site and do not endorse it. ¦ Các huấn luyện viên không tham gia và không bảo trợ trang này.
Sets are adapted from public sources with less volume. This is experience with elite swimmers, not proof that it is best for you. ¦ Các bài được phỏng theo nguồn công khai và giảm khối lượng. Đây là kinh nghiệm với vận động viên đỉnh cao, không phải bằng chứng rằng cách đó tốt nhất cho bạn.
The projection is reduced because progress usually slows. It is not a promise. ¦ Dự báo đã tính dè dặt vì tiến bộ thường chậm dần. Con số này không phải lời hứa.
# minutes in the water ¦ Bơi $1 phút
#% faster a month. ¦ Mỗi tháng nhanh hơn $1%.
Projection: #. ¦ Dự báo: $1.
#% faster a month. Projection: #. ¦ Mỗi tháng nhanh hơn $1%. Dự báo: $2.
You are not getting faster at the moment. Projection: #. ¦ Hiện thành tích chưa tiến bộ. Dự báo: $1.
Up to # sessions a week, # minutes each. ¦ Tối đa $1 buổi mỗi tuần, mỗi buổi $2 phút.
#-week plan ¦ Giáo án $1 tuần
Test 200 and 400 m in week one. ¦ Hãy đo 200 và 400 m trong tuần đầu.
Shoulder first: no paddles. ¦ Ưu tiên cho vai, không dùng bàn quạt.
# s faster every 25 m ¦ Nhanh hơn $1 giây mỗi 25 m
That is how far you would be from the wall when the goal time comes up. ¦ Đây là quãng bạn còn cách thành hồ khi hết thời gian mục tiêu.
Season ¦ Cả chu kỳ
Week ¦ Tuần
Sections ¦ Các mục
Cards ¦ Các thẻ
Sets ¦ Bài tập
Session ¦ Buổi tập
Ready? ¦ Sẵn sàng?
Log ¦ Nhật ký
14 nights ¦ 14 đêm
Averages ¦ Trung bình
7 days ¦ 7 ngày
Month ¦ Tháng
History ¦ Lịch sử
List ¦ Danh sách
Summary ¦ Tóm tắt
Results ¦ Đã ghi
Load ¦ Tải tập
Intensity ¦ Cường độ
Fitness ¦ Thể lực
Schedule ¦ Lịch tập
Paces ¦ Tốc độ
Faults ¦ Lỗi kỹ thuật
Continue ¦ Tiếp
Next step ¦ Việc nên làm
To the goal ¦ Đến mục tiêu
Race trend ¦ Đà thành tích
% a month ¦ %/tháng
Load this week ¦ Tải tập tuần này
Easy swimming ¦ Bơi nhẹ
Length per cycle ¦ Độ dài bước bơi
Swims in 28 days ¦ Số buổi trong 28 ngày
4-week average # ¦ trung bình 4 tuần: $1
4-week average ¦ trung bình 4 tuần
index # ¦ chỉ số $1
faster ¦ nhanh hơn
slower ¦ chậm hơn
Faster ¦ Nhanh hơn
Slower ¦ Chậm hơn
no clear change ¦ chưa thay đổi rõ
No clear change ¦ Chưa thay đổi rõ
Pyramidal ¦ Kim tự tháp
Polarized ¦ Phân cực
Threshold ¦ Ngưỡng
Keep going with the plan ¦ Tiếp tục theo giáo án
Fill in your profile ¦ Điền hồ sơ
Rate the effort of each swim ¦ Chấm mức gắng sức sau mỗi buổi
Swim a 200 and 400 m test ¦ Bơi đo 200 và 400 m
Count your strokes over 25 m ¦ Đếm số quạt tay trong 25 m
Add your past race times ¦ Nhập các thành tích cũ
Weekly load ¦ Tải tập mỗi tuần
Week of ~: # ¦ Tuần từ $1: $2
Week of ~: no entry ¦ Tuần từ $1: chưa ghi
monotony ¦ độ đơn điệu
strain ¦ áp lực tập
Intensity split ¦ Phân bổ cường độ
Easy ¦ Nhẹ
Hard ¦ Nặng
You ¦ Bạn
Finish a session to see your own split. ¦ Tập xong một buổi là thấy phân bổ của bạn.
Share of meters over 28 days. ¦ Tính theo số mét trong 28 ngày.
Load is effort times minutes, ¦ Tải tập bằng mức gắng sức nhân số phút,
checked in swimmers in 2009 ¦ đã được kiểm chứng trên người bơi năm 2009
Monotony is the average daily load divided by its spread. High load with little variety is ¦ Độ đơn điệu là tải trung bình mỗi ngày chia cho độ lệch chuẩn. Tải cao mà ít thay đổi
linked to overtraining ¦ có liên hệ với tập quá sức
. There is no agreed limit for swimmers. ¦ . Chưa có ngưỡng thống nhất cho người bơi.
The acute to chronic ratio is left out on purpose: ¦ Trang cố ý không dùng tỷ lệ tải cấp tính trên mạn tính:
its link to injury was never properly tested ¦ mối liên hệ với chấn thương chưa được kiểm chứng đúng cách
Elite swimmers ¦ Vận động viên đỉnh cao
split intensity by event ¦ phân bổ cường độ theo cự ly thi
. No split is proven best for everyone. ¦ . Chưa có cách phân bổ nào được chứng minh là tốt nhất cho mọi người.
A 200 and 400 m test has an error of ¦ Kết quả đo 200 và 400 m có thể sai lệch
up to 0.04 m/s ¦ tới 0,04 m/s
. Smaller changes may be chance. ¦ . Thay đổi nhỏ hơn mức này có thể chỉ là ngẫu nhiên.
Speed is stroke rate times length. In Olympic 100 m races, ¦ Độ dài bước bơi là quãng đường đi được sau một chu kỳ tay. Tốc độ bằng tần số quạt tay nhân độ dài bước bơi. Ở các lượt thi 100 m Olympic,
successful swimmers had longer strokes ¦ người có thành tích tốt có bước bơi dài hơn
How you feel ¦ Cảm nhận của bạn
tracks training load better ¦ phản ánh tải tập tốt hơn
than many body measurements. ¦ nhiều số đo cơ thể.
per 100 m ¦ mỗi 100 m
per 100 m, estimated ¦ mỗi 100 m, ước tính
m/s since last test ¦ m/s so với lần trước
beyond test error ¦ đã tính sai số đo
~: # per 100 m ¦ $1: $2 mỗi 100 m
Save a 200 and 400 m test and the chart starts here. ¦ Lưu một lần đo 200 và 400 m là biểu đồ bắt đầu.
Rate the effort of each swim in Today and the chart starts here. ¦ Chấm mức gắng sức ở trang Hôm nay là biểu đồ bắt đầu.
Rate and length ¦ Tần số và độ dài bước bơi
The index is speed times length per cycle. Swim every test the same way: same distance, from a push, at race pace. The push makes short tests look faster. ¦ Chỉ số quạt tay bằng tốc độ nhân độ dài bước bơi. Lần nào cũng đo như nhau: cùng cự ly, đạp thành xuất phát, bơi ở tốc độ thi đấu. Nhờ cú đạp thành, bài đo ngắn cho kết quả nhanh hơn thực tế.
Count your strokes over 25 or 50 m and the chart starts here. ¦ Đếm số quạt tay trong 25 hoặc 50 m là biểu đồ bắt đầu.
same speed ¦ cùng tốc độ
goal speed ¦ tốc độ mục tiêu
cycles per minute ¦ chu kỳ mỗi phút
m per cycle ¦ m mỗi chu kỳ
stroke index ¦ chỉ số quạt tay
Stroke rate against length per cycle, # tests ¦ Tần số quạt tay so với độ dài bước bơi, $1 lần đo
Last 7 days against the 3 weeks before ¦ 7 ngày qua so với 3 tuần trước
Needs 3 entries this week and 7 before that. ¦ Cần 3 lần ghi trong 7 ngày qua và 7 lần trước đó.
Red marks a clear step in the wrong direction. The limits are this site's choice. ¦ Màu đỏ là thay đổi rõ theo hướng xấu. Ngưỡng do trang tự đặt.
Effort per swim ¦ Mức gắng sức mỗi buổi
Stroke test ¦ Đo quạt tay
Seconds ¦ Số giây
Strokes ¦ Số lần quạt tay
Cycles ¦ Số chu kỳ
Save test ¦ Lưu
Test saved. ¦ Đã lưu lần đo.
Enter seconds and strokes. ¦ Nhập số giây và số quạt tay.
Back to the table ¦ Về bảng
View sets ¦ Xem bài
Evidence ¦ Bằng chứng
Uncertain ¦ Chưa chắc
Figures ¦ Con số
Articles ¦ Bài viết
(# to #). Up to # sessions a week, # minutes each. ¦ ($1 đến $2 tuổi). Tối đa $3 buổi mỗi tuần, mỗi buổi $4 phút.
(# and over). Up to # sessions a week, # minutes each. ¦ (từ $1 tuổi). Tối đa $2 buổi mỗi tuần, mỗi buổi $3 phút.
CSS # per 100 m freestyle ¦ CSS $1 mỗi 100 m tự do
CSS # per 100 m freestyle, estimated. Test 200 and 400 m in week one. ¦ CSS $1 mỗi 100 m tự do, ước tính. Hãy đo 200 và 400 m trong tuần đầu.
never train breath-holding or swim underwater alone. ¦ không bao giờ tập nín thở hoặc lặn một mình.
~ to ~. # km in # session(s). ¦ $1 đến $2. $3 km trong $4 buổi.
Week of ~ ¦ Tuần từ $1
# per 100 m ¦ $1 mỗi 100 m
~ vs # ¦ $1 so với $2
Fixes ¦ Sửa lỗi
Distance to your goal ¦ Còn cách mục tiêu
Enter your current time and goal time. ¦ Nhập thành tích hiện tại và thành tích mục tiêu.
Log now ¦ Ghi ngay
The lanes show the last 25 m. ¦ Hình vẽ thể hiện 25 m cuối.
Adjust pace ¦ Chỉnh vừa sức
Another set ¦ Đổi bài khác
Idea: ~ ¦ Ý tưởng: $1
Idea: Threshold Training for Development ¦ Ý tưởng: Threshold Training for Development
U.S. Masters Swimming, 2000-yard workouts ¦ U.S. Masters Swimming, các buổi 2000 yard
U.S. Masters Swimming, long distance workouts ¦ U.S. Masters Swimming, các buổi bơi dài
Threshold Training for Development ¦ Threshold Training for Development
# s more rest, from your last sessions. ¦ Nghỉ thêm $1 giây, dựa trên các buổi gần đây.
# s less rest, from your last sessions. ¦ Nghỉ bớt $1 giây, dựa trên các buổi gần đây.
Adjusted for this session. ¦ Đã chỉnh riêng cho buổi này.
Send-offs ¦ Giờ xuất phát
Kept them all ¦ Theo kịp hết
Missed some ¦ Hụt vài lượt
Missed most ¦ Hụt phần lớn
Did you keep the send-offs? ¦ Bạn có theo kịp giờ xuất phát không?
Make it fit you ¦ Chỉnh cho vừa sức
Swim each # m in ¦ Bơi mỗi $1 m trong
Leave every ¦ Xuất phát mỗi
Less ¦ Giảm
More ¦ Tăng
About # s rest ¦ Nghỉ khoảng $1 giây
About # s for the easy 25 m and rest ¦ Khoảng $1 giây để bơi nhẹ 25 m và nghỉ
Standard plan: #, leave every # ¦ Giáo án chuẩn: $1, xuất phát mỗi $2
From now on ¦ Áp dụng từ nay về sau
Only this session ¦ Chỉ buổi này
Standard paces ¦ Về mức chuẩn
After each swim, say if you kept the send-offs. The plan then gives you more or less rest. ¦ Sau mỗi buổi, bạn cho biết có theo kịp giờ xuất phát không. Giáo án sẽ cho nghỉ thêm hoặc bớt.
Back to the standard paces. ¦ Đã về mức chuẩn.
Every session from here on uses this. ¦ Các buổi từ đây về sau đều theo mức này.
Only this session changed. ¦ Chỉ buổi này thay đổi.
100 m send-off you can hold ¦ 100 m tự do, xuất phát được mỗi
For about 8 reps in a row ¦ Giữ được khoảng 8 lượt liền
Use 1:00 to 5:00 ¦ Nhập từ 1:00 đến 5:00
send-off ¦ giờ xuất phát
5 seconds less on the send-off ¦ Bớt 5 giây giờ xuất phát
5 seconds more on the send-off ¦ Thêm 5 giây giờ xuất phát
Finish the rep, then rest 15 s ¦ Bơi hết lượt rồi nghỉ 15 giây
Your send-off ¦ Giờ xuất phát của bạn
You leave every # on 100 m now. ¦ Hiện bạn xuất phát mỗi $1 ở các lượt 100 m.
Two sessions kept in a row take 5 s off. ¦ Theo kịp hai buổi liền thì rút 5 giây.
Missing some reps adds 5 s, missing most adds 10 s. ¦ Hụt vài lượt thì nới 5 giây, hụt phần lớn thì nới 10 giây.
descending pyramid ¦ bậc thang giảm dần
threshold blocks, 100s and 200s ¦ khối ngưỡng 100 và 200 m
long, short, long ¦ dài, ngắn, dài
best average 100s ¦ các lượt 100 m nhanh và đều nhất
ladder up and down ¦ bậc thang lên rồi xuống
negative split 200s ¦ 200 m, nửa sau nhanh hơn
pull and swim, alternating ¦ xen kẽ bài tay và bơi
race pace with easy swimming between ¦ tốc độ thi đấu, xen bơi nhẹ
fast and easy 50s ¦ 50 m nửa nhanh, nửa nhẹ
descending 25s ¦ 25 m nhanh dần
swim golf ¦ bơi golf, ít quạt tay và ít giây
Freestyle, a little faster than the one before ¦ Tự do, nhanh hơn lượt trước một chút
Freestyle, controlled start ¦ Tự do, đừng bơi nhanh ngay từ đầu
Freestyle, find the pace ¦ Tự do, tìm đúng tốc độ
Freestyle, hold the same pace ¦ Tự do, giữ nguyên tốc độ
Freestyle, the fastest pace you can repeat on every rep ¦ Tự do, tốc độ nhanh nhất mà lượt nào cũng giữ được
The first and last rep should be within 2 s of each other. ¦ Lượt đầu và lượt cuối chênh nhau không quá 2 s.
Freestyle, one steady pace ¦ Tự do, một tốc độ đều
Freestyle, second 100 m faster than the first ¦ Tự do, 100 m sau nhanh hơn 100 m đầu
25 m @ all out, 25 m very easy ¦ 25 m $1 hết sức, 25 m bơi thật nhẹ
25 m @ fast, 25 m very easy ¦ 25 m $1 nhanh, 25 m bơi thật nhẹ
@, in groups of 4: from 80% to max ¦ $1, mỗi nhóm 4 lượt: từ 80% đến hết sức
@, in groups of 4: from 80% to 90% ¦ $1, mỗi nhóm 4 lượt: từ 80% đến 90% sức
If your stroke breaks down, ease off. ¦ Nếu không giữ được kỹ thuật, hãy bơi nhẹ lại.
@, fewer strokes and seconds each rep ¦ $1, mỗi lượt bớt quạt tay và bớt giây
With diabetes, kidney disease or a past eating disorder, follow your doctor instead. ¦ Nếu bị tiểu đường, bệnh thận hoặc từng rối loạn ăn uống, hãy theo chỉ định của bác sĩ.
Name of the dish ¦ Tên món
What is it mostly? ¦ Món này chủ yếu là gì?
Mostly rice, noodles, bread ¦ Nhiều cơm, bún, bánh
Mostly meat, fish, eggs ¦ Nhiều thịt, cá, trứng
Both ¦ Có cả hai
Light, vegetables ¦ Món nhẹ, rau
For food advice and pull-up loads ¦ Để gợi ý ăn uống và mức tạ kéo xà
Nothing yet ¦ Chưa ghi
Eat more ¦ Cần ăn thêm
Almost enough ¦ Gần đủ
Enough ¦ Đủ rồi
Have rice, noodles or bread before and after. ¦ Nên ăn cơm, bún hoặc bánh mì trước và sau khi bơi.
Serving ¦ Khẩu phần
Small ¦ Ít
Regular ¦ Vừa
Large ¦ Nhiều
Now choose what it is mostly made of. ¦ Giờ chọn món này chủ yếu là gì.
Home-cooked rice meal ¦ Cơm nhà
Beef pho ¦ Phở bò
Rice with grilled pork ¦ Cơm sườn
Chicken rice ¦ Cơm gà
Hue beef noodle soup ¦ Bún bò Huế
Bun cha ¦ Bún chả
Hu tieu ¦ Hủ tiếu
Banh mi with meat ¦ Bánh mì thịt
Fried rice ¦ Cơm rang
Sticky rice ¦ Xôi
Rice porridge with meat ¦ Cháo thịt
Instant noodles with egg ¦ Mì tôm trứng
2 eggs ¦ 2 quả trứng
Beef ¦ Thịt bò
Tofu ¦ Đậu phụ
Glass of milk ¦ Ly sữa
Yogurt ¦ Sữa chua
Protein shake ¦ Sữa whey
Fruit ¦ Trái cây
Bowl of rice ¦ Bát cơm trắng
Swimmers are advised to match rice, noodles and bread to the day's training, and to eat protein right after key sessions and evenly through the day. Source: <a href="https://pubmed.ncbi.nlm.nih.gov/24903758/">Nutrition for swimming, 2014</a>. ¦ Người tập bơi nên ăn cơm, bún, bánh mì theo lượng tập trong ngày, ăn đạm ngay sau buổi chính và rải đều các bữa. Nguồn: <a href="https://pubmed.ncbi.nlm.nih.gov/24903758/">Nutrition for swimming, 2014</a>.
Servings are this site's estimates, for the weight in your profile or 65 kg when that is empty. The limits for "too little" are this site's choice. Effort before and after eating shows a pattern, not a cause. ¦ Khẩu phần do trang ước lượng theo cân nặng trong Hồ sơ, chưa nhập thì lấy 65 kg. Mốc "còn thiếu" do trang tự đặt. So sánh mức gắng sức chỉ cho thấy xu hướng, chưa phải nguyên nhân.
Swim time ¦ Giờ bơi
Early, before breakfast ¦ Sáng sớm, trước bữa sáng
Late morning ¦ Cuối buổi sáng
Afternoon ¦ Buổi chiều
Night, after dinner ¦ Tối, sau bữa tối
Analysis ¦ Phân tích
Last 7 days ¦ 7 ngày qua
Around swims ¦ Quanh buổi bơi
Enough? ¦ Đủ chưa?
Try: ¦ Gợi ý:
logged ¦ đã ghi
Morning ¦ Sáng
Midday ¦ Trưa
Snack ¦ Ăn nhẹ
Evening ¦ Tối
Before your swim ¦ Trước khi bơi
After your swim ¦ Sau khi bơi
Swim, # minutes ¦ Bơi $1 phút
Skipped ¦ Bỏ bữa
Skipped this meal ¦ Tôi bỏ bữa này
Save and close ¦ Xong
Add a banana or bread. ¦ Thêm chuối hoặc bánh mì.
Add meat, fish, eggs or milk. ¦ Thêm thịt, cá, trứng hoặc sữa.
A swim day needs more rice and noodles than a rest day. ¦ Ngày bơi cần nhiều cơm, bún hơn ngày nghỉ.
A lighter day. ¦ Hôm nay tập nhẹ hoặc nghỉ.
Eat as usual. ¦ Ăn như bình thường.
Rice, noodles, bread, fruit ¦ Cơm, bún, bánh mì, trái cây
Meat, fish, eggs, milk ¦ Thịt, cá, trứng, sữa
About 1 bowl of rice to go ¦ Còn khoảng 1 bát cơm
About # bowls of rice to go ¦ Còn khoảng $1 bát cơm
About 1 serving to go ¦ Còn khoảng 1 phần
About # servings to go ¦ Còn khoảng $1 phần
Eat more on swim days ¦ Ngày bơi cần ăn nhiều hơn
Eat more on swim days. ¦ Ngày bơi cần ăn nhiều hơn.
Add a bowl of rice to the meal after your swim. ¦ Thêm một bát cơm vào bữa sau khi bơi.
Eat better after you swim ¦ Bữa sau khi bơi chưa đủ chất
Eat better after you swim. ¦ Bữa sau khi bơi chưa đủ chất.
That meal is often short of meat, fish, eggs or milk. ¦ Bữa đó thường thiếu thịt, cá, trứng hoặc sữa.
You often swim on an empty stomach ¦ Bạn hay bơi khi bụng đói
You often swim on an empty stomach. ¦ Bạn hay bơi khi bụng đói.
Try a banana or bread about an hour before. ¦ Thử ăn chuối hoặc bánh mì trước khi bơi khoảng một giờ.
Your meals match your training ¦ Bạn ăn đủ cho lịch tập
Keep eating like this. ¦ Cứ giữ cách ăn này.
Log 3 days to get advice ¦ Ghi 3 ngày để có nhận xét
Two main meals make a day count. ¦ Mỗi ngày cần ghi ít nhất hai bữa chính.
You have #. ¦ Bạn đã ghi đủ $1 ngày.
Morning is your weak meal ¦ Bữa sáng thường thiếu đạm nhất
Morning is your weak meal. ¦ Bữa sáng thường thiếu đạm nhất.
Midday is your weak meal ¦ Bữa trưa thường thiếu đạm nhất
Midday is your weak meal. ¦ Bữa trưa thường thiếu đạm nhất.
Evening is your weak meal ¦ Bữa tối thường thiếu đạm nhất
Evening is your weak meal. ¦ Bữa tối thường thiếu đạm nhất.
Add eggs, milk, meat or fish to it. ¦ Hãy thêm trứng, sữa, thịt hoặc cá.
Ate enough on # of # swim days ¦ $1/$2 ngày bơi ăn đủ cơm, bún
Food against training ¦ Ăn có theo kịp buổi tập
Seven days: the outline is what the day needs, the fill is what you ate ¦ Bảy ngày: khung là lượng cần ăn, phần tô là lượng đã ăn
Needed ¦ Cần ăn
Eaten ¦ Đã ăn
Too little on a swim day ¦ Thiếu trong ngày bơi
Meals with enough meat or fish ¦ Các bữa đủ thịt, cá
# meals a day with enough meat or fish ¦ Mỗi ngày $1 bữa đủ thịt, cá
Too little ¦ Còn thiếu
Not logged ¦ Chưa ghi
Eating before you swim ¦ Ăn trước khi bơi
effort after eating ¦ gắng sức khi đã ăn
effort on an empty stomach ¦ gắng sức khi bụng đói
Needs 3 rated swims of each kind. ¦ Cần mỗi loại 3 buổi có chấm mức gắng sức.
after eating ¦ khi đã ăn
on an empty stomach ¦ khi bụng đói
The meal after your swim ¦ Bữa sau khi bơi
had enough meat, fish, eggs or milk ¦ buổi có đủ thịt, cá, trứng hoặc sữa
Finish a swim and log that day to see this. ¦ Bơi xong một buổi và ghi bữa ăn hôm đó để xem mục này.
Before your swim: light and easy to digest. ¦ Trước khi bơi: ăn nhẹ, dễ tiêu.
After your swim: rice or noodles with meat or fish. ¦ Sau khi bơi: cơm hoặc bún kèm thịt, cá.
Something small is fine. ¦ Ăn một chút là được.
Rice or noodles with meat, fish or eggs. ¦ Cơm hoặc bún kèm thịt, cá hoặc trứng.
Good now ¦ Hợp lúc này
Other dishes ¦ Các món khác
Not in the list ¦ Món chưa có ở trên
Rice and meat ¦ Cơm và thịt
Mostly rice ¦ Nhiều cơm
Mostly meat ¦ Nhiều thịt
A light bite ¦ Ăn nhẹ
Under 5 hours ¦ Dưới 5 tiếng
5 to 6 hours ¦ 5 đến 6 tiếng
6 to 7 hours ¦ 6 đến 7 tiếng
7 to 8 hours ¦ 7 đến 8 tiếng
Over 8 hours ¦ Trên 8 tiếng
Fresh, ready to go fast ¦ Khỏe, sẵn sàng bơi nhanh
Heavy and tired ¦ Mệt, nặng người
Sick or feverish ¦ Đang ốm hoặc sốt
No pain ¦ Không đau
A little sore ¦ Hơi mỏi
Hurts when I swim ¦ Đau khi bơi
Hurts even at rest ¦ Đau cả khi nghỉ
Yes, all of it ¦ Rồi, bơi đủ cả buổi
Yes, about half ¦ Rồi, khoảng nửa buổi
Not yet ¦ Chưa bơi
No, I skipped it ¦ Tôi bỏ buổi này
Easy, could do it again ¦ Nhẹ, bơi thêm được
Moderate, a bit tired ¦ Vừa sức, hơi mệt
Hard, had to push ¦ Nặng, phải cố
All out, nothing left ¦ Hết sức
How long did you sleep? ¦ Bạn ngủ mấy tiếng?
How does your body feel? ¦ Cơ thể thấy thế nào?
How is your shoulder? ¦ Vai bạn thế nào?
Did you do the swim? ¦ Bạn đã bơi chưa?
How hard was it? ¦ Buổi bơi nặng cỡ nào?
What did you eat? ¦ Bạn đã ăn gì?
How are you today? ¦ Hôm nay bạn thế nào?
Choose the answers that fit. ¦ Chọn câu đúng với bạn.
The site works out the rest. ¦ Trang sẽ tự tính phần còn lại.
Readiness ¦ Mức sẵn sàng
Change answers ¦ Sửa câu trả lời
Answer three questions ¦ Trả lời ba câu
Open session ¦ Mở buổi tập
Tap to choose ¦ Chạm để chọn
# of 4 meals ¦ $1/4 bữa
Last 14 days ¦ 14 ngày qua
Numbers ¦ Chỉ số
Goals ¦ Mục tiêu
Skip ¦ Bỏ qua
See the result ¦ Xem kết quả
of 100 ¦ trên 100
Food yesterday ¦ Ăn hôm qua
Two answers make a result ¦ Trả lời ít nhất hai câu để có kết quả
Answer two of these: sleep, body, shoulder. ¦ Trả lời hai trong ba câu: giấc ngủ, cơ thể, vai.
Come back tomorrow and the line starts here. ¦ Ngày mai ghi tiếp, biểu đồ sẽ bắt đầu ở đây.
Rest until you feel well. ¦ Hãy nghỉ đến khi khỏe hẳn.
See a doctor if it does not pass. ¦ Nếu không đỡ, hãy đi khám.
The weights behind this number are this site's choice. ¦ Cách tính điểm này do trang tự đặt.
It is a guide, not a medical test. ¦ Điểm chỉ để tham khảo, không phải kết quả y tế.
vs 7 days ¦ so với 7 ngày
Effort times minutes ¦ Gắng sức nhân số phút
Energy eaten ¦ Năng lượng đã ăn
of what training needs ¦ so với mức cần để tập
Leave the paddles out ¦ Không dùng bàn quạt
Fine to train ¦ Tập được
days ¦ ngày
Go back ¦ Quay lại
hours ¦ giờ
Change ¦ Sửa
All pages ¦ Các trang
Four strokes ¦ Bốn kiểu bơi
Which event do you race? ¦ Bạn thi cự ly nào?
Your session, every day ¦ Mỗi ngày một buổi tập
Times, load, technique ¦ Thành tích, kỹ thuật
Hours and quality ¦ Số giờ, chất lượng
Tap what you ate ¦ Chạm món đã ăn
Pool, gear, races ¦ Vé bể, dụng cụ, thi
# training styles ¦ $1 phong cách
# articles ¦ $1 bài viết
day left ¦ ngày nữa thi
days left ¦ ngày nữa thi
to your goal ¦ nữa là đạt mục tiêu
# weeks, # km in all ¦ $1 tuần, tổng cộng $2 km
readiness ¦ sẵn sàng
Readiness today ¦ Mức sẵn sàng hôm nay
meals today ¦ bữa hôm nay
# m, # min ¦ $1 m, $2 phút
this month ¦ tháng này
seconds ¦ giây
Quick check ¦ Ghi nhanh
Week # of # ¦ Tuần $1/$2
Choose dishes ¦ Chọn món
Enter exact times ¦ Nhập giờ chính xác
~: ~ ¦ $1: $2
# h ¦ $1 giờ
Safety: ¦ An toàn:
never train breath-holding or swim underwater alone. Stop if you have chest pain, dizziness or sharp joint pain. ¦ không bao giờ tập nín thở hoặc lặn một mình. Dừng ngay nếu đau ngực, chóng mặt hoặc đau nhói ở khớp.
This site is an aid. It does not replace a coach or a doctor. ¦ Trang này chỉ là công cụ hỗ trợ, không thay được huấn luyện viên hay bác sĩ.
Undo ¦ Hoàn tác
freestyle ¦ tự do
backstroke ¦ ngửa
breaststroke ¦ ếch
butterfly ¦ bướm
General ¦ Chung
Base ¦ Nền tảng
Build ¦ Phát triển
Specific ¦ Chuyên biệt
Taper ¦ Giảm tải
# m ¦ $1 m
# km ¦ $1 km
# min ¦ $1 phút
# km / # ¦ $1 km / $2
# m @ ¦ $1 m $2
# drill(s) ¦ $1 bài
# week(s) ¦ $1 tuần
# day(s) ¦ $1 ngày
# exercise(s) ¦ $1 bài tập

Not saved. ¦ Chưa lưu được.
The browser is blocking storage or it is full. ¦ Trình duyệt chặn lưu trữ hoặc bộ nhớ đã đầy.
Keep a copy of your data ¦ Hãy giữ một bản sao dữ liệu
so you do not lose your log. ¦ để không mất nhật ký.
Last backup: # day(s) ago. ¦ Lần sao lưu gần nhất: $1 ngày trước.
Your log has never been backed up. ¦ Nhật ký chưa được sao lưu lần nào.
Back up in Profile ¦ Sao lưu trong Hồ sơ
Last backup: ~. ¦ Lần sao lưu gần nhất: $1.
No backup yet. ¦ Chưa có bản sao lưu.
Adult ¦ Người lớn
Masters ¦ Masters
Masters 60+ ¦ Masters 60+
(# and over). ~ Limits: # sessions a week, # minutes each. ¦ (từ $1 tuổi). $2 Giới hạn: $3 buổi mỗi tuần, mỗi buổi $4 phút.
(# to #). ~ Limits: # sessions a week, # minutes each. ¦ ($1 đến $2 tuổi). $3 Giới hạn: $4 buổi mỗi tuần, mỗi buổi $5 phút.
The full plan, based on your event, goal and progress. ¦ Giáo án đầy đủ, dựa trên cự ly, mục tiêu và tiến bộ của bạn.
Keeps intensity and strength, with longer rest between fast reps and at most three hard sessions a week. ¦ Giữ cường độ và sức mạnh, nghỉ lâu hơn giữa các lượt nhanh, tối đa ba buổi nặng mỗi tuần.
At most two hard sessions a week, more frequent easy weeks, added balance work and no jumps. ¦ Tối đa hai buổi nặng mỗi tuần, tuần nhẹ dày hơn, thêm bài thăng bằng và không tập nhảy.
Enter an age from 18 to 99. ¦ Nhập tuổi từ 18 đến 99.
Not set ¦ Chưa đặt
Goal, ~ ¦ Mục tiêu, $1
From #,<br>#% faster ¦ Từ $1,<br>nhanh hơn $2%
Now # ¦ Hiện tại $1
Add your time in Profile ¦ Thêm thành tích trong Hồ sơ
A few numbers missing ¦ Còn thiếu vài số liệu
Open profile ¦ Mở hồ sơ
Fill in your profile and your session shows up here. ¦ Điền hồ sơ xong, buổi tập của bạn sẽ hiện ở đây.
Your profile is incomplete. ¦ Hồ sơ chưa đủ.
Race day is far off, so the #-week plan starts on ~. ¦ Ngày thi còn xa, nên giáo án $1 tuần bắt đầu từ $2.
This cycle is done. Enter a new race day in Profile to build the next one. ¦ Chu kỳ này đã xong. Nhập ngày thi mới trong Hồ sơ để lập chu kỳ tiếp theo.
from ~ ¦ từ $1
CSS per 100 m ¦ CSS mỗi 100 m
estimated ¦ ước tính
style ¦ phong cách
Week # ¦ Tuần $1
Week #: ~ ¦ Tuần $1: $2
easy week ¦ tuần nhẹ
Why this plan is yours ¦ Vì sao giáo án này hợp với bạn
Add numbers for a more personal plan ¦ Thêm số liệu để giáo án sát với bạn hơn
No body or progress data yet ¦ Chưa có số đo cơ thể và thành tích cũ
Add body measurements and your 50 m time in <a href="#profile">Profile</a>, and past results in <a href="#progress">Progress</a>. ¦ Thêm số đo cơ thể và thành tích 50 m trong <a href="#profile">Hồ sơ</a>, thành tích cũ trong <a href="#progress">Tiến độ</a>.
first # m ¦ $1 m đầu
target per rep ¦ mục tiêu mỗi lượt
leave every # ¦ xuất phát mỗi $1
leave every # s ¦ xuất phát mỗi $1 s
total with rest # ¦ cả nghỉ là $1
total with rest # s ¦ cả nghỉ là $1 s
How to do it ¦ Cách tập
Right feel: ¦ Cảm giác đúng:
~ to ~. # km in # session(s), about # minutes in the water. ¦ $1 đến $2. $3 km trong $4 buổi, tổng khoảng $5 phút bơi.
Dryland ¦ Tập trên cạn
Rest ¦ Nghỉ
Rest day ¦ Ngày nghỉ
Done ¦ Đã xong
plus dryland ¦ thêm tập trên cạn
Race day: ~ ¦ Ngày thi: $1
per 50 m after the start ¦ mỗi 50 m sau đoạn xuất phát
meters ¦ mét
minutes ¦ phút
Intensity of each set in session order ¦ Cường độ từng bài theo thứ tự buổi tập
Sleep well, walk or stretch lightly. You get stronger while you recover. ¦ Ngủ đủ, đi bộ hoặc giãn cơ nhẹ. Cơ thể khỏe lên trong lúc hồi phục.
Before the race ¦ Trước giờ thi
Go all out from the signal and hit the wall with your arm extended. ¦ Có hiệu lệnh là bơi hết sức, chạm thành khi tay duỗi thẳng.
Warm up for 600 to 1,000 m: easy swimming, a few familiar drills, 4 × 25 m building, 2 starts. ¦ Khởi động 600 đến 1.000 m: bơi nhẹ, vài bài bổ trợ quen, 4 × 25 m tăng tốc dần, 2 lần xuất phát.
Stay warm until your race. ¦ Giữ ấm người đến lúc thi.
No new gear or food today. ¦ Hôm nay không dùng đồ mới, không ăn món lạ.
50 m pool: use the 25 m mark on the lane rope, or ask someone at mid-pool to time you. ¦ Bể 50 m: nhìn mốc 25 m trên dây phao, hoặc nhờ người đứng giữa bể bấm giờ.
Adapted from ~ ¦ Phỏng theo $1
Bob Bowman ¦ Bob Bowman
Jon Urbanchek ¦ Jon Urbanchek
Dave Salo ¦ Dave Salo
Mel Marshall ¦ Mel Marshall
Brett Hawke ¦ Brett Hawke
Tim Lane and Cam McEvoy ¦ Tim Lane và Cam McEvoy
Session log ¦ Nhật ký buổi tập
Session done ¦ Đã tập xong
Perceived effort (RPE) ¦ Mức gắng sức (RPE)
Not rated ¦ Chưa chấm
# very easy ¦ $1 rất nhẹ
# moderate ¦ $1 vừa
# hard ¦ $1 nặng
# all out ¦ $1 hết sức
Sleep (h) ¦ Ngủ (giờ)
Shoulder pain /10 ¦ Đau vai /10
Water (°C) ¦ Nước (°C)
Shoulder pain of 4 or more: stop using paddles and resistance, and tick shoulder pain in <a href="#profile">Profile</a> so the plan lowers the load. If it lasts, see a doctor. ¦ Đau vai từ mức 4: ngừng dùng bàn quạt tay và bài kháng lực, đánh dấu đau vai trong <a href="#profile">Hồ sơ</a> để giáo án giảm tải. Nếu kéo dài, hãy đi khám.
Results and notes ¦ Kết quả và ghi chú
Example: 14/16 reps on target, SWOLF 38 ¦ Ví dụ: 14/16 lượt đạt mục tiêu, SWOLF 38
With RPE on two or more sessions, next week adjusts its volume. Completed sessions stay fixed when you change your profile. ¦ Chấm RPE từ hai buổi trở lên, khối lượng tuần sau sẽ tự điều chỉnh. Buổi đã xong giữ nguyên khi bạn đổi hồ sơ.
Copy session ¦ Chép buổi tập
Dryland, same day ¦ Tập trên cạn cùng ngày
Do it after swimming or at least 6 hours apart. ¦ Tập sau khi bơi, hoặc cách ít nhất 6 giờ.
Warm up for 5 to 8 minutes and rest 1 to 2 minutes between sets. ¦ Khởi động 5 đến 8 phút, nghỉ 1 đến 2 phút giữa các hiệp.
Warm up for 5 to 8 minutes and rest 2 to 3 minutes between heavy sets. ¦ Khởi động 5 đến 8 phút, nghỉ 2 đến 3 phút giữa các hiệp nặng.
Dryland done ¦ Đã tập trên cạn
Next session ¦ Buổi tiếp theo
View session ¦ Xem buổi tập
Copied. ¦ Đã chép.
The browser blocked copying. ¦ Trình duyệt không cho chép.
Standard plan ¦ Giáo án chuẩn
~ (not suitable) ¦ $1 (không phù hợp)
Suits: ~ ¦ Hợp với: $1
In use, tap to remove ¦ Đang dùng, chạm để bỏ
Use this style ¦ Dùng phong cách này
Needs racing experience ¦ Cần có kinh nghiệm thi đấu
Not suitable for # m ¦ Không hợp với cự ly $1 m
Methods and sources ¦ Phương pháp và nguồn
Original set: ¦ Bài gốc:
In your plan: ¦ Trong giáo án của bạn:
Note: ¦ Lưu ý:
Source: ¦ Nguồn:
Use min:sec, for example 1:08.5 ¦ Nhập phút:giây, ví dụ 1:08.5
Your goal is slower than your current time ¦ Mục tiêu đang chậm hơn thành tích hiện tại
Must be more than twice the 200 m time ¦ Phải lớn hơn hai lần thời gian 200 m
CSS needs the # m time too ¦ Tính CSS cần cả thời gian $1 m
Enter an age from 18 to 99 ¦ Nhập tuổi từ 18 đến 99
Enter your race day ¦ Nhập ngày thi
Race day must be after the start date ¦ Ngày thi phải sau ngày bắt đầu
Enter km, or 0 if you are just coming back ¦ Nhập số km, hoặc 0 nếu bạn mới tập lại
Choose your level ¦ Chọn trình độ
#-week plan, counted back from race day. ¦ Giáo án $1 tuần, tính ngược từ ngày thi.
Strokes per 25 m ¦ Số quạt tay mỗi 25 m
Stroke cycles per 25 m ¦ Số chu kỳ tay mỗi 25 m
Count the first 25 m after the push ¦ Đếm trong 25 m đầu sau khi đạp thành
At race pace, from a push ¦ Ở tốc độ thi đấu, đạp thành xuất phát
about # minutes ¦ khoảng $1 phút
At race pace, from a push, counting both arms ¦ Ở tốc độ thi đấu, đạp thành xuất phát, tính cả hai tay
counting both arms ¦ tính cả hai tay
Missing: ¦ Còn thiếu:
CSS # per 100 m freestyle, estimated from your race time. ¦ CSS $1 mỗi 100 m tự do, ước tính từ thành tích thi đấu.
Test 200 and 400 m in week one to get the real number. ¦ Hãy đo 200 và 400 m trong tuần đầu để có số thật.
CSS # per 100 m freestyle, from your 200 and 400 m test. ¦ CSS $1 mỗi 100 m tự do, từ bài đo 200 và 400 m của bạn.
under # ¦ dưới $1
under # s ¦ dưới $1 s
# to # ¦ $1 đến $2
# s to # ¦ $1 s đến $2
# s to # s ¦ $1 s đến $2 s
Race ¦ Thi
# m race pace ¦ Tốc độ thi đấu $1 m
@, from your goal, without the start advantage ¦ $1, tính từ mục tiêu, đã trừ lợi thế xuất phát
Recovery ¦ Hồi phục
Aerobic base ¦ Nền sức bền
Threshold (CSS) ¦ Ngưỡng (CSS)
Above threshold ¦ Trên ngưỡng
Race pace and max ¦ Tốc độ thi đấu và tối đa
Warm-up, cool-down, drills ¦ Khởi động, thả lỏng, bài bổ trợ
Long swims, you can speak in short sentences at rest ¦ Bơi dài, lúc nghỉ vẫn nói được câu ngắn
Sets of 100 to 400 m, short rest ¦ Các lượt 100 đến 400 m, nghỉ ngắn
Hard 50s to 100s ¦ Các lượt 50 đến 100 m bơi mạnh
15 to 50 m, full rest ¦ 15 đến 50 m, nghỉ đủ
swims done ¦ buổi bơi đã xong
swum ¦ đã bơi
dryland sessions ¦ buổi tập trên cạn
average RPE ¦ RPE trung bình
average hours of sleep ¦ giờ ngủ trung bình
~: swim ¦ $1: buổi bơi
sleep # h ¦ ngủ $1 giờ
shoulder pain ~ ¦ đau vai $1
water # °C ¦ nước $1 °C
Nothing yet. Mark a session done in Today and it shows up here. ¦ Chưa có gì. Đánh dấu một buổi đã xong ở mục Hôm nay, buổi đó sẽ hiện ở đây.
Enter both results. ¦ Nhập cả hai kết quả.
Saved. ¦ Đã lưu.
CSS #/100 m. ¦ CSS $1/100 m.
CSS #/100 m, # s faster. ¦ CSS $1/100 m, nhanh hơn $2 s.
CSS #/100 m, # s slower. ¦ CSS $1/100 m, chậm hơn $2 s.
Delete ¦ Xóa
Delete result # ¦ Xóa thành tích $1
No results for this event yet. ¦ Chưa có thành tích ở cự ly này.
Current trend: about #% faster per month. ¦ Đà hiện tại: mỗi tháng nhanh hơn khoảng $1%.
You are not getting faster at the moment. ¦ Hiện tại bạn chưa bơi nhanh lên.
Race day projection: about #, reduced because progress usually slows. ¦ Dự báo ngày thi: khoảng $1, đã tính dè dặt vì tiến bộ thường chậm dần.
It is not a promise. ¦ Con số này không phải lời hứa.
Needs at least 3 results over 8 weeks to work out a trend. ¦ Cần ít nhất 3 thành tích trải trên 8 tuần để thấy được đà tiến bộ.
Goal # ¦ Mục tiêu $1
Race ~ ¦ Thi $1
Choose the day you swam, not a future date. ¦ Chọn ngày bạn đã bơi, không chọn ngày trong tương lai.
Enter a valid time, for example 1:07.9. ¦ Nhập thời gian hợp lệ, ví dụ 1:07.9.
New personal best, and the plan is updated. ¦ Kỷ lục cá nhân mới, giáo án đã cập nhật.
Result deleted. ¦ Đã xóa thành tích.
Fixes: ~ ¦ Sửa lỗi: $1
A common coaching drill, with no specific source. ¦ Bài bổ trợ phổ biến trong huấn luyện, không có nguồn cụ thể.
All articles ¦ Tất cả bài viết
In your plan ¦ Trong giáo án của bạn
What is still uncertain ¦ Điều còn chưa chắc
Sources ¦ Nguồn
Previous ¦ Bài trước
Next ¦ Bài sau
# weeks to race day ¦ $1 tuần đến ngày thi
Build up, then ease off ¦ Tăng dần, rồi giảm tải
12-week example ¦ Ví dụ 12 tuần
# m, about # minutes ¦ $1 m, khoảng $2 phút
Race: ~ ¦ Thi: $1
Rest today. ¦ Hôm nay nghỉ.
Next: ~ ¦ Buổi tới: $1
First session: ~ ¦ Buổi đầu tiên: $1
Today, done ¦ Hôm nay, đã xong
Cycle done ¦ Đã xong chu kỳ
Enter a new race day ¦ Nhập ngày thi mới
Build your plan ¦ Lập giáo án
This cycle is done ¦ Chu kỳ này đã xong
The plan starts with your numbers ¦ Giáo án bắt đầu từ số liệu của bạn
Review your results in Progress, take a few days off, then enter a new race day. ¦ Xem lại kết quả ở mục Tiến độ, nghỉ vài ngày, rồi nhập ngày thi mới.
Enter your age, current time, goal, race day and weekly km. Your daily sessions show up here. ¦ Nhập tuổi, thành tích hiện tại, mục tiêu, ngày thi và số km mỗi tuần. Buổi tập từng ngày sẽ hiện ở đây.
Open the session ¦ Mở buổi tập
Open this session ¦ Mở buổi này
View race day ¦ Xem ngày thi
# day(s) to go ¦ Còn $1 ngày
Today is race day ¦ Hôm nay thi
When is your race? ¦ Bạn thi ngày nào?
See the full plan ¦ Xem toàn bộ giáo án
Calendar file created. ¦ Đã tạo tệp lịch.
File exported. ¦ Đã xuất tệp.
Copied. Paste it into Notes or send it to yourself. ¦ Đã chép. Dán vào Ghi chú hoặc gửi cho chính bạn.
The browser blocked automatic copying. ¦ Trình duyệt không cho chép tự động.
Select all the text in the box above and copy it. ¦ Hãy chọn hết chữ trong ô phía trên rồi chép.
This is not a backup from this site. ¦ Đây không phải bản sao lưu của trang này.
Imported. Sessions done: #. ¦ Đã nhập. Số buổi đã xong: $1.
Previous data replaced. ¦ Đã thay dữ liệu cũ.
Previous data restored. ¦ Đã khôi phục dữ liệu cũ.
every # ¦ xuất phát mỗi $1
target # ¦ mục tiêu $1
target first # m # ¦ mục tiêu $1 m đầu $2

Choose your level. ¦ Chọn trình độ.
Enter your current time, for example 1:08.5. ¦ Nhập thành tích hiện tại, ví dụ 1:08.5.
Enter your goal time, for example 1:05. ¦ Nhập thành tích mục tiêu, ví dụ 1:05.
Your current time is faster than the world record. ¦ Thành tích hiện tại đang nhanh hơn kỷ lục thế giới.
Your goal is faster than the world record. ¦ Mục tiêu đang nhanh hơn kỷ lục thế giới.
Check the number. ¦ Hãy kiểm tra lại.
Your goal is slower than your current time. ¦ Mục tiêu đang chậm hơn thành tích hiện tại.
The CSS test needs both times, 200 m and 400 m freestyle. ¦ Tính CSS cần cả hai thời gian, 200 m và 400 m tự do.
If you have not tested, leave both empty. ¦ Nếu chưa đo thì để trống cả hai.
The 400 m time must be more than twice the 200 m time. ¦ Thời gian 400 m phải lớn hơn hai lần 200 m.
The 200 m may not have been all out. ¦ Có thể lượt 200 m bạn chưa bơi hết sức.
The calculated CSS pace looks wrong (#/100 m). ¦ CSS tính ra có vẻ sai ($1/100 m).
The calculated CSS pace looks wrong (# s/100 m). ¦ CSS tính ra có vẻ sai ($1 s/100 m).
Check your times. ¦ Hãy kiểm tra lại thời gian.
Enter your race day. ¦ Nhập ngày thi.
Enter your start date. ¦ Nhập ngày bắt đầu.
Race day must be after the start date. ¦ Ngày thi phải sau ngày bắt đầu.
Enter how many km you swim a week, or 0 if you are just coming back. ¦ Nhập số km bạn bơi mỗi tuần, hoặc 0 nếu mới tập lại.
Choose at least one swim day. ¦ Chọn ít nhất một ngày bơi.
Hold ¦ Giữ vững
Ambitious ¦ Tham vọng
Realistic ¦ Vừa sức
Hard in one cycle ¦ Khó đạt trong một chu kỳ
~. ¦ $1.
Your goal equals your current time. ¦ Mục tiêu bằng thành tích hiện tại.
You need to go #% faster. ¦ Bạn cần bơi nhanh hơn $1%.
You need to go #% faster in # week(s). ¦ Bạn cần bơi nhanh hơn $1% trong $2 tuần.
Set a stepping stone at about #. ¦ Nên đặt một mốc trung gian khoảng $1.
A more realistic mark for this cycle is #. ¦ Mốc vừa sức hơn cho chu kỳ này là $1.
Last week was too hard (average RPE #), so volume drops 12% this week. ¦ Tuần trước quá nặng (RPE trung bình $1), nên tuần này giảm 12% khối lượng.
Last week was easy and complete, so volume rises 5% this week. ¦ Tuần trước nhẹ và bạn tập đủ buổi, nên tuần này tăng 5% khối lượng.
Sessions are already shortened, but # session(s) is still more than you swim now. ¦ Các buổi đã được rút ngắn, nhưng $1 buổi vẫn nhiều hơn mức bạn đang bơi.
If it feels heavy, drop a session. ¦ Nếu thấy nặng, hãy bớt một buổi.
Volume is held here so it does not rise too fast from the # km you swim each week now. ¦ Khối lượng được giữ ở mức này để không tăng quá nhanh so với $1 km bạn đang bơi mỗi tuần.

~, # to # ¦ $1, $2 đến $3 tuổi
Less volume than you swim now ¦ Khối lượng ít hơn mức bạn đang bơi
Building up from where you are ¦ Tăng dần từ mức hiện tại
Long stroke, maybe too much glide ¦ Bước bơi dài, có thể lướt quá nhiều
Bodyweight pull-ups ¦ Kéo xà bằng trọng lượng cơ thể
Improving fast ¦ Đang tiến bộ nhanh
Steady progress ¦ Tiến bộ đều
Plateau ¦ Chững lại
Times are getting slower ¦ Thành tích đang chậm đi
No clear trend yet ¦ Chưa rõ đà tiến bộ
Not enough progress data ¦ Chưa đủ dữ liệu tiến bộ
Goal is ahead of your trend ¦ Mục tiêu cao hơn đà tiến bộ
Endurance type ¦ Thiên về sức bền
Speed type ¦ Thiên về tốc độ
Balanced speed and endurance ¦ Tốc độ và sức bền đều nhau
Speed or endurance ¦ Tốc độ hay sức bền
Stroke still short ¦ Bước bơi còn ngắn
Stroke length fits your body ¦ Độ dài bước bơi hợp với vóc dáng
Your stroke count range ¦ Khoảng số quạt tay của bạn
Build basic pulling strength ¦ Xây sức kéo cơ bản
Strong enough to add weight ¦ Đủ khỏe để đeo thêm tạ
Kept under the limit for your age ¦ Giữ dưới giới hạn theo tuổi
You are #. ¦ Bạn $1 tuổi.
You swim about # km a week. ¦ Bạn đang bơi khoảng $1 km mỗi tuần.
With an arm span of # cm, the reference range is # to # strokes per 25 m. ¦ Với sải tay $1 cm, khoảng tham khảo là $2 đến $3 quạt tay mỗi 25 m.
With a height of # cm, the reference range is # to # strokes per 25 m. ¦ Với chiều cao $1 cm, khoảng tham khảo là $2 đến $3 quạt tay mỗi 25 m.
With an arm span of # cm, the reference range is # to # cycles per 25 m. ¦ Với sải tay $1 cm, khoảng tham khảo là $2 đến $3 chu kỳ tay mỗi 25 m.
With a height of # cm, the reference range is # to # cycles per 25 m. ¦ Với chiều cao $1 cm, khoảng tham khảo là $2 đến $3 chu kỳ tay mỗi 25 m.
You take #. ¦ Bạn đang quạt $1.
Your pull-up max: #. ¦ Kéo xà tối đa: $1 lần.
#% faster in # weeks. ¦ Nhanh hơn $1% trong $2 tuần.
#% slower in # weeks. ¦ Chậm hơn $1% trong $2 tuần.
Only #% change in # weeks. ¦ Chỉ thay đổi $1% trong $2 tuần.
#% change in # weeks, within normal variation. ¦ Thay đổi $1% trong $2 tuần, nằm trong dao động bình thường.
Results so far: #. ¦ Số thành tích đã có: $1.
Results so far: #, over # week(s). ¦ Số thành tích đã có: $1, trong $2 tuần.
Your trend suggests about # on race day; your goal is #. ¦ Theo đà này, ngày thi bạn bơi khoảng $1; mục tiêu là $2.
You hold speed well. ¦ Bạn giữ tốc độ tốt.
What is missing is raw 50 m speed. ¦ Bạn còn thiếu tốc độ thuần ở 50 m.
Your 50 m suggests a # m of about #, faster than your current time. ¦ Theo thành tích 50 m, bạn có thể bơi $1 m khoảng $2, nhanh hơn hiện tại.
At # kg with # pull-ups, your estimated max pull is about # kg including bodyweight. ¦ Nặng $1 kg và kéo xà $2 lần, sức kéo tối đa ước tính khoảng $3 kg, gồm cả trọng lượng cơ thể.
The ratio between your 50 m and # m is close to the reference. ¦ Tỷ lệ giữa 50 m và $1 m của bạn gần mức tham khảo.
Your 50 m time does not fit your time for # m. ¦ Thành tích 50 m không khớp với thành tích $1 m.
You chose more than this site allows for your group. ¦ Bạn chọn nhiều hơn mức trang cho phép ở nhóm tuổi này.
The days and minutes you chose only allow about # km. ¦ Số ngày và số phút bạn chọn chỉ đủ cho khoảng $1 km.
To keep your current volume, add days or minutes. ¦ Muốn giữ khối lượng hiện tại, hãy thêm ngày hoặc thêm phút.
Technique sets switch to raising stroke rate without losing much length. ¦ Bài kỹ thuật chuyển sang tăng tần số quạt tay mà bước bơi không ngắn đi nhiều.
Each set is about 60% of your max reps and goes up when you retest. ¦ Mỗi hiệp khoảng 60% số lần tối đa, tăng lên khi bạn thử lại.
Your current training works, so volume holds and does not rise automatically. ¦ Cách tập hiện tại đang hiệu quả, nên khối lượng được giữ nguyên, không tự tăng.
Load rises at the standard rate. ¦ Tải tăng theo mức chuẩn.
A new stimulus: 25% more race pace reps and 8% less total volume. ¦ Đổi cách tập: thêm 25% số lượt ở tốc độ thi đấu, bớt 8% tổng khối lượng.
Volume drops 15%, with an easy week every three weeks. ¦ Khối lượng giảm 15%, cứ ba tuần có một tuần nhẹ.
Check your sleep and food. ¦ Hãy xem lại giấc ngủ và ăn uống.
If it lasts or you feel worn out, see a doctor. ¦ Nếu kéo dài hoặc thấy kiệt sức, hãy đi khám.
Keeps the standard plan. ¦ Giữ giáo án chuẩn.
Keep logging results. ¦ Hãy tiếp tục ghi thành tích.
Needs at least 3 results in the same event, spread over 8 weeks. ¦ Cần ít nhất 3 thành tích ở cùng cự ly, trải trên 8 tuần.
Training pace at the end of the cycle is set to #, so race pace sets stay doable. ¦ Tốc độ tập cuối chu kỳ đặt ở $1, để bài tốc độ thi đấu vẫn làm được.
The plan keeps the focus you chose. ¦ Giáo án giữ trọng tâm bạn đã chọn.
Adds drills for a longer stroke. ¦ Thêm bài bổ trợ để bước bơi dài hơn.
Technique sets work on lowering your stroke count. ¦ Bài kỹ thuật tập trung giảm số quạt tay.
Pulling work uses a band or slow lowering instead of heavy weight. ¦ Bài kéo dùng dây hỗ trợ hoặc hạ người chậm thay cho tạ nặng.
Count your strokes over 25 m at race pace and add it to your profile so the plan can pick drills. ¦ Đếm số quạt tay trong 25 m ở tốc độ thi đấu rồi nhập vào hồ sơ, giáo án sẽ chọn bài bổ trợ phù hợp.
Volume grows at most 10% a week, so the first # weeks are shorter than the minutes you chose. ¦ Khối lượng tăng tối đa 10% mỗi tuần, nên $1 tuần đầu ngắn hơn số phút bạn chọn.
Volume grows at most 10% a week, so week one is shorter than the minutes you chose. ¦ Khối lượng tăng tối đa 10% mỗi tuần, nên tuần đầu ngắn hơn số phút bạn chọn.
It is still a lot of sessions. ¦ Số buổi vẫn nhiều.
One swim day fewer would fit better. ¦ Bớt một ngày bơi sẽ hợp hơn.
Hold your stroke count and raise speed gradually. ¦ Giữ số quạt tay và tăng tốc độ dần.
Weighted pull-ups with about # kg in the build phase and # kg in the specific phase. ¦ Kéo xà đeo thêm khoảng $1 kg ở giai đoạn phát triển và $2 kg ở giai đoạn chuyên biệt.
In the base and build phases, every other week gets an extra max speed session. ¦ Ở giai đoạn nền tảng và phát triển, cứ hai tuần thêm một buổi tốc độ tối đa.
In the base and build phases, every other week gets an extra threshold session to help you hold speed longer. ¦ Ở giai đoạn nền tảng và phát triển, cứ hai tuần thêm một buổi ngưỡng để bạn giữ tốc độ lâu hơn.
A threshold session can be added once you swim at least 3 times a week. ¦ Khi bơi từ 3 buổi mỗi tuần, bạn có thể thêm một buổi ngưỡng.
Your week already has a threshold session, so the plan keeps both that and the max speed session. ¦ Tuần của bạn đã có một buổi ngưỡng, nên giáo án giữ cả buổi đó và buổi tốc độ tối đa.
Keeps the standard session mix. ¦ Giữ tỷ lệ các loại buổi như chuẩn.
This number is not used yet. ¦ Số này chưa được dùng.
Check the time. ¦ Hãy kiểm tra lại thời gian.
The plan stops at ~. ¦ Giáo án dừng ở mức $1.
# swims a week ¦ $1 buổi bơi mỗi tuần
# minutes a session ¦ $1 phút mỗi buổi
# dryland sessions a week ¦ $1 buổi tập trên cạn mỗi tuần

Threshold ¦ Ngưỡng
Race pace ¦ Tốc độ thi đấu
Time trial ¦ Đo CSS
Race primer ¦ Bơi ngắn trước ngày thi
Aerobic endurance ¦ Sức bền
Warm-up ¦ Khởi động
Cool-down ¦ Thả lỏng
Preparation ¦ Chuẩn bị
CSS test ¦ Bài đo CSS
Primer ¦ Bơi ngắn trước ngày thi
Kick ¦ Bài chân
Pull ¦ Bài tay
Aerobic swim ¦ Bơi bền
Starts, turns, underwaters ¦ Xuất phát, quay vòng, uốn sóng dưới nước
Technique: ~ ¦ Kỹ thuật: $1
Main set: ~ ¦ Bài chính: $1
stroke rate ¦ tần số quạt tay
stroke efficiency ¦ hiệu quả quạt tay
max speed ¦ tốc độ tối đa
CSS threshold ¦ ngưỡng CSS
aerobic endurance ¦ sức bền
race pace for # m ¦ tốc độ thi đấu $1 m
50 m race pace ¦ tốc độ thi đấu 50 m
broken race swims ¦ cự ly thi chia đoạn
red, holding threshold ¦ màu đỏ, giữ ngưỡng
red, blue, purple rainbow ¦ trộn ba mức: đỏ, xanh, tím
fatigue first, then hold race pace ¦ bơi cho mỏi trước, rồi giữ tốc độ thi đấu
descending threshold ¦ ngưỡng, nhanh dần
25 m sprints, near-full recovery ¦ bơi nước rút 25 m, nghỉ gần đủ sức rồi mới bơi tiếp
lactate tolerance, 100 fast, 100 easy ¦ sức chịu lactate, 100 nhanh, 100 nhẹ
many short reps instead of long swims ¦ nhiều lượt ngắn thay cho bơi dài
speed endurance rounds ¦ các vòng bơi nhanh để tăng sức bền tốc độ
threshold and VO2 max blocks ¦ các khối ngưỡng và VO2 max
quality sprints, low volume ¦ bơi nước rút ít mà chất lượng

Relaxed freestyle, steady breathing ¦ Tự do thả lỏng, thở đều
Odds freestyle, evens @ ¦ Lượt lẻ tự do, lượt chẵn $1
~, build speed within each rep ¦ $1, tăng tốc dần trong mỗi lượt
25 m ~, 25 m @ keeping the feel ¦ 25 m $1, rồi 25 m $2, giữ nguyên cảm giác nước
~, 25 m strong, 25 m easy ¦ $1, 25 m mạnh, 25 m nhẹ
Breaststroke kick ¦ Đạp chân ếch
Dolphin kick ¦ Uốn sóng bướm
Backstroke kick ¦ Đập chân ngửa
Freestyle kick ¦ Đập chân tự do
Red: freestyle at CSS ¦ Đỏ: tự do ở tốc độ CSS
Blue: above threshold ¦ Xanh: trên ngưỡng
Purple: race pace ¦ Tím: tốc độ thi đấu
Easy swim, any stroke ¦ Bơi nhẹ, kiểu nào cũng được
@, in groups of 4: raise your stroke rate a little each rep ¦ $1, mỗi nhóm 4 lượt: tăng dần tần số quạt tay qua từng lượt
@ at race pace ¦ $1 ở tốc độ thi đấu
@ at race pace for # m ¦ $1 ở tốc độ thi đấu của $2 m
@ at race pace, long rest ¦ $1 ở tốc độ thi đấu, nghỉ dài
@ at # m pace ¦ $1 ở tốc độ của cự ly $2 m
Freestyle, easy and long ¦ Tự do, nhẹ và quạt tay dài
Freestyle, 25 m fast, 25 m easy ¦ Tự do, 25 m nhanh, 25 m nhẹ
Freestyle all out, push start ¦ Tự do hết sức, đạp thành xuất phát
Freestyle all out ¦ Tự do hết sức
Freestyle, fast and even, about 90% effort ¦ Tự do, nhanh và đều, khoảng 90% sức
Very easy, then rest until fully recovered ¦ Bơi thật nhẹ, rồi nghỉ đến khi hồi phục hẳn
Freestyle, keep high elbows ¦ Tự do, giữ khuỷu tay cao
Freestyle with pull buoy, keep high elbows ¦ Tự do kẹp phao, giữ khuỷu tay cao
Freestyle, small paddles on even reps ¦ Tự do, lượt chẵn mang bàn quạt tay nhỏ
Freestyle with pull buoy, small paddles on even reps ¦ Tự do kẹp phao, lượt chẵn mang thêm bàn quạt tay nhỏ
@, broken # m ¦ $1, chia đoạn cự ly $2 m
Very easy swim between rounds ¦ Bơi thật nhẹ giữa các vòng
Very easy swim ¦ Bơi thật nhẹ
Recovery, very easy ¦ Hồi phục, thật nhẹ
Freestyle, even pace on every rep ¦ Tự do, mọi lượt đều nhau
@, same stroke count every length ¦ $1, số quạt tay bằng nhau ở mọi chiều bể
@, one stroke fewer every two reps ¦ $1, cứ hai lượt bớt một quạt tay
@, hold your stroke count and descend in groups of 4 ¦ $1, giữ số quạt tay, mỗi nhóm 4 lượt bơi nhanh dần
Freestyle, descend reps 1 to 3, then hold ¦ Tự do, lượt 1 đến 3 nhanh dần, rồi giữ
Start and breakout, crisp ¦ Xuất phát và trồi lên, dứt khoát
Push and breakout, crisp ¦ Đạp thành và trồi lên, dứt khoát
Start, breakout and sprint ¦ Xuất phát, trồi lên và bơi nước rút
@ from a start or push, max effort ¦ $1, xuất phát từ bục hoặc đạp thành, hết sức
@ from a push, fast, about 90% effort ¦ $1, đạp thành xuất phát, nhanh, khoảng 90% sức
@ fast, about 90% effort ¦ $1 nhanh, khoảng 90% sức
@ max effort ¦ $1 hết sức
~, fins on half the reps ¦ $1, nửa số lượt mang chân vịt
@ resisted (parachute), max effort ¦ $1 kéo dù cản nước, hết sức
@ resisted (band), max effort ¦ $1 với dây kháng lực, hết sức
@ resisted, about 85% effort ¦ $1 có kháng lực, khoảng 85% sức
@ fast, very short rest ¦ $1 nhanh, nghỉ rất ngắn
@ fast, from the block if allowed ¦ $1 nhanh, xuất phát từ bục nếu được phép
@ sprint ¦ $1 nước rút
@, building from 70% to max ¦ $1, tăng dần từ 70% đến hết sức
@ from a float, explosive ¦ $1 từ tư thế nổi, nước rút
First # m: ~; last 25 m very easy to the wall ¦ $1 m đầu: $2; 25 m cuối bơi thật nhẹ vào thành
~ at the start of each rep, the rest easy ¦ $1 ở đầu mỗi lượt, phần còn lại bơi nhẹ
~ at the start of each 25 m, the rest easy ¦ $1 ở đầu mỗi 25 m, phần còn lại bơi nhẹ
~ at the 50 m wall, the rest easy ¦ $1 ở thành 50 m, phần còn lại bơi nhẹ
~, fast only around the wall ¦ $1, chỉ nhanh ở đoạn quanh thành
~: # s on, # s off ¦ $1: tập $2 s, nghỉ $3 s
Freestyle, with 25 m of each 100 m @ ¦ Tự do, mỗi 100 m có 25 m $1
Freestyle, breathing to both sides ¦ Tự do, thở cả hai bên
Freestyle, long stroke, tidy rhythm ¦ Tự do, quạt tay dài, nhịp gọn
100 m @ at the fastest pace you can hold, then 100 m very easy ¦ 100 m $1 nhanh nhất mà bạn giữ được, rồi 100 m thật nhẹ
Fast kick ¦ Đập chân nhanh
Freestyle at threshold ¦ Tự do ở ngưỡng
Freestyle near VO2 max ¦ Tự do gần VO2 max
Catch early and cut the dead glide. ¦ Ôm nước sớm, bớt đoạn lướt mất đà.
Add no more than 1 or 2 strokes per 25 m. ¦ Chỉ thêm tối đa 1 đến 2 quạt tay mỗi 25 m.
Your range: # to # strokes per 25 m. ¦ Khoảng của bạn: $1 đến $2 quạt tay mỗi 25 m.
Your range: # to # cycles per 25 m. ¦ Khoảng của bạn: $1 đến $2 chu kỳ tay mỗi 25 m.
Your range: # to # strokes per 25 m, counted from the push to the mid-pool mark. ¦ Khoảng của bạn: $1 đến $2 quạt tay mỗi 25 m, đếm từ lúc đạp thành đến mốc giữa bể.
Your range: # to # cycles per 25 m, counted from the push to the mid-pool mark. ¦ Khoảng của bạn: $1 đến $2 chu kỳ tay mỗi 25 m, đếm từ lúc đạp thành đến mốc giữa bể.
Miss the target once: skip the next rep to rest, then continue. ¦ Không đạt mục tiêu một lần: bỏ lượt kế để nghỉ, rồi tập tiếp.
Third miss: stop the set. ¦ Lần thứ ba không đạt: dừng bài.
Write down the time. ¦ Ghi lại thời gian.
Pace it evenly and do not go out too fast in the first 100 m. ¦ Chia sức đều, đừng bơi quá nhanh ở 100 m đầu.
Enter both results in Progress to update all your paces. ¦ Nhập cả hai kết quả vào mục Tiến độ để cập nhật mọi tốc độ tập.
Add up the two parts and compare with the target #. ¦ Cộng thời gian hai đoạn rồi so với mục tiêu $1.
Add up the four parts and compare with the target #. ¦ Cộng thời gian bốn đoạn rồi so với mục tiêu $1.
The last rep should be no more than 2 s per 100 m slower than the first. ¦ Lượt cuối không chậm hơn lượt đầu quá 2 s mỗi 100 m.
Only the 15 m counts. ¦ Chỉ tính 15 m đó.
Swim back easy to the start. ¦ Bơi nhẹ về chỗ xuất phát.
Time every rep. ¦ Bấm giờ từng lượt.
Stop when you are 5% slower than your best. ¦ Dừng khi chậm hơn lượt tốt nhất 5%.
Keep your stroke length when tired. ¦ Giữ độ dài bước bơi khi đã mệt.
Go easier than feels like training. ¦ Bơi thật nhẹ, nhẹ đến mức tưởng như không tập.
Second half equal to or faster than the first. ¦ Nửa sau bằng hoặc nhanh hơn nửa đầu.
Stop the set if you miss the target by 0.5 s twice in a row. ¦ Dừng bài nếu hai lượt liền chậm hơn mục tiêu 0,5 s.
Rep 1 about 6 s slower than target, rep 3 on target, then hold. ¦ Lượt 1 chậm hơn mục tiêu khoảng 6 s, lượt 3 đúng mục tiêu, rồi giữ.
Log seconds plus strokes (SWOLF). ¦ Ghi tổng số giây và số quạt tay (SWOLF).
The goal is to lower that total. ¦ Mục tiêu là giảm tổng này.
Time the fast 100s. ¦ Bấm giờ các lượt 100 nhanh.
Stop when you fade by more than 3%. ¦ Dừng khi chậm đi quá 3%.
If the second rep is slower, end the session. ¦ Nếu lượt thứ hai chậm hơn, kết thúc buổi tập.
Keep your technique. ¦ Giữ đúng kỹ thuật.
If your stroke breaks down, reduce the resistance. ¦ Nếu không giữ được kỹ thuật, hãy giảm lực cản.

~ per side ¦ $1 mỗi bên
Band external rotation ¦ Xoay ngoài vai với dây
Light, elbow at your side ¦ Nhẹ, khuỷu tay ép sát hông
Light, pain free ¦ Nhẹ, không gây đau
Prone Y-T-W raises ¦ Nằm sấp nâng tay chữ Y, T, W
Shoulder blades down and back ¦ Kéo bả vai xuống và ra sau
Band pull-aparts at chest height ¦ Kéo dãn dây ngang ngực
Squeeze the shoulder blades ¦ Siết hai bả vai
Leg press or box squat ¦ Đạp đùi hoặc squat ngồi ghế
Sit to stand from a chair ¦ Đứng lên ngồi xuống với ghế
Lat pulldown ¦ Kéo xô
Band row ¦ Chèo dây
Machine chest press ¦ Đẩy ngực với máy
Wall push-ups ¦ Chống đẩy vào tường
Single-leg stand next to a wall ¦ Đứng một chân cạnh tường
Keep a hand ready to hold on ¦ Luôn sẵn một tay để vịn
Dead bug ¦ Dead bug (nằm ngửa duỗi tay chân đối bên)
Lower back pressed to the floor ¦ Ép lưng dưới xuống sàn
Moderate, 3 reps in reserve, do not hold your breath ¦ Vừa sức, dừng khi vẫn làm thêm được 3 lần, không nín thở
60-70% 1RM, stop with 3 reps in reserve ¦ 60-70% 1RM, dừng khi vẫn làm thêm được 3 lần
70-75% 1RM, 2 to 3 reps in reserve ¦ 70-75% 1RM, dừng khi vẫn làm thêm được 2 đến 3 lần
75-80% 1RM, 2 reps in reserve ¦ 75-80% 1RM, dừng khi vẫn làm thêm được 2 lần
80-85% 1RM, 2 reps in reserve ¦ 80-85% 1RM, dừng khi vẫn làm thêm được 2 lần
85-90% 1RM, lift as fast as you can ¦ 85-90% 1RM, nâng nhanh hết mức có thể
Moderate weight, very fast, no fatigue ¦ Tạ vừa, thật nhanh, không để mỏi
Fast, no fatigue ¦ Nhanh, không để mỏi
Lower slowly, 3 s ¦ Hạ chậm trong 3 s
Harder variation, fast on the way up ¦ Biến thể khó hơn, nâng lên nhanh
Seated row, neutral grip ¦ Chèo cáp ngồi, nắm trung tính
Pull-ups or lat pulldown ¦ Kéo xà hoặc kéo xô
Pull-ups or band swim pulls ¦ Kéo xà hoặc kéo dây mô phỏng quạt tay
Pull-ups ¦ Kéo xà
Weighted pull-ups, # kg ¦ Kéo xà đeo tạ, $1 kg
Band-assisted pull-ups ¦ Kéo xà có dây trợ lực
Pick a band that leaves 2 reps in reserve ¦ Chọn dây sao cho khi dừng vẫn làm thêm được 2 lần
Bodyweight, a few reps in reserve ¦ Dùng trọng lượng cơ thể, dừng khi vẫn làm thêm được vài lần
2 reps in reserve; drop weight if form breaks ¦ Dừng khi vẫn làm thêm được 2 lần; bớt tạ nếu sai động tác
Squat ¦ Squat
Bench press ¦ Đẩy ngực nằm
Romanian deadlift ¦ Romanian deadlift
Flat back, hinge at the hips ¦ Lưng thẳng, gập ở hông
Single-leg box squat ¦ Squat một chân xuống ghế
Push-ups ¦ Chống đẩy
Low box jumps ¦ Nhảy bục thấp
Step down, do not jump down; skip if your knees hurt ¦ Bước xuống, không nhảy xuống; bỏ qua nếu đau gối
Jumps (box or broad) ¦ Nhảy (lên bục hoặc bật xa)
Rest 90 s, land softly ¦ Nghỉ 90 s, tiếp đất êm
Plank, then hollow hold ¦ Plank, rồi giữ thân thuyền
Rest 20 s, keep hips low ¦ Nghỉ 20 s, giữ hông thấp

Front scull ¦ Gạt nước phía trước
Lie face down, arms forward, elbows high, fingers pointing down. Sweep the forearms out and in with a light kick. ¦ Nằm sấp, tay đưa trước, khuỷu cao, ngón tay chỉ xuống. Gạt cẳng tay ra vào, chân đập nhẹ.
Steady water pressure on your palms and forearms. ¦ Lòng bàn tay và cẳng tay luôn thấy sức nước.
Closed fist ¦ Bơi nắm tay
Swim normal freestyle with closed fists. Open your hands for the second half of each 50 m. ¦ Bơi tự do bình thường với hai nắm tay. Mở bàn tay ở nửa sau của mỗi 50 m.
The forearm is the paddle. The water feels much thicker once you open your hands. ¦ Cẳng tay làm mái chèo. Khi mở bàn tay, nước đặc hơn hẳn.
Long dog paddle ¦ Bơi chó, vươn tay dài
Pull as in freestyle but recover under the water. Reach fully before you bend the elbow. ¦ Quạt như tự do nhưng đưa tay về trước dưới nước. Vươn hết tay rồi mới gập khuỷu.
Fingers tip down first while the elbow stays high and still. ¦ Ngón tay chúc xuống trước, khuỷu giữ cao và yên.
Hinge drill ¦ Gập khuỷu ba nhịp
Like catch-up, split into three beats: reach long, hinge the elbow, pull through. Pause very briefly between beats. ¦ Như bơi đuổi tay, chia ba nhịp: vươn dài, gập khuỷu, quạt hết. Dừng thật ngắn giữa các nhịp.
The forearm is vertical before the shoulder starts to pull. ¦ Cẳng tay dựng đứng trước khi vai bắt đầu kéo.
Catch-up ¦ Bơi đuổi tay
Keep one arm straight out front until the other finishes a full stroke, then switch. ¦ Giữ một tay duỗi thẳng phía trước đến khi tay kia quạt xong một vòng, rồi đổi.
Your body stays long and the pull is never rushed. ¦ Thân luôn dài, tay không quạt vội.
Side kick ¦ Đập chân nằm nghiêng
Lie on your side, lower arm extended, face down. Turn your chin slightly to breathe, then look down again. ¦ Nằm nghiêng, tay dưới duỗi thẳng, mặt úp xuống. Xoay nhẹ cằm để thở, rồi nhìn xuống lại.
Hips near the surface, head and spine in one line. ¦ Hông sát mặt nước, đầu và cột sống thẳng hàng.
6-kick switch ¦ 6 nhịp chân đổi bên
Kick six beats on your side, take one stroke and roll to the other side. Repeat. ¦ Nằm nghiêng đập chân sáu nhịp, quạt một tay và xoay sang bên kia. Lặp lại.
The roll starts from the hips, not the shoulders. ¦ Xoay thân bắt đầu từ hông, không phải từ vai.
One-arm free ¦ Tự do một tay
Hold one arm at your hip, swim with the other and breathe toward the stroking arm. Switch every 25 m. ¦ Một tay áp hông, bơi bằng tay kia và thở về phía tay đang quạt. Đổi tay sau mỗi 25 m.
A full roll on the resting side too. ¦ Bên tay nghỉ cũng phải xoay thân hết biên độ.
Finger trail ¦ Lướt ngón tay trên mặt nước
As the arm recovers, let your fingertips skim the surface close to your body. ¦ Khi vung tay về trước, để đầu ngón tay lướt trên mặt nước, sát thân.
High elbow, loose hand, entry in line with the shoulder. ¦ Khuỷu cao, bàn tay thả lỏng, vào nước thẳng hàng với vai.
Free with dolphin kick ¦ Tay tự do, chân uốn sóng bướm
Swim freestyle arms with one dolphin kick at each hand entry. ¦ Quạt tay tự do, mỗi lần tay vào nước thì uốn sóng một nhịp.
Quick stroke rate and an early catch. ¦ Tần số quạt tay cao, ôm nước sớm.
Vertical kick ¦ Đập chân tư thế đứng
Stay upright in deep water with arms crossed. Kick small and fast for 20 seconds, rest 20 seconds. Have someone next to you. ¦ Đứng thẳng ở chỗ nước sâu, khoanh tay. Đập chân nhỏ và nhanh 20 giây, nghỉ 20 giây. Phải có người ở cạnh.
Power from the hips, loose ankles, equal effort both ways. ¦ Lực từ hông, cổ chân mềm, hai chiều đập đều nhau.
Breath pattern 3-5-3 ¦ Nhịp thở 3-5-3
Breathe every 3 strokes, then 5, then 3 within a 50 m rep. Exhale steadily under water and breathe whenever you need air. ¦ Trong mỗi lượt 50 m, thở sau 3 quạt tay, rồi 5, rồi 3. Thở ra đều dưới nước, thiếu hơi thì cứ thở.
One goggle lens stays in the water as you breathe. ¦ Khi thở, một mắt kính vẫn nằm dưới nước.
Cup on head ¦ Đặt cốc trên trán
Balance a half-full cup on your forehead and kick on your back. Every six kicks roll the shoulders a quarter turn, then add the arms. ¦ Nằm ngửa đập chân, giữ một cốc nước đầy một nửa trên trán. Cứ sáu nhịp chân thì xoay vai một phần tư vòng, sau đó thêm tay.
The head stays still while the shoulders roll around it. ¦ Đầu giữ yên, chỉ vai xoay.
12-kick switch ¦ 12 nhịp chân đổi bên
Lie on your side with your face out of the water. Kick 12 beats, then pull with one arm to roll to the other side. ¦ Nằm nghiêng, mặt trên mặt nước. Đập chân 12 nhịp, rồi quạt một tay để xoay sang bên kia.
As long as you can be, with a tight core. ¦ Người vươn dài hết mức, siết bụng.
Two-step recovery ¦ Vung tay hai nhịp
Stop with the arm vertical, count to five, lower it, then complete the recovery and entry. ¦ Dừng khi tay thẳng đứng, đếm đến năm, hạ xuống, rồi vung hết tay và vào nước.
Little finger enters first, arm straight from the shoulder. ¦ Ngón út vào nước trước, tay thẳng từ vai.
11 and 1 entry ¦ Vào nước ở vị trí 11 giờ và 1 giờ
Swim easy backstroke and place each hand wider than the shoulder, at 11 and 1 on a clock face. ¦ Bơi ngửa nhẹ, đặt mỗi tay rộng hơn vai, ở vị trí 11 giờ và 1 giờ trên mặt đồng hồ.
If it feels too wide, it is usually right. ¦ Thấy quá rộng thì thường là đúng.
Single-arm back ¦ Ngửa một tay
One arm at your side, swim with the other. The resting shoulder clears the water before the other hand catches. ¦ Một tay áp thân, bơi bằng tay kia. Vai bên nghỉ nhô khỏi mặt nước trước khi tay kia ôm nước.
Hips and shoulders roll together. ¦ Hông và vai xoay cùng lúc.
Streamline back kick ¦ Đập chân ngửa, tay duỗi thẳng
Arms in streamline behind your head, kick on your back. Knees stay under the surface. ¦ Hai tay chồng nhau duỗi thẳng qua đầu, nằm ngửa đập chân. Gối không nhô khỏi mặt nước.
Toes make the surface boil and hips stay high. ¦ Mũi chân làm nước sủi lên, hông giữ cao.
Windshield wiper ¦ Gạt cẳng tay
Lie face down, elbows near the surface, wrists below elbows. Sweep the forearms outward, then let them return. ¦ Nằm sấp, khuỷu gần mặt nước, cổ tay thấp hơn khuỷu. Gạt cẳng tay ra ngoài rồi để tay tự về.
Elbows stay still and only the forearms work. ¦ Khuỷu giữ yên, chỉ cẳng tay làm việc.
Glide and rock ¦ Lướt và nhịp thân
Practice the glide position and the breathing position, spending twice as long in the glide. ¦ Tập luân phiên tư thế lướt và tư thế thở, giữ tư thế lướt lâu gấp đôi.
Hips move forward toward the hands and the body is straight as you kick. ¦ Hông đưa về phía tay, thân thẳng khi đạp chân.
Breast kick on back ¦ Đạp chân ếch nằm ngửa
Lie on your back, knees shoulder-width apart. Bring your heels to your hands, then sweep the legs together. ¦ Nằm ngửa, gối rộng bằng vai. Kéo gót về chạm tay, rồi đạp vòng và khép chân.
Knees stay inside the feet and under the water. ¦ Gối hẹp hơn bàn chân và luôn dưới nước.
Fist breaststroke ¦ Ếch nắm tay
Swim breaststroke with closed fists, elbows high through the outsweep. ¦ Bơi ếch với hai nắm tay, giữ khuỷu cao khi tách tay ra.
Pressure on the forearms, and the hands never pull past the shoulders. ¦ Cẳng tay thấy sức nước, tay không quạt quá vai.
2 kicks 1 pull ¦ 2 chân 1 tay
One arm cycle, two kicks. Stay straight under the surface for the second kick. ¦ Một chu kỳ tay, hai lần đạp chân. Ở lần đạp thứ hai, giữ người thẳng dưới mặt nước.
Finish the kick before the hands separate. ¦ Đạp chân xong rồi mới tách tay.
Pullout ¦ Quạt tay dài dưới nước
Push off, glide, pull down to your thighs with one dolphin kick, recover the hands close to your body, kick and surface. ¦ Đạp thành, lướt, quạt tay xuống sát đùi kèm một nhịp uốn sóng bướm, thu tay về trước sát thân, đạp chân ếch rồi trồi lên.
You surface while you still have speed. ¦ Trồi lên khi vẫn còn tốc độ.
Surface dolphin kick ¦ Uốn sóng trên mặt nước
Arms at your sides, legs together. Undulate from the chest down with nearly straight knees. ¦ Tay áp thân, hai chân khép. Uốn sóng từ ngực xuống, gối gần như thẳng.
As the chest presses down, the hips rise. ¦ Ngực ấn xuống thì hông nổi lên.
Single-arm fly ¦ Bướm một tay
One arm forward, swim with the other, breathe to the front, two kicks per cycle. ¦ Một tay duỗi trước, bơi bằng tay kia, thở phía trước, mỗi chu kỳ hai nhịp chân.
First kick as the hand enters, second as it leaves. ¦ Nhịp chân đầu khi tay vào nước, nhịp hai khi tay rời nước.
Two strokes with the right arm, two with the left, two with both. ¦ Hai lần tay phải, hai lần tay trái, hai lần cả hai tay.
The rhythm does not change when you go to both arms. ¦ Chuyển sang hai tay mà nhịp không đổi.
4 kicks 1 pull ¦ 4 chân 1 tay
Four kicks with arms extended, then one full arm cycle. ¦ Bốn nhịp chân khi tay duỗi trước, rồi một chu kỳ tay đầy đủ.
A full second kick as you push the water back. ¦ Nhịp chân thứ hai đủ lực khi tay đẩy nước ra sau.
Pause on entry ¦ Dừng nhịp khi vào nước
Pause for a beat after the hands enter, let the chest slide forward, then catch. ¦ Tay vào nước thì dừng một nhịp, để ngực trượt tới trước, rồi mới ôm nước.
You slide forward, not down. ¦ Người trượt tới trước, không chúi xuống.
Variable entry ¦ Đổi độ rộng khi vào nước
Try entries with the hands 50 cm apart, then 25 cm, then touching. ¦ Thử vào nước với hai tay cách nhau 50 cm, rồi 25 cm, rồi chạm nhau.
Pick the width that gives the quickest catch. ¦ Chọn độ rộng giúp ôm nước nhanh nhất.
Streamline push ¦ Đạp thành lướt nước
One hand over the other, upper arms against your ears, chin tucked. Push off, glide and start stroking only once you surface. ¦ Hai bàn tay chồng lên nhau, bắp tay ép sát tai, thu cằm. Đạp thành, lướt, chỉ quạt tay khi đã trồi lên.
No bubbles around your head and shoulders. ¦ Không có bọt quanh đầu và vai.
Underwater dolphin ¦ Uốn sóng bướm dưới nước
After the push, take 4 to 6 small fast kicks and surface. Never strain to hold your breath, and always have someone watching. ¦ Sau khi đạp thành, uốn sóng 4 đến 6 nhịp nhỏ và nhanh rồi trồi lên. Không cố nín thở, và luôn có người trông.
Equal force on the up-kick and the down-kick. ¦ Lực đập lên và đập xuống bằng nhau.
Fast turns ¦ Quay vòng nhanh
Swim into the wall from 7 to 10 m out at race pace, turn, surface and swim another 5 m. ¦ Bơi vào thành từ 7 đến 10 m ở tốc độ thi đấu, quay vòng, trồi lên và bơi thêm 5 m.
No breath on the last stroke in or the first stroke out. ¦ Không thở ở quạt tay cuối trước khi vào thành và quạt tay đầu sau khi ra.

Dropped elbow, slipping catch ¦ Khuỷu thấp, ôm nước bị trượt
Sinking legs and hips ¦ Chân và hông chìm
Too little or uneven roll ¦ Xoay thân ít hoặc lệch bên
Hand crosses over at entry ¦ Tay vào nước chéo qua trục thân
Head lifts to breathe ¦ Ngẩng đầu để thở
Short, rushed stroke ¦ Quạt tay ngắn, vội
Slow rate, long glide ¦ Tần số quạt tay thấp, lướt quá lâu
Weak or costly kick ¦ Đập chân yếu hoặc quá tốn sức
Moving head ¦ Đầu lắc
Hand crosses behind the head ¦ Tay chéo qua sau đầu
Too little shoulder roll ¦ Xoay vai ít
Hips sink, sitting in the water ¦ Hông chìm, như ngồi trong nước
Shallow catch ¦ Ôm nước nông
Wide knees, weak kick ¦ Gối mở rộng, đạp chân yếu
Arms and legs overlap, no glide ¦ Tay chân chồng nhịp, không có đoạn lướt
Pull too wide or past the shoulders ¦ Quạt quá rộng hoặc quá vai
Weak pullout ¦ Quạt tay dài dưới nước còn yếu
Missing second kick ¦ Thiếu nhịp chân thứ hai
Diving too deep, too much bounce ¦ Chúi quá sâu, nhấp nhô nhiều
Lifting high to breathe, hips drop ¦ Nhô cao để thở, hông tụt
Slow turns ¦ Quay vòng chậm
Short underwaters ¦ Đoạn uốn sóng dưới nước ngắn
Rhythm breaks when tired ¦ Mất nhịp khi mệt

Coach of Michael Phelps and Léon Marchand, now leading the University of Texas ¦ Huấn luyện viên của Michael Phelps và Léon Marchand, hiện dẫn dắt đội Đại học Texas
Set the energy systems for the week first, then fit strokes and skills around them. ¦ Xếp hệ năng lượng của cả tuần trước, rồi mới đưa kiểu bơi và kỹ năng vào.
Control the send-off, because rest decides which system you train: about 10 seconds after 100 m, 20 seconds after 200 to 300 m. ¦ Kiểm soát giờ xuất phát từng lượt, vì thời gian nghỉ quyết định bạn đang tập hệ nào: khoảng 10 giây sau 100 m, 20 giây sau 200 đến 300 m.
Time your kick sets and progress them just like swimming. ¦ Bấm giờ bài chân và tăng dần như bài bơi.
Lift after swimming so the pool work stays sharp. ¦ Tập tạ sau khi bơi để buổi bơi giữ được chất lượng.
10 × 300 m, descending 1 to 3 and then holding; 100 m fast plus 100 m easy every 4 minutes, 4, 8 or 10 times. ¦ 10 × 300 m, lượt 1 đến 3 nhanh dần rồi giữ; 100 m nhanh và 100 m nhẹ, xuất phát mỗi 4 phút, lặp 4, 8 hoặc 10 lần.
Threshold sessions use descending 300s. Every other week after the base phase, race pace sessions use 3 to 8 rounds of 100 fast, 100 easy. Kick comes right after the main set. ¦ Buổi ngưỡng dùng các lượt 300 m nhanh dần. Sau giai đoạn nền tảng, cứ hai tuần buổi tốc độ thi đấu có 3 đến 8 vòng 100 nhanh, 100 nhẹ. Bài chân đặt ngay sau bài chính.
The original structure is 9 sessions a week for Olympians, so the volume here is much lower. ¦ Khung gốc là 9 buổi mỗi tuần cho vận động viên Olympic, nên khối lượng ở đây thấp hơn nhiều.
SwimSpam, notes from a Bowman talk ¦ SwimSpam, ghi chép buổi nói chuyện của Bowman
OpenLane, 12 Bowman sets ¦ OpenLane, 12 bài của Bowman
Longtime head coach at the University of Michigan and creator of the color system ¦ Huấn luyện viên trưởng lâu năm của Đại học Michigan, người tạo ra hệ thống màu
Each color is an intensity: white and pink are aerobic, red is threshold, blue is above threshold, purple is race pace. ¦ Mỗi màu là một cường độ: trắng và hồng là ưa khí, đỏ là ngưỡng, xanh là trên ngưỡng, tím là tốc độ thi đấu.
Early season is mostly white, pink and red. Blue and purple come in mid-season. ¦ Đầu mùa chủ yếu là trắng, hồng và đỏ. Xanh và tím vào giữa mùa.
Purple is about 7% faster than red and needs 30 to 90 seconds of rest. ¦ Tím nhanh hơn đỏ khoảng 7% và cần nghỉ 30 đến 90 giây.
Red rests 15 to 20 seconds, blue 20 to 30, purple 30 or more. A set that mixes colors is called a rainbow. ¦ Đỏ nghỉ 15 đến 20 giây, xanh 20 đến 30, tím từ 30 trở lên. Bài trộn nhiều màu gọi là cầu vồng.
The base phase uses red only. After that each round is 4 × 100 red, 2 × 100 blue and 1 × 100 purple, with red set to your CSS. ¦ Giai đoạn nền tảng chỉ dùng màu đỏ. Sau đó mỗi vòng gồm 4 × 100 đỏ, 2 × 100 xanh và 1 × 100 tím, đỏ đặt đúng CSS của bạn.
The source gives no pace for blue. This site sets it 3.5% faster than red, between red and purple. ¦ Nguồn không ghi tốc độ cho màu xanh. Trang này đặt nhanh hơn đỏ 3,5%, nằm giữa đỏ và tím.
Swim Like A. Fish, the Urbanchek color system ¦ Swim Like A. Fish, hệ thống màu của Urbanchek
Former head coach at the University of Southern California, author of SprintSalo ¦ Cựu huấn luyện viên trưởng Đại học Nam California, tác giả SprintSalo
To race fast, do most of your training at race pace. ¦ Muốn thi nhanh, phần lớn buổi tập phải ở tốc độ thi đấu.
Swap long, slow sets for short, fast ones. ¦ Thay bài dài và chậm bằng bài ngắn và nhanh.
Build fatigue with 25s first, then try to hold race pace for 75 m. ¦ Làm mỏi bằng các lượt 25 m, rồi cố giữ tốc độ thi đấu trong 75 m.
25s on 5 to 10 seconds of rest to build fatigue, then 75 m at 200 m race pace. ¦ Các lượt 25 m nghỉ 5 đến 10 giây để làm mỏi, rồi 75 m ở tốc độ thi đấu 200 m.
Each round is 4 × 25 m fast, then 75 m at your race pace. Endurance sets become many 50s on short rest. ¦ Mỗi vòng gồm 4 × 25 m nhanh, rồi 75 m ở tốc độ thi đấu của bạn. Bài sức bền đổi thành nhiều lượt 50 m nghỉ ngắn.
The source shows rep counts only in an image, so this site chose the number of rounds. Some principles come from a coach who worked with him. ¦ Nguồn chỉ ghi số lượt trong một tấm ảnh, nên số vòng do trang này chọn. Một số nguyên tắc lấy từ một huấn luyện viên từng làm việc với ông.
YourSwimLog, a Salo 200 m set ¦ YourSwimLog, một bài 200 m của Salo
Asphalt Green, Matt Donovan on Salo ¦ Asphalt Green, Matt Donovan nói về Salo
Coach of Adam Peaty ¦ Huấn luyện viên của Adam Peaty
Three things make a good breaststroker: kick, timing and power. ¦ Ba điều làm nên người bơi ếch giỏi: đạp chân, phối hợp nhịp và công suất.
Very short sprints, near-full recovery, many repeats. ¦ Nước rút rất ngắn, nghỉ gần như hồi phục hẳn, lặp nhiều lần.
Every movement in the water starts from the core. ¦ Mọi chuyển động dưới nước bắt đầu từ thân người.
40 × 25 m every 60 seconds; and 20 × 100 m in blocks of 4 threshold, 1 recovery, 3 near VO2 max, 2 recovery. ¦ 40 × 25 m, xuất phát mỗi 60 giây; và 20 × 100 m chia khối 4 lượt ngưỡng, 1 hồi phục, 3 gần VO2 max, 2 hồi phục.
Speed sessions have 10 to 24 × 25 m on 60 seconds or more. Threshold sessions have 1 or 2 blocks of 10 × 100 m. ¦ Buổi tốc độ có 10 đến 24 × 25 m, xuất phát từ 60 giây trở lên. Buổi ngưỡng có 1 hoặc 2 khối 10 × 100 m.
Peaty was swimming about 50 km a week at the time. Do not try to match all 40 reps. ¦ Lúc đó Peaty bơi khoảng 50 km mỗi tuần. Đừng cố làm đủ 40 lượt.
Coach of César Cielo and Bruno Fratus ¦ Huấn luyện viên của César Cielo và Bruno Fratus
Train first-50 speed and back-half speed separately. ¦ Tập bơi nhanh 50 m đầu và tập giữ tốc độ ở nửa sau thành hai bài riêng.
Mix 100 m race pace with fast kicking in the same round. ¦ Trộn tốc độ thi đấu 100 m với bài chân nhanh trong cùng một vòng.
A good turn is free speed. ¦ Quay vòng tốt giúp bạn nhanh hơn mà không tốn thêm sức.
4 rounds: 8 × 25 at 100 pace every 30 seconds, 100 fast kick, 75 fast from the block, 100 easy (yards). ¦ 4 vòng: 8 × 25 ở tốc độ 100, xuất phát mỗi 30 giây, 100 chân nhanh, 75 nhanh từ bục, 100 nhẹ (tính bằng yard).
1 to 3 rounds with the same structure, in meters. Send-offs adjust to your speed, with no paddles. ¦ 1 đến 3 vòng cùng cấu trúc, tính bằng mét. Giờ xuất phát chỉnh theo tốc độ của bạn, không dùng bàn quạt tay.
This is a very hard speed endurance set. Once a week at most. ¦ Đây là bài sức bền tốc độ rất nặng. Tối đa một lần mỗi tuần.
SwimSwam, sprint workouts ¦ SwimSwam, các bài nước rút
Men's Health UK, 2020 ¦ Men's Health UK, 2020
Swim England, Mel Marshall ¦ Swim England, Mel Marshall
Brett Hawke blog ¦ Blog của Brett Hawke
Coach and swimmer behind the Paris Olympic 50 m freestyle gold ¦ Huấn luyện viên và vận động viên giành huy chương vàng 50 m tự do Olympic Paris
Sprint technique has to be practiced at sprint speed. ¦ Kỹ thuật nước rút phải tập ở tốc độ nước rút.
Build strength in the gym, then carry it into the water with resisted swimming. ¦ Xây sức mạnh trong phòng gym, rồi chuyển xuống nước bằng bơi có kháng lực.
Very little volume, with planned recovery so every session is high quality. ¦ Khối lượng rất ít, hồi phục có kế hoạch để buổi nào cũng đạt chất lượng.
5 to 6 efforts of 15 to 20 m building from 70% to max, 3 starts, plus resisted 10s. About 2 km a week at most. ¦ 5 đến 6 lượt 15 đến 20 m tăng từ 70% đến hết sức, 3 lần xuất phát, thêm các lượt 10 m có kháng lực. Tối đa khoảng 2 km mỗi tuần.
Speed sessions follow this pattern. Aerobic fill is removed, and threshold and endurance sessions become technique. Total volume is still far above McEvoy because you need the drills. Add 2 to 3 gym sessions. ¦ Buổi tốc độ theo khung này. Phần ưa khí bổ sung được bỏ, buổi ngưỡng và sức bền đổi thành kỹ thuật. Tổng khối lượng vẫn cao hơn McEvoy nhiều vì bạn cần bài bổ trợ. Hãy thêm 2 đến 3 buổi gym.
McEvoy had years of aerobic base before he cut volume. It suits the 50 m only, and not beginners. ¦ McEvoy có nhiều năm nền ưa khí trước khi giảm khối lượng. Cách này chỉ hợp với 50 m, không dành cho người mới.
YourSwimLog, how McEvoy trains ¦ YourSwimLog, cách McEvoy tập
Swim Smooth, analysis ¦ Swim Smooth, phân tích
MISCA, 2026 butterfly lecture ¦ MISCA, bài giảng về bơi bướm 2026

CSS: one number sets the whole plan ¦ CSS: một con số cho cả giáo án
Critical Swim Speed comes from two all-out swims, 200 and 400 m, and serves as your threshold pace. The usual advice is to retest every 4 to 6 weeks. ¦ CSS (Critical Swim Speed, tốc độ bơi tới hạn) tính từ hai lượt bơi hết sức 200 và 400 m, dùng làm tốc độ ngưỡng của bạn. Lời khuyên thường gặp là đo lại sau 4 đến 6 tuần.
CSS per 100 m = (T400 - T200) / 2. Each easy week includes a retest. ¦ CSS mỗi 100 m = (T400 - T200) / 2. Mỗi tuần nhẹ đều có bài đo lại.
The five zone limits are a site convention, set as percentages of CSS. When pace and RPE disagree, trust RPE. ¦ Giới hạn của năm vùng là quy ước của trang này, tính theo phần trăm CSS. Khi tốc độ và RPE không khớp, hãy tin RPE.
How much slow swimming makes you fast ¦ Bơi chậm bao nhiêu là đủ để nhanh hơn
A review of 9 studies found that sprinters mostly train in a polarized or threshold pattern, middle-distance swimmers in a threshold or pyramidal one, and distance swimmers in a pyramidal one. ¦ Một bài tổng quan 9 nghiên cứu cho thấy người bơi ngắn thường tập kiểu phân cực hoặc kiểu ngưỡng, người bơi trung bình theo kiểu ngưỡng hoặc kim tự tháp, người bơi dài theo kiểu kim tự tháp.
50 to 100 m gets more speed sessions, 200 to 400 m more threshold, 800 to 1500 m more endurance. Most weekly distance is still Z1 and Z2. ¦ Cự ly 50 đến 100 m có nhiều buổi tốc độ hơn, 200 đến 400 m nhiều buổi ngưỡng hơn, 800 đến 1500 m nhiều sức bền hơn. Phần lớn số mét trong tuần vẫn ở Z1 và Z2.
Most of these studies are observational. A meta-analysis on HIIT favors polarized training for middle distance, so there is no single formula. ¦ Phần lớn là nghiên cứu quan sát. Một phân tích gộp về HIIT lại nghiêng về tập phân cực cho cự ly trung bình, nên không có công thức chung.
HIIT meta-analysis ¦ Phân tích gộp về HIIT
Swim at race pace in training ¦ Tập ngay ở tốc độ thi đấu
seconds of rest between race pace reps ¦ giây nghỉ giữa các lượt ở tốc độ thi đấu
USRPT uses reps of 15 to 100 m at race pace with about 15 to 25 seconds of rest. In meta-analysis, HIIT in general improves race results. ¦ USRPT dùng các lượt 15 đến 100 m ở tốc độ thi đấu, nghỉ khoảng 15 đến 25 giây. Theo phân tích gộp, HIIT nói chung giúp cải thiện thành tích.
25 m reps for the 100 m, 50 m for the 200 m, 100 m for distance events. Targets move from your current time to your goal. Three misses end the set. ¦ Lượt 25 m cho cự ly 100 m, 50 m cho 200 m, 100 m cho cự ly dài. Tốc độ cần đạt tăng dần từ thành tích hiện tại đến mục tiêu. Ba lần không đạt thì dừng bài.
Evidence for USRPT itself is thin: four studies, all freestyle. Measured lactate was fairly high, so the plan limits it to about one session a week and keeps drills, endurance and dryland. ¦ Bằng chứng riêng cho USRPT còn mỏng: bốn nghiên cứu, đều là tự do. Lactate đo được khá cao, nên giáo án giới hạn khoảng một buổi mỗi tuần và vẫn giữ bài bổ trợ, sức bền và tập trên cạn.
Lift weights to swim faster ¦ Tập tạ để bơi nhanh hơn
typical gain from adding strength work ¦ mức cải thiện thường gặp khi tập thêm sức mạnh
Strength training plus swimming beats swimming alone, with typical gains of about 2 to 2.5%. Programs that worked include 3 sets of 6 at 80 to 90% of max, and resisted sprint swimming. ¦ Tập sức mạnh kèm bơi hiệu quả hơn chỉ bơi, thường cải thiện khoảng 2 đến 2,5%. Các chương trình có kết quả gồm 3 hiệp 6 lần ở 80 đến 90% sức tối đa, và bơi nước rút có kháng lực.
Base 3 × 10, build 3 × 6, specific 4 × 4, and light and fast in the taper. Beginners do not lift near max. ¦ Nền tảng 3 × 10, phát triển 3 × 6, chuyên biệt 4 × 4, giảm tải thì nhẹ và nhanh. Người mới không nâng gần mức tối đa.
No method clearly wins. The samples are small and the studies short. ¦ Chưa phương pháp nào vượt trội rõ ràng. Cỡ mẫu nhỏ và thời gian nghiên cứu ngắn.
Review of 27 studies ¦ Tổng quan 27 nghiên cứu
Swim less to go faster ¦ Bơi ít lại để nhanh hơn
volume cut in the two weeks before the race ¦ khối lượng cắt bớt trong hai tuần trước ngày thi
Meta-analysis supports cutting volume gradually by 41 to 60% over two weeks while keeping intensity and session count. ¦ Phân tích gộp ủng hộ việc giảm dần 41 đến 60% khối lượng trong hai tuần, giữ nguyên cường độ và số buổi.
Plans of 8 weeks or more taper for two weeks, shorter ones for one. The last session is only a primer. ¦ Giáo án từ 8 tuần giảm tải hai tuần, ngắn hơn thì một tuần. Buổi cuối chỉ bơi ngắn.
People respond differently. Note how you feel so you can adjust next time. ¦ Mỗi người đáp ứng một khác. Hãy ghi lại cảm giác để lần sau điều chỉnh.
2023 meta-analysis ¦ Phân tích gộp 2023
Healthy shoulders before speed ¦ Vai khỏe trước, tốc độ sau
Prevention programs with up to five dryland shoulder exercises seem to work better. ¦ Chương trình phòng chấn thương có tối đa năm bài vai trên cạn dường như hiệu quả hơn.
Every dryland session opens with two exercises for the rotator cuff and shoulder blades. Tick shoulder pain and paddles and resistance are removed. ¦ Mỗi buổi tập trên cạn mở đầu bằng hai bài cho chóp xoay và bả vai. Đánh dấu đau vai thì bàn quạt tay và bài kháng lực được bỏ.
Most studies measured risk factors, not actual injuries. ¦ Phần lớn nghiên cứu đo yếu tố nguy cơ, không đo số ca chấn thương thật.
What your arm span says about your stroke ¦ Sải tay cho biết gì về cách bạn quạt tay
Greater height and arm span go with a longer stroke, and upper-body pulling strength is linked to sprint speed. A review of young swimmers found no clear link between body fat and results. ¦ Người cao và sải tay dài thường có bước bơi dài hơn, và sức kéo thân trên có liên quan đến tốc độ nước rút. Một bài tổng quan ở vận động viên trẻ không thấy liên hệ rõ giữa mỡ cơ thể và thành tích.
Your arm span gives your own reference range for stroke count. Weight is used for food advice and gym loads, pull-ups for gym loads. This site does not ask for body fat and sets no weight goals. ¦ Sải tay cho ra khoảng số quạt tay tham khảo của riêng bạn. Cân nặng dùng để gợi ý ăn uống và tính tạ, số lần kéo xà dùng để tính tạ. Trang này không hỏi mỡ cơ thể và không đặt mục tiêu cân nặng.
The reference range is a site convention. Stroke length and rate balance differently for everyone, so compare with yourself over time. ¦ Khoảng tham khảo là quy ước của trang này. Mỗi người có cách cân bằng riêng giữa độ dài bước bơi và tần số quạt tay, nên hãy so với chính mình theo thời gian.
2024 sprint swimming review ¦ Tổng quan 2024 về bơi nước rút
Review of fitness in young swimmers ¦ Tổng quan về thể lực vận động viên bơi trẻ
Pull-ups and the 50 m freestyle ¦ Kéo xà và 50 m tự do
Slower progress is normal ¦ Tiến bộ chậm dần là bình thường
natural variation between meets for elite swimmers ¦ dao động tự nhiên giữa các giải của vận động viên đỉnh cao
Yearly improvement shrinks with age in every event. Elite times also vary by about 1% between meets. ¦ Ở mọi cự ly, mức tiến bộ mỗi năm giảm dần theo tuổi. Thành tích của vận động viên đỉnh cao cũng dao động khoảng 1% giữa các giải.
The trend needs at least 3 results. Fast progress holds the load, a plateau changes the stimulus, a decline lowers the load. The projection uses only 70% of your past trend. ¦ Cần ít nhất 3 thành tích để tính đà tiến bộ. Tiến nhanh thì giữ tải, chững lại thì đổi cách tập, chậm đi thì giảm tải. Dự báo chỉ dùng 70% đà trước đó.
How the plan reacts to each trend is a rule of thumb. Times differ between 25 m and 50 m pools, so log only one type. ¦ Cách giáo án phản ứng với từng đà là quy tắc kinh nghiệm. Thành tích ở bể 25 m và 50 m khác nhau, nên chỉ ghi một loại bể.
Progress by age in backstroke ¦ Tiến bộ theo tuổi ở bơi ngửa
Do you lack speed or endurance ¦ Bạn thiếu tốc độ hay sức bền
The gap between max speed and aerobic speed is used to choose the right kind of high-intensity work for each person. ¦ Khoảng cách giữa tốc độ tối đa và tốc độ ưa khí được dùng để chọn loại bài cường độ cao hợp với từng người.
The plan compares your 50 m with your race distance to find the weak side, works on it early, then returns to race-specific sets. ¦ Giáo án so 50 m với cự ly thi của bạn để tìm mặt yếu, tập mặt đó sớm, rồi trở lại các bài sát cự ly thi.
Most of the evidence comes from running. Bowman advises training strengths more than weaknesses, so the plan only changes every other week and never in the specific phase. ¦ Phần lớn bằng chứng đến từ môn chạy. Bowman khuyên tập điểm mạnh nhiều hơn điểm yếu, nên giáo án chỉ đổi cách tuần và không đổi ở giai đoạn chuyên biệt.
A view on speed reserve ¦ Một góc nhìn về dự trữ tốc độ
What this site made up ¦ Những gì trang này tự đặt ra
Research does not answer every detail. ¦ Nghiên cứu không trả lời hết mọi chi tiết.
These are rules of thumb: phase lengths, an easy week every four weeks, the 10% weekly cap, spacing of hard sessions, RPE thresholds, zone limits, stroke count ranges, how ambitious a goal is, volume changes from RPE, and conversions between strokes. ¦ Những điểm sau là quy tắc kinh nghiệm: độ dài giai đoạn, bốn tuần có một tuần nhẹ, mức tăng tối đa 10% mỗi tuần, khoảng cách giữa các buổi nặng, ngưỡng RPE, giới hạn vùng, khoảng số quạt tay, độ tham vọng của mục tiêu, mức chỉnh khối lượng theo RPE và cách quy đổi giữa các kiểu bơi.
Treat them as a starting point and adjust to your body. ¦ Hãy coi đó là điểm bắt đầu và điều chỉnh theo cơ thể bạn.
30 × 100 in three steps ¦ 30 × 100, tăng dần ba mức
30 × 100 m every 1:40, ten at each of three heart rates ¦ 30 × 100 m, xuất phát mỗi 1:40, chia ba mức nhịp tim, mỗi mức 10 lượt
steady ¦ đều sức
relaxed breathing ¦ thở đều
at threshold pace ¦ ở tốc độ ngưỡng
hard ¦ mạnh
just under race effort ¦ gần bằng sức thi đấu
30 × 100, long hold ¦ 30 × 100, giữ đều đến cuối
10 × 100 m every 2:00, then 20 × 100 m every 1:40 ¦ 10 × 100 m, xuất phát mỗi 2:00, rồi 20 × 100 m, xuất phát mỗi 1:40
Long repeats ¦ Lượt dài 1.500 m
6 × 1,500 m, one every 20:00 ¦ 6 × 1.500 m, xuất phát mỗi 20:00
Hundreds without a break ¦ 100 m, nghỉ rất ngắn
100 × 100 m every 1:15 ¦ 100 × 100 m, xuất phát mỗi 1:15
Pyramid from 50 up and back ¦ Tăng dần từ 50 m rồi giảm dần
From 16 × 50 m up to 1,500 m and back, inside 3 hours ¦ Từ 16 × 50 m tăng dần lên 1.500 m rồi giảm trở lại, trong 3 giờ
Three steady thousands ¦ Ba lượt 1.000 m bơi đều
3 × 1,000 m, steady ¦ 3 × 1.000 m, bơi đều
400 steady, 100 fast ¦ 400 m bơi đều, 100 m nhanh
10 rounds: 400 m every 6:00, 100 m fast every 2:00 ¦ 10 vòng: 400 m, xuất phát mỗi 6:00, rồi 100 m nhanh, xuất phát mỗi 2:00
Negative split swim ¦ Nửa sau nhanh hơn nửa đầu
25,000 m, second half faster than the first ¦ 25.000 m, nửa sau nhanh hơn nửa đầu
second half faster than the first ¦ nửa sau nhanh hơn nửa đầu
600, 300, 200 with 50s between ¦ 600, 300, 200 m xen các lượt 50 m
600 + 4 × 50 + 300 + 4 × 50 butterfly + 200 + 4 × 50 backstroke ¦ 600 + 4 × 50 + 300 + 4 × 50 bướm + 200 + 4 × 50 ngửa
Swim 200, kick 150 ¦ Bơi 200 m, đập chân 150 m
12 rounds of 200 m swim and 150 m kick, every 2:00 down to 1:50 ¦ 12 vòng: 200 m bơi, 150 m đập chân; giờ xuất phát rút ngắn dần từ 2:00 xuống 1:50
fast ¦ nhanh
Cruise 100, kick 50 ¦ Bơi nhẹ 100 m, đập chân 50 m
20 rounds of 100 m easy cruise and 50 m fast kick ¦ 20 vòng: 100 m bơi nhẹ, 50 m đập chân nhanh
Down the ladder ¦ Cự ly giảm dần
400, 500, 400, 300, 200, 100 m on almost no rest ¦ 400, 500, 400, 300, 200, 100 m, hầu như không nghỉ
Three 100s and a long one ¦ Ba lượt 100 m rồi một lượt dài
4 rounds: 3 × 100 m getting faster, then 800 m ¦ 4 vòng: 3 × 100 m nhanh dần, rồi 800 m
each rep faster than the last ¦ càng về sau càng nhanh
800, 600, 400, 200 with descending sets ¦ 800, 600, 400, 200 m xen các lượt nhanh dần
arms only ¦ chỉ dùng tay
high elbows ¦ giữ khuỷu tay cao
400s on a falling clock ¦ 400 m, thời gian nghỉ giảm dần
9 × 400 m, 10 s less on the clock each time in every round of three ¦ 9 × 400 m, chia 3 vòng; trong mỗi vòng, lượt sau xuất phát sớm hơn lượt trước 10 giây
Cruise 100s, strong 300 ¦ 100 m nhẹ, 300 m mạnh
5 rounds of 3 × 100 m cruise, 300 m strong, twice ¦ 5 vòng: 3 × 100 m nhẹ, 300 m mạnh; làm hai lần
Beat your own split ¦ Lượt sau nhanh hơn lượt trước
500, 400, 300, 200, 100 m, each faster than the split before, 3 to 5 rounds ¦ 500, 400, 300, 200, 100 m, 3 đến 5 vòng; lượt sau phải nhanh hơn thời gian qua cùng cự ly ở lượt trước
30 × 100 m, best average ¦ 30 × 100 m, mọi lượt nhanh đều nhau
Red 300s, white 100s ¦ 300 m mạnh, 100 m nhẹ
300 m strong and 100 m easy, ending with 3 × 300 m strong ¦ 300 m mạnh và 100 m nhẹ, kết thúc bằng 3 × 300 m mạnh
Best average at altitude ¦ Giữ đều trên núi cao
36 × 100 m every 1:30, best average ¦ 36 × 100 m, xuất phát mỗi 1:30, mọi lượt nhanh đều nhau
White, pink, red ¦ Nhẹ, vừa, mạnh
15 × 200 m: five easy, five moderate, five strong ¦ 15 × 200 m: năm lượt nhẹ, năm lượt vừa, năm lượt mạnh
Descending 200s ¦ 200 m, nhanh dần từng lượt
9 × 200 m with 30 s rest, each one faster ¦ 9 × 200 m, nghỉ 30 giây, nhanh dần từng lượt
Pace plus one, on pace, minus one ¦ Bám sát tốc độ thi 400 m
3 rounds of 4 × 100 m around 400 m pace ¦ 3 vòng 4 × 100 m, chậm hơn 1 giây, đúng bằng, rồi nhanh hơn 1 giây so với tốc độ thi 400 m
at 400 m race pace ¦ ở tốc độ thi 400 m
at 200 m race pace ¦ ở tốc độ thi 200 m
at 100 m race pace ¦ ở tốc độ thi 100 m
at 50 m race pace ¦ ở tốc độ thi 50 m
Freestyle with a breaststroke finish ¦ Bơi tự do, 25 m cuối bơi ếch
20 × 100 m: 75 m freestyle, 25 m breaststroke, every 1:25 to 1:30 ¦ 20 × 100 m: 75 m tự do, 25 m ếch, xuất phát mỗi 1:25 đến 1:30
last 25 m breaststroke ¦ 25 m cuối bơi ếch
Short-rest breaststroke rounds ¦ Bơi ếch, nghỉ ngắn
3 rounds: 400 m freestyle, 6 × 50 m breaststroke every 1:00, 200 m freestyle, 100 m breaststroke ¦ 3 vòng: 400 m tự do, 6 × 50 m ếch xuất phát mỗi 1:00, 200 m tự do, 100 m ếch
the fastest pace you can repeat on every rep ¦ nhanh nhất có thể nhưng mọi lượt phải đều nhau
fewest strokes you can ¦ quạt tay càng ít càng tốt
Breaststroke threshold ¦ Bơi ếch ở tốc độ ngưỡng
2,400 m of breaststroke, the last 8 × 50 m every 0:45 ¦ 2.400 m bơi ếch, 8 × 50 m cuối xuất phát mỗi 0:45
Butterfly with a strong second half ¦ Bơi bướm, mạnh ở nửa sau
8 × 400 m butterfly, second half faster ¦ 8 × 400 m bướm, nửa sau nhanh hơn
100s and 200s with real rest ¦ 100 và 200 m, nghỉ dài
8 × 100 m with 90 s rest, then 4 × 200 m with 3 min rest ¦ 8 × 100 m nghỉ 90 giây, rồi 4 × 200 m nghỉ 3 phút
Short, long, short at best average ¦ Cự ly ngắn, dài, ngắn, giữ đều
2 × 100, 4 × 75, 2 × 100 m at best average, 2 × 50 m with a fast 15 m, 8 × 100 m relaxed ¦ 2 × 100, 4 × 75, 2 × 100 m, mọi lượt nhanh đều nhau; 2 × 50 m có 15 m nhanh; 8 × 100 m thả lỏng
first 15 m all out ¦ 15 m đầu hết sức
the rest very easy ¦ phần còn lại rất nhẹ
8 × 100 on a fixed clock ¦ 8 × 100 m, giữ nguyên giờ xuất phát
8 × 100 m every 1:45 for the Silver squad, every 1:30 for Gold ¦ 8 × 100 m, nhóm Bạc xuất phát mỗi 1:45, nhóm Vàng mỗi 1:30
100s, then sprint 50s ¦ 100 m, rồi 50 m nước rút
4 × 100 m and 8 × 50 m sprint, 3 to 4 rounds ¦ 4 × 100 m và 8 × 50 m nước rút, 3 đến 4 vòng
on short rest ¦ nghỉ ngắn
very easy ¦ rất nhẹ
Ten medleys on one clock ¦ Mười lượt 100 m hỗn hợp
10 × 100 m medley every 1:30, each under 1:20 ¦ 10 × 100 m hỗn hợp, xuất phát mỗi 1:30, mỗi lượt dưới 1:20
Six-week 200 build ¦ Sáu tuần chuẩn bị cho 200 m
From 6 rounds of 2 × 50 m to full rounds of 4 × 50 m at 200 m pace ¦ Từ 6 vòng 2 × 50 m, sau sáu tuần tăng lên 4 × 50 m mỗi vòng, đều ở tốc độ thi 200 m
Both halves of a 100 ¦ Tập nửa đầu và nửa sau của 100 m
4 rounds of 3 × 50 m, about 1 min rest ¦ 4 vòng 3 × 50 m, nghỉ khoảng 1 phút
VO2 pyramid ¦ Bơi mạnh, cự ly tăng rồi giảm
100, 200, 300, 400, 500 m hard with easy swimming between, then back down ¦ 100, 200, 300, 400, 500 m mạnh rồi giảm dần trở lại, xen giữa là bơi nhẹ
all out ¦ hết sức
Four blocks of 8 × 50 ¦ Bốn vòng 8 × 50 m
4 rounds of 8 × 50 m every 1:20 at 200 m pace ¦ 4 vòng 8 × 50 m, xuất phát mỗi 1:20, ở tốc độ thi 200 m
First part of a 200, longer each time ¦ Phần đầu của 200 m, mỗi lượt một dài hơn
50, 75, 100, 125 m at 200 m pace, easy swimming between ¦ 50, 75, 100, 125 m ở tốc độ thi 200 m, bơi nhẹ xen giữa
Same pace, less and less rest ¦ Cùng tốc độ, nghỉ ngắn dần
24 × 50 m at 200 m pace, every 1:00 down to 0:45 ¦ 24 × 50 m ở tốc độ thi 200 m, giờ xuất phát rút ngắn dần từ 1:00 xuống 0:45
Aerobic ladder, then pace ¦ Bơi đều, rồi bơi tốc độ thi đấu
300, 200, 100 m steady, then 2 to 4 × 50 m at 200 m pace ¦ 300, 200, 100 m bơi đều, rồi 2 đến 4 × 50 m ở tốc độ thi 200 m
More pace every round ¦ Lượt nhanh tăng dần qua từng vòng
16, 12, 8 and 4 × 50 m: every 4th, 3rd, 2nd, then every one at 200 m pace ¦ 16, 12, 8 và 4 × 50 m; vòng đầu cứ 4 lượt có 1 lượt ở tốc độ thi 200 m, rồi 3 lượt có 1, 2 lượt có 1, vòng cuối là tất cả
Five rounds with a rival ¦ Năm vòng bơi thi với bạn tập
5 rounds of 6 × 50 m at pace every 0:50, 3 × 100 m easy ¦ 5 vòng gồm 6 × 50 m ở tốc độ thi đấu, xuất phát mỗi 0:50, và 3 × 100 m nhẹ
Hold your stroke count ¦ Giữ nguyên số quạt tay
4 rounds of 4 × 50 m at 200 m pace, every 1:00 down to 0:45 ¦ 4 vòng 4 × 50 m ở tốc độ thi 200 m, giờ xuất phát rút ngắn dần từ 1:00 xuống 0:45
Three gears, then race pace ¦ Nhanh dần ba mức, rồi bơi tốc độ thi đấu
3 to 4 rounds: 6 × 100 m up the zones, 6 × 50 m at 200 m pace ¦ 3 đến 4 vòng: 6 × 100 m tăng dần cường độ, 6 × 50 m ở tốc độ thi 200 m
Front-end speed ¦ Bơi nhanh nửa đầu cự ly
4 rounds: 3 × 50 m with longer and longer fast parts, 300 m easy ¦ 4 vòng: 3 × 50 m, đoạn bơi nhanh dài dần; 300 m nhẹ
25 m fast ¦ 25 m nhanh
25 m very easy ¦ 25 m rất nhẹ
Sprint pace into 200 pace ¦ Bơi nước rút, rồi bơi tốc độ thi 200 m
4 rounds: 4 × 25 m, 3 × 50 m, 2 × 25 m, 100 m easy ¦ 4 vòng: 4 × 25 m, 3 × 50 m, 2 × 25 m, 100 m nhẹ
Max 100, strong 300 ¦ 100 m hết sức, 300 m mạnh
6 rounds of 100 m all out and 300 m ¦ 6 vòng gồm 100 m hết sức và 300 m
Broken 400s ¦ 400 m, có đoạn bơi nhanh
5 × 400 m, the fast part gets shorter each time ¦ 5 × 400 m, đoạn bơi nhanh ngắn dần qua từng lượt
100 fast, 100 easy ¦ 100 m nhanh, 100 m nhẹ
8 to 10 × 100 m fast and 100 m easy, every 4:00 ¦ 8 đến 10 vòng: 100 m nhanh, 100 m nhẹ, xuất phát mỗi 4:00
All-out 50s ¦ 50 m hết sức
10 to 16 × 50 m all out, full rest ¦ 10 đến 16 × 50 m hết sức, nghỉ đủ
12 × 50 off the blocks ¦ 12 × 50 m, nhảy bục
12 × 50 m from the block, all out every 2:30 ¦ 12 × 50 m nhảy bục, bơi hết sức, xuất phát mỗi 2:30
8 × 50 on long rest ¦ 8 × 50 m, nghỉ dài
8 × 50 m all out, from a dive and from a push in turn ¦ 8 × 50 m hết sức, một lượt nhảy bục, một lượt đạp thành
Saturday 100s ¦ 100 m hết sức
6 × 100 m all out every 6:00 ¦ 6 × 100 m hết sức, xuất phát mỗi 6:00
Sprint 25s ¦ 25 m nước rút
20 × 25 m sprint from a dive every 0:30, no breathing. Breathe normally here ¦ 20 × 25 m nhảy bục bơi nước rút, xuất phát mỗi 0:30, không thở. Khi tập theo trang này, bạn cứ thở bình thường
Easy out, fast back ¦ Lượt đi nhẹ, lượt về nhanh
Rounds of 3 × 50 m: easy out, back at 80, 90 and 100% ¦ Mỗi vòng 3 × 50 m: 25 m đi nhẹ, 25 m về lần lượt 80, 90 và 100% sức
first 25 m easy ¦ 25 m đầu nhẹ
second 25 m fast ¦ 25 m sau nhanh
Forty points ¦ Gom đủ 40 điểm
Up to 4 × 50 m against the clock, done at 40 points ¦ Tối đa 4 × 50 m tính điểm theo thời gian, đủ 40 điểm thì dừng
Two fast 50s ¦ Hai lượt 50 m nhanh
6 to 8 rounds of 2 × 50 m fast, 3 min rest ¦ 6 đến 8 vòng 2 × 50 m nhanh, nghỉ 3 phút
Countdown 25s ¦ 25 m, lượt nhanh dày dần
16, 12 and 8 × 25 m: every 4th, 3rd, 2nd fast, each block ending with 50 m all out ¦ 16, 12 và 8 × 25 m; lần lượt cứ 4, 3 rồi 2 lượt có 1 lượt nhanh, cuối mỗi phần là 50 m hết sức
Easy speed ¦ Bơi nhanh mà thả lỏng
12 × 25 m just under top speed, as relaxed as possible ¦ 12 × 25 m gần tốc độ tối đa, thả lỏng nhất có thể
2, 4, 6, 8 fast 50s ¦ 2, 4, 6, 8 lượt 50 m nhanh
2, 4, 6 and 8 × 50 m fast every 0:50, 2 × 50 m easy between ¦ 2, 4, 6 và 8 × 50 m nhanh, xuất phát mỗi 0:50, xen giữa là 2 × 50 m nhẹ
Breakouts ¦ Tập đạp thành và trồi lên
Rounds of 10 × 25 m, 5 s less on the clock each round ¦ Mỗi vòng 10 × 25 m, vòng sau rút giờ xuất phát 5 giây
Kick, drill, swim ¦ Đập chân, bổ trợ, bơi
8 rounds of 50 m kick, drill and swim, each every 1:30 ¦ 8 vòng, mỗi vòng 50 m đập chân, 50 m bổ trợ và 50 m bơi, xuất phát mỗi 1:30
drill ¦ bài bổ trợ
slow and clean ¦ chậm và đúng kỹ thuật
Hundreds, then 50s in three parts ¦ Đập chân, bổ trợ, bơi: 100 m rồi 50 m
3 × (100 kick, 100 drill, 100 swim), 8 × (50 kick, 50 drill, 50 fast) ¦ 3 × (100 đập chân, 100 bổ trợ, 100 bơi), 8 × (50 đập chân, 50 bổ trợ, 50 nhanh)
Fast arms, long arms ¦ Quạt tay nhanh, rồi quạt tay dài
3 rounds: 8 × 25 m quick strokes, 5 × 100 m long strokes, 300 m very slow ¦ 3 vòng: 8 × 25 m quạt tay nhanh, 5 × 100 m quạt tay dài, 300 m rất chậm
Underwater 25s ¦ Uốn sóng bướm 25 m
16 × 25 m underwater with fins ¦ 16 × 25 m uốn sóng bướm dưới nước, mang chân vịt
Dolphin kick, underwater for as long as you are comfortable, then easy ¦ Uốn sóng bướm dưới nước, còn thoải mái thì giữ, rồi trồi lên bơi nhẹ
Dolphin kick, underwater for as long as you are comfortable ¦ Uốn sóng bướm dưới nước, còn thoải mái thì giữ
then easy ¦ rồi trồi lên bơi nhẹ
Come up whenever you need air. ¦ Cần thở thì trồi lên ngay.
Never train breath-holding. ¦ Không bao giờ tập nín thở.
Eight good dolphin kicks ¦ Uốn sóng bướm nhỏ mà nhanh
8 × 25 m dolphin kick, smaller and quicker ¦ 8 × 25 m uốn sóng bướm, biên độ nhỏ hơn, nhịp nhanh hơn
Kick down the distances ¦ Đập chân, cự ly giảm dần
6 × 100, 6 × 75, 6 × 50, 6 × 25 m kick ¦ 6 × 100, 6 × 75, 6 × 50, 6 × 25 m đập chân
Thirty kicking 50s ¦ Ba mươi lượt 50 m đập chân
30 × 50 m kick every 0:55, every 5th all out ¦ 30 × 50 m đập chân, xuất phát mỗi 0:55, cứ 5 lượt có 1 lượt hết sức
Medley on a short clock ¦ Hỗn hợp, nghỉ ngắn
12 × 400 m medley every 5:30 ¦ 12 × 400 m hỗn hợp, xuất phát mỗi 5:30
Medleys on a falling clock ¦ Hỗn hợp, nghỉ ngắn dần
10 × 200 m medley, less rest every time ¦ 10 × 200 m hỗn hợp, nghỉ ngắn dần
Butterfly to medley ¦ Từ bướm đến hỗn hợp
4 rounds: 2 × 100 m butterfly, 2 × 50 m backstroke, 100 m freestyle, 400 m medley ¦ 4 vòng: 2 × 100 m bướm, 2 × 50 m ngửa, 100 m tự do, 400 m hỗn hợp
One stroke at a time ¦ Tập từng kiểu bơi
2 × (6 × 50 m, 3 × 100 m easy) in each stroke ¦ 2 × (6 × 50 m, 3 × 100 m nhẹ) cho mỗi kiểu bơi
Five freestyle, five butterfly ¦ 5 lượt tự do, 5 lượt bướm
30 × 50 m every 0:35, five freestyle and five butterfly in turn ¦ 30 × 50 m, xuất phát mỗi 0:35, cứ 5 lượt tự do rồi 5 lượt bướm
300, 200, 100 strong ¦ 300, 200, 100 m mạnh
300, 200, 100 m backstroke fast, easy swimming between ¦ 300, 200, 100 m ngửa nhanh, bơi nhẹ xen giữa
about 90% effort ¦ khoảng 90% sức
Medley ¦ Hỗn hợp
Speed ¦ Tốc độ
Australia ¦ Úc
United States ¦ Mỹ
Germany ¦ Đức
Netherlands ¦ Hà Lan
Great Britain ¦ Anh
Russia ¦ Nga
France ¦ Pháp
Italy ¦ Ý
Ireland ¦ Ireland
Canada ¦ Canada
South Africa ¦ Nam Phi
Japan ¦ Nhật Bản
Hungary ¦ Hungary
Singapore ¦ Singapore
China ¦ Trung Quốc
Romania ¦ Romania
Czechia ¦ Séc
Switzerland ¦ Thụy Sĩ
Poland ¦ Ba Lan
Estonia ¦ Estonia
Set library ¦ Kho bài
All countries ¦ Mọi quốc gia
Country ¦ Quốc gia
Pick one for me ¦ Chọn giúp tôi
No set matches ¦ Chưa có bài phù hợp
Choose another goal or country. ¦ Hãy chọn mục tiêu hoặc quốc gia khác.
from # countries ¦ từ $1 quốc gia
Paces assume 2:00 per 100 m. ¦ Trang đang tạm lấy tốc độ 2:00 mỗi 100 m.
Add your times ¦ Nhập thành tích
to get your own. ¦ để tính theo sức của bạn.
# rounds of ¦ $1 vòng, mỗi vòng:
Original: ¦ Bài gốc:
Source: ~ ¦ Nguồn: $1
Only a search summary of this page was read. ¦ Bài này mới được đối chiếu qua phần tóm tắt trên trang tìm kiếm.
Reps, pace and rest are scaled for you. ¦ Số lượt, tốc độ và giờ nghỉ đã tính lại cho bạn.
The coaches and swimmers are not involved with this site. ¦ Trang này không liên quan đến các huấn luyện viên và vận động viên được nêu tên.
Swim this today ¦ Bơi bài này hôm nay
I swam this ¦ Tôi đã bơi bài này
Back to the plan. ¦ Đã trở lại giáo án.
This set is your session today. ¦ Bài này là buổi bơi hôm nay của bạn.
Log my own swim ¦ Ghi buổi tự bơi
My own swim ¦ Buổi tự bơi
Two swims ¦ Hai buổi bơi
When ¦ Ngày bơi
How far ¦ Quãng đường
What kind ¦ Loại buổi
How long ¦ Thời gian
How hard ¦ Mức gắng sức
Another day ¦ Ngày khác
Mixed ¦ Nhiều loại
About # min ¦ Khoảng $1 phút
All out ¦ Hết sức
You already logged a swim that day. ¦ Bạn đã ghi một buổi trong ngày này.
The two are added together. ¦ Hai buổi sẽ được cộng lại.
Save this swim ¦ Lưu buổi bơi
# km saved. ¦ Đã lưu $1 km.
Your own swim, intensity estimated from the kind you chose ¦ Buổi tự bơi, cường độ ước tính theo loại buổi bạn chọn
Did you swim? ¦ Hôm đó bạn có bơi không?
Yes, log it ¦ Có, ghi lại
I swam something else ¦ Tôi bơi bài khác
No swim today ¦ Không bơi
All ¦ Tất cả
min ¦ phút
Idea: ¦ Ý tưởng:
Yesterday ¦ Hôm qua
Moderate ¦ Vừa
Dolphin kick, fast ¦ Uốn sóng bướm nhanh
Dolphin kick, hard ¦ Uốn sóng bướm mạnh
Dolphin kick, all out ¦ Uốn sóng bướm hết sức
Dolphin kick, very easy ¦ Uốn sóng bướm thật nhẹ
Dolphin kick, steady ¦ Uốn sóng bướm đều
Freestyle kick, fast ¦ Đập chân tự do nhanh
Freestyle kick, hard ¦ Đập chân tự do mạnh
Freestyle kick, all out ¦ Đập chân tự do hết sức
Freestyle kick, very easy ¦ Đập chân tự do thật nhẹ
Freestyle kick, steady ¦ Đập chân tự do đều
Backstroke kick, fast ¦ Đập chân ngửa nhanh
Backstroke kick, hard ¦ Đập chân ngửa mạnh
Backstroke kick, all out ¦ Đập chân ngửa hết sức
Backstroke kick, very easy ¦ Đập chân ngửa thật nhẹ
Backstroke kick, steady ¦ Đập chân ngửa đều
Breaststroke kick, fast ¦ Đạp chân ếch nhanh
Breaststroke kick, hard ¦ Đạp chân ếch mạnh
Breaststroke kick, all out ¦ Đạp chân ếch hết sức
Breaststroke kick, very easy ¦ Đạp chân ếch thật nhẹ
Breaststroke kick, steady ¦ Đạp chân ếch đều
Underwater speed ¦ Uốn sóng bướm nhanh
Full session ¦ Trọn buổi
Wake-up speed ¦ Khởi động có đoạn bơi nhanh
Power ¦ Sức mạnh
Fast finish ¦ Bơi nhanh cuối buổi
Any stroke, relaxed ¦ Bơi thả lỏng, chọn kiểu nào cũng được
Kick, drill and swim in turn ¦ Cứ 50 m đập chân, 50 m bổ trợ, 50 m bơi
Freestyle, change speed within each rep ¦ Bơi tự do, lúc nhanh lúc chậm trong từng lượt
25 m dolphin kick, 25 m swim with 5 underwater kicks off the wall ¦ 25 m uốn sóng bướm, 25 m bơi; sau mỗi lần đạp thành, uốn sóng dưới nước 5 nhịp
Underwater kick to 12.5 m, then strong kick: one rep on your side, one on your back, one on your front ¦ Mỗi 25 m: uốn sóng bướm dưới nước đến giữa bể, rồi đập chân mạnh. Lượt 1 nằm nghiêng, lượt 2 nằm ngửa, lượt 3 nằm sấp
Quick underwater kicks, then a drill you choose: 9, 7, 7, 5 kicks ¦ Uốn sóng bướm dưới nước nhịp nhanh, phần còn lại bơi bổ trợ tự chọn. Số nhịp từng lượt: 9, 7, 7, 5
Quick underwater kicks, then a drill you choose: 9, 7, 7, 5 kicks, with fins ¦ Mang chân vịt, uốn sóng bướm dưới nước nhịp nhanh, phần còn lại bơi bổ trợ tự chọn. Số nhịp từng lượt: 9, 7, 7, 5
Underwater kick all out, break out with one stroke, then easy: 9, 7, 7, 5 kicks ¦ Uốn sóng bướm dưới nước hết sức, trồi lên bằng một lần quạt tay, rồi bơi nhẹ. Số nhịp từng lượt: 9, 7, 7, 5
Underwater kick about 90% effort, break out with one stroke, then easy: 9, 7, 7, 5 kicks ¦ Uốn sóng bướm dưới nước khoảng 90% sức, trồi lên bằng một lần quạt tay, rồi bơi nhẹ. Số nhịp từng lượt: 9, 7, 7, 5
Freestyle, long strokes ¦ Bơi tự do, vươn dài, lướt xa sau mỗi lần quạt tay
# dolphin kicks, then # stroke cycles all out, easy to the wall ¦ $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay hết sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles about 90% effort, easy to the wall ¦ $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay khoảng 90% sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles all out, easy to the wall, with fins ¦ Mang chân vịt: $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay hết sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles about 90% effort, easy to the wall, with fins ¦ Mang chân vịt: $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay khoảng 90% sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles all out, easy to the wall, with paddles ¦ Mang bàn quạt: $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay hết sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles about 90% effort, easy to the wall, with paddles ¦ Mang bàn quạt: $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay khoảng 90% sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles all out, easy to the wall, with fins and paddles ¦ Mang chân vịt và bàn quạt: $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay hết sức, bơi nhẹ vào thành
# dolphin kicks, then # stroke cycles about 90% effort, easy to the wall, with fins and paddles ¦ Mang chân vịt và bàn quạt: $1 nhịp uốn sóng bướm, rồi $2 chu kỳ tay khoảng 90% sức, bơi nhẹ vào thành
all out from a push ¦ đạp thành rồi bơi hết sức
about 90% effort from a push ¦ đạp thành rồi bơi khoảng 90% sức
no gear ¦ không mang dụng cụ
hold your speed off every wall ¦ giữ tốc độ sau mỗi lần quay vòng
Round 2 should be faster than round 1. ¦ Vòng 2 phải nhanh hơn vòng 1.
Freestyle, moderate and even ¦ Bơi tự do, sức vừa phải, giữ đều
3,450 in total: 1,000 warm-up, 900 kick, 600 underwater, 300 all-out efforts, 450 fast finish, 200 easy ¦ Tổng 3.450: khởi động 1.000, bài chân 900, uốn sóng bướm 600, sức mạnh 300, bơi nhanh cuối buổi 450, thả lỏng 200
Source: the session sheet you sent. ¦ Nguồn: giáo án bạn gửi.
Its distances are read as meters. ¦ Trang tính cự ly theo mét.
Build speed ¦ Tăng tốc dần
Club session, 29 December 2026 ¦ Buổi tập câu lạc bộ, 29/12/2026
total with rest ¦ cả nghỉ
Adjust ¦ Chỉnh
Details ¦ Chi tiết
Make the plan fit you ¦ Chỉnh giáo án cho vừa sức
100 m, leave every ¦ 100 m, xuất phát mỗi
Too hard? Add time. ¦ Thấy nặng thì tăng lên.
Each session ¦ Mỗi buổi
Your goal length ¦ Độ dài bạn muốn đạt
Longer or shorter ¦ Dài hơn hoặc ngắn hơn
Swim days ¦ Ngày bơi
This week: ¦ Tuần này:
Goal and race day ¦ Mục tiêu và ngày thi
Keep at least one swim day. ¦ Cần ít nhất một ngày bơi.
Six swim days at most. ¦ Mỗi tuần bơi tối đa sáu ngày.
Very easy ¦ Rất nhẹ
Steady ¦ Vừa sức
Fast ¦ Nhanh
Shorter ¦ Ngắn hơn
15% fewer meters ¦ Bớt 15% quãng đường
Technique only, no fast reps ¦ Chỉ tập kỹ thuật, không bơi nhanh
More rest ¦ Nghỉ nhiều hơn
Choose your pace and send-off ¦ Tự chọn tốc độ và giờ xuất phát
Another main set ¦ Đổi bài chính
Same goal, different reps ¦ Cùng loại bài, khác số lượt
Pick from the library ¦ Chọn trong Kho bài
Sets from coaches worldwide ¦ Bài của nhiều huấn luyện viên
Log distance and time ¦ Ghi quãng đường và thời gian
Remove the library set ¦ Bỏ bài lấy từ kho
threshold pace per 100 m ¦ tốc độ ngưỡng mỗi 100 m
threshold pace per 100 m, estimated ¦ tốc độ ngưỡng mỗi 100 m, ước tính
Journey ¦ Hành trình
Route ¦ Chặng
Weeks ¦ Tuần
Medals ¦ Huy chương
Medals ~ ¦ Huy chương $1
Strait of Gibraltar ¦ Eo biển Gibraltar
Tsugaru Strait ¦ Eo biển Tsugaru
Cook Strait ¦ Eo biển Cook
Catalina Channel ¦ Eo biển Catalina
English Channel ¦ Eo biển Manche
North Channel ¦ Eo biển Bắc
Molokai Channel ¦ Eo biển Molokai
# km to finish the ~ ¦ Còn $1 km là qua $2
Lap # ¦ Vòng $1
week in a row ¦ tuần liên tiếp
weeks in a row ¦ tuần liên tiếp
# week(s) in a row ¦ $1 tuần liên tiếp
Best run: # week(s) ¦ Dài nhất: $1 tuần
Now ¦ Tuần này
Kept ¦ Đạt
Missed ¦ Bỏ lỡ
Rest, sick or injured ¦ Nghỉ vì ốm hoặc đau
Before you started ¦ Trước khi bắt đầu
# of # swims ¦ $1/$2 buổi
This week counts. ¦ Tuần này đã đạt.
# more swim(s) and this week counts. ¦ Bơi thêm $1 buổi là tuần này đạt.
A week counts when you swim at least half of the planned sessions, or two swims without a plan. ¦ Tuần đạt khi bạn bơi ít nhất một nửa số buổi trong giáo án, hoặc hai buổi nếu chưa có giáo án.
Rest days do not matter. ¦ Ngày nghỉ không bị trừ.
Weeks when you log being sick or strong shoulder pain are skipped, so the run goes on. ¦ Tuần nào bạn ghi là bị ốm hoặc đau vai nhiều thì được bỏ qua, chuỗi tuần không bị ngắt.
First swim ¦ Buổi đầu tiên
# swims ¦ $1 buổi bơi
# km in one session ¦ $1 km trong một buổi
# weeks in a row ¦ $1 tuần liên tiếp
# technique sessions ¦ $1 buổi kỹ thuật
8 of 10 reps on target ¦ 8/10 lượt đạt mục tiêu
Faster than your first time ¦ Nhanh hơn thành tích đầu tiên
Earned ¦ Đã đạt
You finished the ~ ¦ Bạn đã qua $1
Rate the effort ¦ Chấm mức gắng sức
See the journey ¦ Xem hành trình
Swim the seven channels ¦ Bơi qua bảy eo biển
Set up step by step ¦ Lập lại từng bước
What do you race? ¦ Bạn thi nội dung nào?
Your # m time now ¦ Thành tích $1 m hiện tại
Time now ¦ Thành tích hiện tại
A guess is fine. You can change it later. ¦ Chưa đo thì ước chừng cũng được. Sửa lại lúc nào cũng được.
About you ¦ Về bạn
I swim regularly ¦ Tôi bơi đều đặn
Never raced ¦ Chưa từng thi
I have raced ¦ Tôi từng thi đấu
Amateur or masters ¦ Giải phong trào hoặc giải theo nhóm tuổi
I train with a team ¦ Tôi tập với đội
Competitive swimmer ¦ Vận động viên thi đấu
Which days can you swim? ¦ Bạn bơi được những ngày nào?
# swim(s) a week ¦ $1 buổi mỗi tuần
Choose 1 to 6 days. ¦ Chọn từ 1 đến 6 ngày.
How much do you swim now? ¦ Hiện bạn bơi bao nhiêu?
Swims a week ¦ Số buổi mỗi tuần
100 m freestyle: how often can you leave? ¦ 100 m tự do: bạn xuất phát được mỗi bao lâu?
Not sure ¦ Chưa biết
Pick a time you could hold for 8 in a row, rest included. ¦ Chọn mức bạn giữ được 8 lượt liền, tính cả thời gian nghỉ.
In # weeks ¦ Sau $1 tuần
Pick a date ¦ Chọn ngày
No race yet? Take 12 weeks. ¦ Chưa có giải nào thì chọn 12 tuần.
Choose your goal ¦ Chọn mục tiêu
Now: ~. You can type another goal in Profile. ¦ Hiện tại: $1. Muốn số khác thì nhập trong Hồ sơ.
Your plan is ready ¦ Giáo án đã xong
Build my plan ¦ Lập giáo án
New plan made. ¦ Đã lập giáo án mới.
Within reach ¦ Dễ đạt
Gibraltar ¦ Gibraltar
Tsugaru ¦ Tsugaru
Cook ¦ Cook
Catalina ¦ Catalina
Molokai ¦ Molokai
Start analysis ¦ Phân tích xuất phát
Model ¦ Mẫu
Charts ¦ Biểu đồ
My video ¦ Video của tôi
My starts ¦ Các lần đo
Phase ¦ Giai đoạn
Ready ¦ Sẵn sàng
Push ¦ Đạp bục
Flight ¦ Bay
Entry ¦ Vào nước
Underwater ¦ Dưới nước
A model start from the block into the water ¦ Mẫu một lần xuất phát, từ bục xuống nước
Move through the start ¦ Kéo để xem từng thời điểm
Hips high, weight on the front foot. ¦ Hông cao, trọng tâm dồn lên chân trước.
Hands and back leg go first, then the front leg drives you forward. ¦ Tay và chân sau đẩy trước, rồi chân trước đạp mạnh để lao tới.
Look down and lock your arms over your ears. ¦ Cúi đầu, hai tay duỗi thẳng ép sát tai.
Hands, head, hips and feet go through the same hole. ¦ Tay, đầu, hông và chân cùng vào nước tại một điểm.
Hold the line, level out, then kick. ¦ Giữ thân thẳng, chuyển sang nằm ngang, rồi uốn sóng bướm.
Body angle ¦ Góc thân người
Hip ¦ Hông
Hips ¦ Hông
Knee ¦ Gối
Elbow ¦ Khuỷu tay
Forward speed ¦ Tốc độ lao tới
Falling speed ¦ Tốc độ rơi
Height ¦ Độ cao
Centre of mass ¦ Trọng tâm
Forward ¦ Lao tới
Falling ¦ Rơi xuống
Joint angles ¦ Góc các khớp
Measure your own start ¦ Đo lần xuất phát của bạn
Film from the side, level with the water, phone held still. Then tap a few points. ¦ Quay từ bên hông, máy ngang mặt nước và giữ yên. Sau đó chạm vài điểm trên hình.
Your height ¦ Chiều cao của bạn
Lower height ¦ Giảm chiều cao
More height ¦ Tăng chiều cao
# cm ¦ $1 cm
Video speed ¦ Tốc độ video
Slow 4× ¦ Chậm 4×
Slow 8× ¦ Chậm 8×
Go back ¦ Quay lại
Save this start ¦ Lưu lần này
Choose a video or photo ¦ Chọn video hoặc ảnh
The video stays on your device. ¦ Video chỉ nằm trên máy của bạn.
This file could not be opened. Try another one. ¦ Không mở được tệp này. Bạn thử tệp khác nhé.
Find the frame where the feet leave the block ¦ Tìm lúc bàn chân vừa rời bục
Find the frame where the fingers touch the water ¦ Tìm lúc ngón tay vừa chạm nước
Move through the video ¦ Kéo để xem video
Back 10 frames ¦ Lùi 10 khung hình
Back 1 frame ¦ Lùi 1 khung hình
Forward 1 frame ¦ Tới 1 khung hình
Forward 10 frames ¦ Tới 10 khung hình
This frame ¦ Chọn khung này
Another video ¦ Video khác
Choose a later frame. ¦ Chọn khung hình sau lúc rời bục.
Tap the front edge of the block ¦ Chạm vào mép trước của bục
Tap the hip ¦ Chạm vào hông
Tap the fingertips ¦ Chạm vào đầu ngón tay
Tap the elbow ¦ Chạm vào khuỷu tay
Tap the shoulder ¦ Chạm vào vai
Tap the knee ¦ Chạm vào đầu gối
Tap the ankle ¦ Chạm vào cổ chân
Press and hold to see it larger. ¦ Nhấn giữ để phóng to.
Result ¦ Kết quả
Fix first ¦ Sửa trước
You enter too steeply ¦ Bạn vào nước quá dốc
Push forward more than up, and aim your hands further out. ¦ Đạp về trước nhiều hơn lên cao, và đưa tay ra xa hơn.
You enter too flat ¦ Bạn vào nước quá ngang
Let your hips rise higher, then follow your hands down. ¦ Nâng hông cao hơn, rồi để thân đi theo tay xuống nước.
Your hips are bent ¦ Hông còn gập
Squeeze your stomach and glutes before your hands touch the water. ¦ Siết bụng và mông trước khi tay chạm nước.
Your arms are not in line ¦ Tay chưa thẳng với thân
Put one hand on the other and press your arms to your ears. ¦ Đặt hai bàn tay chồng lên nhau, ép bắp tay sát tai.
Your knees are bent ¦ Gối còn gập
Push until the legs are straight, then point your toes. ¦ Đạp đến khi chân thẳng hẳn, rồi duỗi mũi chân.
Your elbows are bent ¦ Khuỷu tay còn gập
Lock your elbows as soon as you leave the block. ¦ Duỗi thẳng khuỷu tay ngay khi rời bục.
A clean entry ¦ Vào nước gọn
Keep this line and work on your underwater kick. ¦ Giữ dáng này và tập thêm uốn sóng bướm.
In range ¦ Tốt
Pause ¦ Tạm dừng
Play ¦ Phát
Steep ¦ Dốc
Flat ¦ Ngang
Bent ¦ Còn gập
Entry distance ¦ Khoảng cách vào nước
Flight time ¦ Thời gian bay
Distances come from your height, so they are estimates. The camera must be side on, level and still. ¦ Khoảng cách được tính từ chiều cao của bạn nên chỉ là ước lượng. Máy quay phải ở bên hông, ngang bằng và đứng yên.
Body angle of 30 to 45° is the range given by ¦ Góc thân người từ 30 đến 45° là mức do
. The limits for the joints are this site's own. ¦ đưa ra. Mức cho các khớp do trang tự đặt.
Start saved. ¦ Đã lưu lần xuất phát.
No starts yet ¦ Chưa đo lần nào
Measure one, and the next ones will show if you improve. ¦ Đo một lần trước, các lần sau sẽ cho thấy bạn có tiến bộ không.
Your last start, against the model ¦ Lần gần nhất, so với mẫu
`;
const DAY = { Monday: 'thứ Hai', Tuesday: 'thứ Ba', Wednesday: 'thứ Tư', Thursday: 'thứ Năm', Friday: 'thứ Sáu', Saturday: 'thứ Bảy', Sunday: 'Chủ nhật', Mon: 'T2', Tue: 'T3', Wed: 'T4', Thu: 'T5', Fri: 'T6', Sat: 'T7', Sun: 'CN' };
const MON = 'JanFebMarAprMayJunJulAugSepOctNovDec', STR = 'freestyle|backstroke|breaststroke|butterfly';
/* decimal comma for quantities; swim times keep the point, as on a stopwatch */
const num = s => s.replace(/\b\d{1,3}(?:,\d{3})+\b/g, x => x.replace(/,/g, '.')).replace(/(^|[^\d:.])(\d+)\.(\d+)(?= ?(?:km|kg|%|h\b|°C|L\b|s to find|m to find|m behind|s for every|s faster every))/g, '$1$2,$3').replace(/^(\d)\.(\d)$/, '$1,$2').replace(/^(\d)\.(\d\d?)(?= (?:m|m\/s|s)$)/, '$1,$2').replace(/(km \/ \d+)\.(\d)/, '$1,$2').replace(/^(\d+)\.(\d)(?= \/ [\d,]+ km)/, '$1,$2');
const date = s => s.replace(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: (\d{4}))?$/, (_, m, y) => (y ? 'Tháng ' : 'Th') + (MON.indexOf(m) / 3 + 1) + (y ? '/' + y : '')).replace(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b(?: (\d{4}))?/g, (_, d, m, y) => d + '/' + (MON.indexOf(m) / 3 + 1) + (y ? '/' + y : '')).replace(/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/g, d => DAY[d]).replace(/(\d\/\d+) to (?=\d+\/\d)/, '$1 đến ').replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?= \d)/, d => DAY[d]);
const up = s => s && s[0].toUpperCase() + s.slice(1), low = s => /^[A-ZĐÂĂÊÔƠƯÁÀẢÃẠẤẦẨẪẬẮẰẲẴẶÉÈẺẼẸẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌỐỒỔỖỘỚỜỞỠỢÚÙỦŨỤỨỪỬỮỰÝỲỶỸỴ][^A-Z\d]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
const exact = new Map(), rules = [];
for (const l of TABLE.split('\n')) { const [a, b] = l.split(' ¦ '); if (!b) continue; const k = up(num(a));
  if (!/[#~@]|\(s\)/.test(a.replace(/href="#/g, ''))) { exact.set(k, b); exact.set(num(a), b); }
  else rules.push([new RegExp('^' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\(s\\\)/g, 's?').replace(/~/g, '(.+?)').replace(/@/g, '(' + STR + ')').replace(/(href=")?#/g, (m, h) => h ? m : '(\\d[\\d.,:]*)') + '$', 'i'), b, (a.match(/~/g) || []).length]); }
rules.sort((a, b) => a[2] - b[2]);
const memo = new Map(), missing = new Set();
const one = s => { const k = up(s); if (exact.has(s)) return exact.get(s); if (exact.has(k)) return exact.get(k);
  for (const [r, b] of rules) { const m = r.exec(k); if (!m) continue; const v = m.slice(1).map(x => /^\d[\d.,:]*$/.test(x) ? x : tr(x)); if (v.includes(null)) continue; return b.replace(/\$(\d)/g, (_, i, at) => at && !/[.!?] $/.test(b.slice(0, at)) ? (/^(CSS|Z\d|RPE|VO2|Masters)/.test(v[i - 1]) ? v[i - 1] : low(v[i - 1])) : v[i - 1]); }
  if (DAY[s]) return DAY[s]; const d = date(s); if (d !== s && !/[A-Za-z]{3}/.test(d.replace(/thứ (Hai|Ba|Tư|Năm|Sáu|Bảy)|Chủ nhật|Tháng/g, ''))) return d;
  if (/^[^A-Za-z]*$|^[AS]\$[\d.,]+$/.test(s) || /^(CSS|RPE|SWOLF|Z[1-5]|EN|VI|s|m|km|kg|HIIT|USRPT|x)?[ \d.,:/×°%()+-]*(CSS|RPE|m|km|s|kg|m\/s|s\/25 m|ICS)?$/.test(s)) return s;
  return null; };
/* a whole string, or sentence by sentence, or a comma list; null when nothing fits */
const tr = s => { if (memo.has(s)) return memo.get(s); let r = one(s);
  if (r == null) for (const [cut, glue] of [[/(?<=[.!?]) (?=[A-Z\d])/, ' '], [/, /, ', ']]) { const p = s.split(cut); if (p.length < 2) continue; const q = p.map(tr); if (!q.includes(null)) { r = q.map((x, i) => i && glue === ', ' ? low(x) : x).join(glue); break; } }
  if (r != null && /^[A-Z]/.test(s)) r = up(r); else if (r != null && /^[a-z]/.test(s)) r = low(r); if (memo.size > 6000) memo.clear(); memo.set(s, r); return r; };
const say = s => { const t = String(s).replace(/\s+/g, ' ').trim(); if (!t) return s; let r = tr(num(t)); if (r == null) { if (/[A-Za-z]{2}/.test(t)) missing.add(t); return s; } r = r.replace(/^(Tự do|Ngửa|Ếch|Bướm)(?=[ ,]|$)/, x => 'Bơi ' + x.toLowerCase()).replace(/(: |rồi 25 m )(tự do|ngửa|ếch|bướm)(?= |,)/, '$1bơi $2'); return String(s).replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + r + b); };

let lang = 'en'; try { lang = localStorage.getItem('boi.l') || (/^vi/i.test(navigator.language) ? 'vi' : 'en'); } catch {}
const ATTR = ['aria-label', 'placeholder', 'alt'], BLOCK = 'script,style,textarea,[translate=no]';
const dec = (n, s) => n.parentElement?.closest('[data-dc]') ? s.replace(/(^|[^\d:.])(\d+)\.(\d{1,2})(?![\d:]|\.\d)/g, '$1$2,$3') : s;
const text = n => { if (!/[A-Za-z]|\d,\d{3}|\d\.\d/.test(n.data) || n._vi === n.data) return; const v = dec(n, say(n.data)); if (v !== n.data) { n._en = n.data; n._vi = n.data = v; } else n._vi = undefined; };
const attrs = e => { for (const a of ATTR) { const x = e.getAttribute(a); if (!x || e['_v' + a] === x) continue; const v = say(x); if (v !== x) { e['_e' + a] = x; e['_v' + a] = v; e.setAttribute(a, v); } } };
const walk = n => { if (n.nodeType === 3) { if (n.parentElement && !n.parentElement.closest(BLOCK)) text(n); return; } if (n.nodeType !== 1 || n.closest(BLOCK) && !n.matches('textarea')) return; attrs(n); if (n.matches('textarea')) return;
  if (/^(H2|P|SPAN)$/.test(n.tagName) && n.querySelector('a,em,br') && n._vh !== n.innerHTML) { const h = n.innerHTML, v = tr(num(h.replace(/\s+/g, ' ').trim())); if (v && v !== h) { n._eh = h; n.innerHTML = v; n._vh = n.innerHTML; return; } }
  if (n._vh && n._vh === n.innerHTML) return; [...n.childNodes].forEach(walk); };
const back = n => { if (n.nodeType === 3) { if (n._vi !== undefined && n._vi === n.data) n.data = n._en; n._vi = undefined; return; } if (n.nodeType !== 1) return; for (const a of ATTR) if (n['_v' + a] && n['_v' + a] === n.getAttribute(a)) { n.setAttribute(a, n['_e' + a]); n['_v' + a] = null; } if (n._vh && n._vh === n.innerHTML) { n.innerHTML = n._eh; n._vh = null; return; } [...n.childNodes].forEach(back); };
const opt = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR };
const seer = typeof MutationObserver === 'function' && new MutationObserver(L => { for (const m of L) if (m.type === 'childList') if (/^(H2|P|SPAN)$/.test(m.target.tagName) && m.target.isConnected) walk(m.target); else m.addedNodes.forEach(n => n.isConnected && walk(n)); else if (m.type === 'attributes') attrs(m.target); else m.target.isConnected && walk(m.target); seer.takeRecords(); });
const mark = () => { document.documentElement.lang = lang; document.querySelectorAll('.lg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang)); };
const set = l => { lang = l; try { localStorage.setItem('boi.l', l); } catch {} seer.disconnect(); if (l === 'vi') { walk(document.body); seer.observe(document.body, opt); } else back(document.body); mark(); };
return { start() { document.addEventListener('click', e => { const b = e.target.closest('.lg button'); if (b && b.dataset.l !== lang) set(b.dataset.l); }); if (lang === 'vi') set('vi'); else mark(); }, t: s => lang === 'vi' ? say(s) : s, set, missing, tr: s => tr(num(s)) };
})();
if (typeof document !== 'undefined') Lang.start();
if (typeof module !== 'undefined') module.exports = Lang;
