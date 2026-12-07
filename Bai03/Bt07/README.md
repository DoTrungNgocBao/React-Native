
# BÀI TẬP 07 – GPSApp

# 🌊 OCEAN JOURNEY – NHẬT KÝ HÀNH TRÌNH GPS

---

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API (Application Programming Interface)
- Bài tập: 07
- Tên bài nộp: GPSApp
- Tên giao diện: OCEAN JOURNEY
- Nền tảng phát triển: React Native – Expo Snack
- Expo SDK: 58.0.0

---

## 2. Giới thiệu ứng dụng

OCEAN JOURNEY là ứng dụng nhật ký hành trình GPS
được xây dựng bằng React Native kết hợp với các
API của Expo.

Ứng dụng cho phép người dùng xác định vị trí hiện
tại, theo dõi sự thay đổi tọa độ trong quá trình
di chuyển, tính tổng quãng đường và lưu trữ lịch
sử hành trình trên thiết bị.

Giao diện được thiết kế theo phong cách đại dương,
sử dụng màu xanh biển đậm kết hợp với màu cyan,
hệ thống radar định vị và các bảng thống kê trực quan.

Ứng dụng được chia thành nhiều component riêng biệt,
giúp mã nguồn dễ quản lý, bảo trì và phát triển.

---

## 3. Link ứng dụng Expo Snack

- Tên ứng dụng: GPSApp
- Chủ đề: OCEAN JOURNEY
- Expo SDK: 58.0.0

### Link chạy ứng dụng

[TRẢI NGHIỆM GPSApp – OCEAN JOURNEY](https://snack.expo.dev/@dotrungngocbao/gpsapp)

---

## 4. Mục tiêu bài thực hành

- Tìm hiểu API Geolocation trong React Native.
- Thực hiện yêu cầu quyền truy cập vị trí thiết bị.
- Hiển thị các thông số GPS hiện tại.
- Theo dõi sự thay đổi vị trí trong quá trình di chuyển.
- Tính tổng quãng đường dựa trên tọa độ GPS.
- Sử dụng AsyncStorage để lưu trữ dữ liệu.
- Sử dụng AppState để quản lý trạng thái ứng dụng.
- Sử dụng Clipboard để sao chép thông tin.
- Sử dụng Alert để hiển thị thông báo.
- Xây dựng giao diện hiện đại và có tính tương tác.
- Tổ chức mã nguồn theo các component riêng biệt.

---

## 5. Các chức năng của ứng dụng

### 5.1. Quản lý quyền vị trí

- Yêu cầu quyền truy cập vị trí thiết bị.
- Kiểm tra trạng thái quyền truy cập.
- Hiển thị thông báo khi người dùng từ chối quyền.
- Hướng dẫn người dùng cấp quyền lại.
- Kiểm tra dịch vụ định vị của thiết bị.

### 5.2. Hiển thị thông tin GPS

- Hiển thị vĩ độ.
- Hiển thị kinh độ.
- Hiển thị độ chính xác GPS theo mét.
- Hiển thị thời gian ghi nhận vị trí.
- Cho phép cập nhật vị trí hiện tại.
- Hiển thị trạng thái kết nối GPS.

### 5.3. Quản lý hành trình

- Bắt đầu hành trình mới.
- Theo dõi tọa độ khi ứng dụng hoạt động.
- Đếm thời gian hành trình.
- Ghi nhận số lượng điểm GPS.
- Tính tổng quãng đường di chuyển.
- Vẽ sơ đồ hành trình trên radar.
- Kết thúc và lưu hành trình.

### 5.4. Quản lý lịch sử

- Lưu lịch sử bằng AsyncStorage.
- Hiển thị danh sách hành trình.
- Hiển thị tổng số hành trình đã lưu.
- Hiển thị tổng quãng đường.
- Xem thông tin chi tiết từng hành trình.
- Kiểm tra dữ liệu sau khi mở lại ứng dụng.
- Xóa hành trình đã lưu.

### 5.5. Sao chép và thông báo

- Sao chép thông tin hành trình bằng Clipboard.
- Thông báo lưu hành trình thành công.
- Thông báo khi xảy ra lỗi GPS.
- Thông báo khi người dùng từ chối quyền.
- Xác nhận trước khi xóa hành trình.

---

## 6. Công nghệ và API sử dụng

| STT | Công nghệ / API | Chức năng |
|---|---|---|
| 1 | React Native | Xây dựng giao diện ứng dụng |
| 2 | Expo SDK 58 | Môi trường phát triển |
| 3 | expo-location | Lấy và theo dõi vị trí GPS |
| 4 | expo-task-manager | Thư viện phụ thuộc của expo-location |
| 5 | AsyncStorage | Lưu lịch sử trên thiết bị |
| 6 | AppState | Theo dõi trạng thái ứng dụng |
| 7 | expo-clipboard | Sao chép thông tin hành trình |
| 8 | Alert | Hiển thị thông báo |
| 9 | View | Vẽ radar và đường hành trình |
| 10 | StyleSheet | Thiết kế giao diện |
| 11 | useState | Quản lý trạng thái |
| 12 | useEffect | Xử lý vòng đời ứng dụng |
| 13 | useRef | Quản lý dữ liệu phiên hành trình |
| 14 | Haversine | Tính khoảng cách giữa hai tọa độ |

---

## 7. Các thư viện sử dụng

Nội dung khai báo trong file package.json:

```json
{
  "dependencies": {
    "expo-location": "~58.0.24",
    "expo-clipboard": "~58.0.4",
    "@react-native-async-storage/async-storage": "2.2.0",
    "expo-task-manager": "~58.0.15"
  }
}
```

Ứng dụng sử dụng các component có sẵn của
React Native để xây dựng radar, không phụ thuộc
vào thư viện react-native-svg.

---

## 8. Cấu trúc thư mục mã nguồn

```text
React-Native/
└── Bai03/
    └── Bt07/
        ├── App.js
        ├── package.json
        ├── assets/
        ├── components/
        │   ├── Header.js
        │   ├── GPSStatus.js
        │   ├── LocationCard.js
        │   ├── JourneyMap.js
        │   ├── JourneyStats.js
        │   ├── JourneyControls.js
        │   ├── HistoryCard.js
        │   ├── JourneyDetail.js
        │   └── BottomMenu.js
        ├── utils/
        │   ├── distance.js
        │   ├── storage.js
        │   └── theme.js
        ├── images/
        │   ├── 01_CauTrucThuMuc.png
        │   ├── 02_ThuVienSuDung.png
        │   ├── 03_GiaoDienBanDau.png
        │   ├── 04_YeuCauQuyenGPS.png
        │   ├── 05_TuChoiQuyenGPS.png
        │   ├── 06_CapQuyenThanhCong.png
        │   ├── 07_ToaDoHienTai.png
        │   ├── 08_DoChinhXacThoiGian.png
        │   ├── 09_CapNhatViTri.png
        │   ├── 10_BatDauHanhTrinh.png
        │   ├── 11_BoDemThoiGian.png
        │   ├── 12_ThayDoiViTri.png
        │   ├── 13_QuangDuongHanhTrinh.png
        │   ├── 14_TrangThaiAppState.png
        │   ├── 15_LuuThanhCong.png
        │   ├── 16_LichSuHanhTrinh.png
        │   ├── 17_ChiTietHanhTrinh.png
        │   ├── 18_SaoChepThanhCong.png
        │   ├── 19_KiemTraAsyncStorage.png
        │   └── 20_XacNhanXoa.png
        └── README.md
```

---

## 9. Mô tả các component

| Component | Chức năng |
|---|---|
| Header.js | Hiển thị tên và thương hiệu OCEAN JOURNEY |
| GPSStatus.js | Hiển thị quyền vị trí, GPS và AppState |
| LocationCard.js | Hiển thị vĩ độ, kinh độ, độ chính xác và thời gian |
| JourneyMap.js | Hiển thị radar và sơ đồ đường hành trình |
| JourneyStats.js | Hiển thị quãng đường, thời gian và số điểm GPS |
| JourneyControls.js | Điều khiển cấp quyền, cập nhật, bắt đầu và kết thúc |
| HistoryCard.js | Hiển thị thông tin hành trình đã lưu |
| JourneyDetail.js | Hiển thị chi tiết, sao chép và xóa hành trình |
| BottomMenu.js | Chuyển đổi màn hình hành trình và lịch sử |

### Các file tiện ích

| File | Chức năng |
|---|---|
| distance.js | Tính khoảng cách và định dạng dữ liệu |
| storage.js | Đọc và lưu lịch sử hành trình |
| theme.js | Quản lý màu sắc và giao diện chung |
| App.js | Quản lý trạng thái và điều khiển toàn bộ ứng dụng |
| package.json | Khai báo các thư viện sử dụng |

---

## 10. Các đoạn mã nguồn quan trọng

### 10.1. Khai báo API vị trí

```javascript
import * as Location from 'expo-location';
```

Thư viện expo-location được sử dụng để truy cập
vị trí và theo dõi tọa độ GPS của thiết bị.

### 10.2. Yêu cầu quyền truy cập vị trí

```javascript
const result =
  await Location.requestForegroundPermissionsAsync();

setPermission(result.status);
```

Khi người dùng bấm nút cấp quyền, ứng dụng yêu
cầu quyền truy cập vị trí trong quá trình sử dụng.

### 10.3. Xử lý khi người dùng từ chối quyền

```javascript
if (result.status !== 'granted') {
  setMessage(
    'Người dùng đã từ chối quyền vị trí.'
  );

  notify(
    'Quyền vị trí bị từ chối',
    result.canAskAgain
      ? 'Hãy cấp quyền để sử dụng chức năng GPS.'
      : 'Hãy mở Cài đặt thiết bị và cho phép Expo Go truy cập vị trí.'
  );

  return;
}
```

Ứng dụng hiển thị thông báo và không thực hiện
các chức năng định vị khi chưa được cấp quyền.

### 10.4. Lấy tọa độ hiện tại

```javascript
const current =
  await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

setLocation(current);
```

Thông tin vị trí bao gồm:

- Latitude: Vĩ độ.
- Longitude: Kinh độ.
- Accuracy: Độ chính xác.
- Timestamp: Thời gian ghi nhận.

### 10.5. Hiển thị vĩ độ

```jsx
<Text style={styles.coordinate}>
  {coords
    ? coords.latitude.toFixed(6)
    : '--'}
</Text>
```

### 10.6. Hiển thị kinh độ

```jsx
<Text style={styles.coordinate}>
  {coords
    ? coords.longitude.toFixed(6)
    : '--'}
</Text>
```

### 10.7. Hiển thị độ chính xác GPS

```jsx
<Text style={ui.value}>
  {coords?.accuracy != null
    ? `± ${coords.accuracy.toFixed(1)} m`
    : '--'}
</Text>
```

### 10.8. Hiển thị thời gian ghi nhận

```jsx
<Text style={ui.text}>
  {formatDate(location?.timestamp)}
</Text>
```

Các thông số được hiển thị trong component
LocationCard.js.

### 10.9. Bắt đầu hành trình

```javascript
sessionRef.current = {
  startTime: Date.now(),
  points: [],
  distance: 0,
  anchor: null,
  recording: true,
};

setPoints([]);
setDistance(0);
setSeconds(0);

setTracking(true);
```

Khi bắt đầu hành trình, ứng dụng khởi tạo
một phiên ghi nhận GPS mới và đặt lại các
thông số ban đầu.

### 10.10. Theo dõi sự thay đổi vị trí

```javascript
await Location.watchPositionAsync(
  {
    accuracy: Location.Accuracy.High,
    timeInterval: 1000,
    distanceInterval: 3,
  },
  newLocation => {
    setLocation(newLocation);
  }
);
```

Đoạn mã minh họa việc đăng ký theo dõi vị trí
GPS khi hành trình đang hoạt động.

Ứng dụng cập nhật tọa độ khi nhận được dữ liệu
vị trí mới từ thiết bị.

### 10.11. Tính khoảng cách bằng Haversine

File utils/distance.js:

```javascript
const toRad = value =>
  value * Math.PI / 180;

export function getDistance(a, b) {
  const R = 6371000;

  const dLat = toRad(
    b.latitude - a.latitude
  );

  const dLon = toRad(
    b.longitude - a.longitude
  );

  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) *
    Math.cos(lat2) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(
    Math.sqrt(
      Math.min(1, Math.max(0, h))
    )
  );
}
```

Công thức Haversine được sử dụng để tính khoảng
cách giữa hai tọa độ trên bề mặt Trái Đất.

Kết quả khoảng cách được tính bằng mét.

### 10.12. Tính tổng quãng đường

```javascript
if (session.anchor) {
  const delta = getDistance(
    session.anchor,
    point
  );

  if (delta < 3) return;

  session.distance += delta;
}

session.anchor = point;
session.points.push(point);

setPoints([...session.points]);
setDistance(session.distance);
```

Ứng dụng cộng khoảng cách giữa các điểm GPS
hợp lệ để tính tổng quãng đường hành trình.

Các thay đổi khoảng cách quá nhỏ được bỏ qua
nhằm hạn chế ảnh hưởng của nhiễu GPS.

### 10.13. Định dạng quãng đường

```javascript
export function formatDistance(meters = 0) {
  return (meters / 1000).toFixed(3) + ' km';
}
```

Quãng đường được chuyển từ mét sang kilomet
để hiển thị trên giao diện.

### 10.14. Bộ đếm thời gian hành trình

```javascript
const timer = setInterval(
  updateTime,
  1000
);

return () => clearInterval(timer);
```

Bộ đếm được cập nhật mỗi giây trong quá trình
ghi nhận hành trình.

### 10.15. Theo dõi trạng thái AppState

```javascript
const subscription = AppState.addEventListener(
  'change',
  nextState => {
    appStateRef.current = nextState;
    setAppState(nextState);
  }
);
```

AppState giúp ứng dụng nhận biết trạng thái
hoạt động, không hoạt động và chạy nền.

Ứng dụng chỉ ghi nhận GPS trong trạng thái active.

### 10.16. Kết thúc và lưu hành trình

```javascript
const journey = {
  id: String(session.startTime),

  name:
    'Hành trình ' +
    new Date(session.startTime)
      .toLocaleString('vi-VN'),

  startTime: session.startTime,
  endTime,

  duration: Math.floor(
    (endTime - session.startTime) / 1000
  ),

  distance: session.distance,
  points: [...session.points],
};

const updated = [journey, ...history];

await saveHistory(updated);

setHistory(updated);
setTracking(false);
```

Sau khi kết thúc, thông tin hành trình được
lưu vào bộ nhớ thiết bị.

### 10.17. Lưu dữ liệu bằng AsyncStorage

File utils/storage.js:

```javascript
import AsyncStorage from
  '@react-native-async-storage/async-storage';

const KEY = '@ocean_journey_history_v1';

export async function saveHistory(history) {
  await AsyncStorage.setItem(
    KEY,
    JSON.stringify(history)
  );
}
```

Dữ liệu hành trình được chuyển thành JSON
trước khi lưu trữ.

### 10.18. Đọc lịch sử hành trình

```javascript
export async function loadHistory() {
  const data = await AsyncStorage.getItem(KEY);

  if (!data) return [];

  const result = JSON.parse(data);

  return Array.isArray(result)
    ? result
    : [];
}
```

Khi mở lại ứng dụng, dữ liệu đã lưu được
đọc từ AsyncStorage và hiển thị trong lịch sử.

### 10.19. Sao chép thông tin bằng Clipboard

```javascript
import * as Clipboard from 'expo-clipboard';

await Clipboard.setStringAsync(text);

Alert.alert(
  'Sao chép thành công',
  'Thông tin hành trình đã được sao chép.'
);
```

Người dùng có thể sao chép thông tin hành trình
để chia sẻ hoặc lưu lại dưới dạng văn bản.

### 10.20. Vẽ đường hành trình trên radar

```jsx
<View
  style={{
    position: 'absolute',
    left: segment.left,
    top: segment.top,
    width: segment.length,
    height: 3,
    borderRadius: 3,
    backgroundColor: C.cyan,
    transform: [
      {
        rotate: `${segment.angle}deg`,
      },
    ],
  }}
/>
```

Component JourneyMap sử dụng các View để
vẽ đường nối giữa những tọa độ đã ghi nhận.

Radar thể hiện:

- Điểm bắt đầu.
- Điểm cuối.
- Các đoạn đường đã di chuyển.
- Số điểm GPS thu được.
- Trạng thái ghi nhận hành trình.

### 10.21. Giới hạn thời gian cập nhật GPS

```javascript
const current = await Promise.race([
  Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  }),

  new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error('GPS_TIMEOUT'));
    }, 15000);
  }),
]);
```

Ứng dụng giới hạn thời gian chờ cập nhật
vị trí là 15 giây để hạn chế tình trạng
tải GPS liên tục trên trình duyệt Web.

### 10.22. Xác nhận xóa hành trình

```javascript
Alert.alert(
  'Xác nhận xóa',
  'Bạn có muốn xóa hành trình này không?',
  [
    {
      text: 'Hủy',
      style: 'cancel',
    },
    {
      text: 'Xóa',
      style: 'destructive',
      onPress: performDelete,
    },
  ]
);
```

Ứng dụng yêu cầu xác nhận trước khi thực hiện
xóa dữ liệu hành trình đã lưu.

---

## 11. Quy trình hoạt động của ứng dụng

```text
Khởi động ứng dụng
        |
        v
Đọc dữ liệu từ AsyncStorage
        |
        v
Kiểm tra quyền vị trí
        |
        v
Yêu cầu cấp quyền GPS
        |
        v
Đã cấp quyền?
   |           |
 Không        Có
   |           |
   v           v
Thông báo    Lấy tọa độ
từ chối      hiện tại
               |
               v
       Bắt đầu hành trình
               |
               v
       Theo dõi tọa độ GPS
               |
               v
       Tính tổng quãng đường
               |
               v
       Kết thúc hành trình
               |
               v
       Lưu vào AsyncStorage
               |
               v
       Hiển thị lịch sử
               |
               v
       Xem chi tiết / Sao chép
```

---

## 12. Hướng dẫn chạy ứng dụng

### 12.1. Chạy trên Expo Snack

1. Truy cập địa chỉ:

   https://snack.expo.dev/@dotrungngocbao/gpsapp

2. Mở ứng dụng GPSApp.

3. Kiểm tra Expo SDK 58.0.0.

4. Kiểm tra các thư viện trong package.json.

5. Chọn Web để chạy ứng dụng.

6. Cấp quyền truy cập vị trí.

7. Kiểm tra tọa độ hiện tại.

8. Bắt đầu và kết thúc hành trình.

9. Kiểm tra lịch sử đã lưu.

### 12.2. Chạy trên điện thoại

1. Cài đặt ứng dụng Expo Go.

2. Mở GPSApp trên Expo Snack.

3. Chọn My Device.

4. Quét mã QR bằng điện thoại.

5. Mở ứng dụng bằng Expo Go.

6. Cấp quyền truy cập vị trí.

7. Kiểm tra chức năng GPS thực tế.

8. Kết thúc và lưu hành trình.

### 12.3. Chạy mã nguồn trên máy tính

Nếu sử dụng dự án Expo đã tải về và có đầy đủ
cấu hình chạy cục bộ, mở Terminal tại thư mục
Bt07 và thực hiện:

```bash
npm install
```

Cài đặt các thư viện tương thích với Expo:

```bash
npx expo install expo-location expo-task-manager expo-clipboard @react-native-async-storage/async-storage
```

Khởi động ứng dụng:

```bash
npx expo start
```

Xóa bộ nhớ đệm khi cần:

```bash
npx expo start --clear
```

Nếu sử dụng PowerShell và gặp lỗi chính sách
thực thi npm.ps1, có thể sử dụng:

```powershell
npm.cmd install
npx.cmd expo start
```

Môi trường chạy chính của bài thực hành
là Expo Snack.

---

## 13. Hình ảnh minh chứng thực hành

### Ảnh 01 – Cấu trúc thư mục mã nguồn

Ứng dụng được tổ chức thành các component
và file tiện ích riêng biệt.

![Cấu trúc thư mục](images/01_CauTrucThuMuc.png)

---

### Ảnh 02 – Các thư viện sử dụng

Khai báo các thư viện phục vụ định vị,
lưu trữ và sao chép thông tin.

![Các thư viện](images/02_ThuVienSuDung.png)

---

### Ảnh 03 – Giao diện ban đầu

Giao diện OCEAN JOURNEY khi chưa bắt đầu
ghi nhận hành trình.

![Giao diện ban đầu](images/03_GiaoDienBanDau.png)

---

### Ảnh 04 – Yêu cầu quyền truy cập GPS

Ứng dụng yêu cầu người dùng cấp quyền
truy cập vị trí thiết bị.

![Yêu cầu quyền GPS](images/04_YeuCauQuyenGPS.png)

---

### Ảnh 05 – Xử lý từ chối quyền GPS

Minh chứng xử lý trường hợp người dùng
không cho phép truy cập vị trí.

![Từ chối quyền GPS](images/05_TuChoiQuyenGPS.png)

---

### Ảnh 06 – Cấp quyền thành công

Kiểm tra trạng thái ứng dụng sau khi
người dùng cấp quyền vị trí.

![Cấp quyền thành công](images/06_CapQuyenThanhCong.png)

---

### Ảnh 07 – Hiển thị tọa độ hiện tại

Component LocationCard hiển thị thông tin
vĩ độ và kinh độ của thiết bị.

![Tọa độ hiện tại](images/07_ToaDoHienTai.png)

---

### Ảnh 08 – Độ chính xác và thời gian ghi nhận

Hiển thị độ chính xác GPS theo mét
và thời gian ghi nhận vị trí.

![Độ chính xác và thời gian](images/08_DoChinhXacThoiGian.png)

---

### Ảnh 09 – Cập nhật vị trí

Kiểm tra chức năng cập nhật tọa độ GPS.

![Cập nhật vị trí](images/09_CapNhatViTri.png)

---

### Ảnh 10 – Bắt đầu hành trình

Component JourneyControls thay đổi giao diện
khi bắt đầu ghi nhận hành trình.

![Bắt đầu hành trình](images/10_BatDauHanhTrinh.png)

---

### Ảnh 11 – Bộ đếm thời gian

Component JourneyStats hiển thị thời gian
và các thông số của hành trình đang hoạt động.

![Bộ đếm thời gian](images/11_BoDemThoiGian.png)

---

### Ảnh 12 – Theo dõi thay đổi vị trí

Minh chứng kiểm tra quá trình cập nhật
tọa độ GPS khi hành trình hoạt động.

![Thay đổi vị trí GPS](images/12_ThayDoiViTri.png)

---

### Ảnh 13 – Quãng đường và sơ đồ hành trình

Component JourneyMap và JourneyStats
hiển thị dữ liệu hành trình đã ghi nhận.

![Quãng đường hành trình](images/13_QuangDuongHanhTrinh.png)

---

### Ảnh 14 – Theo dõi trạng thái AppState

Component GPSStatus hiển thị trạng thái
hoạt động của ứng dụng.

![Trạng thái AppState](images/14_TrangThaiAppState.png)

---

### Ảnh 15 – Lưu hành trình thành công

Kiểm tra thông báo sau khi kết thúc
và lưu hành trình vào thiết bị.

![Lưu thành công](images/15_LuuThanhCong.png)

---

### Ảnh 16 – Danh sách lịch sử hành trình

Component HistoryCard hiển thị các
hành trình đã được lưu trữ.

![Lịch sử hành trình](images/16_LichSuHanhTrinh.png)

---

### Ảnh 17 – Chi tiết hành trình

Component JourneyDetail hiển thị thời gian,
quãng đường, số điểm GPS và radar hành trình.

![Chi tiết hành trình](images/17_ChiTietHanhTrinh.png)

---

### Ảnh 18 – Sao chép thông tin hành trình

Kiểm tra chức năng sao chép thông tin
bằng expo-clipboard.

![Sao chép thành công](images/18_SaoChepThanhCong.png)

---

### Ảnh 19 – Kiểm tra AsyncStorage

Kiểm tra lịch sử hành trình sau khi
đóng hoặc tải lại ứng dụng.

![Kiểm tra AsyncStorage](images/19_KiemTraAsyncStorage.png)

---

### Ảnh 20 – Xác nhận xóa hành trình

Ứng dụng hiển thị hộp thoại xác nhận
trước khi xóa hành trình đã lưu.

![Xác nhận xóa](images/20_XacNhanXoa.png)

---

## 14. Sự thay đổi giao diện của các component

| Component | Trạng thái ban đầu | Trạng thái thay đổi | Ảnh minh chứng |
|---|---|---|---|
| Header | Hiển thị thương hiệu | Duy trì trên các màn hình | 03, 16 |
| GPSStatus | Chưa cấp quyền | Đã cấp quyền hoặc đang ghi GPS | 03, 05, 06, 14 |
| LocationCard | Chưa có tọa độ | Hiển thị tọa độ và độ chính xác | 07, 08, 09, 12 |
| JourneyMap | Radar chưa có dữ liệu | Hiển thị các điểm và đường đi | 03, 13, 17 |
| JourneyStats | Thời gian và quãng đường bằng 0 | Cập nhật thông số hành trình | 11, 13 |
| JourneyControls | Nút cấp quyền và bắt đầu | Nút kết thúc hành trình | 04, 09, 10 |
| HistoryCard | Chưa có hành trình | Hiển thị hành trình đã lưu | 16, 19 |
| JourneyDetail | Chưa chọn hành trình | Hiển thị chi tiết, sao chép và xóa | 17, 18, 20 |
| BottomMenu | Màn hình hành trình | Chuyển sang màn hình lịch sử | 03, 16 |

---

## 15. Bảng kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi | Minh chứng |
|---|---|---|---|
| 1 | Khởi động ứng dụng | Hiển thị OCEAN JOURNEY | Ảnh 03 |
| 2 | Yêu cầu quyền vị trí | Hiển thị yêu cầu cấp quyền | Ảnh 04 |
| 3 | Từ chối quyền | Hiển thị thông báo phù hợp | Ảnh 05 |
| 4 | Cấp quyền GPS | Ứng dụng nhận quyền vị trí | Ảnh 06 |
| 5 | Hiển thị tọa độ | Hiển thị vĩ độ và kinh độ | Ảnh 07 |
| 6 | Hiển thị độ chính xác | Hiển thị sai số theo mét | Ảnh 08 |
| 7 | Hiển thị thời gian | Hiển thị thời điểm ghi nhận | Ảnh 08 |
| 8 | Cập nhật vị trí | Cập nhật thông tin GPS | Ảnh 09 |
| 9 | Bắt đầu hành trình | Khởi tạo phiên hành trình | Ảnh 10 |
| 10 | Bộ đếm thời gian | Thời gian tăng liên tục | Ảnh 11 |
| 11 | Theo dõi vị trí | Tọa độ được cập nhật | Ảnh 12 |
| 12 | Tính quãng đường | Tổng khoảng cách được cập nhật | Ảnh 13 |
| 13 | AppState | Hiển thị trạng thái ứng dụng | Ảnh 14 |
| 14 | Kết thúc hành trình | Dừng và lưu dữ liệu | Ảnh 15 |
| 15 | Lịch sử hành trình | Hiển thị hành trình đã lưu | Ảnh 16 |
| 16 | Xem chi tiết | Hiển thị thông tin hành trình | Ảnh 17 |
| 17 | Clipboard | Sao chép được thông tin | Ảnh 18 |
| 18 | AsyncStorage | Dữ liệu còn sau khi mở lại | Ảnh 19 |
| 19 | Xóa hành trình | Hiển thị xác nhận xóa | Ảnh 20 |

Kết quả kiểm thử được trình bày thông qua
các hình ảnh minh chứng trong thư mục images.

---

## 16. Đối chiếu yêu cầu giáo viên

| STT | Yêu cầu bài thực hành | Nội dung triển khai |
|---|---|---|
| 1 | Yêu cầu quyền truy cập vị trí | requestForegroundPermissionsAsync |
| 2 | Hiển thị tọa độ hiện tại | LocationCard |
| 3 | Hiển thị độ chính xác | coords.accuracy |
| 4 | Hiển thị thời gian ghi nhận | location.timestamp |
| 5 | Bắt đầu hành trình | startJourney |
| 6 | Kết thúc hành trình | stopJourney |
| 7 | Theo dõi thay đổi vị trí | watchPositionAsync |
| 8 | Tính tổng quãng đường | Công thức Haversine |
| 9 | Lưu lịch sử trên thiết bị | AsyncStorage |
| 10 | Sao chép thông tin hành trình | expo-clipboard |
| 11 | Xử lý từ chối quyền vị trí | Alert và notify |
| 12 | Geolocation | expo-location |
| 13 | AsyncStorage | storage.js |
| 14 | AppState | AppState.addEventListener |
| 15 | Clipboard | Clipboard.setStringAsync |
| 16 | Alert | Thông báo và xác nhận |
| 17 | Tổ chức các component | 9 component riêng biệt |
| 18 | Link ứng dụng Expo | GPSApp |
| 19 | Mã nguồn và hình ảnh | App.js, components, utils, images |
| 20 | Tập tin README.md | Có mô tả và hướng dẫn thực hiện |

---

## 17. Các lỗi gặp phải và cách khắc phục

### 17.1. Lỗi thiếu expo-task-manager

Trong quá trình phát triển, expo-location
yêu cầu thư viện phụ thuộc expo-task-manager.

Cách khắc phục:

- Bổ sung expo-task-manager vào package.json.
- Lưu lại cấu hình thư viện.
- Chạy lại ứng dụng.

### 17.2. Lỗi react-native-svg

Thư viện react-native-svg gặp lỗi build
trên môi trường Expo Snack SDK 58.

Thông báo lỗi liên quan đến React Native Codegen:

```text
Unknown prop type for "minX": "undefined"
```

Cách khắc phục:

- Loại bỏ react-native-svg khỏi package.json.
- Viết lại component JourneyMap.js.
- Sử dụng View và StyleSheet để vẽ radar.
- Giữ lại chức năng hiển thị đường hành trình.

### 17.3. Lỗi cập nhật GPS quá lâu

Khi chạy trên Web, quá trình cập nhật
vị trí có thể mất nhiều thời gian.

Cách khắc phục:

- Sử dụng Promise.race.
- Giới hạn thời gian chờ cập nhật GPS.
- Sử dụng Location.Accuracy.Balanced.
- Giải phóng trạng thái tải bằng finally.
- Hiển thị thông báo khi không lấy được vị trí.

---

## 18. Ưu điểm của ứng dụng

- Giao diện hiện đại và có chủ đề riêng.
- Mã nguồn được chia thành nhiều component.
- Hiển thị trực quan các thông số GPS.
- Có hệ thống radar minh họa hành trình.
- Tự động tính quãng đường.
- Có bộ đếm thời gian.
- Lưu trữ lịch sử trên thiết bị.
- Không yêu cầu API Key bản đồ.
- Có xử lý lỗi và thông báo.
- Có chức năng sao chép thông tin hành trình.
- Có khả năng mở rộng và bảo trì.

---

## 19. Giới hạn của ứng dụng

- Độ chính xác phụ thuộc vào tín hiệu GPS.
- Web có thể lấy vị trí kém chính xác hơn điện thoại.
- Ứng dụng chỉ theo dõi vị trí khi đang hoạt động.
- Không thực hiện định vị liên tục trong nền.
- Radar là sơ đồ tọa độ tương đối, không phải bản đồ đường phố.
- Thời gian hành trình bao gồm thời gian tạm ngừng.
- Lịch sử được lưu cục bộ trên thiết bị.
- Dữ liệu không tự đồng bộ giữa các thiết bị.
- Nội dung sao chép không chứa tọa độ GPS chi tiết.

---

## 20. Hướng phát triển trong tương lai

- Tích hợp bản đồ đường phố.
- Bổ sung chức năng đặt tên hành trình.
- Tìm kiếm và phân loại lịch sử.
- Thống kê hành trình theo ngày và tháng.
- Xuất báo cáo hành trình.
- Bổ sung giao diện sáng và tối.
- Tối ưu khả năng xử lý dữ liệu GPS.
- Cải thiện giao diện trên nhiều kích thước màn hình.

---

## 21. Kiến thức đạt được

Qua bài thực hành, em đã tìm hiểu được:

- Cách sử dụng API expo-location.
- Cách yêu cầu và xử lý quyền truy cập vị trí.
- Cách theo dõi tọa độ GPS.
- Cách tính khoảng cách bằng công thức Haversine.
- Cách sử dụng AsyncStorage.
- Cách sử dụng AppState.
- Cách sao chép thông tin bằng Clipboard.
- Cách hiển thị thông báo bằng Alert.
- Cách sử dụng useState, useEffect và useRef.
- Cách tổ chức ứng dụng thành các component.
- Cách xử lý lỗi thư viện trên Expo Snack.
- Cách kiểm thử và đưa mã nguồn lên GitHub.

---

## 22. Kết luận

Qua bài tập xây dựng ứng dụng nhật ký hành trình
GPS, em đã vận dụng các API của React Native
và Expo để xây dựng ứng dụng OCEAN JOURNEY.

Ứng dụng triển khai các chức năng yêu cầu quyền
truy cập vị trí, hiển thị tọa độ, theo dõi hành trình,
tính tổng quãng đường, lưu lịch sử và sao chép
thông tin hành trình.

Trong quá trình thực hiện, em đã tìm hiểu cách
xử lý các lỗi thư viện, lỗi cập nhật vị trí và
cách tổ chức mã nguồn thành các component
riêng biệt.

Bài thực hành giúp em nâng cao kiến thức về
lập trình React Native, sử dụng API thiết bị,
quản lý trạng thái và lưu trữ dữ liệu cục bộ.

---

# 🌊 OCEAN JOURNEY

**EXPLORE • TRACK • REMEMBER**

**GPSApp – GPS TRACKING SYSTEM**

**React Native | Expo SDK 58**

**Sinh viên: Đỗ Trung Ngọc Bảo**

**Bài 3 – Bài tập 07**

---
