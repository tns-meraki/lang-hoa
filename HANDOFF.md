# Handoff: Làng hoa

Game pixel thư giãn bằng tiếng Việt: trồng hoa, gói bó hoa theo câu chuyện của dân làng, nuôi thú, trang trí nhà. Bản chạy thật: https://lang-hoa.vercel.app

> Bản chính giờ là `v2/` (Phaser), xem mục "Bản Phaser" bên dưới trước. Phần "Chạy và thử", "Phong cách code" và "Bản đồ code" mô tả bản cũ `lang-hoa.html`.

## Chạy và thử

- Không có bước build. Mọi code nằm trong **một file `lang-hoa.html`** (~1500 dòng: HTML + CSS + một thẻ `<script>`). `index.html` giờ chuyển hướng sang `v2/`. `tiem-hoa.html` là bản đầu, giữ nguyên, đừng sửa.
- Thử qua HTTP (mở `file://` sẽ không tải được hình và không đổi màu trang phục):
  ```
  python -m http.server 8765 --bind 127.0.0.1
  ```
  rồi mở http://127.0.0.1:8765/lang-hoa.html
- Kiểm cú pháp nhanh:
  ```
  python -I -c "import re,sys;s=open(sys.argv[1],encoding='utf-8').read();open(sys.argv[2],'w',encoding='utf-8').write(re.search(r'<script>(.*)</script>',s,re.S).group(1))" lang-hoa.html lh.js
  node --check lh.js
  ```
- Mở console trình duyệt có thể đọc và đổi trực tiếp biến `S` (trạng thái), gọi `ngayMoi()`, `noiKhach('mai')`… để thử nhanh.

## Lưu ý quan trọng

- **Bản lưu thật của người chơi** nằm trong `localStorage.langhoa`. Người dùng đang chơi thật trên `localhost` và Vercel. Khi thử, dùng địa chỉ khác (127.0.0.1 khác localhost) hoặc sao lưu `localStorage.langhoa` trước và trả lại sau. Không ghi đè.
- **Tương thích bản lưu cũ:** mọi trường mới trong `S` phải có giá trị mặc định bằng `??=` ở cụm dòng `S.xxx??=...` ngay sau chỗ đọc localStorage (khoảng dòng 300–330), và thêm vào `moi()` nếu hợp lý. Không đổi ý nghĩa trường cũ.
- **Game chỉ lưu khi ngủ:** `luu()` chỉ được gọi trong `ngu()`. Đừng thêm chỗ gọi `luu()` khác.
- **Hình ảnh:** Sprout Lands (Cup Nooble, bản miễn phí, không thương mại, BẮT BUỘC ghi công, không chia sẻ lại bộ hình), Tiny Garden (kathychow), PixelFarm (LushMustache, CC0), Ninja Adventure (pixel-boy, CC0). Chuỗi ghi công `GHI_CONG` phải luôn hiện được trong game (hiện có ở nút "Ghi công hình ảnh" trên màn hình chính và cuối hộp hướng dẫn). Không xóa.
- Hình đã chỉnh màu nằm ở `assets/game/`, sinh bằng `python -I assets/chuan-bi-hinh.py` (cần Pillow). Muốn thêm nhân vật hay hoa mới thì sửa script này, chạy lại, rồi thêm vào `SRC` trong HTML. Hình chưa có thì vẽ pixel bằng `fillRect` như `veNha`, `veThu`.
- **Deploy:** repo riêng tư github.com/tns-meraki/lang-hoa, nhánh `main`. Vercel tự deploy mỗi lần push. Kiểm tra bằng `curl https://lang-hoa.vercel.app/lang-hoa.html | grep <tên hàm mới>`.
- Commit message viết tiếng Việt, ngắn.

## Phong cách code

- Tên biến và hàm là tiếng Việt không dấu (`ngayMoi`, `tangHoa`, `veHud`). Chữ hiển thị là tiếng Việt có dấu, giọng thân mật, ấm áp.
- Code gọn, nhiều câu lệnh trên một dòng như phần xung quanh. Chỉ thay đổi nhỏ nhất đủ dùng, không thêm thư viện.
- Chữ trên bản đồ vẽ qua hàng đợi `viet(t,x,y,co,mau,vien,font)` rồi `veChu()` ở độ phân giải màn hình. Biển hiệu dùng font Agbalumo (`FONT_BIEN`), tên nhân vật dùng Be Vietnam Pro (`FONT_TEN`).

## Bản đồ code (tìm theo tên)

| Phần | Chỗ chính |
|---|---|
| Dữ liệu hoa, đồ, thú | `HOA` (có `sieu:1` là hoa siêu hiếm, `cot` = cột trong `assets/game/hoa.png`, 15 cột), `DO` (`loai`: dung/tri/nha/qua/thu, `tn:1` = chỉ thương nhân bán), `THU`, `DO_AN`, `THU_TRAI`, `AO` (trang phục), `CA` (cá) |
| Dân làng | `KHACH` (`chuyen` = 2 chương nhiệm vụ, `tiem` = chủ tiệm), `THICH`, `LOI_QUA`, `DONG_Y`, `CHUC`, `CAU_CHU`, `NV` (vị trí chạy), `NHA_CUA`, `diNV` |
| Trạng thái | `S` (đọc ở đầu script), `moi()`, `luu()` |
| Ngày, giờ | `troiGio`, `ngayMoi` (mọi việc đầu ngày), `ngu`, `gioGame()`, `muaNay()` (mùa) |
| Cảnh | `S.scene`: `lang` (làng), `vuon` (vườn), `trong` (trong tiệm hoa), `trai` (trại). Nền tĩnh: `veLangTinh`, `veVuonTinh`, `veTrongTinh`, `veTraiTinh`. Va chạm: `lamVaCham`, `cung(scene,x,y)` |
| Mỗi khung hình | `capNhat(dt)` (di chuyển), `khungHinh()` (vẽ, vật động gom vào mảng `vat` rồi sắp theo y) |
| Tương tác | `ganNhat()` trả `{loai,id}`, `goiY()` hiện nhãn "E · …", `nutA()` xử lý |
| Hộp thoại | `noi(ten,cau,[[nhãn,hàm,disabled]])`, `dong()`, `baoNho(t)`. Hộp lớn là `$('hop')` (dialog), nút xử lý bằng `data-g` trong một listener click chung |
| Gói hoa | `moGoi(id,nho,onl)`, `veGoi`, `giao`, `cham` (chấm tim), `thuong`, `donHien()`, `nganSach(c)` (ngân sách tăng theo ngày) |
| Đơn hàng | Đơn truyện `S.orders`. Đơn nhỏ `S.donNho` (`taoDonNho`). Đơn online `S.online` (`taoDonOnline`, gói ở `quayTiem`, shipper `GROB`/`diGrob`/`noiGrob`/`grobDi`) |
| Cửa hàng | `vaoNha`, `moShop(id)`, `muaDo`, thương nhân `TN`/`hangTn`/`noiTn`/`moShopTn`/`muaTn` |
| Khác | Câu cá `hoCau`/`thaCau`/`keoCau`. Thú cưng `diThu`/`noiThu`/`choAn`/`nhanNuoi`/`doiONha`. Trại `diVat`/`noiVat`/`themVat`/`muaDat`. Tủ đồ `moTu`. Đám cưới `ngoLoi`/`dongCuoi`/`diVo`. Sổ hoa `moSo`/`nhanQuaSo`. Hướng dẫn `HUONG_DAN`/`huongDan`. Màn hình chính `manHinhChinh` |
| Giao diện | `veHud`, `veThanh` (thanh hạt), CSS ở đầu file. Trên điện thoại (`pointer:coarse`) có thêm `#dpad` và `#nutA` |

Các trường trong `S` hiện có: `day money seed scene px py huong mo o stock thoi mai mua am orders kh gio tin tc noiHom tangHom qua hat thay bst bstQua ca cauHom tcThu doAn anHom vuotHom nuoi oNha gioi ao coAo vo ngayCuoi trai vat thucAnTrai sp tn donNho online daXem`.

## Bản Phaser (`v2/`): BẢN CHÍNH

Game viết lại bằng Phaser 4.3. Trang chủ (`index.html`) chuyển thẳng vào `/v2/`. Làm tính năng mới ở đây; `lang-hoa.html` chỉ giữ làm bản cũ, các phần khác của tài liệu này mô tả bản cũ đó. Không có bước build: `index.html` nạp `lib/phaser.esm.min.js` qua import map; phải mở qua HTTP.

- **Bản lưu:** khóa riêng `langhoa-v2`. Chép một lần từ `langhoa` (khi chưa có bản lưu mới, hoặc bản lưu thời chơi thử chưa có cờ `daChuyen` đi chưa xa bằng), không bao giờ ghi vào `langhoa`. Giữ nguyên tên trường và mã (bin, rosie, jade, khungAnh, ro…) vì bản lưu dùng chúng; chỉ đổi `ten` khi muốn đổi tên hiển thị. Chỉ lưu khi ngủ.
- **Nền chung:** `src/canh.js` (lớp `Canh`: bản đồ, camera, ánh sáng, thời tiết, điều khiển, `dich` = thứ tương tác được, tiện ích `themChan`, `themDi`, `bongBong`, `themDen`; hàm `langThang`), `src/trang-thai.js` (biến `S`, sang ngày, luật vườn), `src/du-lieu.js` (mọi dữ liệu, có chú thích), `src/giao-dien.js` (`UI.noi` hộp thoại, `UI.hop` hộp lớn, `UI.cuaHang` cửa hàng, HUD), `src/am-thanh.js`.
- **Điểm nối `src/dau-noi.js`:** mỗi tính năng là một file tự đăng ký vào `PHAN` (dựng và cập nhật trong cảnh), `QUAY` (quầy tiệm), `HANG` (hàng trong 4 tiệm), `CUOI_NGAY`/`SANG_NGAY`. Thêm tính năng = thêm file + một dòng import trong `main.js`.
- **Cảnh:** `lang.js`, `vuon.js`, `tiem.js` (trong tiệm, quầy, nội thất, trang trí cửa), `trai.js` (trại, cổng mua đất).
- **Tính năng:** `dan-lang.js` + `luat-don.js` + `don-hang.js` (dân làng, đơn, gói hoa, đám cưới), `tu-do.js`, `so-hoa.js` + `so-hoa-luat.js`, `huong-dan.js`, `thu-cung.js`, `luat-trai.js`, `cau-ca.js`, `thuong-nhan.js` + `luat-thuong-nhan.js`, `shipper.js` + `luat-online.js`, `cua-hang.js`.
- **Bản đồ:** `ban-do/*.tmj`, mở bằng Tiled. Lớp `va` là ô chặn đường (đang ẩn), `vat` là nhà, cây, hoa, đèn, `diem` là cửa và điểm đứng. Dời nhà thì phải dời cả `diem` và tô lại `va`. `cong-cu/tao-ban-do.py <tên>` dựng lại từ đầu và GHI ĐÈ bản đồ được nêu tên.
- **Hình:** `hinh/`. Script tạo hình: `cong-cu/tao-khung.py` (khung giao diện), `tao-vat-pham.py`, `tao-ca.py`.
- **Tự kiểm:** `node v2/cong-cu/thu.mjs` và các file `thu-*.mjs` cùng thư mục. Thử trong console (chỉ ở localhost): biến `game`.
- **Ghi công hình** nằm ở màn hình chính và cuối hộp Hướng dẫn. Không xóa (Sprout Lands bắt buộc).
- **Chưa làm:** chưa thử trên điện thoại thật.

## Việc nhỏ còn dở (làm cái nào cũng được)

1. **Câu "Khuya quá, bạn ngủ gục…" không được lưu.** Trong `troiGio`, `ngu()` (đã gọi `luu()`) chạy trước khi câu này được nối vào `S.tin`. Sửa để câu đó có trong bản lưu.
2. **Chủ tiệm có đơn nhỏ thì mất nút "Tặng hoa" và "Ngỏ lời"** trong lần nói chuyện đó, vì hộp đơn nhỏ thay cho `noiChuTiem`. Thêm lại hai nút này.
3. **Người chơi đi xuyên qua shipper Grob và vật nuôi trong trại.** Hàm `ok` trong `capNhat` chỉ chặn dân làng. Cân nhắc chặn thêm (không bắt buộc).
4. **Thú cưng và vật nuôi hơi nhỏ** (chó mèo khoảng 12–14px). Có thể vẽ to hơn trong `veThu`.
5. **Thanh hạt trên điện thoại** (giờ đặt ngay dưới HUD) có thể che hàng rào trên cùng của vườn. Thử ở viewport 375×812 rồi chỉnh nếu cần.
6. **Chống phóng to trên iOS** (meta viewport, chặn `gesturestart`/`dblclick`/chạm đúp) chưa thử trên iPhone thật.
7. **Biển "Đất bán 250k"** trong vườn (vẽ động trong `khungHinh`, nhánh vườn, khi `!S.trai`) mới kiểm qua code, chưa xem trên màn hình. Kiểm vị trí, xem có đè cây không.
8. **Hướng dẫn (`HUONG_DAN`)** chưa nói về câu cá, thú cưng, đám cưới. Có thể thêm vài câu ngắn.
9. **Khi bấm "Ở nhà nhé" ngoài trời**, thú biến mất ngay tại chỗ. Có thể cho nó chạy ra khỏi màn hình trước khi biến mất.

Sau mỗi thay đổi: kiểm cú pháp, mở game qua HTTP, thử đúng tính năng vừa sửa, xem console không có lỗi, rồi commit và push.
