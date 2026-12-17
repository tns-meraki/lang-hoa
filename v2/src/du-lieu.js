// Dữ liệu game. Giữ nguyên các mã (bin, rosie, hoami, khungAnh…) vì bản lưu của người chơi dùng chúng.
export const T=16; // cỡ ô gạch
// cot = cột trong hinh/hoa.png, ngay = số ngày có tưới để nở, hat = giá hạt, gia = giá mỗi bông, hiem = giá mở khóa, sieu = chỉ ra từ hạt thần bí, goi = gợi ý trong sổ hoa.
export const HOA={
 hoami:{ten:'Cúc họa mi',y:'trắng · chân thành, xin lỗi',hat:1,gia:10,ngay:1,cot:2},
 camchuong:{ten:'Tulip hồng',y:'hồng · biết ơn, quan tâm',hat:2,gia:14,ngay:2,cot:7},
 huongduong:{ten:'Hướng dương',y:'vàng · niềm vui, hy vọng',hat:2,gia:16,ngay:2,cot:3},
 oaihuong:{ten:'Oải hương',y:'tím · nhớ nhung, bình yên',hat:2,gia:16,ngay:2,cot:5},
 tulip:{ten:'Hoa ly',y:'cam · chúc mừng, khởi đầu mới',hat:2,gia:18,ngay:2,cot:1},
 hong:{ten:'Hoa hồng',y:'đỏ · tình yêu',hat:3,gia:25,ngay:3,cot:0},
 camtucau:{ten:'Cẩm tú cầu',y:'xanh · cảm thông, gắn bó',hat:4,gia:30,ngay:3,cot:4,hiem:80},
 sen:{ten:'Sen',y:'hồng · thanh cao, an yên',hat:5,gia:35,ngay:3,cot:8,hiem:120},
 maudon:{ten:'Mẫu đơn',y:'tím · sang trọng, hạnh phúc trọn vẹn',hat:5,gia:40,ngay:3,cot:6,hiem:150},
 hongxanh:{ten:'Hồng xanh',y:'xanh lam · điều kỳ diệu',hat:0,gia:80,ngay:3,cot:9,sieu:1,goi:'Nghe nói nở sau cơn mưa đêm…'},
 senvang:{ten:'Sen vàng',y:'vàng kim · phú quý, an lành',hat:0,gia:90,ngay:3,cot:10,sieu:1,goi:'Nghe nói nở giữa mặt hồ lặng…'},
 cauvong:{ten:'Hoa cầu vồng',y:'bảy sắc · ước mơ thành thật',hat:0,gia:120,ngay:4,cot:11,sieu:1,goi:'Nghe nói nở dưới bảy sắc cầu vồng…'},
 hdbac:{ten:'Hướng dương ngọc',y:'xanh ngọc · hy vọng không tắt, sáng cả đêm dài',hat:0,gia:100,ngay:3,cot:12,sieu:1,goi:'Nghe nói nở dưới ánh trăng…'},
 oaihh:{ten:'Oải hương hoàng hôn',y:'hồng tím · hẹn ngày gặp lại',hat:0,gia:100,ngay:3,cot:13,sieu:1,goi:'Nghe nói chỉ nở lúc chiều tà…'},
 lanlua:{ten:'Lan lửa',y:'đỏ cam · đam mê, can đảm bắt đầu lại',hat:0,gia:130,ngay:4,cot:14,sieu:1,goi:'Nghe nói nở bên bếp lửa ấm…'}
};
export const SIEU=Object.keys(HOA).filter(f=>HOA[f].sieu),THUONG=Object.keys(HOA).filter(f=>!HOA[f].sieu),BST=[...THUONG,...SIEU]; // BST: loài có thể nở từ hạt thần bí
export const TI_LE=[['hongxanh',.0875],['senvang',.0875],['hdbac',.0875],['oaihh',.0875],['lanlua',.05],['cauvong',.05]];
export const GIA_THANBI=25;
export const TROI={nang:'Nắng',may:'Nhiều mây',mua:'Mưa',gat:'Nắng gắt'};
export const MUA=[{ten:'Xuân',hoa:['hoami','camchuong','tulip']},{ten:'Hạ',hoa:['huongduong','sen','hong']},{ten:'Thu',hoa:['oaihuong','camtucau','maudon']},{ten:'Đông',hoa:['hoami','hong','camtucau']}];
export const NGAY_MOI_MUA=3;
export const MANH=[[3,3],[11,3],[3,8],[11,8]],MANH_GIA=[0,60,90,120]; // 4 mảnh đất 4×4 trong vườn
// Dân làng. o = ô đứng, mo = ngày đầu có chuyện, tiem = mã nhà họ trông. chuyen = 2 chương: v lời nhờ (b nếu chương trước làm chưa tốt), hop hoa hợp, ky hoa tránh, n số bông tối thiểu, tien ngân sách, giay giấy hợp, tot/duoc/te lời đáp 3/2/1 tim.
export const KHACH={
 bin:{ten:'Đạt',o:[18,10],mo:1,chuyen:[{v:'Em lỡ làm gãy cây thước của Na, giờ Na không thèm nhìn em luôn. Na thích màu vàng. Mà em đập heo đất chỉ được có 50 nghìn thôi…',hop:['huongduong','hoami'],n:3,tien:50,tot:'Vàng quá trời! Na mà không hết giận là em… em đập thêm con heo nữa!',duoc:'Dạ… chắc Na cũng thích. Em chạy qua nhà Na liền đây!',te:'Ủa, có phải màu Na thích không ta… Thôi em cứ thử vậy.'},{v:'Tụi em làm hòa rồi! Na còn cho em mượn thước mới nữa. Nhưng mai Na chuyển ra Đà Nẵng rồi. Em muốn Na nhớ em thiệt lâu.',b:'Na vẫn còn giận chút xíu, nhưng có cười. Mà mai Na chuyển ra Đà Nẵng rồi. Em muốn Na nhớ em thiệt lâu.',hop:['oaihuong','huongduong'],n:3,tien:60,tot:'Na nói sẽ ép một bông vào vở. Hè này ba cho em ra Đà Nẵng chơi đó!',duoc:'Na ôm bó hoa suốt lúc lên xe. Em vẫy tay tới khi không thấy xe nữa.',te:'Na nhận rồi mà Na khóc. Chắc tại em, không phải tại hoa đâu.'}]},
 batu:{ten:'Bà Tư',o:[15,6],mo:2,chuyen:[{v:'Ông nhà tôi mất ba năm rồi. Hồi xưa ổng hay ngồi dưới giàn hoa tím, chờ tôi đi chợ về. Sắp tới giỗ ổng. Gói cho tôi bó nào nhẹ nhàng, trang nhã thôi nghen.',hop:['oaihuong','hoami','sen'],ky:['hong','tulip'],n:4,tien:90,giay:'trang',tot:'Màu tím này… y như giàn hoa năm đó. Ổng mà thấy chắc ổng cười.',duoc:'Được rồi, vậy là ấm cúng rồi. Cảm ơn nghen.',te:'Hơi rực rỡ so với ngày giỗ… Mà thôi, ổng cũng không khó tính đâu.'},{v:'Tôi dọn tủ, thấy lá thư ổng viết hồi hai mươi tuổi. Ổng hứa mỗi năm tặng tôi một bó hoa của người yêu nhau, mà nghèo quá, chưa lần nào mua được. Năm nay tôi tự mua, thay ổng. Gói cho ngọt ngào vô nghen.',hop:['hong'],n:3,tien:100,giay:'hong',tot:'Sáu mươi năm mới nhận được. Ông già này, hứa là giữ lời thiệt.',duoc:'Đẹp. Tôi để cạnh lá thư của ổng.',te:'Không giống trong thư lắm… Nhưng có hoa trong nhà là vui rồi.'}]},
 khoa:{ten:'Khoa',o:[25,10],mo:2,chuyen:[{v:'Tôi… ờ… để ý một người ở quán cà phê đầu làng. Mới biết tên thôi. Muốn làm quen, mà đừng gói gì làm người ta hoảng nha. Mộc mạc thôi.',hop:['tulip','hoami'],ky:['hong'],n:3,tien:70,giay:'nau',tot:'Nhìn… bình thường một cách rất đẹp. Tôi đi đây. Không, từ từ. Rồi, tôi đi đây!',duoc:'Ổn. Tôi nghĩ là ổn. Ổn mà ha?',te:'Cái này… có hơi giống cầu hôn không? Thôi lỡ rồi, liều vậy.'},{v:'Cô ấy tên Vy, và cô ấy để bó hoa ngay quầy thu ngân cả tuần! Tối nay tụi tôi hẹn lần thứ năm. Lần này tôi muốn nói thẳng lòng mình, lãng mạn hết mức.',b:'Bó lần trước hơi lạ, nhưng nhờ vậy cô ấy nhớ mặt tôi! Cô ấy tên Vy. Tối nay tụi tôi hẹn lần thứ năm, tôi muốn nói thẳng lòng mình, lãng mạn hết mức.',hop:['hong','maudon'],n:4,tien:120,giay:'hong',tot:'Vy nói "ừ" trước khi tôi kịp nói hết câu!',duoc:'Tôi nói lắp ba lần, nhưng Vy cười. Vậy là được rồi ha?',te:'Vy hỏi bó hoa này nghĩa là gì. Tôi giải thích mất nửa tiếng. Mà… Vy nghe hết.'}]},
 hanh:{ten:'Hạnh',o:[11,15],mo:3,chuyen:[{v:'Mẹ chị ở quê, cả đời chưa ai tặng hoa. Chị gọi về, mẹ bảo "mua chi cho tốn". Nhưng chị vẫn muốn gửi để cảm ơn mẹ. Mẹ không thích lòe loẹt đâu, giản dị thôi.',hop:['camchuong'],n:4,tien:70,giay:'nau',tot:'Đúng kiểu mẹ rồi. Thế nào mẹ cũng la chị, rồi đem khoe cả xóm.',duoc:'Đẹp lắm. Chị ra bến xe gửi cho kịp chuyến chiều.',te:'Ừm, chắc mẹ sẽ hỏi hoa gì đây… Thôi, có lòng là được.'},{v:'Mẹ chụp bó hoa gửi cho cả họ xem! Tuần sau mẹ lên mổ mắt. Chị muốn lúc tháo băng ra, thứ đầu tiên mẹ thấy là cái gì đó thật tươi sáng.',b:'Mẹ nói hoa lạ quá, nhưng vẫn cắm đến lúc tàn. Tuần sau mẹ lên mổ mắt. Chị muốn lúc tháo băng ra, thứ đầu tiên mẹ thấy là cái gì đó thật tươi sáng.',hop:['huongduong','tulip'],n:4,tien:90,tot:'Mẹ mở mắt ra, im một hồi rồi nói: "Trời ơi, sáng quá con."',duoc:'Mẹ thấy rõ rồi! Mẹ đếm từng bông cho chị nghe.',te:'Mẹ nhìn hoa, rồi nhìn chị: "Sao con ốm vậy?". Thấy rõ rồi đó!'}]},
 lam:{ten:'Mr. Liam',o:[28,16],mo:3,chuyen:[{v:'Tuần này tôi dạy buổi cuối. Tôi muốn tặng hoa cho cô lao công. Ba mươi năm, sáng nào cô cũng mở cửa lớp trước khi tôi đến. Cô ấy mộc mạc lắm, đừng kiểu cách quá.',hop:['camchuong','hoami','camtucau'],n:4,tien:60,giay:'nau',tot:'Ba mươi năm mới nói được một câu cảm ơn đàng hoàng. Cảm ơn tiệm nhé.',duoc:'Tốt lắm. Tôi sẽ đến trường thật sớm, mở cửa trước cô ấy một lần.',te:'Hơi trịnh trọng… Nhưng chắc cô ấy hiểu ý tôi.'},{v:'Về hưu rồi mà sáng nào cũng dậy lúc năm giờ, chẳng biết đi đâu. Nên tôi vừa nhận dạy chữ cho tụi nhỏ trong làng. Cho tôi một bó đặt lên bàn, mừng ngày khai giảng.',hop:['tulip','huongduong'],n:5,tien:100,tot:'Mười một đứa nhỏ, một cái bảng, một bó hoa. Trường của tôi đó.',duoc:'Tụi nhỏ giành nhau thay nước cho bình hoa.',te:'Có đứa hỏi "thầy ơi sao hoa buồn vậy". Thế là thành bài tập đọc đầu tiên.'}]},
 mai:{ten:'Mai',o:[22,21],mo:4,chuyen:[{v:'Phòng trọ mình không có cửa sổ. Dạo này đêm nào mình cũng thức tới sáng. Mình chỉ muốn có chút gì đó dịu lại, để thở. Gói đơn giản thôi ạ.',hop:['oaihuong'],n:3,tien:50,giay:'nau',tot:'Thơm quá… Tự nhiên thấy căn phòng không chật nữa.',duoc:'Dễ thương ghê. Mình để cạnh gối.',te:'Đẹp, mà hơi… nhiều năng lượng. Chắc mình để ngoài hành lang.'},{v:'Mình ngủ được rồi! Mình còn đậu phỏng vấn nữa!! Cuối tuần mình dọn sang phòng có cửa sổ. Mình muốn tự chúc mừng mình, càng rực rỡ càng tốt!',b:'Mình tập ngủ lại được rồi! Mình còn đậu phỏng vấn nữa!! Cuối tuần mình dọn sang phòng có cửa sổ. Mình muốn tự chúc mừng mình, càng rực rỡ càng tốt!',hop:['tulip','huongduong','hong'],n:5,tien:120,tot:'Để ngay cửa sổ! Người ta đi ngang ngoài đường cũng thấy!',duoc:'Nắng chiếu vô bó hoa đẹp xỉu luôn.',te:'Hơi trầm, nhưng có nắng rồi thì cái gì cũng sáng.'}]},
 chuba:{ten:'Uncle Bob',o:[34,13],mo:4,chuyen:[{v:'Có con mèo hoang theo chú giao hàng cả năm nay. Hôm qua nó đi rồi. Chú chôn nó dưới gốc cây đầu làng. Kỳ không, tự nhiên muốn có ít hoa cho nó. Giản dị thôi, nó là mèo mà.',hop:['hoami','oaihuong','sen'],ky:['hong'],n:3,tien:60,giay:'nau',tot:'Ừ. Vậy là nó có chỗ nằm đẹp nhất cái làng này rồi.',duoc:'Cảm ơn nha. Chú đặt dưới gốc cây.',te:'Nó mà thấy chắc nó nhai luôn… Vậy cũng vui.'},{v:'Sáng nay có con mèo con ngủ trong thùng hàng của chú. Vàng khè, y như cục nắng. Chú đặt tên nó là Nắng. Mua hoa cho nó… thôi, mua cho chú đi.',hop:['huongduong'],n:3,tien:60,tot:'Con Nắng ngồi cạnh bó hoa, chú nhìn hoài không biết đâu là hoa.',duoc:'Nó ngửi một cái rồi ngủ. Chắc là ưng.',te:'Nó đẩy bình hoa xuống đất rồi. Đúng là mèo.'}]},
 diem:{ten:'Mrs. Diana',o:[9,19],mo:5,chuyen:[{v:'Con gái tôi cưới. Nó không mời tôi, tôi tự biết thôi. Gửi một bó đến chúc mừng, gói cho trang nhã. Đừng ghi tên người gửi.',hop:['tulip','camchuong','maudon'],ky:['oaihuong'],n:5,tien:120,giay:'trang',tot:'…Được. Rất được. Gửi đi, trước khi tôi đổi ý.',duoc:'Tạm ổn. Cảm ơn.',te:'Tôi không chắc đây là thứ người ta mang đến đám cưới.'},{v:'Nó biết là hoa của tôi. Nó nói ngoài tôi ra chẳng ai im lặng kiểu đó. Chủ nhật này nó về ăn cơm. Tôi… không giỏi nói lời xin lỗi. Đừng gói sang quá, nó ghét kiểu cách.',b:'Bó hoa hơi lạ nên nó đoán ra ngay là tôi. Chủ nhật này nó về ăn cơm. Tôi… không giỏi nói lời xin lỗi. Đừng gói sang quá, nó ghét kiểu cách.',hop:['hoami','camtucau'],n:5,tien:90,giay:'nau',tot:'Nó cắm hoa vào bình, rồi lấy thêm một cái chén. Tôi không phải nói câu nào cả.',duoc:'Nó ở lại đến tối. Lâu rồi nhà mới có tiếng người.',te:'Nó hỏi "mẹ mua hoa chi vậy". Tôi đành phải nói ra. Có khi vậy lại hay.'}]},
 rosie:{ten:'Trà',o:[12,9],mo:6,chuyen:[{v:'Tiệm bánh của mình mở cửa sáng mai! Cả tuần nay mình thức dậy từ bốn giờ để nhào bột. Mình muốn đặt một bó nhỏ cạnh quầy, nhìn cho ấm lòng. Đừng nồng quá, át mất mùi bánh nướng.',hop:['hoami','camchuong','huongduong'],ky:['tulip'],n:3,tien:60,giay:'nau',tot:'Đặt cạnh quầy rồi! Khách đầu tiên bước vô, chưa mua bánh đã hỏi mua hoa.',duoc:'Xinh ghê. Mình để cạnh quầy, xa lò một chút kẻo hoa chín luôn.',te:'Hơi nồng so với mùi bánh… Nhưng thôi, bánh với hoa tranh nhau thơm cũng vui.'},{v:'Tiệm có khách quen rồi! Chiều nào cũng có một bà cụ ghé mua đúng một cái bánh bông lan, ngồi cả buổi mà không nói gì. Hôm nay bà để quên cây dù. Mình muốn gửi bà một bó, kèm cây dù, mong bà ghé lại.',b:'Bó lần trước hơi lạ, mà khách vẫn khen tiệm thơm. Chiều nào cũng có một bà cụ ghé mua đúng một cái bánh bông lan, ngồi cả buổi không nói gì. Hôm nay bà để quên cây dù. Mình muốn gửi bà một bó, kèm cây dù.',hop:['oaihuong','hoami','camchuong'],n:4,tien:80,giay:'trang',tot:'Bà nhận dù, nhận hoa, rồi gọi thêm hai cái bánh. Một cho bà, một cho cái ghế đối diện.',duoc:'Bà cười, bảo mai ghé. Mình để sẵn một cái bánh còn ấm.',te:'Bà nhìn bó hoa rồi nhìn mình: "Bánh ngon hơn hoa đó, con." Mình cười, nhưng ghi nhớ.'}]},
 theo:{ten:'Vũ',o:[31,19],mo:7,chuyen:[{v:'Tôi chơi đàn ở góc chợ ba năm rồi, toàn chó mèo đứng nghe. Tối nay là buổi diễn đầu tiên trong quán, có mái che hẳn hoi! Gói cho tôi bó nào gọn gọn, cầm lên sân khấu cho đỡ run tay.',hop:['huongduong','tulip'],n:3,tien:70,giay:'nau',tot:'Tay hết run rồi! Chân thì còn, mà chân run đàn vẫn kêu.',duoc:'Ổn! Tôi giấu bó hoa sau lưng, tới bài thứ ba mới dám lôi ra.',te:'Hơi lạc quẻ với cây đàn cũ của tôi… Nhưng làm tôi cười, mà cười thì bớt run.'},{v:'Quán giữ tôi lại mỗi tối thứ Bảy. Có một cô bé đứng nghe từ đầu tới cuối, tuần nào cũng vậy, mà chưa lần nào bỏ tiền vô hộp đàn. Tôi muốn tặng em một bó, để em mang về cái gì đó.',b:'Buổi đầu tôi chơi sai hai nốt mà quán vẫn giữ tôi lại mỗi tối thứ Bảy. Có một cô bé đứng nghe từ đầu tới cuối, tuần nào cũng vậy, chưa lần nào bỏ tiền vô hộp đàn. Tôi muốn tặng em một bó.',hop:['oaihuong','camchuong','hoami'],n:3,tien:60,giay:'hong',tot:'Em nói về nhà sẽ tập đàn bằng cái lược! Tôi dặn nhẹ tay, kẻo gãy răng lược.',duoc:'Em nhận bó hoa bằng hai tay, như đang nhận một cây đàn.',te:'Em hỏi "hoa này có hát được không anh". Tôi đành hát cho em nghe một bài.'}]},
 finn:{ten:'Chú Ba',o:[25,18],mo:8,chuyen:[{v:'Ba mươi năm đánh cá ngoài sông, giờ lên bờ ngồi câu cái hồ nhỏ này, cá cắn hay không cũng được. Hôm qua có thằng nhỏ hỏi tôi câu cá để làm gì. Tôi chịu, không trả lời được. Gói giùm tôi bó nào hợp với nước, đặt cạnh bờ hồ thôi.',hop:['sen','hoami','oaihuong'],n:3,tien:70,giay:'nau',tot:'Đặt ở bờ rồi. Cá không cắn cũng được, hồ đẹp thế này mà.',duoc:'Được rồi. Ngồi cạnh nó, câu cá không còn thấy chán.',te:'Hơi chói so với mặt hồ… Mà thôi, biết đâu cá thích màu.'},{v:'Thằng nhỏ hôm trước quay lại, ngồi cạnh tôi cả chiều, tôi dạy nó thắt dây câu. Nó nói lớn lên muốn câu được con cá chép to nhất hồ. Sáng nay nó ngã xe, trầy hết đầu gối. Gói cho nó bó hoa vui vui, tôi nhờ người đem qua nhà.',b:'Bó hoa lần trước hơi lạ, nhưng thằng nhỏ vẫn thích, còn đòi xin thêm một bông. Hôm nay nó ngã xe, trầy hết đầu gối. Gói cho nó bó hoa vui vui, tôi nhờ người đem qua nhà.',hop:['huongduong','hoami','camchuong'],n:4,tien:80,tot:'Nó khoe cả xóm cái đầu gối trầy, kèm một bông hoa. Tôi nghe mà cười muốn rớt cần câu.',duoc:'Nghe nói nó cắm hoa vô cái lon rồi để cạnh cần câu. Vậy là ưng.',te:'Nó nhìn hoa rồi hỏi "ăn được không ông". Tôi giải thích hoa không ăn được. Nó vẫn giữ.'}]},
 olive:{ten:'Ngọc',o:[32,8],mo:1,tiem:'hat',chuyen:[]},
 marco:{ten:'Hùng',o:[33,26],mo:1,tiem:'dung',chuyen:[]},
 iris:{ten:'Nhung',o:[9,26],mo:1,tiem:'tri',chuyen:[]},
 jade:{ten:'Huyền',o:[37,23],mo:1,tiem:'nha3',chuyen:[]}
};
export const IDS=Object.keys(KHACH);
export const KHONG_CUOI=['bin','khoa']; // Đạt còn nhỏ, Khoa đã có Vy
// Hoa yêu thích
export const THICH={
 bin:'huongduong',
 batu:'oaihuong',
 khoa:'hong',
 hanh:'camchuong',
 lam:'hoami',
 mai:'camtucau',
 chuba:'tulip',
 diem:'sen',
 rosie:'hoami',
 theo:'oaihuong',
 finn:'sen',
 olive:'tulip',
 marco:'huongduong',
 iris:'maudon',
 jade:'camchuong'
};
// Mốc thiện cảm có quà
export const MOC=[30,60,100];
export const LOI_QUA={
 bin:['Em đập heo đất được thêm chút nè, gửi bạn 30 nghìn. Coi như em trả công bạn nghe em kể chuyện.','Na gửi từ Đà Nẵng về mấy bông hướng dương, Na dặn chia cho bạn nữa đó!','Khung ảnh này em vẽ hai đứa tụi em đứng trước tiệm. Em tặng bạn treo trong nhà nha.'],
 batu:['Bà gửi con ít tiền mua bánh. Đừng từ chối, bà già rồi, cho được ai thì vui người đó.','Oải hương giàn nhà bà nở rộ, bà cắt cho con ba bông.','Cái khăn bà đan cả mùa đông. Con giữ cho ấm, coi như bà ghé tiệm mỗi ngày.'],
 khoa:['Tôi… ờ… mới được tăng lương. Gửi bạn chút đỉnh, coi như tiền tư vấn tình cảm.','Vy dạy tôi trồng hồng. Ra được ba bông đẹp nhất thì tôi tặng bạn đó.','Tách này Vy mua đôi. Một cái tôi giữ, một cái… Vy nói tặng người đã giúp tụi tôi gặp nhau.'],
 hanh:['Mẹ chị gửi tiền lên, dặn "đưa cho đứa bán hoa". Mẹ nói vậy đó, em cầm đi.','Mẹ trồng mấy bụi tulip trước nhà, gửi lên cho em ba bông.','Tấm ảnh này chụp mẹ ôm bó hoa em gói. Chị rửa thêm một tấm để tặng em.'],
 lam:['Tụi nhỏ góp tiền mua quà cho cô bán hoa. Tôi chỉ là người đưa giùm.','Ba bông cúc họa mi tụi nhỏ trồng ở góc sân trường. Tụi nó nhờ tôi đem tặng.','Bảng chữ cái đầu tiên của lớp tôi. Treo ở tiệm, mai mốt tụi nhỏ ghé còn đọc được.'],
 mai:['Lương tháng đầu nè! Mình mời bạn, không được từ chối đâu.','Cẩm tú cầu ngoài cửa sổ phòng mới nở rồi, mình cắt cho bạn ba bông.','Chậu sen đá này theo mình từ hồi phòng không có cửa sổ. Giờ mình muốn nó ở chỗ có bạn.'],
 chuba:['Chú giao hàng được thưởng. Chia cho con một ít, khỏi khách sáo.','Hoa ly chú mua dọc đường giao hàng. Con Nắng cứ đòi tặng con đó.','Cái ổ cũ của con Nắng. Nó chê rồi, mà chú thấy tiệm con hợp với nó lắm.'],
 diem:['Tôi không giỏi cảm ơn. Đây, cầm lấy.','Con gái tôi trồng sen ở nhà mới. Nó gửi ba bông, dặn đem cho tiệm.','Thiệp mời đám cưới năm đó. Lần này nó ghi thêm tên bạn. Treo lên đi, tôi muốn bạn giữ.'],
 rosie:['Tiền lời tuần đầu mở tiệm bánh nè! Bạn cầm đi, không được từ chối đâu, bánh mình còn nóng đó.','Sân sau tiệm bánh mọc đầy cúc họa mi, mình hái cho bạn ba bông. Cắm cạnh ổ bánh mì ngửi cũng thơm.','Cái khuôn bánh đầu tiên mình dùng, méo méo mà đem lại may mắn. Mình muốn nó đứng ở tiệm bạn.'],
 theo:['Hôm nay người ta bỏ vô hộp đàn nhiều hơn mọi khi. Tôi chia bạn một chút, vì bó hoa của bạn đã theo tôi lên sân khấu.','Bụi oải hương cạnh quán tôi diễn, hễ tôi chơi đàn là thơm. Tôi cắt ba bông cho bạn.','Cây đàn nhỏ này là cây đầu tiên tôi tự đóng, kêu hơi lạc. Treo ở tiệm bạn đi, ai ghé cũng gảy thử.'],
 finn:['Cá hôm nay bán được giá. Tôi chia bạn chút đỉnh, đừng chê ít.','Sen nở đầy phía bên kia hồ, tôi lội ra hái ba bông. Cho bạn đó.','Cái phao câu này tôi làm bằng nút chai, theo tôi ba mươi năm. Tặng bạn, coi như bạn là bạn câu của tôi.'],
 olive:['Tiệm hạt giống tuần này lời dư chút đỉnh. Tôi chia bạn, đừng từ chối nghen.','Tôi ươm thử mấy hạt hoa ly mới về, nở được ba bông đẹp. Gửi bạn đó, kẻo héo uổng.','Hũ này tôi đựng toàn hạt nhặt từ những bó hoa tàn. Để trong tiệm bạn, coi như mùa sau còn nhớ mùa này.'],
 marco:['Hôm nay bán chạy mấy cái cuốc, tôi chia bạn một ít. Làm vườn cực, bạn cầm đi.','Tôi trồng thử hướng dương sau kho hàng, ba bông to bằng cái nón. Bạn cầm về.','Bình tưới này tôi dùng từ ngày mới mở tiệm, giờ nó nên ở chỗ có hoa. Bạn giữ giùm tôi.'],
 iris:['Hôm nay có người mua nguyên cái bình, tôi vui nên chia bạn một chút.','Tôi trồng lan tím trong phòng sau, ba bông vừa nở. Màu đẹp quá nên để dành cho bạn.','Bức tranh nhỏ tôi vẽ buổi sáng, cảnh ngoài cửa sổ tiệm bạn nhìn ra. Treo cạnh tường đi, cho tiệm có thêm một ô cửa.'],
 jade:['Tiệm thú cưng hôm nay đắt khách. Tôi chia bạn chút đỉnh, coi như thưởng cho người biết thương thú.','Mấy bụi tulip hồng mọc đầy chỗ tụi nhỏ hay nằm phơi nắng. Tôi cắt cho bạn ba bông.','Cái vòng cổ có chuông này tôi đeo cho con mèo đầu tiên của tiệm. Nó lớn, vòng không vừa nữa, mà nghe leng keng vẫn nhớ. Bạn giữ nghen.']
};
// Lời đồng ý cưới
export const DONG_Y={
 batu:'Bà Ruth nhìn bông hồng rất lâu, mắt đỏ hoe. "Sáu mươi năm trước ổng cũng hứa với bà một bó, mà chưa kịp. Giờ con mang hồng tới… Bà già rồi, nhưng chắc ổng cũng muốn bà có người cùng ngồi dưới giàn hoa chờ nắng. Ừ, bà đồng ý."',
 hanh:'Hạnh ôm bông hồng vào ngực, cười mà nước mắt chảy. "Mẹ chị mà biết chắc la một trận, \'sao không báo trước\', rồi đem khoe cả xóm. Chị đồng ý, đồng ý liền luôn đó!"',
 lam:'Mr. Liam chỉnh lại gọng kính, hắng giọng ba lần. "Mỗi sáng tôi dậy năm giờ mà chẳng biết đi đâu. Giờ thì biết rồi: pha hai ly trà. Tôi đồng ý, và xin phép đừng bắt tôi đọc diễn văn."',
 mai:'Mai bụm miệng, mắt sáng rỡ. "Hồi trước phòng mình không có cửa sổ, mình tưởng đời mình chỉ có vậy. Bạn chính là cái cửa sổ đó. Mình đồng ý! Đồng ý nhiều nhiều luôn!"',
 chuba:'Uncle Bob gãi đầu, cười ngượng. "Chú… à, anh nói thiệt, con Nắng mà biết chắc nó giành nằm giữa hai đứa. Thôi thì ba đứa… à, hai người một mèo. Đồng ý."',
 diem:'Mrs. Diana im lặng một lúc, rồi nhận bông hồng bằng hai tay. "Tôi không giỏi nói lời tử tế. Nên tôi chỉ nói một lần thôi: được. Đừng bắt tôi nhắc lại."',
 rosie:'Trà đứng sững, tay còn dính bột, rồi bật cười, bột bay lên cả tóc. "Mình nướng cả ngàn cái bánh mà chưa cái nào ngọt bằng lúc này. Mình đồng ý! Đồng ý, đừng để mình đổi ý trước khi bánh cháy!"',
 theo:'Vũ đặt cây đàn xuống, nhận bông hồng bằng cả hai tay. "Tôi chơi cho đủ loại người nghe: chó, mèo, quán xá. Giờ muốn chơi cho một người nghe cả đời. Tôi đồng ý, và bài đầu tiên tôi sẽ chơi sai nốt, đừng cười nghen."',
 finn:'Chú Ba nhìn bông hồng rất lâu, rồi nhìn ra mặt hồ. "Ba mươi năm tôi ngồi một mình mà tưởng đó là bình yên. Hóa ra bình yên là có người ngồi cạnh. Được, tôi đồng ý. Để tôi đi lấy thêm cái ghế."',
 olive:'Ngọc cầm bông hồng, cười rạng rỡ. "Tôi gieo hạt cả đời, chưa từng thấy gì nở nhanh như lúc này. Tôi đồng ý. Chuyện hạt giống, để tôi lo hết cho tiệm."',
 marco:'Hùng gãi gáy, mặt đỏ tới tận tai. "Dụng cụ gì tôi cũng sửa được, chỉ riêng chuyện này là chưa từng thử. Nhưng mà tôi đồng ý, tôi sẽ học."',
 iris:'Nhung cười thật khẽ, mắt long lanh. "Tôi vẽ biết bao cửa sổ, chưa lần nào vẽ được người đứng sau cánh cửa. Giờ thì có rồi. Tôi đồng ý, và đồ trong nhà để tôi bày."',
 jade:'Huyền cúi xuống, tựa trán vào tay bạn như cách tụi nhỏ vẫn làm. "Tôi nuôi bao nhiêu đứa mà giờ mới biết thế nào là được nhận nuôi. Tôi đồng ý, về nhà thôi."'
};
// Lời chúc trong đám cưới
export const CHUC={
 bin:'Hai người hứa là tiệm hoa phải có bánh nha! Em đập heo mừng đây!',
 batu:'Bà thấy giàn hoa tím nay đẹp hơn mọi năm. Ở với nhau cho thương.',
 khoa:'Chúc mừng! Vy với tôi ngồi bàn đầu, tôi hứa không nói lắp.',
 hanh:'Mẹ chị nhắn: "Nhớ ăn cơm đúng bữa nghen hai đứa".',
 lam:'Tôi xin tặng hai người một câu đơn giản: thương nhau thì dậy sớm pha trà cho nhau.',
 mai:'Hai người nhớ để cửa sổ có nắng nha! Mình khóc trước rồi đó!',
 chuba:'Con Nắng nó đòi ngồi ghế danh dự. Chúc hai đứa trăm năm hạnh phúc!',
 diem:'Tôi không biết nói gì. Chúc hai người… ăn cơm nhà thường xuyên.',
 rosie:'Bánh cưới mình lo, ba tầng, hơi nghiêng một chút cho giống đời. Chúc hai người ngọt tới tận miếng cuối!',
 theo:'Tôi chơi một bài tặng hai người, sai nốt cũng không sao. Chúc hai người hòa nhịp cả đời.',
 finn:'Hồ này chứng kiến hai người rồi. Ông già này chúc hai người sóng êm, cá nhiều.',
 olive:'Tôi tặng hai người một khay hạt giống cho khu vườn chung. Chúc hai người gieo gì cũng nở.',
 marco:'Tôi không khéo ăn nói, chỉ biết chúc đồ trong nhà hai người bền, và tình cảm còn bền hơn.',
 iris:'Tôi sẽ vẽ bức tranh đám cưới này, chỗ nào còn trống để hai người điền thêm những năm sau.',
 jade:'Tụi nhỏ ở tiệm tôi cùng đứng chờ ngoài hồ đó. Chúc hai người tổ ấm đông vui, có tiếng chó mèo.'
};
// Lời chào của bạn đời
export const CAU_VO=[
 '{ten} chỉnh lại cổ áo cho bạn: "Ra ngoài nhớ mặc ấm nha."',
 '{ten} nắm tay bạn, cười hiền: "Về rồi hả? Ở nhà nhớ bạn nãy giờ."',
 '{ten} đẩy ly nước ấm về phía bạn: "Uống đi, đừng để khát rồi mới nhớ."',
 '{ten} tựa đầu lên vai bạn: "Có bạn ở tiệm, ngày nào cũng thơm mùi hoa."'
];
// Lời chào của chủ tiệm, theo mã nhà
export const CAU_CHU={
 hat:['Hạt giống mới về nè. Gieo hôm nay, vài hôm sau là có hoa.','Đất tốt thì hạt nào cũng nở. Mà nhớ tưới nữa, hạt không biết tự uống nước đâu.','Hạt hiếm tôi để ngăn trên. Bạn muốn xem thử không?','Đất sau vườn bên phải còn trống đó. Có đất rồi nuôi gà nuôi bò cũng được.'],
 dung:['Cần câu, bình tưới, tủ mát, món nào tôi cũng thử rồi mới dám bán.','Đồ tốt thì dùng lâu. Mua một lần, dùng cả mùa, đừng ngại.','Hôm nay trời đẹp, hợp để ra hồ câu cá. Bạn có cần câu chưa?'],
 tri:['Một chậu cây nhỏ cũng đủ làm cửa tiệm bớt trống. Bạn thử xem.','Đèn lồng giấy đẹp nhất là lúc chạng vạng. Bạn treo chưa?','Trang trí cũng như gói hoa: không cần nhiều, chỉ cần hợp.'],
 nha3:['Tụi nhỏ ở đây ngoan lắm, chỉ cần có người chịu ngồi xuống vuốt ve.','Chó thì mê xương, mèo thì mê cá. Mèo nói là không mê thì đừng tin.','Nuôi thú không khó, khó là nhớ giờ cho ăn. Có tụi nó, tiệm bạn sẽ không bao giờ vắng.']
};
// Giấy gói hoa
export const GIAY={
 nau:{ten:'Giấy mộc',c:'#c79a6b',d:'#a97c50'},
 hong:{ten:'Giấy hồng',c:'#f2a9bd',d:'#dd8aa2'},
 trang:{ten:'Giấy trắng',c:'#f1f1ea',d:'#d5d9cf'}
};
// Mẫu đơn nhỏ hằng ngày; {ai} = tên một người khác
export const DON_NHO=[
 {v:'Mai là sinh nhật {ai}. Năm nào tôi cũng quên, năm nay nhớ đột xuất luôn. Gói giùm tôi bó nào vui vui nghen.',hop:['huongduong','tulip'],n:3,tien:70,tot:'{ai} mà thấy chắc cười tít mắt. Cảm ơn bạn nha!',duoc:'Ổn rồi, vậy là không quên nữa. Cảm ơn bạn.',te:'Hơi lạ so với sinh nhật… mà thôi, có quà còn hơn quên.'},
 {v:'{ai} bị cảm mấy hôm nay, nằm li bì. Tôi muốn ghé thăm mà không biết mang gì. Gói cái gì dịu dịu thôi, đừng nồng quá.',hop:['oaihuong','hoami'],ky:['hong'],n:3,tien:75,giay:'nau',tot:'Mùi dịu quá, ngửi là thấy khỏe liền. Cảm ơn bạn.',duoc:'Được rồi, tôi mang qua liền kẻo nguội.',te:'Hơi lòe loẹt cho người ốm… nhưng thôi, tấm lòng là chính.'},
 {v:'Hôm qua tôi lỡ lớn tiếng với {ai} chuyện cái hàng rào. Nghĩ lại thấy mình quá đáng. Gói bó nào nói giùm lời xin lỗi nghen.',hop:['hoami','camtucau'],n:3,tien:80,giay:'nau',tot:'Đúng cái tôi muốn nói mà không nói nên lời. Cảm ơn bạn.',duoc:'Được rồi. Tôi hít một hơi rồi gõ cửa.',te:'Không biết {ai} có hiểu ý không… Thôi, cứ đưa.'},
 {v:'Tối nay nhà có khách ăn cơm. Tôi muốn cái bàn bớt trống, cắm vài bông cho ấm. Không cần cầu kỳ đâu.',hop:['huongduong','camchuong','tulip'],n:4,tien:60,tot:'Đặt lên bàn là cả nhà sáng bừng. Cảm ơn bạn!',duoc:'Vừa đủ ấm. Khách chắc sẽ khen.',te:'Cũng được… tôi cắm lại cho cân là xong.'},
 {v:'Con của {ai} thi đậu rồi! Tôi muốn mang chút hoa qua chúc mừng, nhìn cho hớn hở.',hop:['tulip','huongduong'],n:4,tien:85,tot:'Vui quá chừng! Tôi mang qua liền, kẻo {ai} ra đường mất.',duoc:'Được rồi, cảm ơn bạn. Vậy là có quà chúc mừng.',te:'Hơi buồn so với tin vui… mà thôi, đưa qua rồi nói thêm vài câu cho đủ vui.'},
 {v:'Cô giáo cũ của tôi sắp nghỉ hưu. Hồi nhỏ cô kèm tôi tập đọc từng chữ. Tôi muốn tặng cô bó hoa để cảm ơn.',hop:['camchuong','hoami'],n:3,tien:75,giay:'hong',tot:'Cô mà thấy chắc cô rưng rưng. Cảm ơn bạn nhiều.',duoc:'Đẹp. Tôi sẽ đọc cho cô nghe lá thư kèm theo.',te:'Hơi khác ý tôi… nhưng cô không để bụng đâu.'},
 {v:'Mai là ngày giỗ ông nội. Tôi muốn một bó nhẹ nhàng đặt lên bàn thờ, đừng sặc sỡ quá.',hop:['oaihuong','hoami','camtucau'],ky:['hong'],n:3,tien:70,giay:'nau',tot:'Thanh nhã, đúng như ông thích. Cảm ơn bạn.',duoc:'Được, tôi đặt cạnh di ảnh. Ông chắc yên lòng.',te:'Hơi rực cho ngày giỗ… mà ông thương cháu, không trách đâu.'},
 {v:'Tối nay tôi có buổi hẹn đầu tiên với một người. Hồi hộp muốn xỉu. Gói gì cho tay đỡ run nghen.',hop:['hong','camchuong'],n:3,tien:90,giay:'hong',tot:'Cầm bó này, tôi thấy mình bớt run rồi. Chúc tôi may mắn nha!',duoc:'Được rồi. Tôi tập nói “chào” trước gương thêm lần nữa.',te:'Hơi lộ liễu ha… thôi, liều.'},
 {v:'{ai} mới sinh em bé! Tôi muốn qua chúc mừng, nhưng đừng đỏ rực, em bé còn nhỏ lắm.',hop:['camchuong','hoami','huongduong'],ky:['hong'],n:4,tien:80,tot:'Dịu mà tươi, đúng ý tôi. Em bé chắc cũng thích.',duoc:'Được rồi, tôi qua bế em một chút.',te:'Hơi nổi so với phòng em bé… mà thôi, mẹ em vui là được.'},
 {v:'{ai} mới dọn nhà mới. Hồi tôi mới về làng chẳng ai tặng gì, nên giờ tôi muốn tặng thật ấm cúng.',hop:['tulip','huongduong'],n:4,tien:95,tot:'Nhà mới mà có hoa này là thành tổ ấm liền. Cảm ơn bạn!',duoc:'Ổn, tôi đem qua tối nay.',te:'Chưa ấm lắm… nhưng nhà mới nào chẳng cần thêm thời gian.'},
 {v:'Hôm bão, {ai} sang chống giùm mái nhà tôi cả buổi chiều. Nói cảm ơn thì không đủ, tôi muốn gửi thêm chút hoa.',hop:['camchuong','camtucau','huongduong'],n:3,tien:70,tot:'Đúng ý tôi rồi. Một cơn bão đổi lấy một người bạn, lời quá!',duoc:'Được rồi, gửi qua ngay trong chiều nay.',te:'Hơi đơn giản… nhưng {ai} chắc hiểu tôi muốn nói gì.'},
 {v:'Bạn thân của tôi từ thành phố sắp về thăm. Ba năm rồi hai đứa chưa gặp. Tôi muốn cắm hoa ở cửa chào nó.',hop:['huongduong','oaihuong'],n:4,tien:100,tot:'Treo ở cửa là nó vừa thấy đã biết tôi nhớ nó cỡ nào. Cảm ơn bạn!',duoc:'Được rồi, vậy là nhà tôi đón khách tử tế.',te:'Hơi sơ sài… mà nó đâu có để ý, nó chỉ cần gặp tôi thôi.'}
];
// Mẫu đơn online
export const MAU_ONL=[
 {v:'Bó mừng sinh nhật mẹ, tông hồng.',hop:['camchuong','hong'],n:3,tien:90,giay:'hong'},
 {v:'Gói giùm bó nhẹ nhẹ đi thăm bạn ốm, đừng nồng quá.',hop:['oaihuong','hoami'],n:3,tien:75,giay:'nau'},
 {v:'Chúc mừng bạn mới nhận việc, cần vui vui, tươi tươi.',hop:['huongduong','tulip'],n:4,tien:85},
 {v:'Xin lỗi người yêu vụ quên kỷ niệm. Gói giúp mình bó thật chân thành.',hop:['hoami','hong'],n:3,tien:100,giay:'hong'},
 {v:'Hoa bàn thờ ngày giỗ, nhẹ nhàng thanh nhã thôi.',hop:['oaihuong','hoami','camtucau'],n:3,tien:80,giay:'nau'},
 {v:'Tặng cô giáo cũ nhân ngày họp lớp, hoa dịu dàng.',hop:['camchuong','hoami'],n:3,tien:80,giay:'hong'},
 {v:'Cắm bàn làm việc cho sáng mắt, màu vàng cam là đẹp.',hop:['huongduong','tulip'],n:4,tien:70,giay:'trang'},
 {v:'Mừng nhà mới của đồng nghiệp, ấm cúng một chút.',hop:['tulip','huongduong','camchuong'],n:4,tien:95},
 {v:'Bó hoa cầu hôn, chủ yếu hoa hồng, giấy hồng nha.',hop:['hong'],n:4,tien:130,giay:'hong'},
 {v:'Tặng bà ngoại, hoa thơm nhẹ, màu tím dịu.',hop:['oaihuong','maudon'],n:3,tien:100,giay:'nau'}
];
export const HO_ONL=['chị','anh','cô','bác','em'];
export const TEN_ONL=['Lan','Hùng','Mai','Tâm','Phúc','Nga','Bình','Thảo','Quân','Linh'];
// Đồ mua một lần (S.mua[mã]). loai: dung = đồ dùng, tri = trang trí ngoài tiệm, nha = nội thất, thu = đồ chơi thú, qua = quà tặng (tu = người tặng). tn = chỉ thương nhân bán. o = ô trong phòng, c = các ô chắn đường (cộng vào o), san = nằm dưới chân, by = độ sâu tính từ đỉnh ô, sang = chỗ phát sáng, khung = số khung hoạt ảnh. Hình: hinh/noi-<mã>.png, mỗi khung 48×40, góc ô nằm ở (0,20).
export const DO={
 binh:{loai:'dung',ten:'Bình tưới lớn',mo:'Tưới một lần cả mảnh đất 4×4.',gia:50},
 can:{loai:'dung',ten:'Cần câu tre',mo:'Câu cá ở hồ giữa làng.',gia:40},
 mai:{loai:'dung',ten:'Mái che vườn',mo:'Cây quên tưới vẫn lớn, nhưng chậm một nửa.',gia:90},
 phan:{loai:'dung',ten:'Phân trùn quế',mo:'Cây được tưới lớn nhanh gấp rưỡi.',gia:100},
 tu:{loai:'dung',ten:'Tủ mát',mo:'Hoa đã hái giữ tươi 6 ngày thay vì 3.',gia:120},
 bang:{loai:'tri',ten:'Bảng phấn',mo:'Đặt trước tiệm, ghi dự báo ngày mai.',gia:20},
 cay:{loai:'tri',ten:'Chậu cây xanh',mo:'Hai chậu cây hai bên cửa tiệm.',gia:25},
 den:{loai:'tri',ten:'Đèn lồng giấy',mo:'Treo trước tiệm, sáng hồng mỗi tối.',gia:30},
 chuong:{loai:'tri',ten:'Chuông gió',mo:'Leng keng mỗi khi bạn vào tiệm.',gia:35},
 meo:{loai:'tri',ten:'Mèo mướp',mo:'Nằm phơi nắng trước tiệm.',gia:60},
 bong:{loai:'thu',ten:'Bóng len',mo:'Thú nuôi chơi đùa trong tiệm.',gia:35,o:[7,7],khung:8},
 oNem:{loai:'thu',ten:'Ổ nệm',mo:'Chỗ ngủ êm cho thú nuôi trong tiệm.',gia:60,o:[9,6],san:1},
 tham:{loai:'nha',ten:'Thảm hồng',mo:'Trải giữa phòng, đi chân trần cũng ấm.',gia:40,o:[5,4],san:1},
 banTra:{loai:'nha',ten:'Bàn trà và hai ghế',mo:'Chỗ ngồi uống trà với khách quen.',gia:70,o:[7,5],c:[[0,0],[1,0],[2,0]]},
 ke:{loai:'nha',ten:'Kệ hoa',mo:'Tủ gỗ nhỏ có chậu hoa trên mặt.',gia:90,o:[10,3],c:[[0,0]]},
 tranh:{loai:'nha',ten:'Tranh treo tường',mo:'Một khung tranh nhỏ cho bức tường trống.',gia:30,o:[5,1],by:0},
 denDung:{loai:'nha',ten:'Đèn đứng',mo:'Tối đến, góc phòng sáng ấm áp.',gia:60,o:[10,2],c:[[0,0]],sang:[8,-6]},
 denKeoQuan:{loai:'nha',tn:1,ten:'Đèn lồng kéo quân',mo:'Đèn giấy treo tường, bóng ngựa chạy vòng quanh.',gia:120,o:[9,1],by:0,khung:8},
 thamBaTu:{loai:'nha',tn:1,ten:'Thảm Ba Tư',mo:'Thảm dệt hoa văn đỏ thẫm, trải ở góc phòng.',gia:150,o:[3,5],san:1},
 diaCau:{loai:'nha',tn:1,ten:'Quả địa cầu',mo:'Quả địa cầu cũ, xoay được, có vài nước không còn trên bản đồ.',gia:90,o:[1,4]},
 beCa:{loai:'nha',tn:1,ten:'Bể cá nhỏ',mo:'Bể kính nhỏ, cá nóc bơi vòng vòng không biết chán.',gia:200,o:[4,3],c:[[0,0]],khung:12},
 dongHo:{loai:'nha',ten:'Đồng hồ mèo',mo:'Đồng hồ treo tường, quả lắc đung đưa.',gia:50,o:[1,1],by:0,khung:8},
 khungAnh:{loai:'qua',tu:'bin',ten:'Khung ảnh của Đạt',mo:'Đạt tặng bạn bức ảnh vẽ hai đứa trước tiệm.',o:[10,1],by:0},
 khanLen:{loai:'qua',tu:'batu',ten:'Khăn len của Bà Tư',mo:'Khăn len đan dở, sọc hồng và kem, còn ấm.',o:[3,6]},
 tachCaPhe:{loai:'qua',tu:'khoa',ten:'Tách cà phê của Khoa',mo:'Tách sứ trắng Khoa uống mỗi sáng, có vẽ một trái tim nhỏ.',o:[9,4]},
 anhMe:{loai:'qua',tu:'hanh',ten:'Ảnh mẹ của Hạnh',mo:'Mẹ chị hồi còn trẻ, nụ cười giống chị lắm.',o:[2,1],by:0},
 bangChu:{loai:'qua',tu:'lam',ten:'Bảng chữ cái của Mr. Liam',mo:'Bảng nhỏ ghi chữ cái đầu tiên cho tụi nhỏ trong làng.',o:[4,1],by:0},
 chauSenDa:{loai:'qua',tu:'mai',ten:'Chậu sen đá của Mai',mo:'Chậu nhỏ trồng từ hồi Mai còn ở phòng không cửa sổ.',o:[2,5]},
 oMeo:{loai:'qua',tu:'chuba',ten:'Ổ mèo của Uncle Bob',mo:'Ổ rơm đan tròn, con Nắng hay nằm đây ngủ.',o:[4,6]},
 thiepCuoi:{loai:'qua',tu:'diem',ten:'Thiệp cưới của Mrs. Diana',mo:'Tấm thiệp chúc mừng con gái, viết tay, không ghi tên.',o:[6,1],by:0},
 khuonBanh:{loai:'qua',tu:'rosie',ten:'Khuôn bánh của Trà',mo:'Khuôn bánh tròn méo nhẹ, khuôn đầu tiên của tiệm bánh.',o:[7,4]},
 danNho:{loai:'qua',tu:'theo',ten:'Đàn nhỏ của Vũ',mo:'Cây đàn gỗ nhỏ Vũ tự đóng, dây hơi lạc.',o:[2,7]},
 phaoCau:{loai:'qua',tu:'finn',ten:'Phao câu của Chú Ba',mo:'Phao làm từ nút chai, đã theo Chú Ba ba mươi năm.',o:[1,5]},
 huHat:{loai:'qua',tu:'olive',ten:'Hũ hạt giống của Ngọc',mo:'Hũ thủy tinh đầy hạt đủ màu, nhặt từ những bó hoa tàn.',o:[3,3]},
 binhDong:{loai:'qua',tu:'marco',ten:'Bình tưới đồng của Hùng',mo:'Bình tưới đồng nhỏ, tay cầm mòn bóng vì dùng nhiều năm.',o:[10,5]},
 tranhIris:{loai:'qua',tu:'iris',ten:'Tranh vẽ tay của Nhung',mo:'Tranh nhỏ vẽ cảnh ngoài cửa sổ, nét còn thơm mùi màu.',o:[7,1],by:0},
 binhPhaLe:{loai:'qua',ten:'Bình hoa pha lê',mo:'Bình pha lê cho Nhà sưu tập hoa: sổ hoa thần bí đã đủ mọi loài.',o:[6,3]},
 vongCo:{loai:'qua',tu:'jade',ten:'Vòng cổ chuông của Huyền',mo:'Vòng da nhỏ có chuông, của con mèo đầu tiên trong tiệm thú cưng.',o:[10,7]}
};
// Trang phục. Hình: hinh/ao-<nam|nu>-<mã>.png, khung 16×20
export const AO={
 thuong:{ten:'Đồ thường',gia:0},
 yem:{ten:'Yếm làm vườn',gia:50,a:'#6fae62',q:'#8a5a35',mu:'rom'},
 len:{ten:'Áo len mùa thu',gia:60,a:'#d9822b',q:'#7a4a2e',mu:'len'},
 tuyet:{ten:'Áo bông mùa đông',gia:90,a:'#f2f6fb',q:'#a9c8e8'},
 ngu:{ten:'Đồ ngủ kẻ sọc',gia:40,a:'#f9d3e0',q:'#f3a9c4'},
 hoa:{ten:'Áo hoa đi biển',gia:70,a:'#f2c94c',q:'#d9534f'},
 cuoi:{ten:'Đồ cưới',gia:0,a:'#fff8ec',q:'#f0e2c4',mu:'vong'}
};
// Cá. ty = tỉ lệ %
export const CA={
 ro:{ten:'Cá rô',gia:8,ty:50},
 chep:{ten:'Cá chép',gia:15,ty:30},
 tre:{ten:'Cá trê',gia:20,ty:13},
 vang:{ten:'Cá vàng',gia:45,ty:5},
 haituong:{ten:'Cá hải tượng',gia:100,ty:2}
};
// Thú cưng. o = ô gốc, la = chỉ thương nhân bán. Hình: hinh/thu-<mã>.png, khung 32×24, chân ở (16,22), quay phải: 0-1 đứng, 2-5 đi, 6-7 ngồi, 8 ngủ
export const THU={
 vang:{ten:'Cậu Vàng',loai:'cho',mau:'#e0a94e',mau2:'#b97a2c',o:[3,17]},
 dom:{ten:'Tuất',loai:'cho',mau:'#f1ece0',mau2:'#4a3a3a',van:'dom',o:[36,7]},
 mun:{ten:'Chấu Đọ',loai:'meo',mau:'#3a3440',mau2:'#26212c',mat:'#f3d27a',o:[34,23]},
 muop:{ten:'Mỹ Diệu',loai:'meo',mau:'#d49a5a',mau2:'#9a5f2e',mat:'#3f6b3a',van:'soc',o:[14,22]},
 tho:{ten:'Bông',loai:'tho',mau:'#f4efe8',mau2:'#d9d2c4',la:1,gia:150,mo:'Thỏ trắng tai dài, nhảy tung tăng theo bạn khắp làng.',o:[0,0]},
 vet:{ten:'Ớt',loai:'vet',mau:'#3fae6a',mau2:'#d6463e',la:1,gia:220,mo:'Vẹt xanh đỏ đi lạch bạch, thích đứng nghe bạn nói chuyện.',o:[0,0]}
};
// Đồ ăn cho thú: cho/meo = thiện cảm cộng cho chó/mèo
export const DO_AN={
 hat:{ten:'Hạt khô',gia:6,cho:4,meo:4},
 xuong:{ten:'Xương gặm',gia:10,cho:10,meo:2},
 pate:{ten:'Pate cá',gia:12,cho:3,meo:10},
 banh:{ten:'Bánh thưởng',gia:20,cho:12,meo:12}
};
// Câu tả thú khi vuốt ve, theo loài; {ten} = tên thú
export const CAU_THU={
 cho:['{ten} vẫy đuôi tít, dụi đầu vào tay bạn.','{ten} lăn ra đất, phơi cái bụng cho bạn gãi.','{ten} ngoạm nhẹ ống quần bạn, kéo đi chơi.','{ten} le lưỡi nhìn bạn, đuôi quét bụi sàn sạt.'],
 meo:['{ten} cọ cọ đầu vào chân bạn, kêu "meo" nho nhỏ.','{ten} nheo mắt, rừ rừ như cái máy xay bé xíu.','{ten} đưa chân khều khều tay bạn, đòi vuốt tiếp.','{ten} vươn vai, rồi lười biếng nằm vật ra.'],
 tho:['{ten} hít hít tay bạn, hai tai dài rung rung.','{ten} nhảy tưng một vòng rồi nằm phơi bụng.','{ten} dụi mũi vào chân bạn, nhai nhóp nhép.','{ten} dựng thẳng đôi tai, nhìn bạn không chớp mắt.'],
 vet:['{ten} nghiêng đầu nhìn bạn, kêu "chào buổi sáng" lạc cả giọng.','{ten} đi lạch bạch quanh chân bạn, mỏ gõ cộc cộc xuống đất.','{ten} xù lông, lặp lại câu cuối cùng bạn vừa nói.','{ten} nhảy lên vai bạn, rỉa tóc bạn thật nhẹ.']
};
// Vật nuôi trong trại. sp = sản phẩm, gia = giá bán, an = bao cỏ mỗi lần ăn, ck = chu kỳ ngày, giaMua = giá con giống, vt = tốc độ, cao = chiều cao hình. Hình: hinh/vat-<mã>.png, khung 48×40, chân ở (24,36), quay phải: 0-1 đứng, 2-5 đi
export const THU_TRAI={
 ga:{ten:'Gà mái',sp:'Trứng',i:'🥚',gia:6,an:1,ck:1,giaMua:40,vt:16,cao:15},
 vit:{ten:'Vịt',sp:'Trứng vịt',i:'🥚',gia:8,an:1,ck:1,giaMua:50,vt:14,cao:11},
 bo:{ten:'Bò sữa',sp:'Sữa',i:'🥛',gia:20,an:1,ck:2,giaMua:150,vt:9,cao:30},
 heo:{ten:'Heo',sp:'Nấm truffle',i:'🍄',gia:25,an:1,ck:2,giaMua:120,vt:11,cao:13},
 cuu:{ten:'Cừu',sp:'Len',i:'🧶',gia:18,an:1,ck:2,giaMua:110,vt:11,cao:14}
};
export const MAX_VAT=8,GIA_DAT=250,GIA_CO=5;
// Chuyện kể của thương nhân
export const CAU_TN=[
 'Ta vừa từ miền sa mạc về, ban ngày nóng như chảo, ban đêm lạnh buốt. Cát chui cả vào giày mà ta vẫn nhớ chỗ đó.',
 'Bên kia dãy núi tuyết, người ta thắp đèn lồng suốt tháng giêng. Ta mang về vài món lạ, bạn xem thử không?',
 'Cảng phía Nam ồn ào lắm, tàu nào cũng chở một thứ chưa ai từng thấy. Ta mua nhanh, kẻo người khác tranh mất.',
 'Ở đồng cỏ phương Tây, chim bay thấp ngang mái nhà. Ta bắt chuyện với một con vẹt, nó nói tiếng làng mình còn rành hơn ta.',
 'Ta đi qua thung lũng toàn hoa lạ, hạt rơi đầy đường. Nhặt được vài hạt, không biết nở ra gì. Bạn có muốn thử vận may không?'
];
