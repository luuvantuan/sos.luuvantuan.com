# sos.luuvantuan.com

Trang SOS chính thức: một file `index.html`, chạy hết trên máy khách, không gửi gì về máy chủ. Đẩy `main` là lên web.

- Số gọi: sửa ở luuvantuan.com/admin → Trang chủ → SOS (trang tải `https://luuvantuan.com/sos.json`). Số ghi sẵn trong `index.html` chỉ dùng khi chưa tải được lần nào.
- Chữ trên trang: sửa ở luuvantuan.com/admin → Sửa chữ → Trang SOS (trường `chu` trong `sos.json`, `{ chữ gốc: chữ mới }`). Đổi chữ gốc trong `index.html` thì chữ đã sửa của đoạn đó hết tác dụng.
- `luuvantuan.com/sos/` dẫn sang đây; `sw.js` của luuvantuan.com lưu sẵn một bản của trang này để mất mạng vẫn mở, nên đường dẫn trong trang phải giữ dạng `/fonts/...`, và trang phải chạy được khi đứng một mình.
- Đổi file trong danh sách `SAN` của `sw.js` thì tăng số `CACHE`.
- Tự ghim vị trí: MapLibre 5.24.2 để trong `maplibre/`, bản đồ OpenFreeMap (miễn phí, không khoá, phải giữ dòng ghi nguồn), chữ trên bản đồ ưu tiên tiếng Việt. Đã thử và bỏ: tile.openstreetmap.org (có mạng ở Việt Nam chặn), CARTO (đòi khoá), Google Maps (đòi khoá và thẻ trả tiền). Tin gửi đi vẫn là link Google Maps.
- Tải sẵn bản đồ: nút trong trang lưu một vùng 20 × 20 km vào Cache `sos-bando` trên máy khách; mất mạng thì MapLibre đọc từ đó qua giao thức `ofm://`.
- 3 số liên hệ khẩn cấp: lưu trong localStorage `sos-cua-toi` trên máy khách. Nhắn từng người, không nhắn gộp (tin nhóm dễ thành MMS, cần mạng).
- Nút nhanh (Nhắn SOS, Tôi an toàn): lấy vị trí rồi mở SMS cho người số 1 nếu trình duyệt còn cho (`userActivation`), không thì khách bấm nút Nhắn.
- Thẻ y tế: localStorage `sos-y-te`, chỉ vào tin cầu cứu khi khách tick.
