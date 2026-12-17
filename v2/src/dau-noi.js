// Điểm nối: mỗi tính năng là một file tự đăng ký vào đây, các cảnh và cửa hàng chỉ việc gọi.
export const PHAN=[];      // {dung(canh), lam(canh,t,dt,dung)}: gọi khi dựng cảnh xong và mỗi khung hình. Xem canh.scene.key.
export const QUAY=[];      // quầy tiệm hoa: ()=>({cau:'câu thêm vào', chon:[[nhãn,hàm,tắt?]]}) hoặc null
export const HANG={hat:[],dung:[],tri:[],nha3:[]}; // hàng trong từng tiệm: ()=>({ten?:'tiêu đề nhóm', mon:[...]}) , xem UI.cuaHang
export const CUOI_NGAY=[]; // chạy TRƯỚC khi sang ngày (S.day còn là hôm qua), trả câu tin hoặc ''
export const SANG_NGAY=[]; // chạy SAU khi sang ngày, trả câu tin hoặc ''
