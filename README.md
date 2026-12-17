# Làng hoa

Game pixel thư giãn: trồng hoa trong vườn, nghe chuyện dân làng và gói những bó hoa hợp với từng câu chuyện.

- **Chơi:** https://lang-hoa.vercel.app, không cần tải hay cài đặt. Bản chính nằm ở `v2/` (Phaser); chạy trên máy thì cần mở qua HTTP: `python -m http.server`. `lang-hoa.html` là bản cũ.
- **Điều khiển:** phím mũi tên / WASD để đi, E hoặc phím cách để tương tác. Trên điện thoại có nút bấm trên màn hình.
- **Thế giới mở:** không có kết thúc; sổ hoa thần bí (nút 📖 hoặc kệ sách trong tiệm) ghi lại mọi loài hạt thần bí nở ra, có thưởng khi sưu tập đủ.
- **Thời gian:** 1 ngày trong game = 6 phút ngoài đời. Vào tiệm hoa, lên giường để ngủ sang ngày mới; game chỉ lưu khi ngủ. Nút ? trên cùng mở lại hướng dẫn. Mỗi mùa 3 ngày; hoa đúng mùa lớn nhanh hơn.
- **Làng:** dân làng về nhà sau 20 giờ; đủ thiện cảm (30/60/100) họ tặng quà. Câu cá ở hồ (cần câu ở Tiệm đồ dùng). Cho chó mèo ăn (Tiệm thú cưng) để nhận nuôi. Trang trí trong tiệm hoa bằng đồ ở Tiệm trang trí.
- **Mua sắm:** hạt giống mua ở Tiệm hạt giống. Thương nhân Zara dựng trại gần hồ mỗi 3 ngày, bán 3 món: hạt thần bí (có thể ra hoa siêu hiếm), trang phục, đồ trong nhà, thú lạ, con giống.
- **Nhà và trại:** tủ đồ trong tiệm để chọn giới tính và trang phục. Mua đất sau vườn (250k) để nuôi gà, vịt, bò, heo, cừu.
- **Dân làng:** mỗi cửa hàng có chủ tiệm (Jade ở Tiệm thú cưng). Thiện cảm 100 và một bông hồng thì có thể ngỏ lời cưới, không phân biệt giới tính.
- `tiem-hoa.html` là bản đầu tiên, giao diện bảng, không có bản đồ.

## Hình ảnh và ghi công

| Bộ hình | Tác giả | Giấy phép |
|---|---|---|
| [Sprout Lands (Basic pack)](https://cupnooble.itch.io/sprout-lands-asset-pack) | **Cup Nooble** | Bản miễn phí: chỉ dùng cho dự án không bán, phải ghi công, không được chia sẻ lại bộ hình |
| [16x16 Tiny Garden](https://kathychow.itch.io/16x16-tiny-garden-free-pack) | kathychow | Được dùng trong game, không được chia sẻ lại bộ hình |
| [PixelFarm](https://lushmustache.itch.io/pixelfarm) | LushMustache | CC0 |
| [Ninja Adventure](https://pixel-boy.itch.io/ninja-adventure-asset-pack) | pixel-boy | CC0 |

Một số hình đã được chỉnh màu cho hợp nhau bằng `assets/chuan-bi-hinh.py`.
Game này miễn phí, không thương mại. Hình ảnh trong `assets/` thuộc về các tác giả trên; vui lòng không lấy riêng bộ hình ra dùng lại.
