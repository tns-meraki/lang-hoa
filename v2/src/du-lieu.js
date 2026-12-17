// Dữ liệu tách từ lang-hoa.html. Giữ nguyên mã (bin, rosie, hoami…) vì bản lưu của người chơi dùng các mã này.
// HOA: cot = cột trong hinh/hoa.png, ngay = số ngày có tưới để nở, hat = giá hạt, gia = giá mỗi bông, hiem = giá mở khóa, sieu = chỉ ra từ hạt thần bí.
export const HOA={
 hoami: {
  ten: "Cúc họa mi",
  y: "trắng · chân thành, xin lỗi",
  hat: 1,
  gia: 10,
  ngay: 1,
  cot: 2},
 camchuong: {
  ten: "Tulip hồng",
  y: "hồng · biết ơn, quan tâm",
  hat: 2,
  gia: 14,
  ngay: 2,
  cot: 7},
 huongduong: {
  ten: "Hướng dương",
  y: "vàng · niềm vui, hy vọng",
  hat: 2,
  gia: 16,
  ngay: 2,
  cot: 3},
 oaihuong: {
  ten: "Oải hương",
  y: "tím · nhớ nhung, bình yên",
  hat: 2,
  gia: 16,
  ngay: 2,
  cot: 5},
 tulip: {
  ten: "Hoa ly",
  y: "cam · chúc mừng, khởi đầu mới",
  hat: 2,
  gia: 18,
  ngay: 2,
  cot: 1},
 hong: {
  ten: "Hoa hồng",
  y: "đỏ · tình yêu",
  hat: 3,
  gia: 25,
  ngay: 3,
  cot: 0},
 camtucau: {
  ten: "Cẩm tú cầu",
  y: "xanh · cảm thông, gắn bó",
  hat: 4,
  gia: 30,
  ngay: 3,
  cot: 4,
  hiem: 80},
 sen: {
  ten: "Sen",
  y: "hồng · thanh cao, an yên",
  hat: 5,
  gia: 35,
  ngay: 3,
  cot: 8,
  hiem: 120},
 maudon: {
  ten: "Mẫu đơn",
  y: "tím · sang trọng, hạnh phúc trọn vẹn",
  hat: 5,
  gia: 40,
  ngay: 3,
  cot: 6,
  hiem: 150},
 hongxanh: {
  ten: "Hồng xanh",
  y: "xanh lam · điều kỳ diệu",
  hat: 0,
  gia: 80,
  ngay: 3,
  cot: 9,
  sieu: 1,
  goi: "Nghe nói nở sau cơn mưa đêm…"},
 senvang: {
  ten: "Sen vàng",
  y: "vàng kim · phú quý, an lành",
  hat: 0,
  gia: 90,
  ngay: 3,
  cot: 10,
  sieu: 1,
  goi: "Nghe nói nở giữa mặt hồ lặng…"},
 cauvong: {
  ten: "Hoa cầu vồng",
  y: "bảy sắc · ước mơ thành thật",
  hat: 0,
  gia: 120,
  ngay: 4,
  cot: 11,
  sieu: 1,
  goi: "Nghe nói nở dưới bảy sắc cầu vồng…"},
 hdbac: {
  ten: "Hướng dương ngọc",
  y: "xanh ngọc · hy vọng không tắt, sáng cả đêm dài",
  hat: 0,
  gia: 100,
  ngay: 3,
  cot: 12,
  sieu: 1,
  goi: "Nghe nói nở dưới ánh trăng…"},
 oaihh: {
  ten: "Oải hương hoàng hôn",
  y: "hồng tím · hẹn ngày gặp lại",
  hat: 0,
  gia: 100,
  ngay: 3,
  cot: 13,
  sieu: 1,
  goi: "Nghe nói chỉ nở lúc chiều tà…"},
 lanlua: {
  ten: "Lan lửa",
  y: "đỏ cam · đam mê, can đảm bắt đầu lại",
  hat: 0,
  gia: 130,
  ngay: 4,
  cot: 14,
  sieu: 1,
  goi: "Nghe nói nở bên bếp lửa ấm…"}
};
// KHACH: o = ô đứng trong làng, mo = ngày đầu có chuyện, chuyen = 2 chương, tiem = cửa hàng họ trông.
export const KHACH={
 bin: {
  ten: "Đạt",
  o: [18,10
  ],
  mo: 1,
  chuyen: [{v: "Em lỡ làm gãy cây thước của Na, giờ Na không thèm nhìn em luôn. Na thích màu vàng. Mà em đập heo đất chỉ được có 50 nghìn thôi…",hop: ["huongduong","hoami"],n: 3,tien: 50,tot: "Vàng quá trời! Na mà không hết giận là em… em đập thêm con heo nữa!",duoc: "Dạ… chắc Na cũng thích. Em chạy qua nhà Na liền đây!",te: "Ủa, có phải màu Na thích không ta… Thôi em cứ thử vậy."},{v: "Tụi em làm hòa rồi! Na còn cho em mượn thước mới nữa. Nhưng mai Na chuyển ra Đà Nẵng rồi. Em muốn Na nhớ em thiệt lâu.",b: "Na vẫn còn giận chút xíu, nhưng có cười. Mà mai Na chuyển ra Đà Nẵng rồi. Em muốn Na nhớ em thiệt lâu.",hop: ["oaihuong","huongduong"],n: 3,tien: 60,tot: "Na nói sẽ ép một bông vào vở. Hè này ba cho em ra Đà Nẵng chơi đó!",duoc: "Na ôm bó hoa suốt lúc lên xe. Em vẫy tay tới khi không thấy xe nữa.",te: "Na nhận rồi mà Na khóc. Chắc tại em, không phải tại hoa đâu."}
  ]},
 batu: {
  ten: "Bà Tư",
  o: [15,6
  ],
  mo: 2,
  chuyen: [{v: "Ông nhà tôi mất ba năm rồi. Hồi xưa ổng hay ngồi dưới giàn hoa tím, chờ tôi đi chợ về. Sắp tới giỗ ổng. Gói cho tôi bó nào nhẹ nhàng, trang nhã thôi nghen.",hop: ["oaihuong","hoami","sen"],ky: ["hong","tulip"],n: 4,tien: 90,giay: "trang",tot: "Màu tím này… y như giàn hoa năm đó. Ổng mà thấy chắc ổng cười.",duoc: "Được rồi, vậy là ấm cúng rồi. Cảm ơn nghen.",te: "Hơi rực rỡ so với ngày giỗ… Mà thôi, ổng cũng không khó tính đâu."},{v: "Tôi dọn tủ, thấy lá thư ổng viết hồi hai mươi tuổi. Ổng hứa mỗi năm tặng tôi một bó hoa của người yêu nhau, mà nghèo quá, chưa lần nào mua được. Năm nay tôi tự mua, thay ổng. Gói cho ngọt ngào vô nghen.",hop: ["hong"],n: 3,tien: 100,giay: "hong",tot: "Sáu mươi năm mới nhận được. Ông già này, hứa là giữ lời thiệt.",duoc: "Đẹp. Tôi để cạnh lá thư của ổng.",te: "Không giống trong thư lắm… Nhưng có hoa trong nhà là vui rồi."}
  ]},
 khoa: {
  ten: "Khoa",
  o: [25,10
  ],
  mo: 2,
  chuyen: [{v: "Tôi… ờ… để ý một người ở quán cà phê đầu làng. Mới biết tên thôi. Muốn làm quen, mà đừng gói gì làm người ta hoảng nha. Mộc mạc thôi.",hop: ["tulip","hoami"],ky: ["hong"],n: 3,tien: 70,giay: "nau",tot: "Nhìn… bình thường một cách rất đẹp. Tôi đi đây. Không, từ từ. Rồi, tôi đi đây!",duoc: "Ổn. Tôi nghĩ là ổn. Ổn mà ha?",te: "Cái này… có hơi giống cầu hôn không? Thôi lỡ rồi, liều vậy."},{v: "Cô ấy tên Vy, và cô ấy để bó hoa ngay quầy thu ngân cả tuần! Tối nay tụi tôi hẹn lần thứ năm. Lần này tôi muốn nói thẳng lòng mình, lãng mạn hết mức.",b: "Bó lần trước hơi lạ, nhưng nhờ vậy cô ấy nhớ mặt tôi! Cô ấy tên Vy. Tối nay tụi tôi hẹn lần thứ năm, tôi muốn nói thẳng lòng mình, lãng mạn hết mức.",hop: ["hong","maudon"],n: 4,tien: 120,giay: "hong",tot: "Vy nói \"ừ\" trước khi tôi kịp nói hết câu!",duoc: "Tôi nói lắp ba lần, nhưng Vy cười. Vậy là được rồi ha?",te: "Vy hỏi bó hoa này nghĩa là gì. Tôi giải thích mất nửa tiếng. Mà… Vy nghe hết."}
  ]},
 hanh: {
  ten: "Hạnh",
  o: [11,15
  ],
  mo: 3,
  chuyen: [{v: "Mẹ chị ở quê, cả đời chưa ai tặng hoa. Chị gọi về, mẹ bảo \"mua chi cho tốn\". Nhưng chị vẫn muốn gửi để cảm ơn mẹ. Mẹ không thích lòe loẹt đâu, giản dị thôi.",hop: ["camchuong"],n: 4,tien: 70,giay: "nau",tot: "Đúng kiểu mẹ rồi. Thế nào mẹ cũng la chị, rồi đem khoe cả xóm.",duoc: "Đẹp lắm. Chị ra bến xe gửi cho kịp chuyến chiều.",te: "Ừm, chắc mẹ sẽ hỏi hoa gì đây… Thôi, có lòng là được."},{v: "Mẹ chụp bó hoa gửi cho cả họ xem! Tuần sau mẹ lên mổ mắt. Chị muốn lúc tháo băng ra, thứ đầu tiên mẹ thấy là cái gì đó thật tươi sáng.",b: "Mẹ nói hoa lạ quá, nhưng vẫn cắm đến lúc tàn. Tuần sau mẹ lên mổ mắt. Chị muốn lúc tháo băng ra, thứ đầu tiên mẹ thấy là cái gì đó thật tươi sáng.",hop: ["huongduong","tulip"],n: 4,tien: 90,tot: "Mẹ mở mắt ra, im một hồi rồi nói: \"Trời ơi, sáng quá con.\"",duoc: "Mẹ thấy rõ rồi! Mẹ đếm từng bông cho chị nghe.",te: "Mẹ nhìn hoa, rồi nhìn chị: \"Sao con ốm vậy?\". Thấy rõ rồi đó!"}
  ]},
 lam: {
  ten: "Mr. Liam",
  o: [28,16
  ],
  mo: 3,
  chuyen: [{v: "Tuần này tôi dạy buổi cuối. Tôi muốn tặng hoa cho cô lao công. Ba mươi năm, sáng nào cô cũng mở cửa lớp trước khi tôi đến. Cô ấy mộc mạc lắm, đừng kiểu cách quá.",hop: ["camchuong","hoami","camtucau"],n: 4,tien: 60,giay: "nau",tot: "Ba mươi năm mới nói được một câu cảm ơn đàng hoàng. Cảm ơn tiệm nhé.",duoc: "Tốt lắm. Tôi sẽ đến trường thật sớm, mở cửa trước cô ấy một lần.",te: "Hơi trịnh trọng… Nhưng chắc cô ấy hiểu ý tôi."},{v: "Về hưu rồi mà sáng nào cũng dậy lúc năm giờ, chẳng biết đi đâu. Nên tôi vừa nhận dạy chữ cho tụi nhỏ trong làng. Cho tôi một bó đặt lên bàn, mừng ngày khai giảng.",hop: ["tulip","huongduong"],n: 5,tien: 100,tot: "Mười một đứa nhỏ, một cái bảng, một bó hoa. Trường của tôi đó.",duoc: "Tụi nhỏ giành nhau thay nước cho bình hoa.",te: "Có đứa hỏi \"thầy ơi sao hoa buồn vậy\". Thế là thành bài tập đọc đầu tiên."}
  ]},
 mai: {
  ten: "Mai",
  o: [22,21
  ],
  mo: 4,
  chuyen: [{v: "Phòng trọ mình không có cửa sổ. Dạo này đêm nào mình cũng thức tới sáng. Mình chỉ muốn có chút gì đó dịu lại, để thở. Gói đơn giản thôi ạ.",hop: ["oaihuong"],n: 3,tien: 50,giay: "nau",tot: "Thơm quá… Tự nhiên thấy căn phòng không chật nữa.",duoc: "Dễ thương ghê. Mình để cạnh gối.",te: "Đẹp, mà hơi… nhiều năng lượng. Chắc mình để ngoài hành lang."},{v: "Mình ngủ được rồi! Mình còn đậu phỏng vấn nữa!! Cuối tuần mình dọn sang phòng có cửa sổ. Mình muốn tự chúc mừng mình, càng rực rỡ càng tốt!",b: "Mình tập ngủ lại được rồi! Mình còn đậu phỏng vấn nữa!! Cuối tuần mình dọn sang phòng có cửa sổ. Mình muốn tự chúc mừng mình, càng rực rỡ càng tốt!",hop: ["tulip","huongduong","hong"],n: 5,tien: 120,tot: "Để ngay cửa sổ! Người ta đi ngang ngoài đường cũng thấy!",duoc: "Nắng chiếu vô bó hoa đẹp xỉu luôn.",te: "Hơi trầm, nhưng có nắng rồi thì cái gì cũng sáng."}
  ]},
 chuba: {
  ten: "Uncle Bob",
  o: [34,13
  ],
  mo: 4,
  chuyen: [{v: "Có con mèo hoang theo chú giao hàng cả năm nay. Hôm qua nó đi rồi. Chú chôn nó dưới gốc cây đầu làng. Kỳ không, tự nhiên muốn có ít hoa cho nó. Giản dị thôi, nó là mèo mà.",hop: ["hoami","oaihuong","sen"],ky: ["hong"],n: 3,tien: 60,giay: "nau",tot: "Ừ. Vậy là nó có chỗ nằm đẹp nhất cái làng này rồi.",duoc: "Cảm ơn nha. Chú đặt dưới gốc cây.",te: "Nó mà thấy chắc nó nhai luôn… Vậy cũng vui."},{v: "Sáng nay có con mèo con ngủ trong thùng hàng của chú. Vàng khè, y như cục nắng. Chú đặt tên nó là Nắng. Mua hoa cho nó… thôi, mua cho chú đi.",hop: ["huongduong"],n: 3,tien: 60,tot: "Con Nắng ngồi cạnh bó hoa, chú nhìn hoài không biết đâu là hoa.",duoc: "Nó ngửi một cái rồi ngủ. Chắc là ưng.",te: "Nó đẩy bình hoa xuống đất rồi. Đúng là mèo."}
  ]},
 diem: {
  ten: "Mrs. Diana",
  o: [9,19
  ],
  mo: 5,
  chuyen: [{v: "Con gái tôi cưới. Nó không mời tôi, tôi tự biết thôi. Gửi một bó đến chúc mừng, gói cho trang nhã. Đừng ghi tên người gửi.",hop: ["tulip","camchuong","maudon"],ky: ["oaihuong"],n: 5,tien: 120,giay: "trang",tot: "…Được. Rất được. Gửi đi, trước khi tôi đổi ý.",duoc: "Tạm ổn. Cảm ơn.",te: "Tôi không chắc đây là thứ người ta mang đến đám cưới."},{v: "Nó biết là hoa của tôi. Nó nói ngoài tôi ra chẳng ai im lặng kiểu đó. Chủ nhật này nó về ăn cơm. Tôi… không giỏi nói lời xin lỗi. Đừng gói sang quá, nó ghét kiểu cách.",b: "Bó hoa hơi lạ nên nó đoán ra ngay là tôi. Chủ nhật này nó về ăn cơm. Tôi… không giỏi nói lời xin lỗi. Đừng gói sang quá, nó ghét kiểu cách.",hop: ["hoami","camtucau"],n: 5,tien: 90,giay: "nau",tot: "Nó cắm hoa vào bình, rồi lấy thêm một cái chén. Tôi không phải nói câu nào cả.",duoc: "Nó ở lại đến tối. Lâu rồi nhà mới có tiếng người.",te: "Nó hỏi \"mẹ mua hoa chi vậy\". Tôi đành phải nói ra. Có khi vậy lại hay."}
  ]},
 rosie: {
  ten: "Trà",
  o: [12,9
  ],
  mo: 6,
  chuyen: [{v: "Tiệm bánh của mình mở cửa sáng mai! Cả tuần nay mình thức dậy từ bốn giờ để nhào bột. Mình muốn đặt một bó nhỏ cạnh quầy, nhìn cho ấm lòng. Đừng nồng quá, át mất mùi bánh nướng.",hop: ["hoami","camchuong","huongduong"],ky: ["tulip"],n: 3,tien: 60,giay: "nau",tot: "Đặt cạnh quầy rồi! Khách đầu tiên bước vô, chưa mua bánh đã hỏi mua hoa.",duoc: "Xinh ghê. Mình để cạnh quầy, xa lò một chút kẻo hoa chín luôn.",te: "Hơi nồng so với mùi bánh… Nhưng thôi, bánh với hoa tranh nhau thơm cũng vui."},{v: "Tiệm có khách quen rồi! Chiều nào cũng có một bà cụ ghé mua đúng một cái bánh bông lan, ngồi cả buổi mà không nói gì. Hôm nay bà để quên cây dù. Mình muốn gửi bà một bó, kèm cây dù, mong bà ghé lại.",b: "Bó lần trước hơi lạ, mà khách vẫn khen tiệm thơm. Chiều nào cũng có một bà cụ ghé mua đúng một cái bánh bông lan, ngồi cả buổi không nói gì. Hôm nay bà để quên cây dù. Mình muốn gửi bà một bó, kèm cây dù.",hop: ["oaihuong","hoami","camchuong"],n: 4,tien: 80,giay: "trang",tot: "Bà nhận dù, nhận hoa, rồi gọi thêm hai cái bánh. Một cho bà, một cho cái ghế đối diện.",duoc: "Bà cười, bảo mai ghé. Mình để sẵn một cái bánh còn ấm.",te: "Bà nhìn bó hoa rồi nhìn mình: \"Bánh ngon hơn hoa đó, con.\" Mình cười, nhưng ghi nhớ."}
  ]},
 theo: {
  ten: "Vũ",
  o: [31,19
  ],
  mo: 7,
  chuyen: [{v: "Tôi chơi đàn ở góc chợ ba năm rồi, toàn chó mèo đứng nghe. Tối nay là buổi diễn đầu tiên trong quán, có mái che hẳn hoi! Gói cho tôi bó nào gọn gọn, cầm lên sân khấu cho đỡ run tay.",hop: ["huongduong","tulip"],n: 3,tien: 70,giay: "nau",tot: "Tay hết run rồi! Chân thì còn, mà chân run đàn vẫn kêu.",duoc: "Ổn! Tôi giấu bó hoa sau lưng, tới bài thứ ba mới dám lôi ra.",te: "Hơi lạc quẻ với cây đàn cũ của tôi… Nhưng làm tôi cười, mà cười thì bớt run."},{v: "Quán giữ tôi lại mỗi tối thứ Bảy. Có một cô bé đứng nghe từ đầu tới cuối, tuần nào cũng vậy, mà chưa lần nào bỏ tiền vô hộp đàn. Tôi muốn tặng em một bó, để em mang về cái gì đó.",b: "Buổi đầu tôi chơi sai hai nốt mà quán vẫn giữ tôi lại mỗi tối thứ Bảy. Có một cô bé đứng nghe từ đầu tới cuối, tuần nào cũng vậy, chưa lần nào bỏ tiền vô hộp đàn. Tôi muốn tặng em một bó.",hop: ["oaihuong","camchuong","hoami"],n: 3,tien: 60,giay: "hong",tot: "Em nói về nhà sẽ tập đàn bằng cái lược! Tôi dặn nhẹ tay, kẻo gãy răng lược.",duoc: "Em nhận bó hoa bằng hai tay, như đang nhận một cây đàn.",te: "Em hỏi \"hoa này có hát được không anh\". Tôi đành hát cho em nghe một bài."}
  ]},
 finn: {
  ten: "Chú Ba",
  o: [25,18
  ],
  mo: 8,
  chuyen: [{v: "Ba mươi năm đánh cá ngoài sông, giờ lên bờ ngồi câu cái hồ nhỏ này, cá cắn hay không cũng được. Hôm qua có thằng nhỏ hỏi tôi câu cá để làm gì. Tôi chịu, không trả lời được. Gói giùm tôi bó nào hợp với nước, đặt cạnh bờ hồ thôi.",hop: ["sen","hoami","oaihuong"],n: 3,tien: 70,giay: "nau",tot: "Đặt ở bờ rồi. Cá không cắn cũng được, hồ đẹp thế này mà.",duoc: "Được rồi. Ngồi cạnh nó, câu cá không còn thấy chán.",te: "Hơi chói so với mặt hồ… Mà thôi, biết đâu cá thích màu."},{v: "Thằng nhỏ hôm trước quay lại, ngồi cạnh tôi cả chiều, tôi dạy nó thắt dây câu. Nó nói lớn lên muốn câu được con cá chép to nhất hồ. Sáng nay nó ngã xe, trầy hết đầu gối. Gói cho nó bó hoa vui vui, tôi nhờ người đem qua nhà.",b: "Bó hoa lần trước hơi lạ, nhưng thằng nhỏ vẫn thích, còn đòi xin thêm một bông. Hôm nay nó ngã xe, trầy hết đầu gối. Gói cho nó bó hoa vui vui, tôi nhờ người đem qua nhà.",hop: ["huongduong","hoami","camchuong"],n: 4,tien: 80,tot: "Nó khoe cả xóm cái đầu gối trầy, kèm một bông hoa. Tôi nghe mà cười muốn rớt cần câu.",duoc: "Nghe nói nó cắm hoa vô cái lon rồi để cạnh cần câu. Vậy là ưng.",te: "Nó nhìn hoa rồi hỏi \"ăn được không ông\". Tôi giải thích hoa không ăn được. Nó vẫn giữ."}
  ]},
 olive: {
  ten: "Ngọc",
  o: [32,8
  ],
  mo: 1,
  tiem: "hat",
  chuyen: []},
 marco: {
  ten: "Hùng",
  o: [33,26
  ],
  mo: 1,
  tiem: "dung",
  chuyen: []},
 iris: {
  ten: "Nhung",
  o: [9,26
  ],
  mo: 1,
  tiem: "tri",
  chuyen: []},
 jade: {
  ten: "Huyền",
  o: [37,23
  ],
  mo: 1,
  tiem: "nha3",
  chuyen: []}
};
export const THICH={
 bin: "huongduong",
 batu: "oaihuong",
 khoa: "hong",
 hanh: "camchuong",
 lam: "hoami",
 mai: "camtucau",
 chuba: "tulip",
 diem: "sen",
 rosie: "hoami",
 theo: "oaihuong",
 finn: "sen",
 olive: "tulip",
 marco: "huongduong",
 iris: "maudon",
 jade: "camchuong"
};
export const IDS=Object.keys(KHACH);
export const TROI={nang:'Nắng',may:'Nhiều mây',mua:'Mưa',gat:'Nắng gắt'};
export const MUA=[{ten:'Xuân',hoa:['hoami','camchuong','tulip']},{ten:'Hạ',hoa:['huongduong','sen','hong']},{ten:'Thu',hoa:['oaihuong','camtucau','maudon']},{ten:'Đông',hoa:['hoami','hong','camtucau']}];
export const NGAY_MOI_MUA=3;
export const T=16;
export const MANH=[[3,3],[11,3],[3,8],[11,8]],MANH_GIA=[0,60,90,120]; // 4 mảnh đất 4×4 trong vườn
