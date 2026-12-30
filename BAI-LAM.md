# IN4203 — Kiểm tra thực hành — Đề số 01

- Họ và tên: ................................
- MSSV: 0024419387
- Lớp: ................................

## Phần 1. Chức năng đã làm

| TT | Chức năng | Kết quả | Vị trí mã |
|---|---|---|---|
| 1 | Mở ứng dụng | xong | `App.tsx` |
| 2 | Thẻ homestay | xong | `components/HomestayCard.tsx` |
| 3 | Danh sách | xong | `screens/HomeScreen.tsx` |
| 4 | Tìm kiếm | xong | `screens/HomeScreen.tsx` |
| 5 | Chi tiết | xong | `screens/DetailScreen.tsx` |
| 6 | Đặt phòng | xong | `screens/BookingScreen.tsx` |
| 7 | Xác nhận | xong | `screens/BookingScreen.tsx`, `screens/HomeScreen.tsx` |
| 8 | Cử chỉ | xong | `components/HomestayCard.tsx`, `screens/HomeScreen.tsx` |

## Phần 2. Sắp xếp chỗ ở gần Trường nhất

- **Người dùng và nhu cầu.** Khách đến Đại học Đồng Tháp có thể ưu tiên những nơi gần Trường khi chọn chỗ ở.
- **Kiến thức áp dụng.** Bài 5 để sắp xếp dữ liệu của `FlatList`, Bài 7 để tính khoảng cách Haversine từ Trường và Bài 10 để bật hoặc tắt sắp xếp qua `Pressable`.
- **Cách dùng thử.** Mở danh sách, chạm **Gần Trường nhất**. Nhà Sen lên đầu với khoảng cách 4.0 km. Nhập từ khóa để lọc trong danh sách đang sắp xếp. Chạm lại để trở về thứ tự ban đầu.
- **Vị trí và cách hoạt động.** Trong `screens/HomeScreen.tsx`, sau khi lọc tên, chương trình tính khoảng cách từ `SCHOOL` tới từng homestay bằng `distanceKm()`. Khi `nearestFirst` bật, chương trình sắp xếp mảng kết quả theo khoảng cách tăng dần và truyền khoảng cách cho `HomestayCard`.

## Chạy ứng dụng

```sh
npm ci
npx expo start
```

Mở bằng Expo Go hoặc nhấn `a` khi giả lập Android đã chạy. Dùng `npm run web` để mở trên trình duyệt.

Ảnh kiểm thử nằm trong [MinhChung](./MinhChung/README.md).
