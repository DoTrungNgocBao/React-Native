
# BÀI TẬP 09 – ỨNG DỤNG FLASHCARD HỌC TỪ VỰNG

# FLASHORA 2.0 – FLASHCARD APP

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native
- Bài tập 09: Ứng dụng Flashcard học từ vựng
- Tên dự án: FlashCardApp
- Tên ứng dụng: FLASHORA 2.0

## 2. Link ứng dụng Expo Snack

https://snack.expo.dev/@dotrungngocbao/flashcardapp

## 3. Mục tiêu bài tập

- Vận dụng kiến thức React Native để xây dựng ứng dụng học từ vựng.
- Sử dụng Animated API để tạo hiệu ứng tương tác.
- Xây dựng giao diện bằng các component riêng biệt.
- Sử dụng useState để quản lý trạng thái ứng dụng.
- Sử dụng useRef và useEffect để xử lý hiệu ứng động.
- Xây dựng trải nghiệm học tập trực quan và dễ sử dụng.
- Theo dõi tiến độ và kết quả học tập của người dùng.

## 4. Giới thiệu ứng dụng

FLASHORA 2.0 là ứng dụng học từ vựng tiếng Anh bằng
Flashcard được xây dựng bằng React Native.

Ứng dụng sử dụng phong cách thiết kế Cyber Neon với
nền tối kết hợp các màu xanh cyan, tím, xanh lá và cam.

Người dùng có thể lựa chọn chủ đề, học từ vựng,
lật thẻ để xem nghĩa tiếng Việt, đánh dấu từ đã nhớ,
theo dõi tiến độ và ôn tập những từ chưa nhớ.

Ứng dụng gồm 3 bộ từ vựng với tổng cộng 30 từ.

| STT | Chủ đề | Số từ |
| --- | --- | --- |
| 1 | Công nghệ thông tin | 10 |
| 2 | Giao tiếp hằng ngày | 10 |
| 3 | Du lịch | 10 |
| Tổng | 3 chủ đề | 30 |

## 5. Các chức năng của ứng dụng

### 5.1. Màn hình trang chủ

- Hiển thị tên và logo FLASHORA.
- Hiển thị tổng số chủ đề và từ vựng.
- Hiển thị danh sách các bộ từ vựng.
- Cho phép lựa chọn chủ đề học tập.
- Nút LEVEL UP để bắt đầu học chủ đề đầu tiên.
- Hiển thị hướng dẫn sử dụng.
- Hiển thị thông tin sinh viên thực hiện.

### 5.2. Chức năng Flashcard

- Hiển thị từ vựng tiếng Anh.
- Chạm vào thẻ để hiển thị nghĩa tiếng Việt.
- Chạm lần nữa để quay lại mặt tiếng Anh.
- Sử dụng Animated API tạo hiệu ứng lật thẻ.
- Thay đổi màu sắc giữa hai mặt thẻ.

### 5.3. Chức năng điều hướng

- Nút Tiếp theo để chuyển sang từ tiếp theo.
- Nút Quay lại để xem từ trước đó.
- Vô hiệu hóa nút Quay lại tại thẻ đầu tiên.
- Hiển thị nút Hoàn thành tại thẻ cuối cùng.
- Cho phép trở về trang chủ.

### 5.4. Chức năng theo dõi tiến độ

- Hiển thị vị trí thẻ hiện tại trên tổng số thẻ.
- Hiển thị thanh tiến độ học tập.
- Tính phần trăm tiến độ theo vị trí thẻ.
- Tạo hiệu ứng chuyển động cho thanh tiến độ.

Ví dụ:

- Thẻ 01/10: 10%.
- Thẻ 03/10: 30%.
- Thẻ 07/10: 70%.
- Thẻ 10/10: 100%.

### 5.5. Chức năng đánh dấu từ vựng

- Nút Đã nhớ để đánh dấu từ đã thuộc.
- Nút Cần ôn tập để đánh dấu từ chưa thuộc.
- Cho phép thay đổi trạng thái của từ vựng.
- Hiển thị số lượng từ đã nhớ.
- Hiển thị số lượng từ cần ôn tập.
- Cập nhật trạng thái trong quá trình học.

### 5.6. Chức năng hoàn thành bài học

- Hiển thị hiệu ứng hoàn thành.
- Hiển thị biểu tượng cúp.
- Thống kê số từ đã nhớ.
- Thống kê số từ cần ôn tập.
- Thống kê số từ chưa đánh dấu.
- Tính tỷ lệ ghi nhớ.
- Hiển thị xếp hạng học tập.
- Hiển thị biểu đồ tỷ lệ ghi nhớ.

### 5.7. Chức năng ôn tập

- Lọc những từ chưa được đánh dấu Đã nhớ.
- Bao gồm từ cần ôn tập và từ chưa đánh dấu.
- Tạo danh sách ôn tập riêng.
- Hiển thị chế độ REVIEW MODE.
- Cập nhật kết quả khi người dùng ôn tập.

### 5.8. Chức năng học lại

- Cho phép học lại toàn bộ bộ từ vựng.
- Đặt lại tiến độ học tập.
- Đặt lại trạng thái đánh dấu.
- Cho phép quay về trang chủ để chọn chủ đề khác.

## 6. Công nghệ sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- JSX.
- StyleSheet.
- Animated API.
- React Hooks.

Các React Hooks được sử dụng:

- useState: Quản lý trạng thái ứng dụng.
- useRef: Lưu giá trị animation và tham chiếu.
- useEffect: Xử lý hiệu ứng và vòng đời component.

Các thành phần React Native:

- View.
- Text.
- ScrollView.
- TouchableOpacity.
- SafeAreaView.
- StatusBar.
- Animated.
- StyleSheet.

## 7. Cấu trúc thư mục dự án

    React-Native/
    └── Bai02/
        └── Bt09/
            ├── App.js
            ├── package.json
            ├── README.md
            ├── assets/
            ├── components/
            │   ├── data.js
            │   ├── theme.js
            │   ├── DeckCard.js
            │   ├── Flashcard.js
            │   ├── ProgressBar.js
            │   ├── StudyControls.js
            │   └── ResultSummary.js
            └── images/
                ├── 01_App.png
                ├── 02_DeckCard.png
                ├── 03_Flashcard.png
                ├── 04_ProgressBar.png
                ├── 05_StudyControls.png
                ├── 06_ResultSummary.png
                ├── 07_TrangChu.png
                ├── 08_MatTiengAnh.png
                ├── 09_MatTiengViet.png
                ├── 10_TienDo.png
                ├── 11_DanhDauTuVung.png
                ├── 12_KetQua.png
                └── 13_OnTap.png

## 8. Mô tả các component

| Tập tin | Chức năng |
| --- | --- |
| App.js | Quản lý trạng thái, dữ liệu và các màn hình |
| DeckCard.js | Hiển thị thẻ lựa chọn chủ đề |
| Flashcard.js | Hiển thị từ vựng và hiệu ứng lật thẻ |
| ProgressBar.js | Hiển thị tiến độ và phần trăm học tập |
| StudyControls.js | Xử lý các nút đánh dấu và điều hướng |
| ResultSummary.js | Hiển thị thống kê và kết quả học tập |
| data.js | Lưu dữ liệu các bộ từ vựng |
| theme.js | Quản lý bảng màu giao diện |

## 9. Kỹ thuật lập trình

### 9.1. Quản lý trạng thái bằng useState

Ứng dụng sử dụng useState để quản lý:

- Màn hình hiện tại.
- Bộ từ vựng đang học.
- Danh sách từ vựng.
- Vị trí thẻ hiện tại.
- Trạng thái đánh dấu từng từ.
- Chế độ học và ôn tập.

### 9.2. Hiệu ứng lật Flashcard

Sử dụng Animated.Value và Animated.timing()
kết hợp với phép xoay rotateY để tạo hiệu ứng
chuyển đổi giữa mặt tiếng Anh và mặt tiếng Việt.

### 9.3. Hiệu ứng thanh tiến độ

Sử dụng Animated.timing() để thay đổi độ rộng
thanh tiến độ khi người dùng chuyển thẻ.

Công thức tính tiến độ:

    Tiến độ = (Vị trí thẻ hiện tại / Tổng số thẻ) x 100

### 9.4. Hiệu ứng nút bấm

Sử dụng Animated.spring() kết hợp scale
để tạo hiệu ứng tương tác khi nhấn nút.

### 9.5. Hiệu ứng hoàn thành

Sử dụng Animated API để tạo hiệu ứng xuất hiện
biểu tượng cúp và nội dung kết quả học tập.

### 9.6. Tính tỷ lệ ghi nhớ

Công thức:

    Tỷ lệ ghi nhớ = (Số từ đã nhớ / Tổng số từ) x 100

Ví dụ:

    Số từ đã nhớ: 8
    Tổng số từ: 10
    Tỷ lệ ghi nhớ: 80%

### 9.7. Xử lý danh sách ôn tập

Sử dụng phương thức filter() để lọc các từ
chưa được đánh dấu Đã nhớ.

Người dùng có thể tiếp tục học các từ này
mà không cần học lại toàn bộ bộ từ vựng.

## 10. Hướng dẫn chạy ứng dụng

### Cách 1: Chạy bằng Expo Snack

Bước 1: Truy cập:

https://snack.expo.dev/@dotrungngocbao/flashcardapp

Bước 2: Chọn Web, Android hoặc iOS.

Bước 3: Đợi ứng dụng khởi động.

Bước 4: Chọn bộ từ vựng và bắt đầu học.

### Cách 2: Chạy trên máy tính

Yêu cầu:

- Đã cài đặt Node.js.
- Đã cài đặt Visual Studio Code.
- Có đầy đủ mã nguồn dự án Expo.

Mở Terminal tại thư mục Bt09 và chạy:

    npm install

Sau khi cài đặt thư viện, chạy:

    npx expo start

Nhấn phím w để mở ứng dụng trên trình duyệt.

Có thể sử dụng Expo Go trên điện thoại
để quét mã QR nếu phiên bản tương thích.

## 11. Hình ảnh mã nguồn

### 11.1. Mã nguồn App.js

App.js quản lý các màn hình và kết nối
toàn bộ component trong ứng dụng.

![App.js](images/01_App.png)

### 11.2. Component DeckCard.js

Hiển thị danh sách chủ đề và cho phép
người dùng lựa chọn bộ từ vựng.

![DeckCard.js](images/02_DeckCard.png)

### 11.3. Component Flashcard.js

Xử lý hiển thị từ vựng và hiệu ứng lật thẻ.

![Flashcard.js](images/03_Flashcard.png)

### 11.4. Component ProgressBar.js

Hiển thị thanh tiến độ và phần trăm học tập.

![ProgressBar.js](images/04_ProgressBar.png)

### 11.5. Component StudyControls.js

Hiển thị các nút Đã nhớ, Cần ôn tập,
Quay lại và Tiếp theo.

![StudyControls.js](images/05_StudyControls.png)

### 11.6. Component ResultSummary.js

Hiển thị kết quả và thống kê học tập.

![ResultSummary.js](images/06_ResultSummary.png)

## 12. Hình ảnh giao diện và kết quả thực hiện

### 12.1. Giao diện trang chủ

Hiển thị logo FLASHORA, 3 chủ đề,
30 từ vựng và thông tin sinh viên.

![Trang chủ](images/07_TrangChu.png)

### 12.2. Flashcard mặt tiếng Anh

Hiển thị từ Database tại thẻ đầu tiên.

![Mặt tiếng Anh](images/08_MatTiengAnh.png)

### 12.3. Flashcard mặt tiếng Việt

Sau khi chạm vào thẻ, ứng dụng hiển thị
nghĩa tiếng Việt là Cơ sở dữ liệu.

![Mặt tiếng Việt](images/09_MatTiengViet.png)

### 12.4. Thanh tiến độ học tập

Khi chuyển đến thẻ thứ 3, tiến độ
hiển thị 03/10, tương ứng 30%.

![Tiến độ học tập](images/10_TienDo.png)

### 12.5. Đánh dấu từ vựng

Hiển thị số lượng từ đã nhớ và các nút
đánh dấu trạng thái học tập.

![Đánh dấu từ vựng](images/11_DanhDauTuVung.png)

### 12.6. Màn hình hoàn thành bài học

Kết quả thực hiện:

- Tổng số từ: 10.
- Số từ đã nhớ: 8.
- Số từ cần ôn tập được đánh dấu: 0.
- Số từ chưa đánh dấu: 2.
- Tỷ lệ ghi nhớ: 80%.
- Xếp hạng: A.

![Kết quả học tập](images/12_KetQua.png)

### 12.7. Chế độ ôn tập

Ứng dụng cho phép ôn tập lại những từ
chưa được đánh dấu Đã nhớ.

![Chế độ ôn tập](images/13_OnTap.png)

## 13. Đối chiếu yêu cầu bài tập

| STT | Yêu cầu | Nội dung thực hiện |
| --- | --- | --- |
| 1 | Màn hình chọn bộ từ vựng | DeckCard |
| 2 | Flashcard tiếng Anh và tiếng Việt | Flashcard |
| 3 | Hiệu ứng lật thẻ | Animated API |
| 4 | Nút Tiếp theo và Quay lại | StudyControls |
| 5 | Hiển thị tiến độ học | ProgressBar |
| 6 | Hiệu ứng hoàn thành | ResultSummary |
| 7 | Nút Đã nhớ | StudyControls |
| 8 | Nút Cần ôn tập | StudyControls |
| 9 | Component DeckCard | DeckCard.js |
| 10 | Component Flashcard | Flashcard.js |
| 11 | Component ProgressBar | ProgressBar.js |
| 12 | Component StudyControls | StudyControls.js |
| 13 | Component ResultSummary | ResultSummary.js |

## 14. Các chức năng mở rộng

Ngoài các yêu cầu cơ bản của bài tập,
ứng dụng còn bổ sung:

- Giao diện Cyber Neon.
- Logo và nhận diện FLASHORA 2.0.
- Ba chủ đề với 30 từ vựng.
- Hiệu ứng đèn Neon.
- Thống kê kết quả học tập.
- Biểu đồ tỷ lệ ghi nhớ.
- Xếp hạng học tập.
- Chế độ ôn tập từ chưa nhớ.
- Chức năng học lại bộ từ vựng.
- Hướng dẫn sử dụng trong ứng dụng.
- Thông tin sinh viên tại trang chủ.

## 15. Hạn chế và hướng phát triển

### Hạn chế

- Dữ liệu từ vựng được lưu trong mã nguồn.
- Kết quả học tập được lưu trong phiên sử dụng.
- Chưa lưu kết quả lâu dài khi đóng ứng dụng.
- Chưa có chức năng phát âm từ vựng.

### Hướng phát triển

- Sử dụng AsyncStorage để lưu kết quả.
- Bổ sung chức năng phát âm tiếng Anh.
- Thêm nhiều chủ đề từ vựng.
- Cho phép tạo bộ từ vựng cá nhân.
- Bổ sung lịch sử học tập.
- Phát triển chức năng kiểm tra từ vựng.

## 16. Kết luận

Qua bài thực hành, sinh viên đã vận dụng kiến thức
React Native, React Hooks và Animated API để xây dựng
ứng dụng Flashcard học từ vựng tiếng Anh.

Ứng dụng có giao diện trực quan, hỗ trợ lựa chọn
chủ đề, lật thẻ, đánh dấu từ vựng, theo dõi tiến độ,
thống kê kết quả và ôn tập.

Bài thực hành giúp sinh viên nâng cao kỹ năng
thiết kế giao diện, tổ chức component, quản lý
trạng thái và xây dựng ứng dụng có tương tác.

---

**FLASHORA 2.0 – NEXT LEVEL LEARNING**

**Sinh viên thực hiện: Đỗ Trung Ngọc Bảo**

**MSSV: CD-CNTT18A05**

**Lớp: CD-CNTT18A**
