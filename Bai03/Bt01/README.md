
# BÀI TẬP 01 – ỨNG DỤNG XÁC NHẬN THAO TÁC

# ALLERTAPP – IRON COMMAND

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Ngành: Công nghệ thông tin
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API
- Bài tập 01: Ứng dụng xác nhận thao tác

## 2. Link ứng dụng Expo

- Tên ứng dụng: AllertApp
- Chủ đề: IRON COMMAND
- Phiên bản: 1.0.0
- Link Expo: https://snack.expo.dev/@dotrungngocbao/allertapp

## 3. Mục tiêu bài tập

Xây dựng ứng dụng React Native sử dụng Alert API
để hiển thị thông báo và xác nhận các thao tác
của người dùng.

Ứng dụng giúp sinh viên hiểu cách xử lý sự kiện,
quản lý trạng thái và tổ chức các component.

## 4. Yêu cầu bài thực hành

- Thiết kế giao diện có tiêu đề ứng dụng.
- Tạo nút Lưu thông tin.
- Tạo nút Xóa dữ liệu.
- Tạo nút Thoát.
- Hiển thị thông báo lưu thành công.
- Xác nhận trước khi xóa dữ liệu.
- Xác nhận trước khi kết thúc phiên làm việc.
- Có hai lựa chọn Đồng ý và Hủy bỏ.
- Hiển thị kết quả lựa chọn trên giao diện.

## 5. Các chức năng của ứng dụng

### 5.1. Lưu thông tin

- Hiển thị thông báo lưu thành công.
- Cập nhật trạng thái dữ liệu thành Đã lưu.
- Cập nhật số lần thực hiện thao tác.
- Hiển thị kết quả và lịch sử hoạt động.

### 5.2. Xóa dữ liệu

- Hiển thị hộp thoại xác nhận.
- Đồng ý: cập nhật trạng thái thành Chưa lưu.
- Hủy bỏ: giữ nguyên dữ liệu hiện tại.
- Hiển thị kết quả lựa chọn.

### 5.3. Thoát

- Hiển thị hộp thoại xác nhận thoát.
- Đồng ý: kết thúc phiên làm việc.
- Hủy bỏ: tiếp tục hoạt động.
- Cập nhật trạng thái Online hoặc Offline.

### 5.4. Chức năng bổ sung

- Giao diện phong cách IRON COMMAND.
- Màn hình khởi động Splash Screen.
- Hiệu ứng chuyển động Animated.
- Hiển thị thông tin sinh viên.
- Thống kê số lần thao tác.
- Hiển thị trạng thái dữ liệu.
- Hiển thị lịch sử hoạt động.
- Bắt đầu phiên làm việc mới.
- Hỗ trợ hộp thoại trên Web.

## 6. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- Alert API
- Modal
- useState
- useEffect
- useRef
- useCallback
- Animated.spring()
- Animated.timing()
- StyleSheet
- Flexbox
- Expo Linear Gradient
- Expo Vector Icons

Ứng dụng sử dụng Alert.alert() trên Android và iOS.
Trên Web, ứng dụng sử dụng Modal để hiển thị
hộp thoại thông báo và xác nhận.

## 7. Cấu trúc thư mục

    React-Native-BanhMi/
    └── Bai03/
        └── Bt01/
            ├── allertapp/
            │   ├── assets/
            │   ├── components/
            │   │   ├── Header.js
            │   │   ├── HeroSection.js
            │   │   ├── StudentInfo.js
            │   │   ├── StatusCard.js
            │   │   ├── ActionButton.js
            │   │   ├── ConfirmDialog.js
            │   │   ├── ResultCard.js
            │   │   ├── HistoryList.js
            │   │   ├── SplashScreen.js
            │   │   └── Footer.js
            │   ├── utils/
            │   │   └── alertService.js
            │   ├── App.js
            │   ├── app.json
            │   ├── index.js
            │   ├── LICENSE
            │   ├── package.json
            │   └── theme.js
            ├── images/
            ├── 07_XacNhanXoa.png
            ├── 08_HuyXoa.png
            └── README.md

## 8. Mô tả các component

| Tập tin | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và ghép component |
| theme.js | Cấu hình màu sắc và thông tin |
| Header.js | Hiển thị tiêu đề ứng dụng |
| HeroSection.js | Trung tâm điều khiển |
| StudentInfo.js | Hiển thị thông tin sinh viên |
| StatusCard.js | Thống kê trạng thái hệ thống |
| ActionButton.js | Các nút chức năng |
| ConfirmDialog.js | Hộp thoại xác nhận trên Web |
| ResultCard.js | Hiển thị kết quả thao tác |
| HistoryList.js | Hiển thị lịch sử hoạt động |
| SplashScreen.js | Màn hình khởi động |
| Footer.js | Thông tin cuối ứng dụng |
| alertService.js | Xử lý Alert API |
| package.json | Khai báo thư viện |

## 9. Hình ảnh thực hiện

### 9.1. Cấu trúc thư mục

Tổ chức mã nguồn thành các component riêng biệt.

![CauTrucThuMuc](./images/01_CauTrucThuMuc.png)

### 9.2. Mã nguồn App.js

Quản lý trạng thái và kết hợp các component.

![App](./images/02_App.png)

### 9.3. Mã nguồn Alert API

Sử dụng Alert.alert() để hiển thị thông báo
và xác nhận thao tác của người dùng.

![AlertService](./images/03_AlertService.png)

### 9.4. Giao diện chính

Hiển thị giao diện IRON COMMAND, thông tin
sinh viên và các nút chức năng.

![GiaoDienChinh](./images/04_GiaoDienChinh.png)

### 9.5. Thông báo lưu thành công

Khi nhấn Lưu thông tin, ứng dụng hiển thị
hộp thoại thông báo thành công.

![LuuThongTin](./images/05_LuuThongTin.png)

### 9.6. Kết quả lưu thông tin

Cập nhật trạng thái dữ liệu thành Đã lưu.

![KetQuaLuu](./images/06_KetQuaLuu.png)

### 9.7. Hộp thoại xác nhận xóa dữ liệu

Hiển thị hai lựa chọn Đồng ý và Hủy bỏ.

![XacNhanXoa](./07_XacNhanXoa.png)

### 9.8. Kết quả hủy xóa dữ liệu

Dữ liệu được giữ nguyên khi chọn Hủy bỏ.

![HuyXoa](./08_HuyXoa.png)

### 9.9. Kết quả đồng ý xóa dữ liệu

Cập nhật trạng thái thành Chưa lưu và
hiển thị thông báo xóa thành công.

![DongYXoa](./images/09_DongYXoa.png)

### 9.10. Hộp thoại xác nhận thoát

Hiển thị yêu cầu xác nhận kết thúc phiên làm việc.

![XacNhanThoat](./images/10_XacNhanThoat.png)

### 9.11. Kết quả hủy thoát

Hệ thống vẫn tiếp tục hoạt động ở trạng thái Online.

![HuyThoat](./images/11_HuyThoat.png)

### 9.12. Kết quả đồng ý thoát

Hệ thống chuyển sang Offline và vô hiệu hóa
các nút chức năng.

![DongYThoat](./images/12_DongYThoat.png)

### 9.13. Lịch sử thao tác

Hiển thị danh sách các thao tác đã thực hiện
và thời gian tương ứng.

![LichSuThaoTac](./images/13_LichSuThaoTac.png)

### 9.14. Bắt đầu phiên làm việc mới

Khôi phục hệ thống về trạng thái Online.

![PhienMoi](./images/14_PhienMoi.png)

### 9.15. Alert API trên Expo Go

Hiển thị hộp thoại Alert API trên thiết bị di động.

![AlertExpoGo](./images/15_AlertExpoGo.png)

## 10. Hướng dẫn chạy ứng dụng

### Chạy trên Web

1. Truy cập link Expo Snack.
2. Chọn chế độ Web.
3. Chờ ứng dụng khởi động.
4. Thực hiện các thao tác Lưu, Xóa và Thoát.
5. Quan sát kết quả trên giao diện.

### Chạy trên điện thoại

1. Cài đặt Expo Go.
2. Mở ứng dụng AllertApp trên Expo Snack.
3. Chọn My Device.
4. Quét mã QR.
5. Kiểm tra các chức năng và hộp thoại Alert.

## 11. Kiểm tra chức năng

| STT | Chức năng | Kết quả mong đợi |
|---|---|---|
| 1 | Lưu thông tin | Thông báo thành công |
| 2 | Xác nhận xóa | Hiển thị hộp thoại |
| 3 | Hủy xóa | Giữ nguyên dữ liệu |
| 4 | Đồng ý xóa | Chuyển thành Chưa lưu |
| 5 | Xác nhận thoát | Hiển thị hộp thoại |
| 6 | Hủy thoát | Hệ thống Online |
| 7 | Đồng ý thoát | Hệ thống Offline |
| 8 | Hiển thị kết quả | Cập nhật giao diện |
| 9 | Lịch sử thao tác | Ghi nhận hoạt động |
| 10 | Bắt đầu phiên mới | Khôi phục trạng thái |

## 12. Kết quả thực hiện

Ứng dụng được xây dựng với ba chức năng chính:
Lưu thông tin, Xóa dữ liệu và Thoát.

Kết quả lựa chọn được hiển thị trên giao diện,
kèm theo thống kê và lịch sử hoạt động.

Dữ liệu được quản lý bằng useState trong phiên
làm việc, không sử dụng cơ sở dữ liệu.

Chức năng Thoát kết thúc phiên làm việc trong
ứng dụng, không đóng trình duyệt hoặc hệ điều hành.

## 13. Kết luận

Bài thực hành giúp sinh viên hiểu cách sử dụng
Alert API, xử lý sự kiện, quản lý trạng thái
và xây dựng component trong React Native.

---

## SINH VIÊN THỰC HIỆN

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Ứng dụng: AllertApp – IRON COMMAND
- Năm thực hiện: 2026
