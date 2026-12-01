
# BÀI TẬP 05 – DEVICESTATEAPP

## SYSTEM MONITOR PRO – DEVICE STATE APPLICATION

Ứng dụng giám sát trạng thái thiết bị bằng React Native, được thiết kế theo phong cách trung tâm giám sát hệ thống với nền tối, màu xanh cyan và hiệu ứng tín hiệu mạng.

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API (Application Programming Interface)
- Bài tập 05: Ứng dụng giám sát trạng thái thiết bị
- Tên ứng dụng: DeviceStateApp
- Chủ đề: SYSTEM MONITOR PRO

## 2. Link ứng dụng Expo Snack

- Tên ứng dụng: DeviceStateApp
- Link ứng dụng: [DeviceStateApp – SYSTEM MONITOR PRO](https://snack.expo.dev/@dotrungngocbao/02e98d)
- Phiên bản Expo SDK: 56.0.0

## 3. Mục tiêu bài tập

Xây dựng ứng dụng giám sát trạng thái hoạt động của ứng dụng và trạng thái kết nối mạng bằng các API của React Native.

Ứng dụng có khả năng tự động cập nhật thông tin, ghi nhận thời gian chuyển trạng thái, hiển thị lịch sử năm sự kiện gần nhất và giải phóng các listener khi Component bị unmount.

## 4. Yêu cầu bài thực hành

- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Hiển thị trạng thái kết nối mạng và loại kết nối.
- Sử dụng màu xanh khi có kết nối mạng.
- Sử dụng màu đỏ khi mất kết nối.
- Ghi nhận thời điểm ứng dụng chuyển sang background.
- Ghi nhận thời điểm ứng dụng quay lại foreground.
- Hiển thị lịch sử năm sự kiện gần nhất.
- Cập nhật thông tin tự động.
- Hủy các listener khi Component bị unmount.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack SDK 56
- JavaScript
- AppState API
- NetInfo API
- Page Visibility API
- Network Information API
- Date API
- Animated API
- React Native SVG
- MaterialCommunityIcons
- React Hooks: useState, useEffect, useRef, useCallback
- useWindowDimensions
- StyleSheet
- ScrollView
- TouchableOpacity
- StatusBar

## 6. Cấu trúc thư mục

    React-Native-BanhMi/
    └── Bai03/
        └── Bt05/
            ├── App.js
            ├── package.json
            ├── Readme.md
            ├── components/
            │   ├── Theme.js
            │   ├── Header.js
            │   ├── ClockCard.js
            │   ├── QuickStatus.js
            │   ├── AppStatus.js
            │   ├── NetworkStatus.js
            │   ├── TimeCard.js
            │   ├── EventHistory.js
            │   ├── Footer.js
            │   └── About.js
            └── images/
                ├── 01_App.png
                ├── 02_Theme.png
                ├── 03_Header.png
                ├── 04_ClockCard.png
                ├── 05_QuickStatus.png
                ├── 06_AppStatus.png
                ├── 07_NetworkStatus.png
                ├── 08_TimeCard.png
                ├── 09_EventHistory.png
                ├── 10_Footer.png
                ├── 11_About.png
                ├── 12_Dependencies.png
                ├── 13_Cleanup.png
                ├── 14_GiaoDien.png
                ├── 15_DongHo.png
                ├── 16_QuickStatus.png
                ├── 17_Active.png
                ├── 18_Online.png
                ├── 19_Offline.png
                ├── 20_KetNoiLai.png
                ├── 21_Background.png
                ├── 22_Foreground.png
                ├── 23_LichSu5SuKien.png
                ├── 24_KiemTraMang.png
                ├── 25_ThongKe.png
                ├── 26_XoaLichSu.png
                ├── 27_Responsive.png
                └── 28_GioiThieu.png

## 7. Mô tả mã nguồn và các Component

### 7.1. App.js

Là Component chính của ứng dụng.

Chức năng:

- Quản lý trạng thái hoạt động của ứng dụng.
- Theo dõi trạng thái kết nối mạng.
- Ghi nhận thời gian Background và Foreground.
- Quản lý lịch sử năm sự kiện gần nhất.
- Đăng ký và hủy các listener.
- Kiểm tra kết nối mạng thủ công.
- Cập nhật trạng thái mạng định kỳ.
- Điều hướng giữa ba màn hình.
- Hiển thị thông báo kết quả.
- Kết hợp các Component thành ứng dụng hoàn chỉnh.

![App](images/01_App.png)

### 7.2. Theme.js

Quản lý màu sắc, định dạng và StyleSheet dùng chung.

Các màu chủ đạo:

- Màu nền chính: #070C15
- Màu nền thẻ: #111C2D
- Màu cyan: #22D3EE
- Màu xanh Online: #4ADE80
- Màu đỏ Offline: #F87171
- Màu vàng Background: #FBBF24
- Màu chữ chính: #F8FAFC
- Màu chữ phụ: #94A3B8

Giúp giao diện đồng bộ và dễ bảo trì.

![Theme](images/02_Theme.png)

### 7.3. Header.js

Component hiển thị phần đầu ứng dụng.

Bao gồm:

- Logo tín hiệu hệ thống.
- Tiêu đề SYSTEM MONITOR.
- Dòng chữ PRO – DEVICE STATE.
- Đèn tín hiệu LIVE MONITORING.
- Thông tin phiên bản ứng dụng.
- Hiệu ứng nhấp nháy bằng Animated API.

![Header](images/03_Header.png)

### 7.4. ClockCard.js

Component hiển thị đồng hồ hệ thống.

Chức năng:

- Hiển thị giờ, phút và giây.
- Hiển thị ngày, tháng và năm.
- Cập nhật thời gian mỗi giây.
- Hiển thị nền tảng đang sử dụng.
- Vẽ đồ họa tín hiệu minh họa bằng SVG.
- Hủy bộ đếm thời gian khi unmount.

![ClockCard](images/04_ClockCard.png)

### 7.5. QuickStatus.js

Component hiển thị hai thẻ trạng thái nhanh:

- APP STATE: Trạng thái hoạt động của ứng dụng.
- NETWORK: Trạng thái kết nối mạng.

Nội dung và màu sắc được cập nhật theo trạng thái hiện tại.

![QuickStatus](images/05_QuickStatus.png)

### 7.6. AppStatus.js

Component hiển thị trạng thái hoạt động của ứng dụng.

Các trạng thái:

- ACTIVE: Ứng dụng đang hoạt động.
- BACKGROUND: Ứng dụng đang ở chế độ nền.
- INACTIVE: Ứng dụng tạm thời không hoạt động.
- UNKNOWN: Chưa xác định trạng thái.

Sử dụng AppState trên thiết bị di động và Page Visibility API trên trình duyệt Web.

![AppStatus](images/06_AppStatus.png)

### 7.7. NetworkStatus.js

Component hiển thị chi tiết trạng thái kết nối mạng.

Chức năng:

- Hiển thị ONLINE khi có kết nối.
- Hiển thị OFFLINE khi mất kết nối.
- Hiển thị CHECKING khi chưa xác định.
- Tự động thay đổi màu xanh, đỏ hoặc vàng.
- Hiển thị loại kết nối mạng.
- Hiển thị thế hệ mạng di động nếu API hỗ trợ.
- Hiển thị khả năng truy cập Internet.
- Vòng tròn tín hiệu mạng bằng SVG.
- Hiệu ứng chuyển động bằng Animated.
- Nút kiểm tra kết nối thủ công.

![NetworkStatus](images/07_NetworkStatus.png)

### 7.8. TimeCard.js

Component hiển thị thời gian hoạt động của ứng dụng.

Bao gồm:

- FOREGROUND: Thời điểm gần nhất quay lại ứng dụng.
- BACKGROUND: Thời điểm gần nhất chuyển sang nền.

Thời gian được lấy từ Date API.

![TimeCard](images/08_TimeCard.png)

### 7.9. EventHistory.js

Component hiển thị lịch sử năm sự kiện gần nhất.

Mỗi sự kiện bao gồm:

- Tên sự kiện.
- Thời gian xảy ra.
- Biểu tượng.
- Màu sắc tương ứng với trạng thái.

Sự kiện mới nhất được đưa lên đầu danh sách.

Khi có hơn năm sự kiện, sự kiện cũ nhất sẽ bị loại bỏ.

Có thêm chức năng xóa lịch sử.

![EventHistory](images/09_EventHistory.png)

### 7.10. Footer.js

Component tạo thanh menu điều hướng dưới cùng.

Bao gồm ba màn hình:

- Giám sát.
- Lịch sử.
- Giới thiệu.

Mục đang được chọn hiển thị màu xanh cyan.

![Footer](images/10_Footer.png)

### 7.11. About.js

Component hiển thị thông tin giới thiệu sinh viên và ứng dụng.

Bao gồm:

- Họ và tên sinh viên.
- Lớp.
- Môn học.
- Bài học.
- Tên bài tập.
- Tên ứng dụng.
- Chủ đề.
- Công nghệ sử dụng.
- Phiên bản ứng dụng.

![About](images/11_About.png)

### 7.12. package.json

Khai báo các thư viện sử dụng trong ứng dụng.

```json
{
  "dependencies": {
    "react-native-svg": "15.15.4",
    "@expo/vector-icons": "^15.0.2",
    "react-native-paper": "4.9.2",
    "@react-native-community/netinfo": "12.0.1"
  }
}
```

Trong đó:

- NetInfo: Theo dõi trạng thái kết nối mạng.
- React Native SVG: Vẽ vòng tròn và đồ họa tín hiệu.
- Expo Vector Icons: Hiển thị các biểu tượng giao diện.
- React Native Paper: Thư viện được khai báo trong dự án.

![Dependencies](images/12_Dependencies.png)

### 7.13. Cleanup

Sử dụng hàm cleanup trong useEffect để hủy các listener và bộ đếm thời gian khi Component bị unmount.

Giúp giải phóng tài nguyên và hạn chế cập nhật trạng thái khi Component không còn hoạt động.

![Cleanup](images/13_Cleanup.png)

## 8. Các đoạn code quan trọng

### 8.1. Khai báo AppState và NetInfo

```javascript
import {
  AppState,
  Platform,
} from 'react-native';

import NetInfo from
  '@react-native-community/netinfo';
```

AppState dùng để theo dõi trạng thái hoạt động của ứng dụng trên thiết bị di động.

NetInfo dùng để theo dõi trạng thái kết nối mạng và loại kết nối.

### 8.2. Lấy thời gian hiện tại

```javascript
const getTime = () => {
  const now = new Date();

  return (
    now.toLocaleTimeString('vi-VN', {
      hour12: false,
    }) +
    ' - ' +
    now.toLocaleDateString('vi-VN')
  );
};
```

Sử dụng Date API để ghi nhận ngày giờ thực tế của các sự kiện.

### 8.3. Xác định trạng thái ban đầu

```javascript
const getInitialAppState = () => {
  if (
    Platform.OS === 'web' &&
    typeof document !== 'undefined'
  ) {
    return document.hidden
      ? 'background'
      : 'active';
  }

  return AppState.currentState || 'unknown';
};
```

Xác định trạng thái ban đầu tùy theo nền tảng Web hoặc thiết bị di động.

### 8.4. Quản lý trạng thái ứng dụng

```javascript
const [appState, setAppState] =
  useState(getInitialAppState);
```

Sử dụng useState để lưu trạng thái hoạt động hiện tại.

### 8.5. Khai báo dữ liệu mạng ban đầu

```javascript
const initialNetwork = {
  connected: null,
  reachable: null,
  type: 'unknown',
  generation: null,
};
```

```javascript
const [network, setNetwork] =
  useState(initialNetwork);
```

Các thuộc tính:

- connected: Trạng thái kết nối mạng.
- reachable: Khả năng truy cập Internet.
- type: Loại kết nối.
- generation: Thế hệ mạng di động.

### 8.6. Đăng ký AppState listener

```javascript
appSubscription =
  AppState.addEventListener(
    'change',
    (nextState) => {
      if (disposed) return;

      handleAppState(nextState);

      if (nextState === 'active') {
        updateNetwork();
      }
    }
  );
```

Tự động phát hiện thay đổi trạng thái ứng dụng trên Android và iOS.

### 8.7. Đăng ký NetInfo listener

```javascript
const unsubscribeNetwork =
  NetInfo.addEventListener((state) => {
    if (!disposed) {
      requestVersion.current += 1;

      handleNetwork(state);
    }
  });
```

Listener được sử dụng để cập nhật thông tin khi trạng thái mạng thay đổi.

### 8.8. Đọc thông tin kết nối mạng

```javascript
let connected =
  state.isConnected ?? null;

let type =
  state.type || 'unknown';

let generation =
  state.details?.cellularGeneration ||
  null;
```

Các thông tin được lấy từ NetInfo thay vì sử dụng dữ liệu giả lập trong mã nguồn.

### 8.9. Xử lý khi mất kết nối

```javascript
if (connected === false) {
  type = 'none';
  generation = null;
}
```

Khi mất kết nối, loại mạng được chuyển thành none.

### 8.10. Thay đổi màu sắc theo trạng thái mạng

```javascript
const color =
  connected === null
    ? colors.yellow
    : connected
    ? colors.green
    : colors.red;
```

- Màu xanh: Có kết nối mạng.
- Màu đỏ: Mất kết nối mạng.
- Màu vàng: Đang xác định kết nối.

### 8.11. Ghi nhận thời gian Background

```javascript
if (nextState === 'background') {
  setBackgroundTime(time);

  addEvent(
    'Ứng dụng chuyển sang background',
    colors.yellow,
    'arrow-bottom-left',
    time
  );
}
```

Khi ứng dụng chuyển xuống nền, thời gian được ghi nhận và thêm vào lịch sử sự kiện.

### 8.12. Ghi nhận thời gian Foreground

```javascript
else if (nextState === 'active') {
  setForegroundTime(time);

  addEvent(
    'Ứng dụng quay lại foreground',
    colors.green,
    'arrow-top-right',
    time
  );
}
```

Khi người dùng quay lại ứng dụng, thời gian và sự kiện được cập nhật.

### 8.13. Theo dõi chuyển tab trên Web

```javascript
const handleVisibility = () => {
  if (disposed) return;

  const nextState =
    document.hidden
      ? 'background'
      : 'active';

  handleAppState(nextState);

  if (nextState === 'active') {
    updateNetwork();
  }
};
```

```javascript
document.addEventListener(
  'visibilitychange',
  handleVisibility
);
```

Page Visibility API hỗ trợ nhận diện khi người dùng chuyển sang tab khác và quay lại tab ứng dụng.

### 8.14. Theo dõi trạng thái mạng trên Web

```javascript
window.addEventListener(
  'online',
  handleOnline
);

window.addEventListener(
  'offline',
  handleOffline
);
```

Ứng dụng theo dõi các sự kiện kết nối và mất kết nối trên trình duyệt.

### 8.15. Giới hạn năm sự kiện gần nhất

```javascript
setEvents((oldEvents) =>
  [newEvent, ...oldEvents].slice(0, 5)
);
```

Sự kiện mới nhất được đưa lên đầu danh sách.

Hàm slice(0, 5) đảm bảo lịch sử chỉ chứa tối đa năm sự kiện.

### 8.16. Đồng hồ hệ thống cập nhật tự động

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setNow(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

Đồng hồ được cập nhật mỗi giây.

Bộ đếm thời gian được hủy khi Component bị unmount.

### 8.17. Kiểm tra mạng định kỳ

```javascript
const networkTimer = setInterval(() => {
  if (
    !disposed &&
    !refreshLock.current &&
    previousAppState.current === 'active'
  ) {
    updateNetwork();
  }
}, 5000);
```

Ứng dụng đọc lại trạng thái kết nối mỗi năm giây khi đang hoạt động và không có thao tác kiểm tra thủ công.

### 8.18. Kiểm tra kết nối thủ công

```javascript
const state = forceRefresh
  ? await NetInfo.refresh()
  : await NetInfo.fetch();
```

Sử dụng NetInfo.refresh() và NetInfo.fetch() để đọc thông tin kết nối mạng.

### 8.19. Xóa lịch sử sự kiện

```javascript
const clearHistory = () => {
  setEvents([]);

  setNotice(
    'Đã xóa lịch sử sự kiện.'
  );
};
```

Khi nhấn nút XÓA LỊCH SỬ, danh sách sự kiện được làm trống.

### 8.20. Hủy listener khi Component bị unmount

```javascript
return () => {
  disposed = true;

  mounted.current = false;

  requestVersion.current += 1;

  appSubscription?.remove();

  unsubscribeNetwork();

  clearInterval(networkTimer);

  if (browserEventsRegistered) {
    document.removeEventListener(
      'visibilitychange',
      handleVisibility
    );

    window.removeEventListener(
      'online',
      handleOnline
    );

    window.removeEventListener(
      'offline',
      handleOffline
    );

    browserConnection
      ?.removeEventListener?.(
        'change',
        handleConnectionChange
      );
  }
};
```

Hàm cleanup thực hiện:

- Hủy AppState listener.
- Hủy NetInfo listener.
- Hủy bộ đếm kiểm tra mạng.
- Hủy listener visibilitychange.
- Hủy listener online.
- Hủy listener offline.
- Hủy listener thay đổi loại kết nối.

Giúp quản lý tài nguyên và hạn chế cập nhật trạng thái không cần thiết.

### 8.21. Điều hướng giữa các màn hình

```javascript
const [activeTab, setActiveTab] =
  useState('home');

const changeTab = (tab) => {
  setActiveTab(tab);

  setNotice('');
};
```

Ứng dụng điều hướng giữa ba màn hình Giám sát, Lịch sử và Giới thiệu.

### 8.22. Giao diện Responsive

```javascript
const { width } = useWindowDimensions();
```

Khi chiều rộng từ 850 dp trở lên, các thẻ giám sát chính được sắp xếp thành hai cột.

Khi chiều rộng nhỏ hơn 850 dp, các thẻ được sắp xếp theo chiều dọc.

## 9. Hình ảnh kết quả thực hiện

### 9.1. Giao diện chính

Giao diện SYSTEM MONITOR PRO sử dụng nền tối, màu xanh cyan, đồng hồ hệ thống và các thẻ trạng thái nhanh.

![GiaoDien](images/14_GiaoDien.png)

### 9.2. Đồng hồ hệ thống

Hiển thị thời gian thực, ngày tháng năm và đồ họa tín hiệu minh họa.

Thời gian được cập nhật mỗi giây.

![DongHo](images/15_DongHo.png)

### 9.3. Hai thẻ trạng thái nhanh

Hiển thị đồng thời trạng thái APP STATE và NETWORK.

Các thông tin được cập nhật theo trạng thái của ứng dụng và kết nối mạng.

![QuickStatus](images/16_QuickStatus.png)

### 9.4. Trạng thái Active

Khi ứng dụng đang được mở, trạng thái hiển thị ACTIVE.

Ứng dụng tự động nhận diện trạng thái hoạt động hiện tại.

![Active](images/17_Active.png)

### 9.5. Trạng thái có kết nối mạng

Khi phát hiện có kết nối mạng, ứng dụng hiển thị:

- Trạng thái ONLINE.
- Vòng tròn tín hiệu màu xanh.
- Thông báo đã kết nối mạng.
- Loại kết nối mạng.
- Khả năng truy cập Internet do API báo cáo.

![Online](images/18_Online.png)

### 9.6. Trạng thái mất kết nối mạng

Sử dụng chế độ Offline trong Chrome DevTools để kiểm tra chức năng mất kết nối.

Ứng dụng tự động chuyển sang:

- Trạng thái OFFLINE.
- Vòng tròn tín hiệu màu đỏ.
- Thông báo mất kết nối mạng.
- Loại kết nối: Không có kết nối.

![Offline](images/19_Offline.png)

### 9.7. Kết nối mạng trở lại

Chuyển Chrome DevTools từ Offline về No throttling.

Ứng dụng tự động cập nhật trạng thái kết nối và ghi nhận sự kiện có mạng trở lại.

![KetNoiLai](images/20_KetNoiLai.png)

### 9.8. Ghi nhận thời điểm Background

Khi chuyển sang tab trình duyệt khác, ứng dụng ghi nhận thời điểm chuyển xuống nền.

Thời gian được hiển thị trong mục BACKGROUND.

![Background](images/21_Background.png)

### 9.9. Ghi nhận thời điểm Foreground

Khi quay lại tab DeviceStateApp, ứng dụng ghi nhận thời gian quay lại hoạt động.

Thời gian được hiển thị trong mục FOREGROUND.

![Foreground](images/22_Foreground.png)

### 9.10. Lịch sử năm sự kiện gần nhất

Ứng dụng ghi nhận các sự kiện thay đổi trạng thái hoạt động và kết nối mạng.

Danh sách hiển thị tối đa năm sự kiện gần nhất, kèm thời gian và biểu tượng tương ứng.

![LichSu5SuKien](images/23_LichSu5SuKien.png)

### 9.11. Kiểm tra mạng thủ công

Khi nhấn nút KIỂM TRA KẾT NỐI, ứng dụng yêu cầu NetInfo cập nhật thông tin mạng.

Sau khi xử lý thành công, ứng dụng hiển thị thông báo đã cập nhật trạng thái kết nối.

![KiemTraMang](images/24_KiemTraMang.png)

### 9.12. Màn hình thống kê sự kiện

Màn hình Lịch sử hiển thị:

- Số lượng sự kiện hiện tại.
- Thanh tiến độ.
- Thời gian hoạt động.
- Danh sách các sự kiện gần nhất.

![ThongKe](images/25_ThongKe.png)

### 9.13. Xóa lịch sử sự kiện

Khi nhấn nút XÓA LỊCH SỬ, danh sách sự kiện được làm trống.

Ứng dụng hiển thị thông báo đã xóa lịch sử sự kiện.

Các sự kiện mới tiếp tục được ghi nhận sau khi xóa.

![XoaLichSu](images/26_XoaLichSu.png)

### 9.14. Giao diện màn hình rộng

Ứng dụng sử dụng useWindowDimensions để thay đổi bố cục theo kích thước vùng hiển thị.

Khi màn hình đủ rộng:

- Cột trái hiển thị trạng thái kết nối mạng.
- Cột phải hiển thị trạng thái ứng dụng và thời gian hoạt động.
- Phía dưới hiển thị lịch sử sự kiện.

![Responsive](images/27_Responsive.png)

### 9.15. Màn hình giới thiệu sinh viên

Hiển thị thông tin sinh viên thực hiện bài tập, tên ứng dụng, chủ đề và công nghệ sử dụng.

![GioiThieu](images/28_GioiThieu.png)

## 10. Hướng dẫn chạy ứng dụng

### Bước 1. Truy cập Expo Snack

https://snack.expo.dev/

### Bước 2. Mở ứng dụng DeviceStateApp

[Chạy ứng dụng SYSTEM MONITOR PRO](https://snack.expo.dev/@dotrungngocbao/02e98d)

### Bước 3. Chọn nền tảng chạy

Chọn Web để chạy ứng dụng trên trình duyệt.

### Bước 4. Kiểm tra trạng thái ban đầu

Quan sát trạng thái ACTIVE, đồng hồ hệ thống và trạng thái kết nối mạng.

### Bước 5. Kiểm tra mất kết nối

- Nhấn F12 để mở Chrome DevTools.
- Chọn tab Network.
- Chọn Offline.
- Quan sát ứng dụng chuyển sang trạng thái OFFLINE màu đỏ.

### Bước 6. Khôi phục kết nối

- Chuyển Offline về No throttling.
- Kiểm tra trạng thái ONLINE màu xanh.
- Kiểm tra sự kiện kết nối mạng trở lại.

### Bước 7. Kiểm tra Background và Foreground

- Chuyển sang tab trình duyệt khác.
- Quay lại tab DeviceStateApp.
- Kiểm tra thời gian Background và Foreground.

### Bước 8. Kiểm tra lịch sử

Thực hiện chuyển tab nhiều lần.

Kiểm tra danh sách chỉ giữ tối đa năm sự kiện gần nhất.

### Bước 9. Kiểm tra mạng thủ công

Nhấn nút KIỂM TRA KẾT NỐI và kiểm tra thông báo kết quả.

### Bước 10. Xóa lịch sử

Nhấn nút XÓA LỊCH SỬ và kiểm tra danh sách được làm trống.

### Bước 11. Kiểm tra Responsive

Mở ứng dụng trên cửa sổ trình duyệt rộng để kiểm tra bố cục hai cột.

### Bước 12. Kiểm tra màn hình giới thiệu

Nhấn mục Giới thiệu để xem thông tin sinh viên và ứng dụng.

## 11. Đối chiếu yêu cầu của giáo viên

| STT | Yêu cầu bài thực hành | Đáp ứng trong mã nguồn |
| --- | --- | --- |
| 1 | Hiển thị trạng thái hoạt động hiện tại của ứng dụng | Có |
| 2 | Hiển thị trạng thái và loại kết nối mạng | Có |
| 3 | Màu xanh khi có mạng, màu đỏ khi mất mạng | Có |
| 4 | Ghi nhận thời điểm Background và Foreground | Có |
| 5 | Hiển thị lịch sử năm sự kiện gần nhất | Có |
| 6 | Tự động cập nhật và hủy listener khi unmount | Có |

## 12. Các chức năng bổ sung

- Đồng hồ hệ thống cập nhật mỗi giây.
- Hiệu ứng đèn tín hiệu Animated.
- Vòng tròn tín hiệu mạng SVG.
- Hai thẻ trạng thái nhanh.
- Hiển thị khả năng truy cập Internet.
- Hiển thị thế hệ mạng di động nếu API hỗ trợ.
- Kiểm tra mạng thủ công.
- Kiểm tra trạng thái mạng định kỳ.
- Xóa lịch sử sự kiện.
- Thống kê số lượng sự kiện.
- Thanh tiến độ lịch sử.
- Điều hướng giữa ba màn hình.
- Giao diện Responsive.
- Giới thiệu thông tin sinh viên.

## 13. Kết quả đạt được

Ứng dụng DeviceStateApp – SYSTEM MONITOR PRO được xây dựng theo sáu yêu cầu chính của bài thực hành.

Thông qua bài tập, sinh viên vận dụng được:

- Cách sử dụng AppState API.
- Cách sử dụng NetInfo API.
- Cách theo dõi trạng thái hoạt động trên Web.
- Cách quản lý trạng thái bằng React Hooks.
- Cách ghi nhận thời gian bằng Date API.
- Cách quản lý danh sách sự kiện.
- Cách đăng ký và hủy các listener.
- Cách sử dụng Animated và SVG.
- Cách chia mã nguồn thành các Component.
- Cách xây dựng giao diện thích ứng với kích thước màn hình.

Ứng dụng có giao diện đồng bộ, dễ sử dụng và hỗ trợ giám sát trạng thái thiết bị trong phiên hoạt động hiện tại.

## 14. Lưu ý

- Lịch sử sự kiện được lưu trong bộ nhớ của phiên hoạt động hiện tại.
- Khi tải lại ứng dụng, lịch sử có thể trở về trạng thái ban đầu.
- Trên Web, loại kết nối phụ thuộc vào khả năng hỗ trợ của trình duyệt.
- Trạng thái có kết nối mạng không đồng nghĩa với khả năng truy cập Internet.
- Expo Snack có thể gặp lỗi khi thực hiện yêu cầu kiểm tra Internet, dẫn đến trạng thái ONLINE nhưng khả năng truy cập Internet được báo là không thể truy cập.
- Chế độ Offline trong Chrome DevTools được sử dụng để mô phỏng mất kết nối khi kiểm thử.
- Đồ họa tín hiệu SVG chỉ mang tính minh họa, không phải biểu đồ đo tốc độ mạng.
- AppState được sử dụng trên Android và iOS; Page Visibility API được sử dụng trên Web.

## 15. Nguồn tham khảo

- React Native: https://reactnative.dev/
- Expo Snack: https://snack.expo.dev/
- NetInfo: https://github.com/react-native-netinfo/react-native-netinfo
- React Native SVG: https://github.com/software-mansion/react-native-svg

## 16. Link nộp bài GitHub

[Bài tập 05 – DeviceStateApp](https://github.com/DoTrungNgocBao/React-Native-BanhMi/tree/main/Bai03/Bt05)

---

## SINH VIÊN THỰC HIỆN

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài tập 05 – DeviceStateApp

**SYSTEM MONITOR PRO – DEVICE STATE APPLICATION**
