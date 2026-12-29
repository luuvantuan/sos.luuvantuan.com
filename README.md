# sos.luuvantuan.com

Trang SOS chính thức: một file `index.html`, chạy hết trên máy khách, không gửi gì về máy chủ. Đẩy `main` là lên web.

- Số gọi: sửa ở luuvantuan.com/admin → Trang chủ → SOS (trang tải `https://luuvantuan.com/sos.json`). Số ghi sẵn trong `index.html` chỉ dùng khi chưa tải được lần nào.
- `luuvantuan.com/sos/` dẫn sang đây; `sw.js` của luuvantuan.com lưu sẵn một bản của trang này để mất mạng vẫn mở, nên đường dẫn trong trang phải giữ dạng `/fonts/...`, và trang phải chạy được khi đứng một mình.
- Đổi file trong danh sách `SAN` của `sw.js` thì tăng số `CACHE`.
