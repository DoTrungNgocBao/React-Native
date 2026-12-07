# BÀI TẬP 06 – XÂY DỰNG ỨNG DỤNG QUẢN LÝ GHI CHÚ OFFLINE

# 🪐 GALAXY NOTES – OfflineNoteApp

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- MSSV: CD-CNTT18A05
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API (Application Programming Interface)
- Bài tập: Bt06
- Tên ứng dụng: OfflineNoteApp
- Chủ đề giao diện: GALAXY NOTES
- Môi trường phát triển: Expo Snack
- Expo SDK: 56.0.0
- Ngôn ngữ lập trình: JavaScript

## 2. Đường dẫn ứng dụng

### Link Expo Snack

[OfflineNoteApp – GALAXY NOTES](https://snack.expo.dev/@dotrungngocbao/offlinenoteapp)

### Link GitHub

[React-Native-BanhMi/Bai03/Bt06](https://github.com/DoTrungNgocBao/React-Native-BanhMi/tree/main/Bai03/Bt06)

### Mã nguồn ứng dụng

- [App.js](offlinenoteapp/App.js)
- [Components](offlinenoteapp/components)
- [Utils](offlinenoteapp/utils)
- [Package.json](offlinenoteapp/package.json)

---

## 3. Giới thiệu ứng dụng

GALAXY NOTES là ứng dụng quản lý ghi chú Offline được xây dựng bằng React Native, cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú.

Ứng dụng sử dụng AsyncStorage để lưu trữ dữ liệu trực tiếp trên thiết bị. Người dùng có thể tiếp tục sử dụng những dữ liệu đã lưu mà không cần kết nối đến máy chủ hoặc đăng nhập tài khoản.

Giao diện được thiết kế theo phong cách vũ trụ, sử dụng nền xanh đen kết hợp màu tím neon, hình ảnh hành tinh, các ngôi sao và thẻ ghi chú có màu sắc riêng theo từng danh mục.

## 4. Mục tiêu bài thực hành

- Vận dụng các API của React Native để xây dựng ứng dụng thực tế.
- Quản lý dữ liệu ghi chú bằng useState.
- Lưu trữ và khôi phục dữ liệu bằng AsyncStorage.
- Theo dõi trạng thái ứng dụng bằng AppState.
- Tự động lưu nội dung đang soạn khi ứng dụng xuống background.
- Sao chép và dán nội dung bằng Clipboard.
- Xử lý thao tác vuốt bằng PanResponder.
- Quản lý bàn phím bằng Keyboard.
- Hiển thị hộp thoại xác nhận bằng Alert.
- Tổ chức mã nguồn thành các component riêng biệt.
- Thiết kế giao diện thân thiện và có tính cá nhân hóa.

## 5. Các yêu cầu và chức năng thực hiện

| STT | Yêu cầu giáo viên | Phương thức thực hiện |
|---|---|---|
| 1 | Thêm ghi chú | handleSave(), AsyncStorage |
| 2 | Sửa ghi chú | editNote(), handleSave() |
| 3 | Xóa ghi chú | deleteNote() |
| 4 | Tìm kiếm ghi chú | filter(), includes() |
| 5 | Phân loại ghi chú | CategoryFilter |
| 6 | Tự động lưu khi xuống background | AppState, AsyncStorage |
| 7 | Khôi phục nội dung đang soạn | loadDraft() |
| 8 | Sao chép nội dung | Clipboard.setStringAsync() |
| 9 | Dán nội dung | Clipboard.getStringAsync() |
| 10 | Vuốt sang trái để xóa | PanResponder |
| 11 | Vuốt sang phải để đánh dấu quan trọng | PanResponder |
| 12 | Xác nhận trước khi xóa | Alert.alert() |
| 13 | Dữ liệu không mất khi đóng ứng dụng | AsyncStorage |
| 14 | Quản lý bàn phím | Keyboard.dismiss() |

### Các chức năng bổ sung

- Thống kê tổng số ghi chú.
- Thống kê số ghi chú quan trọng.
- Hiển thị trạng thái AppState.
- Hiển thị số ký tự đang soạn.
- Hiển thị ngày cập nhật ghi chú.
- Kiểm tra tiêu đề và nội dung trước khi lưu.
- Thông báo kết quả sau mỗi thao tác.
- Tiếp tục chỉnh sửa bản nháp chưa hoàn thành.
- Hỗ trợ hủy bản nháp.
- Hiển thị thông báo khi không tìm thấy ghi chú.
- Ưu tiên hiển thị ghi chú quan trọng.
- Hỗ trợ hộp thoại xác nhận trên Web.

---

## 6. Công nghệ và API sử dụng

| Công nghệ/API | Công dụng |
|---|---|
| React Native | Xây dựng ứng dụng di động |
| JavaScript | Xử lý logic chương trình |
| Expo Snack | Phát triển và chạy thử ứng dụng |
| Expo Go | Kiểm thử trên điện thoại |
| useState | Quản lý trạng thái giao diện |
| useEffect | Theo dõi vòng đời component |
| useRef | Lưu giữ dữ liệu và trạng thái hiện tại |
| AsyncStorage | Lưu trữ dữ liệu cục bộ |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép và dán văn bản |
| Keyboard | Quản lý bàn phím |
| PanResponder | Nhận diện thao tác vuốt |
| Alert | Hiển thị hộp thoại xác nhận |
| Animated | Tạo hiệu ứng chuyển động |
| Modal | Hỗ trợ hộp thoại trên Web |
| StyleSheet | Thiết kế giao diện |

## 7. Cài đặt thư viện

Ứng dụng sử dụng hai thư viện bổ sung:

```json
{
  "dependencies": {
    "@react-native-async-storage/async-storage": "2.2.0",
    "expo-clipboard": "~56.0.4"
  }
}
```

AppState, Keyboard, PanResponder và Alert được cung cấp sẵn trong React Native nên không cần cài đặt riêng.

## 8. Cấu trúc mã nguồn

```text
React-Native-BanhMi/
└── Bai03/
    └── Bt06/
        ├── Readme.md
        ├── images/
        │   ├── 01_GiaoDienChinh.png
        │   ├── 02_ThemGhiChu.png
        │   ├── 03_KetQuaThem.png
        │   ├── 04_SuaGhiChu.png
        │   ├── 05_KetQuaSua.png
        │   ├── 06_TimKiem.png
        │   ├── 07_PhanLoai.png
        │   ├── 08_SaoChep.png
        │   ├── 09_DanClipboard.png
        │   ├── 10_VuotPhaiQuanTrong.png
        │   ├── 11_VuotTraiXoa.png
        │   ├── 12_XacNhanXoa.png
        │   ├── 13_KetQuaXoa.png
        │   ├── 14_BanNhapBackground.png
        │   ├── 15_KhoiPhucBanNhap.png
        │   └── 16_KhoiPhucDuLieu.png
        └── offlinenoteapp/
            ├── App.js
            ├── package.json
            ├── components/
            │   ├── Header.js
            │   ├── SearchBar.js
            │   ├── CategoryFilter.js
            │   ├── NoteCard.js
            │   ├── NoteEditor.js
            │   ├── EmptyState.js
            │   └── FloatingButton.js
            └── utils/
                ├── storage.js
                └── theme.js
```

## 9. Mô tả các component

| Component | Chức năng |
|---|---|
| App.js | Điều phối giao diện, quản lý dữ liệu và xử lý các chức năng chính |
| Header.js | Hiển thị tiêu đề, banner vũ trụ, thống kê và AppState |
| SearchBar.js | Nhập từ khóa và tìm kiếm ghi chú |
| CategoryFilter.js | Lựa chọn danh mục ghi chú |
| NoteCard.js | Hiển thị ghi chú, sao chép, xóa và xử lý thao tác vuốt |
| NoteEditor.js | Tạo mới và chỉnh sửa ghi chú |
| EmptyState.js | Hiển thị thông báo khi không có dữ liệu |
| FloatingButton.js | Hiển thị nút thêm ghi chú mới |
| storage.js | Quản lý lưu trữ và khôi phục dữ liệu |
| theme.js | Quản lý màu sắc và các danh mục |

---

## 10. Các đoạn mã nguồn thực hiện

### 10.1. Sử dụng useState quản lý dữ liệu

File: offlinenoteapp/App.js

```jsx
const [notes, setNotes] = useState([]);
const [search, setSearch] = useState('');
const [category, setCategory] = useState('Tất cả');

const [editing, setEditing] = useState(false);
const [draft, setDraft] = useState(createDraft);
const [hasDraft, setHasDraft] = useState(false);
```

Các state được sử dụng để quản lý danh sách ghi chú, từ khóa tìm kiếm, danh mục và nội dung đang soạn thảo.

### 10.2. Lưu dữ liệu bằng AsyncStorage

File: offlinenoteapp/utils/storage.js

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@galaxy_notes_v1';
const DRAFT_KEY = '@galaxy_draft_v1';

export function saveNotes(notes) {
  const data = JSON.stringify(notes);

  return enqueue(() =>
    AsyncStorage.setItem(NOTES_KEY, data)
  );
}
```

Danh sách ghi chú được chuyển đổi thành chuỗi JSON và lưu vào bộ nhớ cục bộ.

### 10.3. Khôi phục dữ liệu ghi chú

```javascript
export async function loadNotes() {
  await queue;

  const data = await AsyncStorage.getItem(NOTES_KEY);

  return data === null ? null : JSON.parse(data);
}
```

Khi ứng dụng khởi động, dữ liệu được đọc từ AsyncStorage và chuyển đổi về dạng mảng ghi chú.

### 10.4. Thêm và chỉnh sửa ghi chú

File: offlinenoteapp/App.js

```javascript
const updatedNotes = [
  note,
  ...notesRef.current.filter(
    (item) => item.id !== note.id
  ),
];

await persistNotes(updatedNotes);
```

Khi thêm mới, chương trình tạo mã ghi chú mới. Khi chỉnh sửa, chương trình thay thế ghi chú có cùng id và lưu lại danh sách.

### 10.5. Tìm kiếm ghi chú

```javascript
const keyword = search.trim().toLowerCase();

const matchesSearch =
  note.title.toLowerCase().includes(keyword) ||
  note.content.toLowerCase().includes(keyword);
```

Chức năng tìm kiếm hỗ trợ tìm theo tiêu đề hoặc nội dung mà không phân biệt chữ hoa và chữ thường.

### 10.6. Phân loại ghi chú

```javascript
const matchesCategory =
  category === 'Tất cả' ||
  (
    category === 'Quan trọng' &&
    note.important
  ) ||
  note.category === category;
```

Người dùng có thể lựa chọn các danh mục:

- Tất cả.
- Quan trọng.
- Học tập.
- Cá nhân.
- Công việc.
- Ý tưởng.

Danh sách ghi chú được cập nhật tương ứng với danh mục đang chọn.

### 10.7. Tự động lưu bản nháp bằng AppState

```javascript
const subscription = AppState.addEventListener(
  'change',
  (nextState) => {
    setAppStatus(nextState);

    if (
      nextState === 'background' ||
      nextState === 'inactive'
    ) {
      if (hasDraftRef.current) {
        saveDraft(draftRef.current)
          .then(() => {
            setStorageStatus(
              '✓ Đã tự động lưu bản nháp'
            );
          })
          .catch(() => {
            setStorageStatus(
              'Không thể lưu bản nháp'
            );
          });
      }
    }
  }
);
```

AppState giúp nhận biết khi người dùng chuyển ứng dụng sang trạng thái background hoặc inactive. Nội dung đang soạn được lưu lại bằng AsyncStorage.

Ứng dụng cũng lưu bản nháp trong quá trình nhập để giảm nguy cơ mất dữ liệu khi đóng ứng dụng đột ngột.

### 10.8. Khôi phục bản nháp

```javascript
const savedDraft = await loadDraft();

if (savedDraft) {
  draftRef.current = savedDraft;
  hasDraftRef.current = true;
  editingRef.current = true;

  setDraft(savedDraft);
  setHasDraft(true);
  setEditing(true);
  setRestored(true);

  setStorageStatus(
    '✓ Đã khôi phục bản nháp'
  );
}
```

Khi mở lại ứng dụng, chương trình kiểm tra dữ liệu bản nháp và khôi phục màn hình soạn thảo nếu có nội dung chưa hoàn thành.

### 10.9. Sao chép nội dung bằng Clipboard

```javascript
const result =
  await Clipboard.setStringAsync(content);

if (result === false) {
  throw new Error('Clipboard error');
}

Keyboard.dismiss();

notify('✓ Đã sao chép nội dung');
```

Nội dung ghi chú được đưa vào bảng nhớ tạm để người dùng có thể dán lại khi cần.

### 10.10. Dán nội dung từ Clipboard

```javascript
const text = await Clipboard.getStringAsync();

const currentContent =
  draftRef.current.content;

updateDraft(
  'content',
  currentContent
    ? currentContent + '\n' + text
    : text
);
```

Nội dung trong bảng nhớ tạm được đọc và bổ sung vào ô soạn thảo ghi chú.

### 10.11. Quản lý bàn phím bằng Keyboard

```javascript
Keyboard.dismiss();
```

Bàn phím được tự động ẩn khi người dùng lưu, sao chép hoặc thực hiện các thao tác phù hợp, giúp giao diện dễ quan sát hơn.

### 10.12. Xử lý thao tác vuốt bằng PanResponder

File: offlinenoteapp/components/NoteCard.js

```javascript
onMoveShouldSetPanResponder: (_, g) =>
  Math.abs(g.dx) > 12 &&
  Math.abs(g.dx) > Math.abs(g.dy) * 1.3,

onPanResponderMove: (_, g) => {
  translateX.setValue(
    Math.max(-125, Math.min(125, g.dx))
  );
},

onPanResponderRelease: (_, g) => {
  resetPosition();

  const current = callbacks.current;

  if (g.dx < -80) {
    current.onDelete(current.note);
  } else if (g.dx > 80) {
    current.onImportant(current.note.id);
  }
},
```

PanResponder nhận diện hướng và khoảng cách vuốt của người dùng.

- Vuốt sang trái: Mở hộp thoại xác nhận xóa.
- Vuốt sang phải: Thay đổi trạng thái quan trọng của ghi chú.

### 10.13. Đánh dấu ghi chú quan trọng

```javascript
const updatedNotes = notesRef.current.map(
  (note) =>
    note.id === id
      ? {
          ...note,
          important: !note.important,
        }
      : note
);

await persistNotes(updatedNotes);
```

Khi ghi chú được đánh dấu quan trọng, biểu tượng ngôi sao chuyển sang màu vàng và số lượng ghi chú quan trọng được cập nhật.

### 10.14. Xác nhận trước khi xóa bằng Alert

```javascript
Alert.alert(title, description, [
  {
    text: 'Hủy',
    style: 'cancel',
  },
  {
    text: actionLabel,
    style: 'destructive',
    onPress: action,
  },
]);
```

Hộp thoại xác nhận giúp tránh trường hợp người dùng vô tình xóa ghi chú.

Trên điện thoại, ứng dụng sử dụng Alert. Trên trình duyệt Web, ứng dụng sử dụng Modal để hiển thị hộp thoại xác nhận tương ứng.

### 10.15. Xóa ghi chú

```javascript
const updatedNotes =
  notesRef.current.filter(
    (item) => item.id !== note.id
  );

await persistNotes(updatedNotes);

notify('✓ Đã xóa ghi chú');
```

Sau khi người dùng xác nhận, ghi chú được loại bỏ khỏi danh sách và dữ liệu mới được lưu vào AsyncStorage.

---

## 11. Hình ảnh giao diện và kết quả thực hiện

### 11.1. Giao diện chính của ứng dụng

Màn hình chính hiển thị tiêu đề GALAXY NOTES, banner vũ trụ, thống kê số lượng ghi chú, thanh tìm kiếm, danh mục và danh sách ghi chú.

Các component sử dụng: Header, SearchBar, CategoryFilter, NoteCard và FloatingButton.

![Giao diện chính](images/01_GiaoDienChinh.png)

### 11.2. Thêm ghi chú mới

Người dùng nhấn nút Ghi chú mới để mở màn hình soạn thảo. Tại đây có thể nhập tiêu đề, lựa chọn danh mục và nhập nội dung.

Component sử dụng: NoteEditor.

![Thêm ghi chú mới](images/02_ThemGhiChu.png)

### 11.3. Kết quả thêm ghi chú

Sau khi nhấn Lưu ghi chú, dữ liệu được đưa vào danh sách và lưu trữ bằng AsyncStorage. Tổng số ghi chú được cập nhật.

Component sử dụng: Header và NoteCard.

![Kết quả thêm ghi chú](images/03_KetQuaThem.png)

### 11.4. Chỉnh sửa ghi chú

Người dùng chọn một ghi chú đã có để thay đổi tiêu đề, nội dung hoặc danh mục.

Component sử dụng: NoteEditor.

![Chỉnh sửa ghi chú](images/04_SuaGhiChu.png)

### 11.5. Kết quả chỉnh sửa ghi chú

Ghi chú hiển thị thông tin sau khi được chỉnh sửa. Dữ liệu mới thay thế dữ liệu cũ trong AsyncStorage.

Component sử dụng: NoteCard.

![Kết quả chỉnh sửa](images/05_KetQuaSua.png)

### 11.6. Tìm kiếm ghi chú

Khi nhập từ khóa vào thanh tìm kiếm, ứng dụng lọc danh sách theo tiêu đề hoặc nội dung ghi chú.

Component sử dụng: SearchBar và NoteCard.

![Tìm kiếm ghi chú](images/06_TimKiem.png)

### 11.7. Phân loại ghi chú

Người dùng lựa chọn danh mục để hiển thị những ghi chú phù hợp. Nếu không có kết quả, ứng dụng hiển thị thông báo Không tìm thấy ghi chú.

Component sử dụng: CategoryFilter, NoteCard và EmptyState.

![Phân loại ghi chú](images/07_PhanLoai.png)

### 11.8. Sao chép nội dung ghi chú

Nhấn nút Sao chép để đưa nội dung ghi chú vào bảng nhớ tạm. Ứng dụng hiển thị thông báo sau khi thực hiện.

API sử dụng: Clipboard và Keyboard.

![Sao chép ghi chú](images/08_SaoChep.png)

### 11.9. Dán nội dung từ Clipboard

Tại màn hình soạn thảo, nhấn nút Dán Clipboard để đưa nội dung đã sao chép vào ô nhập.

Khi sử dụng trên trình duyệt Chrome, cần cấp quyền Bảng nhớ tạm cho trang chạy ứng dụng Expo Snack.

API sử dụng: Clipboard.

![Dán nội dung Clipboard](images/09_DanClipboard.png)

### 11.10. Vuốt sang phải đánh dấu quan trọng

Thực hiện thao tác vuốt sang phải trên thẻ ghi chú. Trạng thái quan trọng được cập nhật và biểu tượng ngôi sao hiển thị màu vàng khi được đánh dấu.

API sử dụng: PanResponder, Animated và AsyncStorage.

![Vuốt phải đánh dấu quan trọng](images/10_VuotPhaiQuanTrong.png)

### 11.11. Vuốt sang trái để xóa

Thực hiện thao tác vuốt sang trái trên thẻ ghi chú để kích hoạt chức năng xóa.

API sử dụng: PanResponder và Animated.

![Vuốt trái để xóa](images/11_VuotTraiXoa.png)

### 11.12. Hộp thoại xác nhận xóa

Trước khi xóa ghi chú, ứng dụng hiển thị hộp thoại xác nhận. Người dùng có thể lựa chọn Hủy hoặc Xóa.

API sử dụng: Alert trên điện thoại và Modal trên Web.

![Hộp thoại xác nhận xóa](images/12_XacNhanXoa.png)

### 11.13. Kết quả xóa ghi chú

Sau khi xác nhận xóa, danh sách ghi chú và số lượng ghi chú được cập nhật.

API sử dụng: AsyncStorage.

![Kết quả xóa ghi chú](images/13_KetQuaXoa.png)

### 11.14. Tự động lưu bản nháp khi xuống background

Người dùng đang soạn nội dung ghi chú nhưng chưa nhấn Lưu. Khi chuyển ứng dụng xuống background, AppState phát hiện sự thay đổi trạng thái và lưu nội dung đang soạn.

API sử dụng: AppState và AsyncStorage.

![Tự động lưu bản nháp Background](images/14_BanNhapBackground.png)

### 11.15. Khôi phục nội dung đang soạn

Khi mở lại ứng dụng, dữ liệu bản nháp được đọc từ AsyncStorage và hiển thị lại trên màn hình soạn thảo.

API sử dụng: AsyncStorage.

![Khôi phục bản nháp](images/15_KhoiPhucBanNhap.png)

### 11.16. Khôi phục dữ liệu sau khi đóng ứng dụng

Kiểm tra danh sách ghi chú sau khi đóng và mở lại ứng dụng. Nội dung, danh mục và trạng thái quan trọng của ghi chú được lưu trữ trên thiết bị.

API sử dụng: AsyncStorage.

![Khôi phục dữ liệu](images/16_KhoiPhucDuLieu.png)

---

## 12. Bảng kiểm thử ứng dụng

| STT | Thao tác kiểm thử | Kết quả mong đợi | Ảnh minh chứng |
|---|---|---|---|
| 1 | Mở ứng dụng | Hiển thị giao diện chính | 01 |
| 2 | Nhập ghi chú mới | Hiển thị dữ liệu đang soạn | 02 |
| 3 | Nhấn Lưu ghi chú | Thêm ghi chú vào danh sách | 03 |
| 4 | Chỉnh sửa ghi chú | Cho phép thay đổi thông tin | 04 |
| 5 | Lưu ghi chú đã sửa | Hiển thị dữ liệu mới | 05 |
| 6 | Nhập từ khóa tìm kiếm | Lọc ghi chú phù hợp | 06 |
| 7 | Chọn danh mục | Hiển thị ghi chú theo danh mục | 07 |
| 8 | Nhấn Sao chép | Nội dung được đưa vào Clipboard | 08 |
| 9 | Nhấn Dán Clipboard | Nội dung xuất hiện trong ô nhập | 09 |
| 10 | Vuốt sang phải | Cập nhật trạng thái quan trọng | 10 |
| 11 | Vuốt sang trái | Kích hoạt yêu cầu xóa | 11 |
| 12 | Xác nhận xóa | Hiển thị hộp thoại xác nhận | 12 |
| 13 | Nhấn Xóa | Ghi chú biến mất khỏi danh sách | 13 |
| 14 | Chuyển xuống background | Tự động lưu bản nháp | 14 |
| 15 | Mở lại ứng dụng | Khôi phục bản nháp | 15 |
| 16 | Đóng và mở lại ứng dụng | Khôi phục dữ liệu đã lưu | 16 |

Kết quả thực hiện được minh họa thông qua các ảnh chạy thử trong thư mục images.

## 13. Hướng dẫn chạy ứng dụng

### 13.1. Chạy trên Expo Snack

Bước 1: Truy cập đường dẫn:

https://snack.expo.dev/@dotrungngocbao/offlinenoteapp

Bước 2: Chọn chế độ Web để chạy trên trình duyệt.

Bước 3: Chờ ứng dụng khởi tạo dữ liệu.

Bước 4: Thực hiện các chức năng thêm, sửa, xóa, tìm kiếm và phân loại ghi chú.

Bước 5: Kiểm tra chức năng Clipboard và thao tác vuốt.

### 13.2. Chạy trên điện thoại bằng Expo Go

- Cài đặt Expo Go tương thích với SDK của ứng dụng.
- Mở ứng dụng trên Expo Snack.
- Chọn My Device.
- Quét mã QR để mở ứng dụng trên điện thoại.
- Kiểm tra các chức năng quản lý ghi chú.
- Kiểm tra AppState bằng cách chuyển ứng dụng xuống background.
- Đóng và mở lại ứng dụng để kiểm tra khả năng khôi phục dữ liệu.

### 13.3. Chạy trên máy tính bằng Expo

Chuẩn bị môi trường Node.js và tạo dự án Expo tương thích với SDK đang sử dụng.

Sao chép App.js, thư mục components và utils từ offlinenoteapp vào dự án.

Cài đặt các thư viện cần thiết:

```bash
npx expo install @react-native-async-storage/async-storage
npx expo install expo-clipboard
```

Khởi động ứng dụng:

```bash
npx expo start
```

Chạy ứng dụng trên Web:

```bash
npx expo start --web
```

## 14. Xử lý các vấn đề trong quá trình thực hiện

### 14.1. Lỗi không tìm thấy SearchBar

Nguyên nhân: Đặt sai tên tập tin SearchBar.js thành SearchBar.jsv.

Cách xử lý: Đổi lại tên tập tin thành SearchBar.js và kiểm tra đường dẫn import.

```javascript
import SearchBar from './components/SearchBar';
```

### 14.2. Lỗi cú pháp trong App.js

Nguyên nhân: Có ký tự thừa trong phần StyleSheet.

Cách xử lý: Kiểm tra và sửa lại đoạn mã bị lỗi, đảm bảo các dấu ngoặc và dấu phẩy đúng cú pháp JavaScript.

### 14.3. Lỗi quyền truy cập Clipboard

Nguyên nhân: Trình duyệt chưa cấp quyền đọc bảng nhớ tạm.

Cách xử lý:

- Mở ứng dụng Web trong cửa sổ riêng.
- Mở phần cài đặt quyền trang web.
- Bật quyền Bảng nhớ tạm.
- Tải lại trang và thực hiện lại thao tác sao chép, dán.

### 14.4. Danh mục bị khuất trên màn hình nhỏ

Nguyên nhân: Thanh danh mục có nhiều mục hơn chiều rộng màn hình.

Cách xử lý: Sử dụng ScrollView horizontal để cuộn ngang và lựa chọn các danh mục còn lại.

## 15. Đánh giá mức độ đáp ứng yêu cầu

| Yêu cầu | Đoạn mã hoặc component | Minh chứng |
|---|---|---|
| Thêm, sửa ghi chú | App.js, NoteEditor.js | Ảnh 02–05 |
| Tìm kiếm | SearchBar.js, App.js | Ảnh 06 |
| Phân loại | CategoryFilter.js | Ảnh 07 |
| Sao chép và dán Clipboard | App.js, NoteEditor.js | Ảnh 08–09 |
| Vuốt phải đánh dấu quan trọng | NoteCard.js | Ảnh 10 |
| Vuốt trái để xóa | NoteCard.js | Ảnh 11 |
| Xác nhận trước khi xóa | Alert, Modal | Ảnh 12 |
| Xóa ghi chú | App.js | Ảnh 13 |
| Tự động lưu bản nháp | AppState, AsyncStorage | Ảnh 14 |
| Khôi phục bản nháp | storage.js, App.js | Ảnh 15 |
| Lưu trữ dữ liệu Offline | AsyncStorage | Ảnh 16 |
| Quản lý bàn phím | Keyboard.dismiss() | App.js |
| Link ứng dụng Expo | Expo Snack | Mục 2 |
| Mã nguồn và các component | offlinenoteapp | Mục 8–10 |
| Hình ảnh thay đổi giao diện | images | Mục 11 |

## 16. Kết luận

Thông qua bài thực hành xây dựng ứng dụng quản lý ghi chú Offline, em đã vận dụng các kiến thức về component, state, xử lý sự kiện và các API của React Native để phát triển ứng dụng GALAXY NOTES.

Ứng dụng được triển khai các chức năng thêm, sửa, xóa, tìm kiếm, phân loại ghi chú, sao chép và dán nội dung, đánh dấu ghi chú quan trọng, tự động lưu và khôi phục bản nháp.

Việc sử dụng AsyncStorage giúp dữ liệu được lưu trực tiếp trên thiết bị mà không cần hệ thống máy chủ. AppState giúp theo dõi trạng thái ứng dụng và hỗ trợ lưu nội dung đang soạn.

Bài thực hành giúp em hiểu rõ hơn cách kết hợp các API, tổ chức mã nguồn, xử lý lỗi và kiểm thử ứng dụng trên trình duyệt cũng như điện thoại.

---

**Sinh viên thực hiện: Đỗ Trung Ngọc Bảo**

**Bài tập 06 – OfflineNoteApp**

**🪐 GALAXY NOTES – YOUR PERSONAL SPACE**
