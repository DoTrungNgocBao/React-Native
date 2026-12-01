
# BÀI TẬP 02 – ỨNG DỤNG SAO CHÉP VĂN BẢN

# CYBER CLIP – ClipboardApp

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API (Application Programming Interface)
- Bài tập 02: Ứng dụng sao chép văn bản

## 2. Thông tin ứng dụng

- Tên ứng dụng: ClipboardApp
- Tên giao diện: CYBER CLIP
- Phiên bản: 1.0.0
- Nền tảng: React Native – Expo Snack
- Link Expo:  https://snack.expo.dev/@dotrungngocbao/clipboardapp?utm_source

## 3. Mục tiêu bài tập

Xây dựng ứng dụng React Native sử dụng Clipboard API
để thực hiện các thao tác sao chép, dán và xóa văn bản.

Ứng dụng giúp sinh viên làm quen với việc sử dụng API,
quản lý trạng thái bằng useState, xử lý sự kiện,
tách component và tương tác với bàn phím thiết bị.

Giao diện được thiết kế theo phong cách công nghệ
CYBER CLIP với nền tối, màu xanh Cyan và các biểu tượng
trực quan.

## 4. Yêu cầu thực hiện

- Tạo ô nhập nội dung văn bản.
- Thiết kế nút Sao chép.
- Thiết kế nút Dán.
- Thiết kế nút Xóa.
- Hiển thị nội dung được dán từ Clipboard.
- Tự động ẩn bàn phím sau khi sao chép thành công.
- Hiển thị số ký tự của nội dung đang nhập.
- Kiểm tra trường hợp người dùng chưa nhập nội dung.

## 5. Công nghệ và thư viện sử dụng

| Công nghệ / Thư viện | Chức năng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo Snack | Viết và chạy ứng dụng |
| expo-clipboard | Sao chép và đọc văn bản từ Clipboard |
| expo-linear-gradient | Tạo nền chuyển màu |
| @expo/vector-icons | Hiển thị biểu tượng Ionicons |
| useState | Quản lý trạng thái ứng dụng |
| useRef | Quản lý giá trị hiệu ứng |
| Animated.spring() | Tạo hiệu ứng khi nhấn nút |
| Keyboard | Điều khiển bàn phím |
| ScrollView | Cuộn nội dung giao diện |
| StyleSheet | Thiết kế giao diện component |

## 6. Cấu trúc thư mục

```text
Bt02/
│
├── clipboardapp/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Header.js
│   │   ├── StudentInfo.js
│   │   ├── HeroSection.js
│   │   ├── CharacterCounter.js
│   │   ├── TextInputCard.js
│   │   ├── ActionButton.js
│   │   ├── ClipboardResult.js
│   │   ├── StatusMessage.js
│   │   └── Footer.js
│   │
│   ├── utils/
│   │   └── clipboardService.js
│   │
│   ├── App.js
│   ├── theme.js
│   └── package.json
│
├── images/
│   ├── 01_CauTrucThuMuc.png
│   ├── 02_App.png
│   ├── 03_ClipboardService.png
│   ├── 04_Header.png
│   ├── 05_CharacterCounter.png
│   ├── 06_TextInputCard.png
│   ├── 07_ActionButton.png
│   ├── 08_ClipboardResult.png
│   ├── 09_GiaoDienChinh.png
│   ├── 10_NhapVanBan.png
│   ├── 11_DemKyTu.png
│   ├── 12_SaoChep.png
│   ├── 13_DanVanBan.png
│   ├── 14_XoaVanBan.png
│   ├── 15_KiemTraRong.png
│   └── 16_AnBanPhim.png
│
└── README.md
```

## 7. Mô tả các tập tin và component

| Tập tin | Chức năng |
|---|---|
| App.js | Quản lý trạng thái, xử lý sự kiện và kết nối các component |
| theme.js | Quản lý màu sắc và thông tin sinh viên |
| Header.js | Hiển thị logo, tên ứng dụng và biểu tượng hệ thống |
| StudentInfo.js | Hiển thị thông tin sinh viên |
| HeroSection.js | Hiển thị banner phong cách công nghệ |
| CharacterCounter.js | Hiển thị số ký tự và trạng thái sao chép |
| TextInputCard.js | Tạo ô nhập nội dung văn bản |
| ActionButton.js | Tạo các nút Sao chép, Dán và Xóa |
| ClipboardResult.js | Hiển thị nội dung được dán |
| StatusMessage.js | Hiển thị thông báo và cảnh báo |
| Footer.js | Hiển thị thông tin tác giả và phiên bản |
| clipboardService.js | Xử lý các thao tác Clipboard API |
| package.json | Khai báo các thư viện sử dụng |

## 8. Mô tả các đoạn mã nguồn chính

### 8.1. Khai báo Clipboard API

Sử dụng thư viện expo-clipboard để truy cập Clipboard
của thiết bị.

```javascript
import * as Clipboard from 'expo-clipboard';
```

### 8.2. Quản lý trạng thái bằng useState

```javascript
const [text, setText] = useState('');
const [pastedText, setPastedText] = useState('');
const [copied, setCopied] = useState(false);

const [message, setMessage] = useState(
  'Hệ thống sẵn sàng. Vui lòng nhập văn bản.'
);

const [statusType, setStatusType] = useState('info');
```

Trong đó:

- text: lưu nội dung đang nhập.
- pastedText: lưu nội dung được dán.
- copied: lưu trạng thái sao chép.
- message: lưu nội dung thông báo.
- statusType: xác định loại thông báo.

### 8.3. Tạo ô nhập văn bản

```jsx
<TextInput
  style={styles.input}
  placeholder="Nhập nội dung tại đây..."
  placeholderTextColor="#64748B"
  multiline
  value={value}
  onChangeText={onChangeText}
  textAlignVertical="top"
  selectionColor={COLORS.primary}
/>
```

TextInput cho phép người dùng nhập văn bản nhiều dòng.

Thuộc tính onChangeText giúp cập nhật dữ liệu mỗi khi
người dùng thay đổi nội dung.

### 8.4. Xử lý thay đổi nội dung

```javascript
const handleChangeText = (value) => {
  setText(value);
  setCopied(false);
};
```

Khi người dùng nhập nội dung mới, trạng thái sao chép
được đặt lại và số ký tự được cập nhật tự động.

### 8.5. Đếm số ký tự

```jsx
<CharacterCounter
  count={text.length}
  copied={copied}
/>
```

Trong component CharacterCounter:

```jsx
<Text style={styles.number}>
  {String(count).padStart(2, '0')}
</Text>
```

Trong component TextInputCard:

```jsx
<Text style={styles.counter}>
  {value.length} ký tự
</Text>
```

Thuộc tính length được sử dụng để xác định độ dài
của chuỗi văn bản đang nhập.

### 8.6. Sao chép văn bản

```javascript
const copied = await Clipboard.setStringAsync(text);
```

Hàm setStringAsync() ghi nội dung văn bản
vào Clipboard của thiết bị.

Xử lý nút Sao chép trong App.js:

```javascript
const handleCopy = async () => {
  if (!text.trim()) {
    setMessage('Vui lòng nhập nội dung văn bản!');
    setStatusType('warning');
    return;
  }

  const result = await copyText(text);

  if (result.success) {
    setCopied(true);
    setMessage(result.message);
    setStatusType('success');
    Keyboard.dismiss();
  } else {
    setMessage(result.message);
    setStatusType('error');
  }
};
```

Sau khi sao chép thành công, ứng dụng hiển thị
thông báo và tự động ẩn bàn phím.

### 8.7. Dán văn bản

```javascript
const content = await Clipboard.getStringAsync();
```

Hàm getStringAsync() đọc nội dung văn bản
đang được lưu trong Clipboard.

Xử lý nút Dán:

```javascript
const handlePaste = async () => {
  const result = await pasteText();

  if (result.success) {
    setPastedText(result.content);
    setMessage(result.message);
    setStatusType('success');
    Keyboard.dismiss();
  } else {
    setMessage(result.message);

    setStatusType(
      result.message.includes('trống')
        ? 'warning'
        : 'error'
    );
  }
};
```

Nội dung sau khi dán được hiển thị trong
component ClipboardResult.

### 8.8. Hiển thị nội dung đã dán

```jsx
<ClipboardResult content={pastedText} />
```

Trong component ClipboardResult:

```jsx
<Text
  selectable
  style={[
    styles.content,
    !content && styles.empty,
  ]}
>
  {content || 'Chưa có nội dung được dán...'}
</Text>
```

Hiển thị số ký tự đã dán:

```jsx
<Text style={styles.counter}>
  {content.length} ký tự đã dán
</Text>
```

### 8.9. Xóa nội dung văn bản

```javascript
const handleClear = () => {
  setText('');
  setPastedText('');
  setCopied(false);

  setMessage('Đã xóa toàn bộ nội dung hiển thị!');
  setStatusType('info');

  Keyboard.dismiss();
};
```

Khi nhấn nút Xóa:

- Nội dung ô nhập được xóa.
- Nội dung đã dán được xóa.
- Số ký tự trở về 0.
- Trạng thái sao chép được đặt lại.
- Bàn phím được ẩn.
- Clipboard hệ thống không bị xóa.

### 8.10. Tự động ẩn bàn phím

```javascript
import { Keyboard } from 'react-native';
```

Sử dụng phương thức:

```javascript
Keyboard.dismiss();
```

Phương thức này được gọi sau khi sao chép thành công
để tự động ẩn bàn phím trên thiết bị di động.

### 8.11. Kiểm tra nội dung rỗng

```javascript
if (!text.trim()) {
  setMessage('Vui lòng nhập nội dung văn bản!');
  setStatusType('warning');
  return;
}
```

Hàm trim() loại bỏ khoảng trắng ở hai đầu chuỗi.

Nếu người dùng chưa nhập nội dung hoặc chỉ nhập
khoảng trắng, ứng dụng sẽ hiển thị cảnh báo và
không thực hiện sao chép.

### 8.12. Thiết kế các nút chức năng

```jsx
<ActionButton
  title="SAO CHÉP"
  icon="copy-outline"
  color="#38BDF8"
  background="#12304B"
  onPress={handleCopy}
/>

<ActionButton
  title="DÁN"
  icon="clipboard-outline"
  color="#4ADE80"
  background="#123326"
  onPress={handlePaste}
/>

<ActionButton
  title="XÓA"
  icon="trash-outline"
  color="#F87171"
  background="#351C25"
  onPress={handleClear}
/>
```

Các nút sử dụng chung component ActionButton
và được truyền thuộc tính thông qua props.

### 8.13. Hiệu ứng khi nhấn nút

```javascript
const scale = useRef(new Animated.Value(1)).current;

const animate = (value) => {
  Animated.spring(scale, {
    toValue: value,
    useNativeDriver: true,
    friction: 5,
  }).start();
};
```

Hiệu ứng Animated.spring() giúp nút thu nhỏ khi nhấn
và trở về kích thước ban đầu khi thả.

### 8.14. Hiển thị thông báo trạng thái

```jsx
<StatusMessage
  message={message}
  type={statusType}
/>
```

Ứng dụng sử dụng bốn loại thông báo:

| Trạng thái | Màu sắc | Ý nghĩa |
|---|---|---|
| info | Xanh dương | Thông tin hệ thống |
| success | Xanh lá | Thao tác thành công |
| warning | Vàng | Cảnh báo |
| error | Đỏ | Lỗi khi truy cập Clipboard |

### 8.15. Ghép các component trong App.js

App.js kết hợp các component theo thứ tự:

1. Header
2. StudentInfo
3. HeroSection
4. CharacterCounter
5. TextInputCard
6. ActionButton
7. ClipboardResult
8. StatusMessage
9. Footer

Việc chia nhỏ component giúp mã nguồn dễ đọc,
dễ bảo trì và có khả năng tái sử dụng.

## 9. Hướng dẫn chạy ứng dụng

### 9.1. Chạy trên Expo Snack

1. Truy cập https://snack.expo.dev/.
2. Mở dự án ClipboardApp.
3. Kiểm tra các tập tin mã nguồn.
4. Kiểm tra các thư viện trong package.json.
5. Chọn Web để chạy thử trên trình duyệt.
6. Chọn My Device để chạy trên điện thoại.
7. Sử dụng Expo Go để mở ứng dụng.

### 9.2. Các thư viện cần thiết

```json
{
  "dependencies": {
    "expo-clipboard": "*",
    "expo-linear-gradient": "*",
    "@expo/vector-icons": "*"
  }
}
```

### 9.3. Chạy trên điện thoại

- Cài đặt Expo Go.
- Mở dự án ClipboardApp trên Expo Snack.
- Chọn My Device.
- Quét mã QR của ứng dụng.
- Kiểm tra các chức năng Sao chép, Dán và Xóa.
- Kiểm tra chức năng tự động ẩn bàn phím.

## 10. Hình ảnh mã nguồn

### 10.1. Cấu trúc thư mục dự án

Dự án được tổ chức thành các component riêng biệt,
thư mục utils và các tập tin quản lý giao diện.

![Cấu trúc thư mục](images/01_CauTrucThuMuc.png)

### 10.2. Mã nguồn App.js

App.js quản lý trạng thái, xử lý các nút chức năng
và kết nối các component.

![Mã nguồn App.js](images/02_App.png)

### 10.3. Mã nguồn clipboardService.js

Sử dụng setStringAsync() và getStringAsync()
để thực hiện sao chép và dán văn bản.

![Clipboard Service](images/03_ClipboardService.png)

### 10.4. Mã nguồn Header.js

Hiển thị logo, tên ứng dụng CYBER CLIP
và biểu tượng trạng thái hệ thống.

![Header](images/04_Header.png)

### 10.5. Mã nguồn CharacterCounter.js

Hiển thị số ký tự của văn bản và trạng thái sao chép.

![Character Counter](images/05_CharacterCounter.png)

### 10.6. Mã nguồn TextInputCard.js

Tạo ô nhập văn bản nhiều dòng và cập nhật
số ký tự khi nội dung thay đổi.

![Text Input Card](images/06_TextInputCard.png)

### 10.7. Mã nguồn ActionButton.js

Xây dựng component nút chức năng có thể tái sử dụng
và hiệu ứng Animated.spring().

![Action Button](images/07_ActionButton.png)

### 10.8. Mã nguồn ClipboardResult.js

Hiển thị nội dung được dán từ Clipboard
và số ký tự đã dán.

![Clipboard Result](images/08_ClipboardResult.png)

## 11. Hình ảnh giao diện và kết quả thực hiện

### 11.1. Giao diện chính của ứng dụng

Giao diện CYBER CLIP sử dụng nền tối, màu xanh Cyan,
thông tin sinh viên, banner và bộ đếm ký tự.

![Giao diện chính](images/09_GiaoDienChinh.png)

### 11.2. Nhập nội dung văn bản

Người dùng nhập nội dung vào ô TEXT INPUT.

Ví dụ: Xin chào React Native!

![Nhập văn bản](images/10_NhapVanBan.png)

### 11.3. Hiển thị số ký tự

Số ký tự được cập nhật tự động khi người dùng
nhập hoặc thay đổi nội dung văn bản.

![Đếm ký tự](images/11_DemKyTu.png)

### 11.4. Sao chép văn bản thành công

Khi nhấn nút SAO CHÉP, nội dung được lưu vào Clipboard.

Ứng dụng hiển thị trạng thái Đã sao chép và thông báo:

**Sao chép văn bản thành công!**

![Sao chép văn bản](images/12_SaoChep.png)

### 11.5. Dán nội dung từ Clipboard

Khi nhấn nút DÁN, nội dung được đọc từ Clipboard
và hiển thị tại khu vực CLIPBOARD OUTPUT.

Ứng dụng hiển thị thông báo:

**Dán văn bản thành công!**

![Dán văn bản](images/13_DanVanBan.png)

### 11.6. Xóa nội dung văn bản

Khi nhấn nút XÓA, nội dung ô nhập và ô kết quả
được xóa, số ký tự trở về 0.

Ứng dụng hiển thị thông báo:

**Đã xóa toàn bộ nội dung hiển thị!**

![Xóa văn bản](images/14_XoaVanBan.png)

### 11.7. Kiểm tra trường hợp chưa nhập nội dung

Khi người dùng chưa nhập văn bản nhưng nhấn
nút SAO CHÉP, ứng dụng hiển thị cảnh báo:

**Vui lòng nhập nội dung văn bản!**

![Kiểm tra nội dung rỗng](images/15_KiemTraRong.png)

### 11.8. Tự động ẩn bàn phím

Sau khi sao chép văn bản thành công,
ứng dụng sử dụng Keyboard.dismiss()
để tự động ẩn bàn phím trên điện thoại.

![Tự động ẩn bàn phím](images/16_AnBanPhim.png)

## 12. Kiểm tra các yêu cầu của đề bài

| STT | Yêu cầu | Kết quả triển khai |
|---|---|---|
| 1 | Tạo ô nhập nội dung văn bản | TextInput |
| 2 | Thiết kế nút Sao chép | ActionButton |
| 3 | Thiết kế nút Dán | ActionButton |
| 4 | Thiết kế nút Xóa | ActionButton |
| 5 | Hiển thị nội dung được dán | ClipboardResult |
| 6 | Tự động ẩn bàn phím sau khi sao chép | Keyboard.dismiss() |
| 7 | Hiển thị số ký tự đang nhập | CharacterCounter |
| 8 | Kiểm tra nội dung rỗng | text.trim() |

## 13. Các chức năng bổ sung

Ngoài các yêu cầu chính của đề bài, ứng dụng còn
được bổ sung các chức năng và thành phần sau:

- Giao diện công nghệ CYBER CLIP.
- Hiển thị thông tin sinh viên.
- Banner Clipboard Control.
- Nền chuyển màu LinearGradient.
- Biểu tượng Ionicons.
- Hiệu ứng khi nhấn các nút chức năng.
- Thông báo trạng thái theo màu sắc.
- Kiểm tra Clipboard trống.
- Xử lý lỗi khi truy cập Clipboard.
- Hiển thị số ký tự của nội dung đã dán.
- Hỗ trợ cuộn giao diện.
- Tổ chức mã nguồn thành các component riêng biệt.

## 14. Kết quả đạt được

Ứng dụng ClipboardApp được xây dựng nhằm đáp ứng
đầy đủ các chức năng theo yêu cầu của bài thực hành.

Thông qua bài tập, sinh viên nắm được:

- Cách sử dụng Clipboard API trong React Native.
- Cách quản lý dữ liệu bằng useState.
- Cách truyền dữ liệu giữa các component bằng props.
- Cách xử lý sự kiện khi nhấn nút.
- Cách kiểm tra dữ liệu đầu vào.
- Cách điều khiển bàn phím bằng Keyboard API.
- Cách tạo hiệu ứng với Animated.
- Cách tổ chức và thiết kế giao diện ứng dụng.
- Cách sử dụng Expo Snack và GitHub để nộp bài.

## 15. Kết luận

Bài tập giúp sinh viên hiểu rõ hơn về việc sử dụng
các API trong React Native, đặc biệt là Clipboard API
và Keyboard API.

Ứng dụng CYBER CLIP có giao diện trực quan,
mã nguồn được chia thành các component riêng biệt,
hỗ trợ các thao tác sao chép, dán, xóa và đếm ký tự.

Qua bài thực hành, sinh viên có thể vận dụng kiến thức
đã học để xây dựng các ứng dụng React Native
có khả năng tương tác với thiết bị.

---

## 16. Thông tin tác giả

- Tác giả: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Ứng dụng: ClipboardApp – CYBER CLIP
- Phiên bản: 1.0.0
- Năm thực hiện: 2026

**CYBER CLIP © 2026 – Developed by Đỗ Trung Ngọc Bảo**
