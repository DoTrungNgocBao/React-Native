
# BÀI TẬP 03 – SCREENAPP

## AUTO WORLD – PREMIUM MOTORS

Ứng dụng cửa hàng ô tô kết hợp nhận diện kích thước màn hình bằng React Native.

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API (Application Programming Interface)
- Bài tập 03: Ứng dụng nhận diện kích thước màn hình
- Tên ứng dụng: ScreenApp
- Chủ đề: AUTO WORLD – Cửa hàng ô tô

## 2. Link ứng dụng Expo Snack

- Tên ứng dụng: ScreenApp
- Link Expo:  https://snack.expo.dev/@dotrungngocbao/screenapp?utm_source

## 3. Mục tiêu bài tập

Xây dựng ứng dụng React Native có khả năng nhận diện kích thước vùng hiển thị và tự động thay đổi bố cục giao diện phù hợp với từng kích thước màn hình.

Ứng dụng sử dụng chủ đề cửa hàng ô tô AUTO WORLD với phong cách hiện đại, kết hợp màu đen, đỏ và xám.

Thông qua bài tập, sinh viên hiểu cách sử dụng API useWindowDimensions(), xây dựng giao diện Responsive, quản lý trạng thái và tái sử dụng Component trong React Native.

## 4. Yêu cầu bài thực hành

- Hiển thị chiều rộng vùng hiển thị.
- Hiển thị chiều cao vùng hiển thị.
- Xác định giao diện đang ở chế độ ngang hoặc dọc.
- Thiết kế danh sách gồm sáu thẻ sản phẩm.
- Hiển thị một cột khi vùng hiển thị hẹp.
- Hiển thị hai hoặc ba cột khi vùng hiển thị rộng.
- Tự động cập nhật giao diện khi kích thước cửa sổ thay đổi.
- Tách thẻ sản phẩm thành Component riêng.

## 5. Công nghệ sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- React Hooks.
- API useWindowDimensions().
- Hook useState().
- StyleSheet.
- ScrollView.
- TextInput.
- TouchableOpacity.
- Modal.
- Image.
- Flexbox.
- Wikimedia Commons.

Ứng dụng sử dụng hình ảnh trực tuyến, không cần tải ảnh về máy và không cần cài đặt thêm thư viện bên ngoài.

## 6. Cấu trúc thư mục

    React-Native/
    └── Bai03/
        └── Bt03/
            ├── App.js
            ├── package.json
            ├── Readme.md
            ├── components/
            │   ├── Header.js
            │   ├── ScreenInfo.js
            │   ├── ProductCard.js
            │   └── Footer.js
            └── images/
                ├── 01_App.png
                ├── 02_Header.png
                ├── 03_ScreenInfo.png
                ├── 04_ProductCard.png
                ├── 05_Footer.png
                ├── 06_MotCot.png
                ├── 07_HaiCot.png
                ├── 08_BaCot.png
                ├── 09_TimKiem.png
                ├── 10_BoLoc.png
                ├── 11_YeuThich.png
                ├── 12_ChiTiet.png
                └── 13_GioiThieu.png

## 7. Mô tả các Component

### 7.1. App.js

Là Component chính của ứng dụng.

Chức năng:

- Quản lý dữ liệu sáu mẫu ô tô.
- Sử dụng useWindowDimensions() để lấy kích thước vùng hiển thị.
- Tính toán số cột và chiều rộng thẻ sản phẩm.
- Quản lý chức năng tìm kiếm.
- Quản lý bộ lọc loại xe.
- Quản lý danh sách yêu thích.
- Quản lý bảng xem chi tiết ô tô.
- Điều hướng giữa các màn hình.
- Kết hợp các Component thành ứng dụng hoàn chỉnh.

Hình ảnh mã nguồn:

![App](images/01_App.png)

### 7.2. Header.js

Component hiển thị phần đầu ứng dụng.

Chức năng:

- Hiển thị tên cửa hàng AUTO WORLD.
- Hiển thị dòng chữ PREMIUM MOTORS.
- Hiển thị hình ảnh banner ô tô.
- Hiển thị nội dung giới thiệu cửa hàng.
- Hiển thị số lượng xe yêu thích.
- Cho phép chuyển nhanh sang trang yêu thích.

Hình ảnh mã nguồn:

![Header](images/02_Header.png)

### 7.3. ScreenInfo.js

Component hiển thị thông tin kích thước màn hình.

Chức năng:

- Hiển thị chiều rộng vùng hiển thị.
- Hiển thị chiều cao vùng hiển thị.
- Xác định chế độ ngang hoặc dọc.
- Hiển thị số cột hiện tại.
- Hiển thị trạng thái Responsive đang hoạt động.
- Tự động cập nhật khi kích thước cửa sổ thay đổi.

Hình ảnh mã nguồn:

![ScreenInfo](images/03_ScreenInfo_Moi.png)

### 7.4. ProductCard.js

Component dùng để hiển thị thông tin từng sản phẩm ô tô.

Chức năng:

- Hiển thị hình ảnh ô tô.
- Hiển thị tên hãng xe.
- Hiển thị tên mẫu xe.
- Hiển thị loại xe.
- Hiển thị năm sản xuất.
- Hiển thị số chỗ ngồi.
- Hiển thị hộp số.
- Hiển thị giá tham khảo.
- Hiển thị trạng thái trưng bày.
- Cho phép thêm hoặc xóa xe yêu thích.
- Cho phép mở bảng chi tiết ô tô.

Component được tái sử dụng cho cả sáu sản phẩm.

Hình ảnh mã nguồn:

![ProductCard](images/04_ProductCard.png)

### 7.5. Footer.js

Component hiển thị thanh điều hướng ở cuối ứng dụng.

Bao gồm ba mục:

- Trang chủ.
- Yêu thích.
- Giới thiệu.

Mục đang được chọn sẽ hiển thị màu đỏ để người dùng dễ nhận biết.

Hình ảnh mã nguồn:

![Footer](images/05_Footer.png)

## 8. Các đoạn code quan trọng

### 8.1. Nhận diện kích thước màn hình

Sử dụng API useWindowDimensions() của React Native.

```javascript
const { width, height } = useWindowDimensions();
```

API tự động cập nhật chiều rộng và chiều cao khi kích thước vùng hiển thị thay đổi.

### 8.2. Xác định chế độ ngang hoặc dọc

```javascript
width > height ? 'Ngang' : 'Dọc'
```

Nếu chiều rộng lớn hơn chiều cao thì giao diện ở chế độ ngang.

Ngược lại, ứng dụng hiển thị chế độ dọc.

### 8.3. Xác định số cột hiển thị

```javascript
const columns =
  width >= 800 ? 3 : width >= 500 ? 2 : 1;
```

Quy tắc hiển thị:

| Chiều rộng vùng hiển thị | Số cột |
| --- | --- |
| Dưới 500 dp | 1 cột |
| Từ 500 đến dưới 800 dp | 2 cột |
| Từ 800 dp trở lên | 3 cột |

### 8.4. Tính chiều rộng thẻ sản phẩm

```javascript
const cardWidth =
  (width - 32 - (columns - 1) * 12) / columns;
```

Chiều rộng của mỗi thẻ sản phẩm được tính toán dựa trên chiều rộng vùng hiển thị, khoảng cách giữa các thẻ và số cột hiện tại.

### 8.5. Hiển thị danh sách sản phẩm

```javascript
{filteredProducts.map((product) => (
  <ProductCard
    key={product.id}
    product={product}
    cardWidth={cardWidth}
    isFavorite={favorites.includes(product.id)}
    onFavorite={toggleFavorite}
    onDetail={setSelectedCar}
  />
))}
```

Sử dụng phương thức map() để hiển thị danh sách sản phẩm thông qua Component ProductCard.

### 8.6. Hiển thị hình ảnh trực tuyến

```javascript
<Image
  source={{ uri: product.image }}
  style={styles.image}
/>
```

Hình ảnh được lấy trực tiếp từ Internet thông qua URL mà không cần lưu trong thư mục assets.

### 8.7. Tìm kiếm sản phẩm

```javascript
const keyword = search.trim().toLowerCase();

const matchSearch =
  product.name.toLowerCase().includes(keyword) ||
  product.brand.toLowerCase().includes(keyword);
```

Cho phép tìm kiếm sản phẩm theo tên xe hoặc hãng xe.

### 8.8. Lọc sản phẩm theo loại xe

```javascript
const matchCategory =
  category === 'Tất cả' ||
  product.type === category;
```

Người dùng có thể lọc theo Sedan, SUV hoặc Bán tải.

### 8.9. Quản lý xe yêu thích

```javascript
const [favorites, setFavorites] = useState([]);

const toggleFavorite = (id) => {
  setFavorites((old) =>
    old.includes(id)
      ? old.filter((item) => item !== id)
      : [...old, id]
  );
};
```

Cho phép thêm hoặc xóa sản phẩm khỏi danh sách yêu thích.

Số lượng xe yêu thích được cập nhật tự động.

### 8.10. Xem chi tiết sản phẩm

```javascript
const [selectedCar, setSelectedCar] = useState(null);
```

Khi người dùng chọn xem chi tiết, thông tin xe được lưu vào selectedCar và hiển thị bằng Modal.

```javascript
<Modal
  visible={selectedCar !== null}
  animationType="fade"
  transparent={true}
  onRequestClose={() => setSelectedCar(null)}
>
```

Đóng bảng chi tiết:

```javascript
onPress={() => setSelectedCar(null)}
```

### 8.11. Chuyển đổi màn hình

```javascript
const [activeTab, setActiveTab] = useState('home');

const changeTab = (tab) => {
  setActiveTab(tab);
  setSearch('');
  setCategory('Tất cả');
};
```

Ứng dụng cho phép chuyển đổi giữa ba màn hình Trang chủ, Yêu thích và Giới thiệu.

## 9. Danh sách sản phẩm

| STT | Tên xe | Loại xe | Giá tham khảo |
| --- | --- | --- | --- |
| 1 | Toyota Camry | Sedan | 1.220.000.000 đ |
| 2 | Honda Civic | Sedan | 789.000.000 đ |
| 3 | Mazda CX-5 | SUV | 749.000.000 đ |
| 4 | Ford Ranger | Bán tải | 979.000.000 đ |
| 5 | Mercedes C300 | Sedan | 2.099.000.000 đ |
| 6 | BMW 330i | Sedan | 1.899.000.000 đ |

Giá và thông tin sản phẩm là dữ liệu minh họa phục vụ bài thực hành.

## 10. Hình ảnh kết quả thực hiện

### 10.1. Giao diện hiển thị 1 cột

Khi chiều rộng vùng hiển thị dưới 500 dp, ứng dụng tự động chuyển sang bố cục một cột.

Các thẻ sản phẩm được sắp xếp theo chiều dọc.

![MotCot](images/06_MotCot.png)

### 10.2. Giao diện hiển thị 2 cột

Khi chiều rộng vùng hiển thị từ 500 đến dưới 800 dp, ứng dụng tự động chuyển sang bố cục hai cột.

Các sản phẩm được sắp xếp thành hai thẻ trên mỗi hàng.

![HaiCot](images/07_HaiCot.png)

### 10.3. Giao diện hiển thị 3 cột

Khi chiều rộng vùng hiển thị từ 800 dp trở lên, ứng dụng tự động chuyển sang bố cục ba cột.

Danh sách sáu sản phẩm được bố trí phù hợp với màn hình rộng.

![BaCot](images/08_BaCot_Moi.png)

### 10.4. Chức năng tìm kiếm ô tô

Nhập từ khóa BMW vào ô tìm kiếm.

Ứng dụng lọc danh sách và hiển thị sản phẩm BMW 330i phù hợp với từ khóa.

![TimKiem](images/09_TimKiem.png)

### 10.5. Chức năng lọc loại xe

Người dùng lựa chọn bộ lọc SUV.

Ứng dụng hiển thị Mazda CX-5 thuộc nhóm SUV.

![BoLoc](images/10_BoLoc.png)

### 10.6. Chức năng yêu thích

Người dùng nhấn biểu tượng trái tim trên thẻ sản phẩm để thêm xe vào danh sách yêu thích.

Màn hình Yêu thích hiển thị các sản phẩm đã được lựa chọn.

![YeuThich](images/11_YeuThich.png)

### 10.7. Chức năng xem chi tiết ô tô

Khi nhấn nút XEM CHI TIẾT, ứng dụng hiển thị bảng thông tin chi tiết sản phẩm.

Thông tin bao gồm:

- Hình ảnh ô tô.
- Tên hãng xe.
- Tên mẫu xe.
- Giá tham khảo.
- Loại xe.
- Năm sản xuất.
- Số chỗ ngồi.
- Hộp số.
- Mô tả sản phẩm.
- Nút thêm hoặc bỏ yêu thích.
- Nút đóng bảng chi tiết.

![ChiTiet](images/12_ChiTiet.png)

### 10.8. Màn hình giới thiệu sinh viên

Hiển thị thông tin sinh viên thực hiện bài tập, lớp, môn học và tên ứng dụng.

![GioiThieu](images/13_GioiThieu.png)

## 11. Hướng dẫn chạy ứng dụng

### Bước 1

Truy cập Expo Snack:

https://snack.expo.dev/

### Bước 2

Mở ứng dụng ScreenApp thông qua đường dẫn Expo Snack của bài tập.

### Bước 3

Chọn chế độ Web để chạy ứng dụng trên trình duyệt.

### Bước 4

Thay đổi kích thước cửa sổ hoặc độ phóng đại trình duyệt để kiểm tra khả năng thay đổi số cột.

### Bước 5

Kiểm tra các chức năng tìm kiếm, lọc sản phẩm, yêu thích, xem chi tiết và giới thiệu.

### Bước 6

Có thể sử dụng Expo Go tương thích với phiên bản SDK của dự án để kiểm tra ứng dụng trên điện thoại và kiểm tra khi xoay ngang hoặc dọc.

## 12. Đối chiếu yêu cầu bài tập

| STT | Yêu cầu | Đáp ứng trong mã nguồn |
| --- | --- | --- |
| 1 | Hiển thị chiều rộng | Có |
| 2 | Hiển thị chiều cao | Có |
| 3 | Nhận diện chế độ ngang hoặc dọc | Có |
| 4 | Hiển thị sáu thẻ sản phẩm | Có |
| 5 | Hiển thị một cột | Có |
| 6 | Hiển thị hai cột | Có |
| 7 | Hiển thị ba cột | Có |
| 8 | Tự động cập nhật kích thước | Có |
| 9 | Tách Component sản phẩm riêng | Có |
| 10 | Tìm kiếm sản phẩm | Có |
| 11 | Lọc sản phẩm | Có |
| 12 | Quản lý xe yêu thích | Có |
| 13 | Xem chi tiết sản phẩm | Có |
| 14 | Điều hướng giữa các màn hình | Có |
| 15 | Hiển thị thông tin sinh viên | Có |

## 13. Kết quả đạt được

Ứng dụng ScreenApp – AUTO WORLD được xây dựng theo yêu cầu của bài thực hành.

Ứng dụng sử dụng API useWindowDimensions() để nhận diện kích thước vùng hiển thị, xác định chế độ ngang hoặc dọc và tự động thay đổi số cột sản phẩm.

Giao diện được thiết kế theo phong cách hiện đại, có khả năng thích ứng với nhiều kích thước vùng hiển thị.

Mã nguồn được tổ chức thành các Component riêng biệt, dễ quản lý, bảo trì và tái sử dụng.

Ngoài các chức năng chính của đề bài, ứng dụng còn được bổ sung chức năng tìm kiếm, lọc loại xe, quản lý yêu thích, xem chi tiết và giới thiệu sinh viên.

## 14. Nguồn tham khảo và lưu ý

- React Native: https://reactnative.dev/
- useWindowDimensions: https://reactnative.dev/docs/usewindowdimensions
- Expo Snack: https://snack.expo.dev/
- Hình ảnh: https://commons.wikimedia.org/

Ứng dụng cần kết nối Internet để tải hình ảnh.

Danh sách yêu thích được lưu trong trạng thái của ứng dụng trong phiên chạy hiện tại, chưa được lưu vĩnh viễn.

Ứng dụng được xây dựng phục vụ mục đích học tập, không thực hiện giao dịch mua bán ô tô thực tế.

---

## SINH VIÊN THỰC HIỆN

Đỗ Trung Ngọc Bảo

Lớp: CD-CNTT18A

Bài tập 03 – ScreenApp

AUTO WORLD – PREMIUM MOTORS
