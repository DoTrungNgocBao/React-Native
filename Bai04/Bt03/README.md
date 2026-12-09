# BÀI TẬP 03 – STUDENTAPP

## CYBER STUDENT X – PRO EDITION

### 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 4: Cơ sở dữ liệu và lưu trữ trên thiết bị di động

### 2. Link ứng dụng Expo

[StudentApp – CYBER STUDENT X](https://snack.expo.dev/@dotrungngocbao/283310)

### 3. Giới thiệu ứng dụng

StudentApp là ứng dụng quản lý sinh viên được xây dựng bằng React Native kết hợp SQLite. Ứng dụng sử dụng giao diện CYBER STUDENT X với nền xanh đen, màu cyan và cam neon.

Ứng dụng hỗ trợ quản lý lớp học, quản lý sinh viên, tìm kiếm, lọc dữ liệu, sắp xếp, thống kê và lưu trữ dữ liệu trên thiết bị.

### 4. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- expo-sqlite
- React Hooks: useState, useEffect, useRef
- StyleSheet
- FlatList, ScrollView, Modal, TextInput, Pressable

### 5. Cấu trúc cơ sở dữ liệu

**Bảng classes**

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Khóa chính |
| name | TEXT | Tên lớp học |

**Bảng students**

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Khóa chính |
| class_id | INTEGER | Khóa ngoại |
| code | TEXT | Mã sinh viên duy nhất |
| fullname | TEXT | Họ và tên |
| email | TEXT | Email |
| phone | TEXT | Điện thoại |
| score | REAL | Điểm sinh viên |

Hai bảng có quan hệ một–nhiều thông qua trường class_id. Một lớp học có thể chứa nhiều sinh viên. Ứng dụng không cho phép xóa lớp khi vẫn còn sinh viên thuộc lớp đó.

Dữ liệu ban đầu gồm 3 lớp học và 20 sinh viên mẫu. Điểm số và thông tin liên hệ trong dữ liệu mẫu chỉ phục vụ kiểm thử.

### 6. Chức năng ứng dụng

- Thêm, sửa, xóa và hiển thị lớp học.
- Thêm, sửa, xóa và hiển thị sinh viên.
- Tìm kiếm theo mã hoặc họ tên.
- Lọc sinh viên theo lớp.
- Sắp xếp theo họ tên và điểm.
- Thống kê số lượng sinh viên và điểm trung bình.
- Kiểm tra dữ liệu đầu vào.
- Không cho phép trùng mã sinh viên.
- Sử dụng truy vấn SQL có tham số.
- Lưu trữ dữ liệu bằng SQLite.

**Chức năng nâng cao:**

- Xem hồ sơ chi tiết sinh viên.
- Phân loại học lực tự động.
- Lọc sinh viên theo học lực.
- Biểu đồ thống kê.
- Bảng xếp hạng Top 5.
- Đồng hồ hệ thống.
- Hộp thoại xác nhận và thông báo.

### 7. Cấu trúc mã nguồn

| File | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và điều hướng |
| database.js | Xử lý cơ sở dữ liệu SQLite |
| theme.js | Thiết kế màu sắc và StyleSheet |
| components.js | Các component tái sử dụng |
| screens.js | Các màn hình chức năng |
| package.json | Khai báo thư viện |
| images | Hình ảnh kiểm thử |

### 8. Các đoạn mã nguồn quan trọng

**Mở cơ sở dữ liệu SQLite:**

```javascript
const db = await SQLite.openDatabaseAsync(
  'cyber_student_x.db'
);
```

**Thêm sinh viên bằng SQL có tham số:**

```javascript
await db.runAsync(
  `INSERT INTO students
   (class_id, code, fullname, email, phone, score)
   VALUES (?, ?, ?, ?, ?, ?)`,
  values
);
```

**Kiểm tra trùng mã sinh viên:**

```javascript
const duplicate = await db.getFirstAsync(
  'SELECT id FROM students WHERE code = ? AND id != ?',
  [code, form.id ?? -1]
);

if (duplicate) {
  throw new Error('Mã sinh viên đã tồn tại.');
}
```

**Xóa sinh viên:**

```javascript
await db.runAsync(
  'DELETE FROM students WHERE id = ?',
  [id]
);
```

**Thống kê số lượng và điểm trung bình từng lớp:**

```sql
SELECT c.id, c.name,
  COUNT(s.id) AS student_count,
  COALESCE(AVG(s.score), 0) AS average_score
FROM classes c
LEFT JOIN students s ON c.id = s.class_id
GROUP BY c.id, c.name
ORDER BY c.name COLLATE NOCASE;
```

### 9. Các component giao diện

| Component | Mô tả |
|---|---|
| Header | Tiêu đề và thông tin tác giả |
| StatCard | Hiển thị số liệu thống kê |
| StudentCard | Hiển thị thông tin sinh viên |
| ClassCard | Hiển thị thông tin lớp học |
| ActionButton | Các nút thao tác |
| Field | Ô nhập dữ liệu |
| Chips | Bộ lọc và sắp xếp |
| Meter | Thanh biểu đồ |
| BottomMenu | Thanh điều hướng |
| SystemDialog | Thông báo và xác nhận |

### 10. Hình ảnh minh chứng

#### Ảnh 01 – Giao diện tổng quan

Hiển thị tiêu đề ứng dụng, thông tin tác giả và số liệu tổng quan.

![Dashboard](images/01_Dashboard.png)

#### Ảnh 02 – Danh sách sinh viên

Hiển thị danh sách sinh viên từ cơ sở dữ liệu SQLite.

![Danh sách sinh viên](images/02_DanhSachSinhVien.png)

#### Ảnh 03 – Hồ sơ sinh viên

Hiển thị mã, họ tên, email, điện thoại, lớp và điểm.

![Hồ sơ sinh viên](images/03_HoSoSinhVien.png)

#### Ảnh 04 – Form thêm sinh viên

Giao diện nhập dữ liệu sinh viên mới.

![Form thêm](images/04_FormThemSinhVien.png)

#### Ảnh 05 – Thêm sinh viên thành công

Kiểm tra thông báo sau khi lưu sinh viên.

![Thêm thành công](images/05_ThemSinhVienThanhCong.png)

#### Ảnh 06 – Form sửa sinh viên

Thay đổi thông tin và điểm của sinh viên.

![Form sửa](images/06_FormSuaSinhVien.png)

#### Ảnh 07 – Sửa sinh viên thành công

Kiểm tra thông báo cập nhật dữ liệu.

![Sửa thành công](images/07_SuaSinhVienThanhCong.png)

#### Ảnh 08 – Xác nhận xóa sinh viên

Hộp thoại xác nhận trước khi xóa dữ liệu.

![Xác nhận xóa](images/08_XacNhanXoaSinhVien.png)

#### Ảnh 09 – Xóa sinh viên thành công

Kiểm tra kết quả xóa sinh viên.

![Xóa thành công](images/09_XoaSinhVienThanhCong.png)

#### Ảnh 10 – Kiểm tra trùng mã

Kiểm tra chức năng không cho phép trùng mã sinh viên.

![Trùng mã](images/10_KiemTraTrungMa.png)

#### Ảnh 11 – Kiểm tra điểm không hợp lệ

Kiểm tra trường hợp điểm nằm ngoài khoảng 0–10.

![Điểm không hợp lệ](images/11_KiemTraDiemKhongHopLe.png)

#### Ảnh 12 – Tìm kiếm theo mã

Tìm sinh viên bằng mã sinh viên.

![Tìm theo mã](images/12_TimKiemTheoMa.png)

#### Ảnh 13 – Tìm kiếm theo tên

Tìm sinh viên bằng họ tên.

![Tìm theo tên](images/13_TimKiemTheoTen.png)

#### Ảnh 14 – Lọc sinh viên theo lớp

Hiển thị sinh viên thuộc lớp được chọn.

![Lọc theo lớp](images/14_LocTheoLop.png)

#### Ảnh 15 – Sắp xếp theo họ tên

Sắp xếp danh sách theo họ tên A–Z.

![Sắp xếp tên](images/15_SapXepTheoTen.png)

#### Ảnh 16 – Sắp xếp theo điểm

Sắp xếp điểm từ cao xuống thấp.

![Sắp xếp điểm](images/16_SapXepTheoDiem.png)

#### Ảnh 17 – Danh sách lớp học

Hiển thị thông tin lớp học và số lượng sinh viên.

![Danh sách lớp](images/17_DanhSachLopHoc.png)

#### Ảnh 18 – Form thêm lớp

Giao diện nhập tên lớp học mới.

![Thêm lớp](images/18_FormThemLop.png)

#### Ảnh 19 – Thêm lớp thành công

Kiểm tra kết quả thêm lớp vào SQLite.

![Thêm lớp thành công](images/19_ThemLopThanhCong.png)

#### Ảnh 20 – Sửa lớp học

Kiểm tra chức năng cập nhật tên lớp.

![Sửa lớp](images/20_SuaLopHoc.png)

#### Ảnh 21 – Xóa lớp học

Kiểm tra chức năng xóa lớp không có sinh viên.

![Xóa lớp](images/21_XoaLopHoc.png)

#### Ảnh 22 – Bảo vệ khóa ngoại

Kiểm tra việc ngăn xóa lớp đang có sinh viên.

![Khóa ngoại](images/22_BaoVeKhoaNgoai.png)

#### Ảnh 23 – Thống kê

Hiển thị số lượng sinh viên và điểm trung bình từng lớp.

![Thống kê](images/23_ThongKe.png)

#### Ảnh 24 – Bảng xếp hạng

Hiển thị Top 5 sinh viên có điểm cao nhất.

![Bảng xếp hạng](images/24_BangXepHang.png)

#### Ảnh 25 – Kiểm tra lưu trữ dữ liệu

Kiểm tra dữ liệu sinh viên sau khi đóng và mở lại ứng dụng.

![Lưu trữ SQLite](images/25_MoLaiVanConDuLieu.png)

### 11. Hướng dẫn chạy

- Mở link Expo Snack của ứng dụng.
- Chọn Android hoặc sử dụng Expo Go tương thích với SDK của project.
- Kiểm tra thư viện expo-sqlite.
- Chạy ứng dụng để sử dụng các chức năng.

Nếu chạy bằng project Expo trên máy tính:

```bash
npm install
npx expo install expo-sqlite
npx expo start
```

### 12. Kết luận

StudentApp được xây dựng nhằm thực hành quản lý cơ sở dữ liệu SQLite trên thiết bị di động, sử dụng hai bảng có quan hệ một–nhiều, truy vấn SQL có tham số và tách riêng module cơ sở dữ liệu khỏi giao diện.

Ứng dụng kết hợp các chức năng quản lý sinh viên, quản lý lớp học và thống kê với giao diện CYBER STUDENT X – PRO EDITION.

---

Developed by Đỗ Trung Ngọc Bảo – CD-CNTT18A05.
