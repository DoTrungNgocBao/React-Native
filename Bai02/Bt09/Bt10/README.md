
# BÀI TẬP 10 – ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX

# TITAN TECH V2.0 – SHOPPING APP

![Giao diện ứng dụng](images/01_TrangChu.png)

## 1. THÔNG TIN SINH VIÊN

| Nội dung | Thông tin |
|---|---|
| Họ và tên | Đỗ Trung Ngọc Bảo |
| Mã sinh viên | CD-CNTT18A05 |
| Lớp | CD-CNTT18A |
| Ngành | Công nghệ thông tin |
| Môn học | Lập trình React Native |
| Bài học | Bài 2 – Xây dựng giao diện ứng dụng với React Native |
| Bài tập | Bài tập 10 |
| Tên ứng dụng | ShoppingApp |
| Chủ đề | Cửa hàng thiết bị công nghệ |
| Thương hiệu | TITAN TECH |
| Phiên bản | 2.0.0 |

## 2. LINK ỨNG DỤNG EXPO SNACK

- Tên ứng dụng: ShoppingApp
- Link chạy ứng dụng:

[ShoppingApp – TITAN TECH V2.0](https://snack.expo.dev/@dotrungngocbao/shoppingapp)

## 3. GIỚI THIỆU ỨNG DỤNG

TITAN TECH V2.0 là ứng dụng mua sắm thiết bị công nghệ
được xây dựng bằng React Native kết hợp Redux Toolkit.

Ứng dụng mô phỏng một cửa hàng công nghệ với các sản phẩm
như điện thoại, laptop, tai nghe, đồng hồ thông minh,
bàn phím, chuột, màn hình và thiết bị gaming.

Người dùng có thể tìm kiếm sản phẩm, xem thông tin chi tiết,
thêm sản phẩm vào giỏ hàng, thay đổi số lượng, áp dụng
mã giảm giá và thực hiện thanh toán giả lập.

Ứng dụng sử dụng phong cách thiết kế hiện đại với hai
màu chủ đạo đen và cam, kết hợp biểu tượng, hiệu ứng
chuyển động và màu chuyển sắc.

## 4. MỤC TIÊU BÀI TẬP

- Xây dựng ứng dụng mua sắm nhiều màn hình.
- Vận dụng kiến thức Component, Props và State.
- Sử dụng Redux quản lý trạng thái chung.
- Đồng bộ dữ liệu giỏ hàng giữa các màn hình.
- Xử lý các thao tác thêm, sửa và xóa sản phẩm.
- Tự động tính tổng số lượng và tổng tiền.
- Xây dựng chức năng thanh toán giả lập.
- Tổ chức mã nguồn rõ ràng và dễ bảo trì.
- Vận dụng Animated API để tạo hiệu ứng tương tác.
- Nâng cao kỹ năng thiết kế giao diện React Native.

## 5. YÊU CẦU CỦA BÀI THỰC HÀNH

| STT | Yêu cầu | Nội dung triển khai |
|---|---|---|
| 1 | Danh sách ít nhất 8 sản phẩm | 24 sản phẩm |
| 2 | Màn hình chi tiết sản phẩm | ProductDetail |
| 3 | Thêm sản phẩm vào giỏ hàng | addToCart |
| 4 | Tăng số lượng | increaseQuantity |
| 5 | Giảm số lượng | decreaseQuantity |
| 6 | Xóa sản phẩm | removeFromCart |
| 7 | Tính tổng số lượng | selectTotalQuantity |
| 8 | Tính tổng tiền | selectTotalPrice |
| 9 | Hiển thị số lượng trên giỏ hàng | CartBadge |
| 10 | Quản lý trạng thái bằng Redux | Redux Toolkit |
| 11 | Thanh toán giả lập | CheckoutScreen |
| 12 | Hiển thị thanh toán thành công | SuccessScreen |
| 13 | Component ProductCard | ProductCard.js |
| 14 | Component ProductDetail | ProductDetail.js |
| 15 | Component CartItem | CartItem.js |
| 16 | Component CartBadge | CartBadge.js |
| 17 | Component CartSummary | CartSummary.js |

## 6. CÔNG NGHỆ SỬ DỤNG

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| JavaScript | Xử lý logic chương trình |
| Expo Snack | Phát triển và chạy ứng dụng |
| Redux Toolkit | Quản lý trạng thái tập trung |
| React Redux | Kết nối Redux với React Native |
| Animated API | Tạo hiệu ứng chuyển động |
| Expo Linear Gradient | Tạo màu chuyển sắc |
| Expo Vector Icons | Hiển thị biểu tượng |
| StyleSheet | Định dạng giao diện |
| GitHub | Lưu trữ và nộp mã nguồn |

## 7. DANH MỤC SẢN PHẨM

Ứng dụng gồm 24 sản phẩm thuộc 8 danh mục.

| STT | Danh mục | Số sản phẩm |
|---|---|---:|
| 1 | Điện thoại | 4 |
| 2 | Laptop | 4 |
| 3 | Tai nghe | 3 |
| 4 | Đồng hồ thông minh | 3 |
| 5 | Bàn phím | 3 |
| 6 | Chuột | 3 |
| 7 | Màn hình | 2 |
| 8 | Gaming | 2 |
| | Tổng cộng | 24 |

### 7.1. Điện thoại

- iPhone 16 Pro Max
- Samsung Galaxy S25 Ultra
- Xiaomi 15 Ultra
- Google Pixel 9 Pro

### 7.2. Laptop

- ASUS ROG Zephyrus G16
- MacBook Air M4
- Dell XPS 14
- Lenovo Legion 5

### 7.3. Tai nghe

- Sony WH-1000XM5
- Apple AirPods Max
- JBL Tune 770NC

### 7.4. Đồng hồ thông minh

- Apple Watch Ultra 2
- Samsung Galaxy Watch7
- Garmin Venu 3

### 7.5. Bàn phím

- Razer BlackWidow V4
- Keychron K8 Pro
- Logitech G Pro X TKL

### 7.6. Chuột

- Logitech G502 X
- Razer DeathAdder V3 Pro
- Logitech MX Master 3S

### 7.7. Màn hình

- Samsung Odyssey G9
- LG UltraGear 27GP850

### 7.8. Gaming

- Sony PlayStation 5
- Xbox Wireless Controller

## 8. CHỨC NĂNG CHÍNH

### 8.1. Trang chủ

- Hiển thị thương hiệu TITAN TECH.
- Hiển thị banner quảng cáo.
- Hiển thị danh mục sản phẩm.
- Hiển thị chương trình Flash Sale.
- Hiển thị sản phẩm nổi bật.
- Hiển thị danh sách sản phẩm.
- Tìm kiếm và sắp xếp sản phẩm.
- Hiển thị số lượng giỏ hàng.
- Hiển thị số thông báo chưa đọc.

### 8.2. Danh mục sản phẩm

- Hiển thị 8 nhóm sản phẩm.
- Lọc sản phẩm theo danh mục.
- Hiển thị số lượng sản phẩm.
- Tìm kiếm trong danh mục.
- Sắp xếp danh sách sản phẩm.

### 8.3. Chi tiết sản phẩm

- Hiển thị hình ảnh sản phẩm.
- Hiển thị tên và thương hiệu.
- Hiển thị giá bán và giá gốc.
- Hiển thị phần trăm giảm giá.
- Hiển thị đánh giá sản phẩm.
- Hiển thị số lượng tồn kho.
- Hiển thị thông số kỹ thuật.
- Hiển thị mô tả sản phẩm.
- Chọn số lượng cần mua.
- Thêm sản phẩm vào giỏ hàng.
- Thêm sản phẩm vào yêu thích.
- Chức năng mua ngay.

### 8.4. Tìm kiếm và sắp xếp

- Tìm kiếm theo tên sản phẩm.
- Tìm kiếm theo thương hiệu.
- Tìm kiếm theo danh mục.
- Hiển thị số kết quả tìm kiếm.
- Sắp xếp giá từ thấp đến cao.
- Sắp xếp giá từ cao đến thấp.
- Sắp xếp theo đánh giá.
- Sắp xếp theo độ phổ biến.
- Sắp xếp theo mức giảm giá.

### 8.5. Sản phẩm yêu thích

- Thêm sản phẩm vào yêu thích.
- Xóa sản phẩm khỏi yêu thích.
- Hiển thị số lượng yêu thích.
- Tính tổng giá trị sản phẩm yêu thích.
- Tìm kiếm sản phẩm yêu thích.
- Xóa toàn bộ danh sách yêu thích.
- Quản lý dữ liệu bằng Redux.

### 8.6. Giỏ hàng

- Thêm sản phẩm vào giỏ hàng.
- Tăng số lượng sản phẩm.
- Giảm số lượng sản phẩm.
- Xóa từng sản phẩm.
- Xóa toàn bộ giỏ hàng.
- Kiểm tra giới hạn tồn kho.
- Tự động tính thành tiền.
- Tự động tính tổng số lượng.
- Tự động tính tổng giá trị.
- Hiển thị số tiền tiết kiệm.
- Áp dụng mã giảm giá.
- Đồng bộ dữ liệu bằng Redux.

### 8.7. Mã giảm giá

Ứng dụng cung cấp các voucher minh họa:

| Mã | Giảm giá | Giảm tối đa | Đơn tối thiểu |
|---|---:|---:|---:|
| TITAN10 | 10% | 1.000.000đ | 1.000.000đ |
| TECH20 | 20% | 2.000.000đ | 5.000.000đ |
| BAO2026 | 15% | 1.500.000đ | 2.000.000đ |

Chức năng xử lý voucher:

- Kiểm tra mã giảm giá hợp lệ.
- Kiểm tra giá trị đơn hàng tối thiểu.
- Kiểm tra mức giảm tối đa.
- Tự động cập nhật tổng thanh toán.
- Cho phép hủy mã giảm giá.
- Truyền voucher sang màn hình thanh toán.

### 8.8. Thanh toán

- Hiển thị danh sách sản phẩm đặt mua.
- Nhập họ tên khách hàng mẫu.
- Nhập số điện thoại mẫu.
- Nhập địa chỉ giao hàng mẫu.
- Nhập ghi chú đơn hàng.
- Kiểm tra thông tin nhập.
- Hiển thị mã giảm giá.
- Tính tổng thanh toán.
- Xác nhận đặt hàng giả lập.

Các phương thức thanh toán minh họa:

- Thanh toán khi nhận hàng (COD).
- Chuyển khoản ngân hàng.
- Ví MoMo.
- Ví ZaloPay.

### 8.9. Đặt hàng thành công

- Hiển thị hiệu ứng hoàn thành.
- Tạo mã đơn hàng.
- Hiển thị thời gian đặt hàng.
- Hiển thị thông tin khách hàng mẫu.
- Hiển thị danh sách sản phẩm.
- Hiển thị số lượng và tổng tiền.
- Hiển thị số tiền giảm giá.
- Lưu đơn hàng vào Redux.
- Xóa giỏ hàng sau khi hoàn thành.
- Cho phép xem lịch sử đơn hàng.
- Cho phép quay về trang chủ.

### 8.10. Lịch sử đơn hàng

- Hiển thị các đơn hàng đã tạo.
- Hiển thị mã và ngày đặt hàng.
- Hiển thị trạng thái đơn hàng.
- Xem chi tiết từng đơn hàng.
- Tìm kiếm đơn hàng.
- Sắp xếp đơn hàng.
- Xóa đơn hàng.
- Xóa lịch sử đơn hàng.
- Thống kê tổng số đơn hàng.
- Thống kê số sản phẩm đã mua.
- Thống kê tổng giá trị mua sắm.

### 8.11. Thông báo

- Thông báo chào mừng.
- Thông báo chương trình Flash Sale.
- Thông báo mã giảm giá.
- Thông báo đặt hàng thành công.
- Hiển thị số thông báo chưa đọc.
- Đánh dấu thông báo đã đọc.
- Đánh dấu tất cả đã đọc.
- Lọc thông báo.
- Xóa thông báo.

### 8.12. Tài khoản sinh viên

- Hiển thị họ tên sinh viên.
- Hiển thị mã sinh viên.
- Hiển thị lớp học.
- Hiển thị ngành học.
- Hiển thị số đơn hàng.
- Hiển thị số sản phẩm yêu thích.
- Hiển thị số lượng giỏ hàng.
- Thống kê tổng tiền mua sắm.
- Xem mã giảm giá.
- Xem thông tin ứng dụng.
- Xem hướng dẫn sử dụng.

## 9. DANH SÁCH MÀN HÌNH

| STT | Màn hình | Tập tin |
|---|---|---|
| 1 | Trang chủ | HomeScreen.js |
| 2 | Danh mục | CategoryScreen.js |
| 3 | Yêu thích | FavoriteScreen.js |
| 4 | Chi tiết sản phẩm | ProductDetail.js |
| 5 | Giỏ hàng | CartScreen.js |
| 6 | Thanh toán | CheckoutScreen.js |
| 7 | Đặt hàng thành công | SuccessScreen.js |
| 8 | Lịch sử đơn hàng | OrderScreen.js |
| 9 | Thông báo | NotificationScreen.js |
| 10 | Tài khoản | ProfileScreen.js |

Ngoài ra, ứng dụng có SplashScreen để hiển thị
hiệu ứng khởi động và ErrorBoundary để xử lý
một số lỗi khi hiển thị giao diện.

## 10. CẤU TRÚC THƯ MỤC

```text
React-Native/
└── Bai02/
    └── Bt10/
        ├── components/
        │   ├── Banner.js
        │   ├── BottomMenu.js
        │   ├── CartBadge.js
        │   ├── CartItem.js
        │   ├── CartSummary.js
        │   ├── CategoryList.js
        │   ├── data.js
        │   ├── Header.js
        │   ├── ProductCard.js
        │   ├── ProductDetail.js
        │   └── SearchBar.js
        ├── screens/
        │   ├── HomeScreen.js
        │   ├── CategoryScreen.js
        │   ├── FavoriteScreen.js
        │   ├── CartScreen.js
        │   ├── CheckoutScreen.js
        │   ├── SuccessScreen.js
        │   ├── OrderScreen.js
        │   ├── NotificationScreen.js
        │   └── ProfileScreen.js
        ├── store/
        │   ├── cartSlice.js
        │   ├── favoriteSlice.js
        │   ├── orderSlice.js
        │   └── store.js
        ├── images/
        │   ├── 01_TrangChu.png
        │   ├── 02_DanhMuc.png
        │   ├── 03_ChiTietSanPham.png
        │   ├── 04_TimKiem.png
        │   ├── 05_YeuThich.png
        │   ├── 06_GioHang.png
        │   ├── 07_TangGiamSoLuong.png
        │   ├── 08_MaGiamGia.png
        │   ├── 09_ThanhToan.png
        │   ├── 10_DatHangThanhCong.png
        │   ├── 11_LichSuDonHang.png
        │   ├── 12_ThongBao.png
        │   ├── 13_TaiKhoan.png
        │   ├── 14_ProductCard.png
        │   ├── 15_ProductDetail.png
        │   ├── 16_CartItem.png
        │   ├── 17_CartBadge.png
        │   ├── 18_CartSummary.png
        │   ├── 19_cartSlice.png
        │   ├── 20_favoriteSlice.png
        │   ├── 21_orderSlice.png
        │   ├── 22_store.png
        │   └── 23_App.png
        ├── App.js
        ├── theme.js
        ├── package.json
        └── README.md
```

## 11. MÔ TẢ CÁC COMPONENT

### 11.1. ProductCard

Hiển thị thông tin sản phẩm trên danh sách.

Chức năng:

- Hiển thị hình ảnh.
- Hiển thị tên và thương hiệu.
- Hiển thị giá bán và giá gốc.
- Hiển thị đánh giá.
- Hiển thị mức giảm giá.
- Thêm sản phẩm vào giỏ hàng.
- Đánh dấu sản phẩm yêu thích.
- Hiệu ứng khi nhấn nút.

### 11.2. ProductDetail

Hiển thị thông tin chi tiết sản phẩm.

Chức năng:

- Hiển thị hình ảnh lớn.
- Hiển thị thông số kỹ thuật.
- Hiển thị mô tả.
- Chọn số lượng sản phẩm.
- Thêm vào giỏ hàng.
- Mua ngay.
- Đánh dấu yêu thích.

### 11.3. CartItem

Hiển thị từng sản phẩm trong giỏ hàng.

Chức năng:

- Hiển thị tên và hình ảnh sản phẩm.
- Hiển thị đơn giá.
- Hiển thị số lượng.
- Tăng số lượng.
- Giảm số lượng.
- Xóa sản phẩm.
- Tính thành tiền.

### 11.4. CartBadge

Hiển thị tổng số lượng sản phẩm trên biểu tượng giỏ hàng.

Sử dụng Redux để tự động cập nhật số lượng
khi người dùng thêm hoặc xóa sản phẩm.

### 11.5. CartSummary

Hiển thị thông tin tổng hợp giỏ hàng.

Bao gồm:

- Tổng số loại sản phẩm.
- Tổng số lượng.
- Tổng giá gốc.
- Tổng giá bán.
- Số tiền tiết kiệm.
- Giảm giá voucher.
- Phí vận chuyển.
- Tổng thanh toán.

### 11.6. Header

Hiển thị thương hiệu TITAN TECH, biểu tượng thông báo,
sản phẩm yêu thích và giỏ hàng.

### 11.7. Banner

Hiển thị banner quảng cáo và chương trình ưu đãi.
Banner tự động thay đổi theo thời gian.

### 11.8. CategoryList

Hiển thị danh sách danh mục sản phẩm và cho phép
người dùng lựa chọn danh mục cần xem.

### 11.9. SearchBar

Cung cấp chức năng nhập từ khóa tìm kiếm,
gợi ý từ khóa và lựa chọn cách sắp xếp.

### 11.10. BottomMenu

Thanh điều hướng gồm 5 chức năng:

- Trang chủ.
- Danh mục.
- Yêu thích.
- Giỏ hàng.
- Tài khoản.

## 12. QUẢN LÝ TRẠNG THÁI BẰNG REDUX

Redux Toolkit được sử dụng để quản lý trạng thái
tập trung trong toàn bộ ứng dụng.

Các màn hình có thể truy cập cùng một nguồn dữ liệu
mà không cần truyền dữ liệu qua nhiều Component.

### 12.1. Kiến trúc Redux

```text
Người dùng tương tác
        |
        v
React Native Component
        |
        v
useDispatch()
        |
        v
Redux Action
        |
        v
Reducer
        |
        v
Redux Store
        |
        v
useSelector()
        |
        v
Cập nhật giao diện
```

### 12.2. cartSlice.js

Quản lý trạng thái giỏ hàng.

Các Action:

| Action | Chức năng |
|---|---|
| addToCart | Thêm sản phẩm |
| increaseQuantity | Tăng số lượng |
| decreaseQuantity | Giảm số lượng |
| removeFromCart | Xóa sản phẩm |
| clearCart | Xóa giỏ hàng |

Các Selector:

| Selector | Chức năng |
|---|---|
| selectCartItems | Lấy danh sách sản phẩm |
| selectTotalQuantity | Lấy tổng số lượng |
| selectTotalPrice | Lấy tổng tiền |
| selectOriginalPrice | Lấy tổng giá gốc |
| selectTotalSavings | Lấy số tiền tiết kiệm |

### 12.3. favoriteSlice.js

Quản lý danh sách sản phẩm yêu thích.

Các Action:

- addFavorite
- removeFavorite
- toggleFavorite
- clearFavorites

Các Selector:

- selectFavoriteItems
- selectFavoriteCount
- selectIsFavorite
- selectFavoriteTotal

### 12.4. orderSlice.js

Quản lý thông tin và lịch sử đơn hàng.

Các Action:

- addOrder
- removeOrder
- clearOrders

Các Selector:

- selectOrders
- selectOrderCount
- selectLatestOrder
- selectOrderById
- selectCompletedOrders
- selectTotalPurchased
- selectTotalSpent
- selectTotalOrderSavings

### 12.5. store.js

Sử dụng configureStore để kết hợp các reducer.

```javascript
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from './cartSlice';
import favoriteReducer from './favoriteSlice';
import orderReducer from './orderSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorite: favoriteReducer,
    order: orderReducer,
  },
});

export default store;
```

### 12.6. Provider

Provider cung cấp Redux Store cho toàn bộ ứng dụng.

Ví dụ:

```javascript
<Provider store={store}>
  <ShoppingApp />
</Provider>
```

### 12.7. useSelector

Sử dụng để lấy dữ liệu từ Redux Store.

```javascript
const cartItems = useSelector(selectCartItems);

const totalQuantity = useSelector(
  selectTotalQuantity
);

const totalPrice = useSelector(
  selectTotalPrice
);
```

### 12.8. useDispatch

Sử dụng để thực hiện các Action.

```javascript
const dispatch = useDispatch();

dispatch(addToCart(product));

dispatch(increaseQuantity(product.id));

dispatch(decreaseQuantity(product.id));

dispatch(removeFromCart(product.id));
```

## 13. CÔNG THỨC TÍNH TIỀN

### 13.1. Thành tiền sản phẩm

Thành tiền = Đơn giá × Số lượng.

### 13.2. Tổng số lượng

Tổng số lượng = Tổng số lượng của tất cả
sản phẩm trong giỏ hàng.

### 13.3. Tổng tiền hàng

Tổng tiền hàng = Tổng thành tiền của
tất cả sản phẩm trong giỏ hàng.

### 13.4. Giảm giá voucher

Giảm giá = Giá trị nhỏ hơn giữa số tiền
giảm theo phần trăm và mức giảm tối đa,
nếu đơn hàng đạt điều kiện áp dụng.

### 13.5. Tổng thanh toán

Tổng thanh toán = Tổng tiền hàng
- Giảm giá voucher + Phí vận chuyển.

### 13.6. Ví dụ minh họa

| Sản phẩm | Số lượng | Đơn giá | Thành tiền |
|---|---:|---:|---:|
| iPhone 16 Pro Max | 2 | 29.990.000đ | 59.980.000đ |
| Sony WH-1000XM5 | 1 | 7.490.000đ | 7.490.000đ |
| Tổng cộng | 3 | | 67.470.000đ |

- Mã giảm giá: TECH20.
- Số tiền giảm: 2.000.000đ.
- Phí vận chuyển: 0đ.
- Tổng thanh toán: 65.470.000đ.

Đây là ví dụ minh họa công thức tính tiền,
không phải hóa đơn giao dịch thật.

## 14. QUY TRÌNH HOẠT ĐỘNG

```text
Khởi động ứng dụng
        |
        v
Trang chủ
        |
        v
Tìm kiếm hoặc chọn danh mục
        |
        v
Xem chi tiết sản phẩm
        |
        v
Thêm vào giỏ hàng
        |
        v
Tăng / Giảm / Xóa sản phẩm
        |
        v
Tính tổng số lượng và tổng tiền
        |
        v
Áp dụng mã giảm giá
        |
        v
Nhập thông tin giao hàng mẫu
        |
        v
Chọn phương thức thanh toán giả lập
        |
        v
Xác nhận đặt hàng
        |
        v
Lưu đơn hàng vào Redux
        |
        v
Xóa giỏ hàng
        |
        v
Thông báo đặt hàng thành công
        |
        v
Xem lịch sử đơn hàng
```

## 15. THIẾT KẾ GIAO DIỆN

### 15.1. Bảng màu

| Màu sắc | Mã màu | Mục đích |
|---|---|---|
| Đen | #0C0C0E | Màu nền chính |
| Xám đen | #18181D | Nền Component |
| Cam | #FF6500 | Nút chức năng |
| Cam sáng | #FF9500 | Điểm nhấn |
| Trắng | #FFFFFF | Nội dung chính |
| Xám | #A1A1AA | Nội dung phụ |
| Xanh lá | #22C55E | Trạng thái thành công |
| Đỏ | #EF4444 | Xóa và cảnh báo |

### 15.2. Hiệu ứng chuyển động

Ứng dụng sử dụng Animated API để tạo:

- Hiệu ứng khởi động.
- Hiệu ứng xuất hiện nội dung.
- Hiệu ứng khi nhấn nút.
- Hiệu ứng thêm vào giỏ hàng.
- Hiệu ứng yêu thích.
- Hiệu ứng thay đổi số lượng.
- Hiệu ứng chuyển banner.
- Hiệu ứng đặt hàng thành công.

Các phương thức được sử dụng gồm:

- Animated.Value
- Animated.spring()
- Animated.timing()
- Animated.sequence()
- Animated.parallel()

## 16. HÌNH ẢNH GIAO DIỆN THỰC TẾ

### 16.1. Trang chủ

Hiển thị thương hiệu, banner, danh mục,
Flash Sale và danh sách sản phẩm.

![01 - Trang chủ](images/01_TrangChu.png)

---

### 16.2. Danh mục sản phẩm

Hiển thị các nhóm sản phẩm và chức năng lọc.

![02 - Danh mục](images/02_DanhMuc.png)

---

### 16.3. Chi tiết sản phẩm

Hiển thị thông tin chi tiết, giá bán,
thông số kỹ thuật và chức năng mua hàng.

![03 - Chi tiết sản phẩm](images/03_ChiTietSanPham.png)

---

### 16.4. Tìm kiếm sản phẩm

Hiển thị kết quả tìm kiếm theo từ khóa.

![04 - Tìm kiếm](images/04_TimKiem.png)

---

### 16.5. Sản phẩm yêu thích

Hiển thị danh sách sản phẩm được đánh dấu yêu thích.

![05 - Yêu thích](images/05_YeuThich.png)

---

### 16.6. Giỏ hàng

Hiển thị danh sách sản phẩm đã thêm vào giỏ,
số lượng và tổng tiền.

![06 - Giỏ hàng](images/06_GioHang.png)

---

### 16.7. Tăng giảm số lượng

Minh họa việc thay đổi số lượng sản phẩm
và tự động cập nhật tổng tiền.

![07 - Tăng giảm số lượng](images/07_TangGiamSoLuong.png)

---

### 16.8. Mã giảm giá

Hiển thị chức năng áp dụng voucher
và tính lại tổng thanh toán.

![08 - Mã giảm giá](images/08_MaGiamGia.png)

---

### 16.9. Thanh toán

Hiển thị thông tin giao hàng mẫu,
phương thức thanh toán và tổng tiền.

![09 - Thanh toán](images/09_ThanhToan.png)

---

### 16.10. Đặt hàng thành công

Hiển thị thông báo hoàn thành,
mã đơn hàng và thông tin đơn hàng giả lập.

![10 - Đặt hàng thành công](images/10_DatHangThanhCong.png)

---

### 16.11. Lịch sử đơn hàng

Hiển thị danh sách đơn hàng được lưu trong Redux.

![11 - Lịch sử đơn hàng](images/11_LichSuDonHang.png)

---

### 16.12. Thông báo

Hiển thị thông báo ưu đãi,
voucher và đặt hàng thành công.

![12 - Thông báo](images/12_ThongBao.png)

---

### 16.13. Tài khoản sinh viên

Hiển thị thông tin sinh viên và thống kê mua sắm.

![13 - Tài khoản](images/13_TaiKhoan.png)

## 17. HÌNH ẢNH MÃ NGUỒN

### 17.1. ProductCard.js

Component hiển thị sản phẩm và xử lý
thêm sản phẩm vào giỏ hàng.

![14 - ProductCard](images/14_ProductCard.png)

---

### 17.2. ProductDetail.js

Component hiển thị chi tiết sản phẩm.

![15 - ProductDetail](images/15_ProductDetail.png)

---

### 17.3. CartItem.js

Component xử lý từng sản phẩm trong giỏ hàng.

![16 - CartItem](images/16_CartItem.png)

---

### 17.4. CartBadge.js

Component hiển thị tổng số lượng sản phẩm
trên biểu tượng giỏ hàng.

![17 - CartBadge](images/17_CartBadge.png)

---

### 17.5. CartSummary.js

Component tổng hợp số lượng, tổng tiền,
voucher và thanh toán.

![18 - CartSummary](images/18_CartSummary.png)

---

### 17.6. cartSlice.js

Mã nguồn Redux quản lý giỏ hàng.

![19 - cartSlice](images/19_cartSlice.png)

---

### 17.7. favoriteSlice.js

Mã nguồn Redux quản lý sản phẩm yêu thích.

![20 - favoriteSlice](images/20_favoriteSlice.png)

---

### 17.8. orderSlice.js

Mã nguồn Redux quản lý lịch sử đơn hàng.

![21 - orderSlice](images/21_orderSlice.png)

---

### 17.9. store.js

Cấu hình Redux Store và kết hợp các reducer.

![22 - Redux Store](images/22_store.png)

---

### 17.10. App.js

Mã nguồn chính của ứng dụng,
kết nối Redux và các màn hình.

![23 - App.js](images/23_App.png)

## 18. HƯỚNG DẪN CHẠY ỨNG DỤNG

### 18.1. Chạy trên Expo Snack

Bước 1: Truy cập đường dẫn:

https://snack.expo.dev/@dotrungngocbao/shoppingapp

Bước 2: Chọn chế độ Web.

Bước 3: Chờ ứng dụng tải các thư viện.

Bước 4: Chờ màn hình khởi động hoàn thành.

Bước 5: Sử dụng các chức năng của ứng dụng.

### 18.2. Chạy trên máy tính

Yêu cầu:

- Node.js.
- npm.
- Visual Studio Code.
- Dự án Expo đã được tải về máy tính.

Mở thư mục dự án bằng Visual Studio Code.

Mở Terminal và cài đặt thư viện:

```bash
npm install
```

Khởi động ứng dụng:

```bash
npx expo start
```

Nhấn phím w để chạy trên trình duyệt nếu dự án
đã được cấu hình hỗ trợ Web.

Nếu PowerShell không cho phép chạy npm hoặc npx,
có thể sử dụng:

```bash
npm.cmd install
npx.cmd expo start
```

### 18.3. Các thư viện chính

Nếu dự án Expo chưa có các thư viện cần thiết,
cài đặt Redux Toolkit và React Redux:

```bash
npm install @reduxjs/toolkit react-redux
```

Cài đặt Expo Linear Gradient và Expo Vector Icons:

```bash
npx expo install expo-linear-gradient @expo/vector-icons
```

Các phiên bản thư viện cần tương thích với
phiên bản Expo SDK của dự án.

## 19. HƯỚNG DẪN SỬ DỤNG

1. Khởi động ứng dụng.
2. Xem danh sách sản phẩm tại trang chủ.
3. Chọn danh mục hoặc nhập từ khóa tìm kiếm.
4. Nhấn sản phẩm để xem chi tiết.
5. Chọn số lượng cần mua.
6. Thêm sản phẩm vào giỏ hàng.
7. Mở màn hình giỏ hàng.
8. Tăng hoặc giảm số lượng.
9. Xóa sản phẩm nếu không cần.
10. Nhập mã giảm giá nếu có.
11. Kiểm tra tổng thanh toán.
12. Nhấn nút thanh toán.
13. Sử dụng thông tin giao hàng mẫu.
14. Chọn phương thức thanh toán giả lập.
15. Xác nhận đặt hàng.
16. Xem màn hình đặt hàng thành công.
17. Xem lịch sử đơn hàng.
18. Kiểm tra thông báo.
19. Xem thống kê tại màn hình tài khoản.

## 20. KIỂM THỬ CHỨC NĂNG

Bảng dưới đây mô tả các trường hợp kiểm thử
và kết quả mong đợi của ứng dụng.

| STT | Chức năng kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Khởi động ứng dụng | Hiển thị trang chủ |
| 2 | Danh sách sản phẩm | Hiển thị 24 sản phẩm |
| 3 | Danh mục | Lọc đúng nhóm sản phẩm |
| 4 | Tìm kiếm | Hiển thị sản phẩm phù hợp |
| 5 | Sắp xếp | Sắp xếp đúng tiêu chí |
| 6 | Chi tiết sản phẩm | Hiển thị đúng thông tin |
| 7 | Thêm yêu thích | Cập nhật danh sách yêu thích |
| 8 | Xóa yêu thích | Loại bỏ sản phẩm đã chọn |
| 9 | Thêm vào giỏ | Cập nhật giỏ hàng |
| 10 | Tăng số lượng | Tăng số lượng và tổng tiền |
| 11 | Giảm số lượng | Giảm số lượng và tổng tiền |
| 12 | Xóa sản phẩm | Xóa đúng sản phẩm |
| 13 | CartBadge | Hiển thị đúng tổng số lượng |
| 14 | CartSummary | Tính đúng tổng tiền |
| 15 | Redux | Giữ dữ liệu khi chuyển màn hình |
| 16 | Voucher hợp lệ | Giảm đúng số tiền |
| 17 | Voucher không hợp lệ | Hiển thị thông báo lỗi |
| 18 | Thông tin giao hàng | Kiểm tra dữ liệu nhập |
| 19 | Thanh toán giả lập | Tạo đơn hàng |
| 20 | Hoàn thành đơn hàng | Hiển thị thành công |
| 21 | Giỏ hàng sau thanh toán | Giỏ hàng được làm trống |
| 22 | Lịch sử đơn hàng | Hiển thị đơn hàng vừa tạo |
| 23 | Thông báo | Hiển thị thông báo mới |
| 24 | Đọc thông báo | Cập nhật số chưa đọc |
| 25 | Tài khoản | Hiển thị thông tin sinh viên |

Các ảnh chụp trong thư mục images được sử dụng
để minh họa quá trình chạy và kiểm tra ứng dụng.

## 21. KẾT QUẢ THỰC HIỆN

Ứng dụng được xây dựng với:

- 24 sản phẩm công nghệ.
- 8 danh mục sản phẩm.
- 10 màn hình chức năng.
- 5 Component bắt buộc.
- 5 Component giao diện hỗ trợ.
- 3 Redux Slice.
- 1 Redux Store.
- 3 mã giảm giá.
- 4 phương thức thanh toán giả lập.
- 13 ảnh giao diện.
- 10 ảnh mã nguồn.
- Tổng cộng 23 ảnh minh họa.

Ứng dụng triển khai các chức năng mua sắm cơ bản
theo yêu cầu của bài thực hành và bổ sung các
chức năng quản lý yêu thích, voucher, lịch sử
đơn hàng, thông báo và tài khoản sinh viên.

## 22. ƯU ĐIỂM

- Giao diện thống nhất với chủ đề công nghệ.
- Màu sắc rõ ràng và dễ nhận biết.
- Tách Component theo chức năng.
- Tổ chức mã nguồn theo thư mục.
- Quản lý trạng thái tập trung bằng Redux.
- Tự động cập nhật tổng số lượng và tổng tiền.
- Hỗ trợ tìm kiếm và sắp xếp.
- Có hiệu ứng tương tác.
- Có chức năng thanh toán giả lập.
- Có thể mở rộng thêm các chức năng mới.

## 23. HẠN CHẾ

- Dữ liệu sản phẩm là dữ liệu mẫu.
- Một số hình ảnh chỉ mang tính minh họa.
- Chưa kết nối cơ sở dữ liệu trực tuyến.
- Chưa xây dựng hệ thống đăng nhập thật.
- Chưa tích hợp cổng thanh toán thật.
- Chưa kết nối dịch vụ giao hàng.
- Thông báo được tạo trong ứng dụng,
  chưa sử dụng Push Notification.
- Dữ liệu Redux được lưu trong bộ nhớ
  và có thể mất khi khởi động lại ứng dụng.
- Hình ảnh trực tuyến phụ thuộc vào kết nối mạng.

## 24. HƯỚNG PHÁT TRIỂN

Trong tương lai, ứng dụng có thể được mở rộng:

- Xây dựng chức năng đăng nhập và đăng ký.
- Kết nối Node.js và MongoDB.
- Xây dựng REST API quản lý sản phẩm.
- Lưu dữ liệu giỏ hàng bằng AsyncStorage.
- Sử dụng Redux Persist.
- Xây dựng hệ thống quản trị sản phẩm.
- Quản lý tài khoản khách hàng.
- Quản lý đơn hàng trực tuyến.
- Theo dõi trạng thái giao hàng.
- Bổ sung chức năng đánh giá sản phẩm.
- Tích hợp thông báo trực tuyến.
- Phát triển phiên bản Android và iOS.

## 25. TÀI LIỆU THAM KHẢO

- React Native:
  https://reactnative.dev/

- Expo:
  https://docs.expo.dev/

- Expo Snack:
  https://snack.expo.dev/

- Redux Toolkit:
  https://redux-toolkit.js.org/

- React Redux:
  https://react-redux.js.org/

- React Native Animated:
  https://reactnative.dev/docs/animated

- GitHub:
  https://github.com/

## 26. KẾT LUẬN

Thông qua bài tập 10, sinh viên vận dụng được
kiến thức React Native và Redux Toolkit để
xây dựng ứng dụng mua sắm nhiều màn hình.

Ứng dụng TITAN TECH V2.0 triển khai các chức năng
hiển thị sản phẩm, xem chi tiết, thêm sản phẩm
vào giỏ hàng, tăng giảm số lượng, xóa sản phẩm,
tính tổng tiền và thanh toán giả lập.

Việc sử dụng Redux giúp quản lý trạng thái
tập trung và đồng bộ dữ liệu giữa các màn hình.

Ngoài các yêu cầu chính, ứng dụng còn bổ sung
danh mục, tìm kiếm, sắp xếp, yêu thích, voucher,
lịch sử đơn hàng, thông báo và tài khoản.

Bài thực hành giúp sinh viên nâng cao kỹ năng
lập trình, thiết kế giao diện, tổ chức mã nguồn
và quản lý trạng thái trong React Native.

Toàn bộ dữ liệu và chức năng thanh toán trong
ứng dụng chỉ phục vụ mục đích học tập.

Ứng dụng không thực hiện giao dịch tài chính thật.

---

## THÔNG TIN NỘP BÀI

- Sinh viên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Bài học: Bài 2
- Bài tập: Bt10
- Ứng dụng: ShoppingApp
- Chủ đề: TITAN TECH V2.0
- Thư mục nộp bài: Bai02/Bt10

### Link chạy ứng dụng

[ShoppingApp – TITAN TECH V2.0](https://snack.expo.dev/@dotrungngocbao/shoppingapp)

---

# TITAN TECH V2.0

**NEXT LEVEL TECHNOLOGY**

**REACT NATIVE + REDUX TOOLKIT**

**Sinh viên thực hiện: Đỗ Trung Ngọc Bảo**

**CD-CNTT18A05 | CD-CNTT18A**
