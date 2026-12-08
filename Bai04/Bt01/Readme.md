
# BÀI TẬP 01 – SETTINGSAPP

# GAMING CONTROL PRO

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã SV: CDCNTT18A05
- Email: cdcntt18a05@edulabit.com
- Môn học: Lập trình thiết bị di động
- Bài 4: Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- Tên ứng dụng: SettingsApp
- Chủ đề giao diện: GAMING CONTROL PRO
- Công nghệ: React Native, Expo, AsyncStorage

## 2. Link ứng dụng Expo Snack

[Trải nghiệm ứng dụng SettingsApp](https://snack.expo.dev/@dotrungngocbao/settingsapp)

## 3. Giới thiệu ứng dụng

SettingsApp là ứng dụng quản lý cài đặt cá nhân
trên thiết bị di động, được xây dựng bằng React Native.

Ứng dụng sử dụng phong cách Gaming Neon với tông
màu đen, xanh lá neon và xanh cyan, tạo nên giao diện
hiện đại, nổi bật và dễ sử dụng.

Người dùng có thể thay đổi thông tin cá nhân,
ngôn ngữ, cỡ chữ, giao diện sáng tối và tùy chọn
thông báo.

Toàn bộ cấu hình được lưu trữ bằng AsyncStorage
và tự động khôi phục khi mở lại ứng dụng.

## 4. Mục tiêu bài thực hành

- Vận dụng AsyncStorage để lưu trữ dữ liệu cục bộ.
- Sử dụng useState để quản lý trạng thái.
- Sử dụng useEffect để đọc và tự động lưu dữ liệu.
- Sử dụng TextInput để nhập thông tin cá nhân.
- Sử dụng Switch để bật tắt các tùy chọn.
- Sử dụng Modal để hiển thị hộp thoại xác nhận.
- Tổ chức giao diện thành các component.
- Kiểm thử khả năng lưu trữ khi đóng và mở ứng dụng.

## 5. Các chức năng của ứng dụng

| STT | Chức năng |
|---|---|
| 01 | Chỉnh sửa họ và tên |
| 02 | Chỉnh sửa địa chỉ email |
| 03 | Kiểm tra dữ liệu nhập |
| 04 | Chuyển đổi tiếng Việt và tiếng Anh |
| 05 | Thay đổi cỡ chữ 14, 16, 18, 22 |
| 06 | Chuyển đổi giao diện sáng và tối |
| 07 | Bật hoặc tắt tùy chọn thông báo |
| 08 | Tự động lưu cấu hình |
| 09 | Lưu cấu hình thủ công |
| 10 | Tự động khôi phục cấu hình khi mở lại |
| 11 | Khôi phục cài đặt mặc định |
| 12 | Hiển thị hộp thoại xác nhận đặt lại |
| 13 | Xem trước giao diện và cỡ chữ |
| 14 | Hiển thị trạng thái lưu trữ dữ liệu |

## 6. Công nghệ và thư viện

- React Native
- Expo Snack
- JavaScript
- React Hooks
- AsyncStorage
- StyleSheet
- TextInput
- Switch
- Modal
- Pressable
- ScrollView

### Cài đặt thư viện

```bash
npx expo install @react-native-async-storage/async-storage
```

### Khởi chạy trên VS Code

```bash
npx expo start
```

Có thể mở trực tiếp link Expo Snack và chọn Web,
Android hoặc My Device để trải nghiệm ứng dụng.

## 7. Cấu trúc thư mục

```text
React-Native/
└── Bai04/
    └── Bt01/
        ├── App.js
        ├── package.json
        ├── Readme.md
        └── images/
            ├── 01_GiaoDienMacDinh.png
            ├── 02_ThayDoiHoTen.png
            ├── 03_ThayDoiEmail.png
            ├── 04_NgonNguTiengViet.png
            ├── 05_NgonNguEnglish.png
            ├── 06_CoChuNho.png
            ├── 07_CoChuLon.png
            ├── 08_BatCheDoToi.png
            ├── 09_TatCheDoToi.png
            ├── 10_BatThongBao.png
            ├── 11_TatThongBao.png
            ├── 12_LuuCauHinh.png
            ├── 13_MoLaiVanConDuLieu.png
            ├── 14_HopThoaiXacNhanReset.png
            └── 15_KhoiPhucMacDinh.png
```

Các component được tổ chức thành các hàm riêng
trong App.js để thuận tiện chạy trên Expo Snack
và tránh lỗi đường dẫn import.

## 8. Các component trong ứng dụng

| Component | Vai trò |
|---|---|
| Header | Hiển thị tiêu đề và thông tin cá nhân |
| SectionCard | Phân chia các nhóm cài đặt |
| InputField | Nhập họ tên và email |
| OptionChips | Chọn ngôn ngữ và kích thước chữ |
| ToggleRow | Bật tắt giao diện và thông báo |
| ActionButton | Lưu cấu hình và khôi phục mặc định |
| App | Quản lý trạng thái và liên kết các component |

## 9. Các đoạn mã nguồn quan trọng

### 9.1. Khai báo thư viện AsyncStorage

```javascript
import AsyncStorage from
  '@react-native-async-storage/async-storage';
```

AsyncStorage được sử dụng để lưu dữ liệu
cục bộ theo dạng khóa và giá trị.

### 9.2. Khai báo cấu hình mặc định

```javascript
const STORAGE_KEY = '@gaming_settings_config';

const DEFAULT_SETTINGS = {
  fullName: 'Đỗ Trung Ngọc Bảo',
  email: 'cdcntt18a05@edulabit.com',
  language: 'vi',
  fontSize: 16,
  darkMode: true,
  notifications: true,
};
```

Cấu hình mặc định gồm họ tên, email,
ngôn ngữ, cỡ chữ, chế độ tối và thông báo.

### 9.3. Quản lý trạng thái với useState

```javascript
const [settings, setSettings] = useState({
  ...DEFAULT_SETTINGS,
});

const [loading, setLoading] = useState(true);
const [changed, setChanged] = useState(false);
const [status, setStatus] = useState('ready');
```

State settings quản lý toàn bộ thông tin
cài đặt của ứng dụng.

### 9.4. Component Header

```jsx
<Text style={{
  color: theme.text,
  fontSize: settings.fontSize,
  fontWeight: '900',
}}>
  {settings.fullName || '---'}
</Text>

<Text style={{
  color: theme.muted,
  fontSize: settings.fontSize - 3,
}}>
  {settings.email || '---'}
</Text>
```

Header hiển thị thông tin cá nhân và cập nhật
ngay khi người dùng thay đổi họ tên hoặc email.

### 9.5. Component InputField

```jsx
<TextInput
  value={value}
  onChangeText={onChange}
  placeholder={label}
  placeholderTextColor={theme.muted}
  keyboardType={
    email ? 'email-address' : 'default'
  }
/>
```

TextInput cho phép nhập và chỉnh sửa dữ liệu.

### 9.6. Cập nhật thông tin cài đặt

```javascript
function updateField(key, value) {
  setChanged(true);

  setSettings(previous => ({
    ...previous,
    [key]: value,
  }));
}
```

Hàm updateField cập nhật từng thuộc tính
mà không làm mất các thuộc tính còn lại.

### 9.7. Component OptionChips

```jsx
<Pressable
  key={String(item.value)}
  onPress={() => onChange(item.value)}
  accessibilityRole="button"
  accessibilityState={{ selected }}
>
  <Text>{item.label}</Text>
</Pressable>
```

Component OptionChips cho phép người dùng
chọn ngôn ngữ và cỡ chữ.

### 9.8. Thay đổi ngôn ngữ

```javascript
const t = LANGUAGES[settings.language]
  || LANGUAGES.vi;
```

Ứng dụng sử dụng hai bộ nội dung tiếng Việt
và tiếng Anh để thay đổi các nhãn chức năng.

### 9.9. Thay đổi kích thước chữ

```jsx
<OptionChips
  label={'Aa  ' + t.fontSize}
  options={[
    { label: t.small, value: 14 },
    { label: t.medium, value: 16 },
    { label: t.large, value: 18 },
    { label: t.extraLarge, value: 22 },
  ]}
  value={settings.fontSize}
  onChange={value =>
    updateField('fontSize', value)
  }
  theme={theme}
  fontSize={fontSize}
/>
```

Ứng dụng hỗ trợ bốn kích thước chữ
và xem trước sự thay đổi trên giao diện.

### 9.10. Chuyển đổi giao diện sáng tối

```javascript
const theme = settings.darkMode
  ? THEMES.dark
  : THEMES.light;
```

Khi giá trị darkMode thay đổi,
ứng dụng sử dụng bảng màu tương ứng.

### 9.11. Component ToggleRow

```jsx
<Switch
  value={value}
  onValueChange={onChange}
  trackColor={{
    false: '#64748B',
    true: theme.primary,
  }}
  thumbColor="#FFFFFF"
  accessibilityLabel={title}
/>
```

Switch được sử dụng để chuyển đổi chế độ
sáng tối và tùy chọn thông báo.

### 9.12. Bật tắt thông báo

```jsx
<ToggleRow
  icon="🔔"
  title={t.notifications}
  description={t.notificationDesc}
  value={settings.notifications}
  onChange={value =>
    updateField('notifications', value)
  }
  theme={theme}
  fontSize={fontSize}
  t={t}
/>
```

Trạng thái thông báo được lưu dưới dạng boolean.
Ứng dụng lưu tùy chọn thông báo, không triển khai
dịch vụ gửi thông báo push.

### 9.13. Kiểm tra dữ liệu đầu vào

```javascript
function validateSettings(data) {
  if (!data.fullName.trim()) {
    return 'invalidName';
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(data.email.trim())) {
    return 'invalidEmail';
  }

  return null;
}
```

Ứng dụng kiểm tra họ tên không được để trống
và email phải đúng định dạng trước khi lưu.

### 9.14. Lưu cấu hình bằng AsyncStorage

```javascript
let saveQueue = Promise.resolve();

function saveSettings(data) {
  const content = JSON.stringify(data);

  saveQueue = saveQueue
    .catch(() => {})
    .then(() =>
      AsyncStorage.setItem(STORAGE_KEY, content)
    );

  return saveQueue;
}
```

JSON.stringify chuyển toàn bộ cấu hình
thành chuỗi trước khi lưu vào AsyncStorage.

Hàng đợi saveQueue giúp các thao tác ghi
dữ liệu được thực hiện theo thứ tự.

### 9.15. Khôi phục cấu hình khi mở ứng dụng

```javascript
useEffect(() => {
  let active = true;

  async function restoreData() {
    try {
      const raw = await AsyncStorage.getItem(
        STORAGE_KEY
      );

      if (!active) return;

      if (raw) {
        const data = normalizeSettings(
          JSON.parse(raw)
        );

        setSettings(data);
        setStatus('restored');
      } else {
        setStatus('ready');
      }
    } catch (error) {
      if (active) setStatus('error');
    } finally {
      if (active) setLoading(false);
    }
  }

  restoreData();

  return () => {
    active = false;
  };
}, []);
```

Khi ứng dụng khởi động, useEffect gọi
AsyncStorage.getItem để đọc dữ liệu đã lưu.

JSON.parse chuyển chuỗi JSON thành đối tượng,
sau đó cập nhật lại state settings.

### 9.16. Tự động lưu khi thay đổi cấu hình

```javascript
useEffect(() => {
  if (loading || !changed || resetting) return;

  const error = validateSettings(settings);

  if (error) {
    setStatus(error);
    return;
  }

  let active = true;

  setStatus('saving');

  saveSettings(settings)
    .then(() => {
      if (active) setStatus('saved');
    })
    .catch(() => {
      if (active) setStatus('error');
    });

  return () => {
    active = false;
  };

}, [settings, loading, changed, resetting]);
```

Mỗi khi cấu hình hợp lệ thay đổi,
ứng dụng tự động lưu dữ liệu.

Ứng dụng không ghi đè dữ liệu trước khi
hoàn thành quá trình đọc cấu hình cũ.

### 9.17. Component ActionButton

```jsx
<ActionButton
  title={'✓  ' + t.save}
  onPress={handleSave}
  theme={theme}
  fontSize={fontSize}
/>

<ActionButton
  title={'↻  ' + t.reset}
  onPress={() => setResetVisible(true)}
  theme={theme}
  fontSize={fontSize}
  danger
/>
```

ActionButton được sử dụng lại cho
nút lưu cấu hình và nút khôi phục mặc định.

### 9.18. Hộp thoại xác nhận khôi phục

```jsx
<Modal
  visible={resetVisible}
  transparent
  animationType="fade"
  onRequestClose={() => {
    if (!resetting) setResetVisible(false);
  }}
>
  <View style={styles.overlay}>
    <View style={styles.modal}>
      <Text>{t.resetTitle}</Text>
      <Text>{t.resetMessage}</Text>

      <ActionButton
        title={t.confirm}
        onPress={handleReset}
        theme={theme}
        disabled={resetting}
      />

      <ActionButton
        title={t.cancel}
        onPress={() => setResetVisible(false)}
        theme={theme}
        disabled={resetting}
        danger
      />
    </View>
  </View>
</Modal>
```

Hộp thoại yêu cầu người dùng xác nhận trước
khi đặt lại toàn bộ cấu hình.

Nếu chọn Hủy, dữ liệu hiện tại được giữ nguyên.

### 9.19. Khôi phục cấu hình mặc định

```javascript
async function handleReset() {
  try {
    setResetting(true);
    setChanged(false);

    const defaults = {
      ...DEFAULT_SETTINGS,
    };

    await saveSettings(defaults);

    setSettings(defaults);
    setResetVisible(false);
    setStatus('resetDone');
    setNotice('resetDone');

  } catch (error) {
    setResetVisible(false);
    setStatus('error');
    setNotice('error');

  } finally {
    setResetting(false);
  }
}
```

Sau khi xác nhận, ứng dụng khôi phục
toàn bộ cấu hình ban đầu và lưu lại
vào AsyncStorage.

## 10. Hình ảnh minh chứng

### Ảnh 01 – Giao diện mặc định

Hiển thị giao diện Gaming Control Pro
với thông tin cá nhân và cấu hình ban đầu.

![Giao diện mặc định](images/01_GiaoDienMacDinh.png)

---

### Ảnh 02 – Thay đổi họ tên

Thay đổi họ tên bằng TextInput.
Thông tin trên Header được cập nhật tương ứng.

![Thay đổi họ tên](images/02_ThayDoiHoTen.png)

---

### Ảnh 03 – Thay đổi email

Cho phép người dùng chỉnh sửa địa chỉ email.

![Thay đổi email](images/03_ThayDoiEmail.png)

---

### Ảnh 04 – Ngôn ngữ tiếng Việt

Hiển thị các chức năng bằng tiếng Việt.

![Tiếng Việt](images/04_NgonNguTiengViet.png)

---

### Ảnh 05 – Ngôn ngữ English

Chuyển các nhãn chức năng sang tiếng Anh.

![English](images/05_NgonNguEnglish.png)

---

### Ảnh 06 – Cỡ chữ nhỏ

Thay đổi kích thước chữ xuống 14.

![Cỡ chữ nhỏ](images/06_CoChuNho.png)

---

### Ảnh 07 – Cỡ chữ lớn

Thay đổi kích thước chữ lên 22
và quan sát sự thay đổi giao diện.

![Cỡ chữ lớn](images/07_CoChuLon.png)

---

### Ảnh 08 – Bật chế độ tối

Sử dụng Switch để chuyển sang
giao diện tối Gaming Neon.

![Chế độ tối](images/08_BatCheDoToi.png)

---

### Ảnh 09 – Tắt chế độ tối

Chuyển ứng dụng sang giao diện sáng.

![Chế độ sáng](images/09_TatCheDoToi.png)

---

### Ảnh 10 – Bật thông báo

Switch thông báo chuyển sang trạng thái bật.

![Bật thông báo](images/10_BatThongBao.png)

---

### Ảnh 11 – Tắt thông báo

Switch thông báo chuyển sang trạng thái tắt.

![Tắt thông báo](images/11_TatThongBao.png)

---

### Ảnh 12 – Lưu cấu hình thành công

Nhấn nút lưu cấu hình và hiển thị
hộp thoại thông báo kết quả lưu.

![Lưu cấu hình](images/12_LuuCauHinh.png)

---

### Ảnh 13 – Mở lại ứng dụng vẫn còn dữ liệu

Kiểm tra khả năng khôi phục dữ liệu
đã được lưu bằng AsyncStorage.

![Khôi phục dữ liệu](images/13_MoLaiVanConDuLieu.png)

---

### Ảnh 14 – Hộp thoại xác nhận đặt lại

Hiển thị hộp thoại xác nhận trước khi
khôi phục toàn bộ cài đặt mặc định.

![Xác nhận khôi phục](images/14_HopThoaiXacNhanReset.png)

---

### Ảnh 15 – Khôi phục mặc định thành công

Sau khi xác nhận, ứng dụng đặt lại
toàn bộ cấu hình về giá trị ban đầu.

![Khôi phục mặc định](images/15_KhoiPhucMacDinh.png)

## 11. Quy trình hoạt động

```text
Khởi động ứng dụng
        |
        v
Đọc cấu hình từ AsyncStorage
        |
        v
Hiển thị giao diện cá nhân
        |
        v
Người dùng thay đổi cài đặt
        |
        v
Cập nhật state settings
        |
        v
Kiểm tra dữ liệu hợp lệ
        |
        v
Lưu cấu hình bằng AsyncStorage
        |
        v
Đóng và mở lại ứng dụng
        |
        v
Khôi phục dữ liệu đã lưu
```

## 12. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 01 | Mở ứng dụng | Hiển thị cấu hình |
| 02 | Thay đổi họ tên | Cập nhật thông tin |
| 03 | Thay đổi email | Cập nhật email |
| 04 | Email không hợp lệ | Hiển thị lỗi |
| 05 | Chọn tiếng Việt | Đổi ngôn ngữ |
| 06 | Chọn English | Đổi sang tiếng Anh |
| 07 | Chọn cỡ chữ nhỏ | Văn bản nhỏ hơn |
| 08 | Chọn cỡ chữ lớn | Văn bản lớn hơn |
| 09 | Bật chế độ tối | Hiển thị giao diện tối |
| 10 | Tắt chế độ tối | Hiển thị giao diện sáng |
| 11 | Bật thông báo | Switch bật |
| 12 | Tắt thông báo | Switch tắt |
| 13 | Lưu cấu hình | Lưu dữ liệu thành công |
| 14 | Đóng và mở lại | Giữ nguyên dữ liệu |
| 15 | Khôi phục mặc định | Hiện hộp thoại xác nhận |
| 16 | Hủy khôi phục | Giữ nguyên cấu hình |
| 17 | Xác nhận khôi phục | Trở về mặc định |

Hình ảnh minh chứng được lưu trong thư mục images
để đối chiếu kết quả thực hành.

## 13. Đối chiếu yêu cầu giáo viên

| Yêu cầu | Mã nguồn |
|---|---|
| Họ tên và email | Đã triển khai |
| Lựa chọn ngôn ngữ | Đã triển khai |
| Thay đổi cỡ chữ | Đã triển khai |
| Chuyển giao diện sáng tối | Đã triển khai |
| Switch thông báo | Đã triển khai |
| Lưu bằng AsyncStorage | Đã triển khai |
| Tự động khôi phục dữ liệu | Đã triển khai |
| Khôi phục mặc định | Đã triển khai |
| Hộp thoại xác nhận | Đã triển khai |
| Kiểm thử lưu trữ | Có ảnh minh chứng 13 |
| Mô tả code và component | Đã bổ sung |
| Hình ảnh minh chứng | 15 ảnh |

## 14. Kết luận

Thông qua bài thực hành SettingsApp, em đã
vận dụng React Native để xây dựng ứng dụng
cài đặt cá nhân và sử dụng AsyncStorage
để lưu trữ dữ liệu cục bộ.

Ứng dụng hỗ trợ thay đổi thông tin cá nhân,
ngôn ngữ, cỡ chữ, giao diện sáng tối,
tùy chọn thông báo và khôi phục mặc định.

Bài thực hành giúp em hiểu rõ hơn về quản lý
trạng thái bằng React Hooks, tổ chức component
và lưu trữ dữ liệu trên thiết bị di động.

---

**GAMING CONTROL PRO – SETTINGSAPP**

**Developed by Đỗ Trung Ngọc Bảo**

**React Native • Expo • AsyncStorage**
