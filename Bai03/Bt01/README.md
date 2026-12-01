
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
- Chủ đề giao diện: IRON COMMAND
- Phiên bản: 1.0.0
- Link Expo: https://snack.expo.dev/@dotrungngocbao/allertapp

## 3. Mục tiêu bài tập

Xây dựng ứng dụng React Native sử dụng Alert API
để hiển thị thông báo và xác nhận các thao tác
của người dùng.

Ứng dụng giúp sinh viên hiểu cách xử lý sự kiện,
quản lý trạng thái, xây dựng component và sử dụng
hộp thoại xác nhận trong React Native.

## 4. Yêu cầu bài thực hành

- Thiết kế giao diện có tiêu đề ứng dụng.
- Tạo nút Lưu thông tin.
- Tạo nút Xóa dữ liệu.
- Tạo nút Thoát.
- Khi nhấn Lưu thông tin, hiển thị thông báo thành công.
- Khi nhấn Xóa dữ liệu, hiển thị hộp thoại xác nhận
  gồm hai lựa chọn Đồng ý và Hủy bỏ.
- Khi nhấn Thoát, hiển thị hộp thoại xác nhận
  kết thúc phiên làm việc.
- Hiển thị kết quả lựa chọn của người dùng
  trực tiếp trên giao diện.

## 5. Các chức năng của ứng dụng

### 5.1. Lưu thông tin

- Hiển thị thông báo lưu thông tin thành công.
- Cập nhật trạng thái dữ liệu thành Đã lưu.
- Tăng số lần thực hiện thao tác.
- Hiển thị kết quả trên giao diện.
- Ghi nhận vào lịch sử hoạt động.

### 5.2. Xóa dữ liệu

- Hiển thị hộp thoại xác nhận xóa dữ liệu.
- Nếu chọn Đồng ý, trạng thái dữ liệu được xóa.
- Nếu chọn Hủy bỏ, dữ liệu được giữ nguyên.
- Hiển thị kết quả lựa chọn của người dùng.

### 5.3. Thoát ứng dụng

- Hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
- Nếu chọn Đồng ý, hệ thống chuyển sang Offline.
- Nếu chọn Hủy bỏ, hệ thống tiếp tục hoạt động.
- Vô hiệu hóa các nút khi phiên làm việc kết thúc.

### 5.4. Các chức năng bổ sung

- Màn hình khởi động Splash Screen.
- Giao diện IRON COMMAND với tông màu đen và cam.
- Hiển thị thẻ thông tin sinh viên.
- Thống kê số lần thực hiện thao tác.
- Hiển thị trạng thái dữ liệu.
- Hiển thị trạng thái Online và Offline.
- Hiệu ứng chuyển động khi nhấn nút.
- Hiệu ứng chuyển động của biểu tượng hệ thống.
- Lịch sử các thao tác đã thực hiện.
- Cho phép bắt đầu phiên làm việc mới.
- Hỗ trợ hộp thoại xác nhận trên Web.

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
Trên nền tảng Web, ứng dụng sử dụng Modal để
hiển thị hộp thoại thông báo và xác nhận.

## 7. Cấu trúc thư mục

    React-Native/
    └── Bai03/
        └── Bt01/
            ├── components/
            │   ├── Header.js
            │   ├── HeroSection.js
            │   ├── StudentInfo.js
            │   ├── StatusCard.js
            │   ├── ActionButton.js
            │   ├── ConfirmDialog.js
            │   ├── ResultCard.js
            │   ├── HistoryList.js
            │   ├── SplashScreen.js
            │   └── Footer.js
            ├── utils/
            │   └── alertService.js
            ├── images/
            │   ├── 01_CauTrucThuMuc.png
            │   ├── 02_App.png
            │   ├── 03_AlertService.png
            │   ├── 04_GiaoDienChinh.png
            │   ├── 05_LuuThongTin.png
            │   ├── 06_KetQuaLuu.png
            │   ├── 07_XacNhanXoa.png
            │   ├── 08_HuyXoa.png
            │   ├── 09_DongYXoa.png
            │   ├── 10_XacNhanThoat.png
            │   ├── 11_HuyThoat.png
            │   ├── 12_DongYThoat.png
            │   ├── 13_LichSuThaoTac.png
            │   ├── 14_PhienMoi.png
            │   └── 15_AlertExpoGo.png
            ├── App.js
            ├── theme.js
            ├── package.json
            └── README.md

## 8. Mô tả các tập tin mã nguồn

| Tập tin | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và kết hợp các component |
| theme.js | Quản lý màu sắc, thông tin và cấu hình giao diện |
| Header.js | Hiển thị tiêu đề và trạng thái hệ thống |
| HeroSection.js | Hiển thị trung tâm điều khiển |
| StudentInfo.js | Hiển thị thông tin sinh viên |
| StatusCard.js | Thống kê số thao tác và trạng thái |
| ActionButton.js | Xây dựng các nút Lưu, Xóa và Thoát |
| ConfirmDialog.js | Hiển thị hộp thoại xác nhận trên Web |
| ResultCard.js | Hiển thị kết quả thao tác |
| HistoryList.js | Hiển thị lịch sử hoạt động |
| SplashScreen.js | Hiển thị màn hình khởi động |
| Footer.js | Hiển thị thông tin cuối ứng dụng |
| alertService.js | Xử lý thông báo bằng Alert API |
| package.json | Khai báo các thư viện sử dụng |

## 9. Hình ảnh thực hiện

### 9.1. Cấu trúc thư mục dự án

Tổ chức mã nguồn thành các component riêng biệt,
giúp dễ dàng quản lý và bảo trì ứng dụng.

![CauTrucThuMuc](images/01_CauTrucThuMuc.png)

### 9.2. Mã nguồn App.js

Tập tin App.js quản lý trạng thái, xử lý sự kiện
và kết hợp các component thành giao diện hoàn chỉnh.

![App](images/02_App.png)

### 9.3. Mã nguồn Alert API

Sử dụng Alert.alert() để hiển thị thông báo
và xác nhận lựa chọn của người dùng.

![AlertService](images/03_AlertService.png)

### 9.4. Giao diện chính của ứng dụng

Giao diện IRON COMMAND hiển thị thông tin sinh viên,
trạng thái hệ thống và các nút chức năng.

![GiaoDienChinh](images/04_GiaoDienChinh.png)

### 9.5. Thông báo lưu thông tin thành công

Khi nhấn nút Lưu thông tin, ứng dụng hiển thị
hộp thoại thông báo lưu thành công.

![LuuThongTin](images/05_LuuThongTin.png)

### 9.6. Kết quả lưu thông tin

Sau khi đóng hộp thoại, ứng dụng hiển thị
trạng thái Đã lưu và kết quả thao tác thành công.

![KetQuaLuu](images/06_KetQuaLuu.png)

### 9.7. Hộp thoại xác nhận xóa dữ liệu

Khi nhấn nút Xóa dữ liệu, ứng dụng hiển thị
hai lựa chọn Đồng ý và Hủy bỏ.

![XacNhanXoa](images/07_XacNhanXoa.png)

### 9.8. Kết quả hủy xóa dữ liệu

Khi chọn Hủy bỏ, ứng dụng giữ nguyên dữ liệu
và hiển thị thông báo Đã hủy xóa dữ liệu.

![HuyXoa](images/08_HuyXoa.png)

### 9.9. Kết quả đồng ý xóa dữ liệu

Khi chọn Đồng ý, ứng dụng cập nhật trạng thái
dữ liệu thành Chưa lưu và thông báo xóa thành công.

![DongYXoa](images/09_DongYXoa.png)

### 9.10. Hộp thoại xác nhận thoát

Khi nhấn nút Thoát, ứng dụng yêu cầu người dùng
xác nhận kết thúc phiên làm việc.

![XacNhanThoat](images/10_XacNhanThoat.png)

### 9.11. Kết quả hủy thoát

Khi chọn Hủy bỏ, hệ thống vẫn ở trạng thái Online
và tiếp tục hoạt động bình thường.

![HuyThoat](images/11_HuyThoat.png)

### 9.12. Kết quả đồng ý thoát

Khi chọn Đồng ý, hệ thống chuyển sang Offline
và vô hiệu hóa các nút chức năng.

![DongYThoat](images/12_DongYThoat.png)

### 9.13. Lịch sử thao tác

Hiển thị danh sách các thao tác đã thực hiện,
kèm theo thời gian và trạng thái tương ứng.

![LichSuThaoTac](images/13_LichSuThaoTac.png)

### 9.14. Bắt đầu phiên làm việc mới

Khôi phục trạng thái hệ thống về Online,
đặt lại bộ đếm và lịch sử thao tác.

![PhienMoi](images/14_PhienMoi.png)

### 9.15. Sử dụng Alert API trên Expo Go

Minh họa hộp thoại Alert API gốc khi chạy
ứng dụng trên thiết bị di động.

![AlertExpoGo](images/15_AlertExpoGo.png)

## 10. Hướng dẫn chạy ứng dụng

### 10.1. Chạy trên trình duyệt

1. Truy cập đường link Expo Snack:

   https://snack.expo.dev/@dotrungngocbao/allertapp

2. Chọn chế độ Web.
3. Chờ ứng dụng khởi động.
4. Thực hiện các thao tác Lưu, Xóa và Thoát.
5. Quan sát kết quả hiển thị trên giao diện.

### 10.2. Chạy trên điện thoại

1. Cài đặt ứng dụng Expo Go.
2. Mở dự án AllertApp trên Expo Snack.
3. Chọn My Device.
4. Quét mã QR bằng điện thoại.
5. Chờ ứng dụng khởi động.
6. Kiểm tra các hộp thoại Alert API.

## 11. Kiểm tra chức năng

| STT | Nội dung kiểm tra | Kết quả mong đợi |
|---|---|---|
| 1 | Hiển thị tiêu đề ứng dụng | IRON COMMAND |
| 2 | Nhấn Lưu thông tin | Thông báo thành công |
| 3 | Nhấn Xóa dữ liệu | Hiển thị xác nhận |
| 4 | Chọn Hủy bỏ khi xóa | Giữ nguyên dữ liệu |
| 5 | Chọn Đồng ý khi xóa | Cập nhật thành Chưa lưu |
| 6 | Nhấn Thoát | Hiển thị xác nhận |
| 7 | Chọn Hủy bỏ khi thoát | Hệ thống Online |
| 8 | Chọn Đồng ý khi thoát | Hệ thống Offline |
| 9 | Hiển thị kết quả thao tác | Cập nhật giao diện |
| 10 | Hiển thị lịch sử | Ghi nhận các thao tác |
| 11 | Bắt đầu phiên mới | Khôi phục trạng thái |
| 12 | Sử dụng Alert API | Hiển thị hộp thoại trên thiết bị |

## 12. Kết quả thực hiện

Ứng dụng được xây dựng với các chức năng:

- Giao diện trực quan theo phong cách IRON COMMAND.
- Hiển thị đầy đủ thông tin sinh viên.
- Có ba nút Lưu thông tin, Xóa dữ liệu và Thoát.
- Sử dụng Alert API để thông báo và xác nhận.
- Xử lý các lựa chọn Đồng ý và Hủy bỏ.
- Hiển thị kết quả lựa chọn trên giao diện.
- Cập nhật trạng thái hệ thống.
- Thống kê và hiển thị lịch sử thao tác.
- Tổ chức mã nguồn thành các component riêng biệt.

Dữ liệu được quản lý bằng useState trong phiên
làm việc, không sử dụng cơ sở dữ liệu và không
lưu trữ vĩnh viễn.

Chức năng Thoát kết thúc phiên làm việc trong
ứng dụng, không đóng trình duyệt hoặc hệ điều hành.

## 13. Kết luận

Thông qua bài thực hành, sinh viên hiểu được
cách sử dụng Alert API trong React Native,
cách xử lý sự kiện và quản lý trạng thái.

Đồng thời, bài tập giúp nâng cao kỹ năng thiết kế
giao diện, xây dựng component, sử dụng hiệu ứng
chuyển động và tổ chức mã nguồn ứng dụng.

---

## SINH VIÊN THỰC HIỆN

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Ứng dụng: AllertApp – IRON COMMAND
- Năm thực hiện: 2026
