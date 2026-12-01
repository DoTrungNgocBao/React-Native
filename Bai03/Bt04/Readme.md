
# BÀI TẬP 04 – PROFILEAPP

## BLACK DIAMOND – PREMIUM STUDENT PROFILE

Ứng dụng quản lý hồ sơ cá nhân sinh viên bằng React Native và AsyncStorage, được thiết kế theo phong cách đen vàng kim hiện đại, sang trọng.

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API (Application Programming Interface)
- Bài tập 04: Ứng dụng hồ sơ cá nhân
- Tên ứng dụng: ProfileApp
- Chủ đề: BLACK DIAMOND – PREMIUM STUDENT PROFILE

## 2. Link ứng dụng Expo Snack

- Tên ứng dụng: ProfileApp
- Link ứng dụng: [ProfileApp – BLACK DIAMOND](https://snack.expo.dev/@dotrungngocbao/profileapp?utm_source)

## 3. Mục tiêu bài tập

Xây dựng ứng dụng quản lý hồ sơ cá nhân sinh viên bằng React Native, vận dụng AsyncStorage để lưu trữ dữ liệu cục bộ.

Ứng dụng cho phép người dùng nhập thông tin, kiểm tra dữ liệu, lưu hồ sơ, cập nhật, khôi phục và xóa hồ sơ cá nhân.

Thông tin đã lưu được tự động đọc và hiển thị khi người dùng mở lại ứng dụng.

## 4. Yêu cầu bài thực hành

- Thiết kế form nhập mã sinh viên, họ tên, lớp, email và sở thích.
- Kiểm tra dữ liệu bắt buộc trước khi lưu.
- Lưu thông tin bằng AsyncStorage.
- Tự động đọc và hiển thị thông tin đã lưu khi mở lại ứng dụng.
- Cho phép cập nhật và xóa hồ sơ.
- Hiển thị hộp thoại xác nhận trước khi xóa.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- AsyncStorage
- React Hooks
- useState()
- useEffect()
- useRef()
- useWindowDimensions()
- StyleSheet
- TextInput
- ScrollView
- TouchableOpacity
- Modal
- ActivityIndicator
- JSON.stringify()
- JSON.parse()

## 6. Cấu trúc thư mục

    React-Native/
    └── Bai03/
        └── Bt04/
            ├── App.js
            ├── package.json
            ├── Readme.md
            ├── components/
            │   ├── Theme.js
            │   ├── Header.js
            │   ├── ProfileCard.js
            │   ├── StorageInfo.js
            │   ├── ProfileForm.js
            │   ├── ConfirmDialog.js
            │   ├── Footer.js
            │   └── About.js
            └── images/
                ├── 01_App.png
                ├── 02_Theme.png
                ├── 03_Header.png
                ├── 04_ProfileCard.png
                ├── 05_StorageInfo.png
                ├── 06_ProfileForm.png
                ├── 07_ConfirmDialog.png
                ├── 08_Footer.png
                ├── 09_About.png
                ├── 10_AsyncStorage.png
                ├── 11_TrangChu.png
                ├── 12_KiemTraRong.png
                ├── 13_EmailSai.png
                ├── 14_NhapHoSo.png
                ├── 15_LuuHoSo.png
                ├── 16_TheSinhVien.png
                ├── 17_TuDongDoc.png
                ├── 18_CapNhat.png
                ├── 19_KhoiPhuc.png
                ├── 20_LuuTru.png
                ├── 21_XacNhanXoa.png
                ├── 22_HuyXoa.png
                ├── 23_XoaHoSo.png
                └── 24_GioiThieu.png

## 7. Mô tả mã nguồn và các Component

### 7.1. App.js

Là Component chính của ứng dụng, có nhiệm vụ quản lý dữ liệu và kết hợp các Component.

Chức năng:

- Quản lý trạng thái hồ sơ cá nhân.
- Kiểm tra thông tin bắt buộc.
- Kiểm tra định dạng email.
- Lưu và cập nhật hồ sơ.
- Đọc dữ liệu từ AsyncStorage.
- Tự động khôi phục hồ sơ khi mở ứng dụng.
- Xóa hồ sơ.
- Quản lý hộp thoại xác nhận.
- Hiển thị thông báo kết quả.
- Điều hướng giữa các màn hình.
- Chống thao tác lưu hoặc xóa liên tục.

![App](images/01_App.png)

### 7.2. Theme.js

Quản lý màu sắc và các StyleSheet dùng chung trong ứng dụng.

Các màu chủ đạo:

- Màu đen: #090909
- Màu vàng kim: #D4AF6A
- Màu vàng sáng: #F5D99B
- Màu nền thẻ: #171717
- Màu xanh: Thông báo thành công.
- Màu đỏ: Thông báo lỗi và thao tác xóa.

Giúp giao diện đồng bộ, dễ quản lý và chỉnh sửa.

![Theme](images/02_Theme.png)

### 7.3. Header.js

Component hiển thị phần đầu ứng dụng.

Bao gồm:

- Logo hình kim cương.
- Tiêu đề BLACK DIAMOND.
- Dòng chữ PREMIUM STUDENT PROFILE.
- Nội dung giới thiệu ứng dụng quản lý hồ sơ cá nhân.

![Header](images/03_Header.png)

### 7.4. ProfileCard.js

Component hiển thị thẻ sinh viên điện tử minh họa.

Thông tin hiển thị:

- Tên viết tắt của sinh viên.
- Họ và tên.
- Mã sinh viên.
- Lớp.
- Email.
- Sở thích.
- Trạng thái hồ sơ.
- Loại thẻ PREMIUM.
- Mã vạch trang trí.

Thông tin trên thẻ được cập nhật theo dữ liệu hồ sơ đã lưu.

![ProfileCard](images/04_ProfileCard.png)

### 7.5. StorageInfo.js

Component hiển thị thông tin trạng thái lưu trữ.

Chức năng:

- Hiển thị trạng thái AsyncStorage.
- Hiển thị số trường đã nhập.
- Tính phần trăm hoàn thành form.
- Hiển thị thanh tiến độ.
- Hiển thị thời gian lưu gần nhất.

![StorageInfo](images/05_StorageInfo.png)

### 7.6. ProfileForm.js

Component thiết kế form nhập thông tin cá nhân.

Bao gồm năm trường bắt buộc:

- Mã sinh viên.
- Họ và tên.
- Lớp.
- Email.
- Sở thích.

Các nút chức năng:

- Lưu hồ sơ.
- Cập nhật hồ sơ.
- Khôi phục dữ liệu đã lưu.
- Làm trống form.
- Xóa hồ sơ.

Component hiển thị thông báo lỗi nếu thông tin nhập không hợp lệ.

![ProfileForm](images/06_ProfileForm.png)

### 7.7. ConfirmDialog.js

Component sử dụng Modal để tạo hộp thoại xác nhận trước khi xóa hồ sơ.

Bao gồm hai lựa chọn:

- Hủy: Không xóa hồ sơ và giữ nguyên dữ liệu.
- Xác nhận xóa: Xóa thông tin đã lưu trong AsyncStorage.

Giúp tránh trường hợp người dùng vô tình xóa hồ sơ.

![ConfirmDialog](images/07_ConfirmDialog.png)

### 7.8. Footer.js

Component hiển thị thanh menu điều hướng dưới cùng ứng dụng.

Bao gồm bốn màn hình:

- Trang chủ.
- Hồ sơ.
- Lưu trữ.
- Giới thiệu.

Mục đang được chọn hiển thị màu vàng kim để dễ nhận biết.

![Footer](images/08_Footer.png)

### 7.9. About.js

Component hiển thị thông tin giới thiệu sinh viên thực hiện bài tập.

Bao gồm:

- Họ và tên sinh viên.
- Lớp.
- Môn học.
- Bài học.
- Tên bài tập.
- Tên ứng dụng.
- Chủ đề.
- Công nghệ sử dụng.

![About](images/09_About.png)

### 7.10. package.json

Khai báo các thư viện sử dụng trong dự án.

```json
{
  "dependencies": {
    "react-native-paper": "4.9.2",
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "2.2.0"
  }
}
```

Trong đó, AsyncStorage là thư viện chính phục vụ chức năng lưu trữ hồ sơ cá nhân.

![AsyncStorage](images/10_AsyncStorage.png)

## 8. Các đoạn code quan trọng

### 8.1. Khai báo thư viện AsyncStorage

```javascript
import AsyncStorage from
  '@react-native-async-storage/async-storage';
```

AsyncStorage được sử dụng để lưu trữ dữ liệu cục bộ.

### 8.2. Khai báo khóa lưu trữ

```javascript
const STORAGE_KEY = '@black_diamond_profile';
```

Khóa lưu trữ được sử dụng để xác định dữ liệu hồ sơ cần lưu, đọc hoặc xóa.

### 8.3. Khai báo dữ liệu ban đầu

```javascript
const emptyForm = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobby: '',
};
```

Form ban đầu gồm năm trường thông tin theo yêu cầu của bài tập.

### 8.4. Quản lý trạng thái ứng dụng

```javascript
const [form, setForm] = useState({ ...emptyForm });
const [profile, setProfile] = useState(null);
const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(true);
const [busy, setBusy] = useState(false);
```

Sử dụng useState để quản lý dữ liệu nhập, hồ sơ đã lưu, lỗi và trạng thái xử lý.

### 8.5. Kiểm tra dữ liệu bắt buộc

```javascript
if (!form.studentId.trim()) {
  newErrors.studentId =
    'Vui lòng nhập mã sinh viên';
}

if (!form.fullName.trim()) {
  newErrors.fullName =
    'Vui lòng nhập họ và tên';
}

if (!form.className.trim()) {
  newErrors.className =
    'Vui lòng nhập lớp';
}

if (!form.hobby.trim()) {
  newErrors.hobby =
    'Vui lòng nhập sở thích';
}
```

Ứng dụng không cho phép lưu hồ sơ khi các trường bắt buộc bị bỏ trống.

### 8.6. Kiểm tra định dạng email

```javascript
if (!form.email.trim()) {
  newErrors.email =
    'Vui lòng nhập email';
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    .test(form.email.trim())
) {
  newErrors.email =
    'Email không đúng định dạng';
}
```

Kiểm tra email trước khi thực hiện lưu hoặc cập nhật hồ sơ.

### 8.7. Lưu hồ sơ bằng AsyncStorage

```javascript
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(newProfile)
);
```

Sử dụng JSON.stringify() để chuyển đối tượng hồ sơ thành chuỗi JSON trước khi lưu.

### 8.8. Đọc hồ sơ đã lưu

```javascript
const data = await AsyncStorage.getItem(
  STORAGE_KEY
);

if (data !== null) {
  const saved = JSON.parse(data);

  const normalized = {
    ...saved,
    ...getForm(saved),
  };

  setProfile(normalized);
  setForm(getForm(normalized));
}
```

Sử dụng AsyncStorage.getItem() để lấy dữ liệu.

Sử dụng JSON.parse() để chuyển chuỗi JSON về đối tượng JavaScript.

### 8.9. Tự động đọc dữ liệu khi mở ứng dụng

```javascript
useEffect(() => {
  loadProfile();
}, []);
```

Khi Component App được khởi tạo, ứng dụng tự động gọi hàm loadProfile() để đọc dữ liệu đã lưu.

### 8.10. Cập nhật hồ sơ

```javascript
const isUpdate = profile !== null;
```

```javascript
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(newProfile)
);

setProfile(newProfile);
setForm(getForm(newProfile));
setErrors({});
```

Khi hồ sơ đã tồn tại, ứng dụng lưu thông tin mới bằng cùng khóa lưu trữ để cập nhật dữ liệu cũ.

### 8.11. Lưu thời gian tạo và cập nhật

```javascript
const now = new Date().toISOString();
```

```javascript
createdAt: profile?.createdAt || now,
updatedAt: now,
```

Ứng dụng ghi nhận thời gian tạo hồ sơ và thời gian cập nhật gần nhất.

### 8.12. Tính tiến độ hoàn thành hồ sơ

```javascript
const completed = keys.filter(
  (key) => form[key].trim() !== ''
).length;

const percent = completed * 20;
```

Mỗi trường đã nhập tương ứng với 20% tiến độ.

Khi nhập đủ năm trường, thanh tiến độ đạt 100%.

### 8.13. Hiển thị hộp thoại xác nhận xóa

```javascript
const requestDelete = () => {
  if (!busy && profile) {
    Keyboard.dismiss();
    setShowConfirm(true);
  }
};
```

Hộp thoại xác nhận được hiển thị trước khi xóa dữ liệu.

### 8.14. Xóa dữ liệu bằng AsyncStorage

```javascript
await AsyncStorage.removeItem(
  STORAGE_KEY
);

setProfile(null);
setForm({ ...emptyForm });
setErrors({});
setShowConfirm(false);
```

Sau khi xác nhận xóa, hồ sơ bị loại bỏ khỏi AsyncStorage và form trở về trạng thái ban đầu.

### 8.15. Hủy thao tác xóa

```javascript
const cancelDelete = () => {
  if (busy) return;

  setShowConfirm(false);

  notify(
    'Đã hủy xóa. Hồ sơ vẫn được giữ nguyên.',
    'info'
  );
};
```

Khi chọn Hủy, hộp thoại đóng lại và hồ sơ đã lưu không bị thay đổi.

### 8.16. Khôi phục dữ liệu

```javascript
const restoreProfile = async () => {
  if (operationLock.current) return;

  operationLock.current = true;
  setBusy(true);

  try {
    await loadProfile();
  } finally {
    operationLock.current = false;
    setBusy(false);
  }
};
```

Cho phép đọc lại dữ liệu hồ sơ từ AsyncStorage.

### 8.17. Làm trống form

```javascript
const clearForm = () => {
  if (busy) return;

  setForm({ ...emptyForm });
  setErrors({});

  notify(
    'Đã làm trống form. Dữ liệu đã lưu vẫn còn.',
    'info'
  );
};
```

Chức năng này chỉ làm trống các ô nhập, không xóa hồ sơ đã lưu.

### 8.18. Điều hướng giữa các màn hình

```javascript
const [activeTab, setActiveTab] =
  useState('home');

const changeTab = (tab) => {
  Keyboard.dismiss();
  setActiveTab(tab);
  setMessage('');
};
```

Ứng dụng cho phép chuyển đổi giữa bốn màn hình:

- Trang chủ.
- Hồ sơ.
- Lưu trữ.
- Giới thiệu.

### 8.19. Chống thao tác liên tục

```javascript
const operationLock = useRef(false);
```

Khóa thao tác giúp hạn chế việc thực hiện nhiều yêu cầu lưu hoặc xóa dữ liệu cùng lúc.

### 8.20. Thay đổi bố cục theo kích thước màn hình

```javascript
const { width } = useWindowDimensions();
```

Khi chiều rộng từ 900 dp trở lên, màn hình hồ sơ hiển thị bố cục hai phần.

Khi chiều rộng nhỏ hơn 900 dp, các Component được sắp xếp theo chiều dọc.

## 9. Hình ảnh kết quả thực hiện

### 9.1. Giao diện trang chủ

Giao diện trang chủ được thiết kế theo phong cách BLACK DIAMOND, sử dụng màu đen và vàng kim.

Hiển thị thẻ sinh viên, trạng thái hồ sơ, tiến độ và các nút quản lý nhanh.

![TrangChu](images/11_TrangChu.png)

### 9.2. Kiểm tra dữ liệu bỏ trống

Khi người dùng chưa nhập đầy đủ thông tin và nhấn lưu hoặc cập nhật, ứng dụng hiển thị các thông báo lỗi tại từng trường bắt buộc.

![KiemTraRong](images/12_KiemTraRong.png)

### 9.3. Kiểm tra email sai định dạng

Khi nhập email không hợp lệ, ứng dụng hiển thị thông báo lỗi màu đỏ và không thực hiện lưu dữ liệu.

![EmailSai](images/13_EmailSai.png)

### 9.4. Nhập đầy đủ thông tin hồ sơ

Người dùng nhập đầy đủ mã sinh viên, họ tên, lớp, email và sở thích.

Thanh tiến độ đạt 100% khi cả năm trường đều có nội dung.

![NhapHoSo](images/14_NhapHoSo.png)

### 9.5. Lưu hồ sơ thành công

Khi dữ liệu hợp lệ, ứng dụng lưu hồ sơ vào AsyncStorage và hiển thị thông báo lưu thành công.

![LuuHoSo](images/15_LuuHoSo.png)

### 9.6. Hiển thị thẻ sinh viên điện tử

Thông tin đã lưu được hiển thị trên thẻ sinh viên điện tử theo phong cách BLACK DIAMOND.

![TheSinhVien](images/16_TheSinhVien.png)

### 9.7. Tự động đọc hồ sơ khi mở lại ứng dụng

Sau khi tải lại trang, ứng dụng tự động đọc dữ liệu từ AsyncStorage.

Thông tin hồ sơ được hiển thị lại mà không cần nhập từ đầu.

![TuDongDoc](images/17_TuDongDoc.png)

### 9.8. Cập nhật hồ sơ cá nhân

Người dùng thay đổi thông tin sở thích và nhấn nút CẬP NHẬT HỒ SƠ.

Thông tin mới được lưu lại và thời gian cập nhật được thay đổi.

![CapNhat](images/18_CapNhat.png)

### 9.9. Khôi phục dữ liệu đã lưu

Sau khi làm trống form, người dùng nhấn nút KHÔI PHỤC DỮ LIỆU ĐÃ LƯU để đọc lại hồ sơ từ AsyncStorage.

![KhoiPhuc](images/19_KhoiPhuc.png)

### 9.10. Màn hình quản lý lưu trữ

Màn hình Lưu trữ hiển thị:

- Khóa lưu trữ AsyncStorage.
- Dữ liệu hồ sơ dạng JSON.
- Trạng thái hồ sơ.
- Tiến độ nhập thông tin.
- Thời gian lưu gần nhất.
- Nút đọc lại dữ liệu.
- Nút xóa dữ liệu đã lưu.

![LuuTru](images/20_LuuTru.png)

### 9.11. Hộp thoại xác nhận xóa hồ sơ

Khi người dùng chọn xóa hồ sơ, ứng dụng hiển thị hộp thoại xác nhận trước khi thực hiện.

![XacNhanXoa](images/21_XacNhanXoa.png)

### 9.12. Hủy thao tác xóa

Khi người dùng nhấn HỦY, hộp thoại đóng lại và thông tin đã lưu vẫn được giữ nguyên.

![HuyXoa](images/22_HuyXoa.png)

### 9.13. Xóa hồ sơ thành công

Sau khi nhấn XÁC NHẬN XÓA, hồ sơ được loại bỏ khỏi AsyncStorage.

Ứng dụng hiển thị thông báo thành công, dữ liệu trở về trạng thái trống và tiến độ trở về 0%.

![XoaHoSo](images/23_XoaHoSo.png)

### 9.14. Màn hình giới thiệu sinh viên

Hiển thị thông tin sinh viên thực hiện bài tập, lớp, môn học, tên ứng dụng và công nghệ sử dụng.

![GioiThieu](images/24_GioiThieu.png)

## 10. Hướng dẫn chạy ứng dụng

### Bước 1. Truy cập Expo Snack

https://snack.expo.dev/

### Bước 2. Mở ứng dụng ProfileApp

[Chạy ứng dụng ProfileApp – BLACK DIAMOND](https://snack.expo.dev/@dotrungngocbao/profileapp?utm_source)

### Bước 3. Chạy ứng dụng

Chọn Web để chạy ứng dụng trên trình duyệt.

### Bước 4. Nhập thông tin hồ sơ

Chọn mục Hồ sơ và nhập đầy đủ năm trường thông tin cá nhân.

### Bước 5. Lưu hồ sơ

Nhấn nút LƯU HỒ SƠ để lưu dữ liệu bằng AsyncStorage.

### Bước 6. Kiểm tra dữ liệu đã lưu

Nhấn F5 để tải lại trang và kiểm tra chức năng tự động đọc hồ sơ.

### Bước 7. Cập nhật thông tin

Thay đổi thông tin trong form và nhấn CẬP NHẬT HỒ SƠ.

### Bước 8. Kiểm tra khôi phục

Nhấn LÀM TRỐNG FORM, sau đó nhấn KHÔI PHỤC DỮ LIỆU ĐÃ LƯU.

### Bước 9. Kiểm tra xác nhận xóa

Nhấn XÓA HỒ SƠ và thử lựa chọn HỦY.

Kiểm tra dữ liệu vẫn được giữ nguyên.

### Bước 10. Xóa hồ sơ

Nhấn XÓA HỒ SƠ, sau đó chọn XÁC NHẬN XÓA.

Tải lại ứng dụng để kiểm tra dữ liệu đã được xóa khỏi AsyncStorage.

## 11. Các chức năng của ứng dụng

| STT | Chức năng | Đáp ứng trong mã nguồn |
| --- | --- | --- |
| 1 | Nhập mã sinh viên | Có |
| 2 | Nhập họ và tên | Có |
| 3 | Nhập lớp | Có |
| 4 | Nhập email | Có |
| 5 | Nhập sở thích | Có |
| 6 | Kiểm tra dữ liệu bắt buộc | Có |
| 7 | Kiểm tra định dạng email | Có |
| 8 | Lưu hồ sơ bằng AsyncStorage | Có |
| 9 | Tự động đọc khi mở lại ứng dụng | Có |
| 10 | Cập nhật hồ sơ | Có |
| 11 | Xóa hồ sơ | Có |
| 12 | Xác nhận trước khi xóa | Có |
| 13 | Hủy thao tác xóa | Có |
| 14 | Khôi phục dữ liệu đã lưu | Có |
| 15 | Làm trống form | Có |
| 16 | Hiển thị tiến độ nhập hồ sơ | Có |
| 17 | Hiển thị thời gian lưu gần nhất | Có |
| 18 | Hiển thị thẻ sinh viên điện tử | Có |
| 19 | Hiển thị dữ liệu JSON | Có |
| 20 | Điều hướng bốn màn hình | Có |
| 21 | Giới thiệu sinh viên | Có |
| 22 | Thông báo thành công và thất bại | Có |
| 23 | Thay đổi bố cục theo màn hình | Có |
| 24 | Chống thao tác lưu hoặc xóa liên tục | Có |

## 12. Đối chiếu yêu cầu của giáo viên

| STT | Yêu cầu bài tập | Đáp ứng trong mã nguồn |
| --- | --- | --- |
| 1 | Form nhập mã sinh viên, họ tên, lớp, email và sở thích | Đầy đủ |
| 2 | Kiểm tra dữ liệu bắt buộc trước khi lưu | Đầy đủ |
| 3 | Lưu thông tin bằng AsyncStorage | Đầy đủ |
| 4 | Tự động đọc và hiển thị dữ liệu khi mở lại | Đầy đủ |
| 5 | Cho phép cập nhật và xóa hồ sơ | Đầy đủ |
| 6 | Hiển thị hộp thoại xác nhận trước khi xóa | Đầy đủ |

Mã nguồn được xây dựng để đáp ứng đầy đủ sáu yêu cầu chính của bài thực hành.

## 13. Kết quả đạt được

Ứng dụng ProfileApp – BLACK DIAMOND được xây dựng theo yêu cầu của bài thực hành.

Thông qua bài tập, sinh viên vận dụng được:

- Cách xây dựng form nhập liệu trong React Native.
- Cách kiểm tra dữ liệu người dùng nhập.
- Cách quản lý trạng thái bằng React Hooks.
- Cách lưu trữ dữ liệu bằng AsyncStorage.
- Cách đọc, cập nhật và xóa dữ liệu.
- Cách sử dụng Modal để xác nhận thao tác.
- Cách chia mã nguồn thành các Component riêng biệt.
- Cách xây dựng giao diện thích ứng với kích thước màn hình.
- Cách điều hướng giữa các màn hình.

Ứng dụng có giao diện hiện đại, đồng bộ màu sắc đen và vàng kim, dễ sử dụng và có đầy đủ các chức năng theo yêu cầu.

## 14. Nguồn tham khảo

- React Native: https://reactnative.dev/
- Expo Snack: https://snack.expo.dev/
- AsyncStorage: https://react-native-async-storage.github.io/async-storage/

## 15. Lưu ý

- AsyncStorage lưu dữ liệu cục bộ trên thiết bị hoặc môi trường trình duyệt.
- Dữ liệu không được đồng bộ lên máy chủ.
- AsyncStorage không phải bộ nhớ mã hóa.
- Không sử dụng ứng dụng để lưu mật khẩu hoặc thông tin nhạy cảm.
- Thẻ sinh viên và mã vạch chỉ phục vụ mục đích minh họa bài thực hành.

---

## SINH VIÊN THỰC HIỆN

- Họ và tên: Đỗ Trung Ngọc Bảo
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài tập 04 – ProfileApp

**BLACK DIAMOND – PREMIUM STUDENT PROFILE**
