
# BÀI TẬP 02 – ỨNG DỤNG SỔ TAY CÁ NHÂN

# NEON CYBER 2077 – NOTEBOOKAPP

## 1. Thông tin sinh viên

- Họ tên: Đỗ Trung Ngọc Bảo
- Email: cdcntt18a05@edulabit.com
- Tên ứng dụng: NotebookApp
- Bài 4: Cơ sở dữ liệu và lưu trữ trên thiết bị di động.
- Giao diện: NEON CYBER 2077.

## 2. Link ứng dụng Expo Snack

[NotebookApp](THAY_LINK_EXPO_CUA_BAN)

## 3. Giới thiệu ứng dụng

NotebookApp là ứng dụng sổ tay cá nhân được xây dựng
bằng React Native, hỗ trợ quản lý ghi chú, tìm kiếm,
phân loại, sao lưu và khôi phục dữ liệu.

Giao diện được thiết kế theo phong cách Cyberpunk,
kết hợp màu vàng neon, xanh cyan và nền đen,
tạo cảm giác hiện đại và nổi bật.

Ứng dụng sử dụng Expo FileSystem để lưu tệp JSON
trên Android và iOS, đồng thời hỗ trợ localStorage
khi chạy trên Web.

## 4. Chức năng ứng dụng

- Thêm ghi chú mới.
- Chỉnh sửa ghi chú.
- Xóa ghi chú có xác nhận.
- Tìm kiếm theo mã, tiêu đề và nội dung.
- Phân loại ghi chú theo danh mục.
- Hiển thị danh sách bằng FlatList.
- Tự động tạo mã ghi chú.
- Tự động cập nhật ngày chỉnh sửa.
- Thống kê số lượng ghi chú theo từng danh mục.
- Lưu dữ liệu vào notes.json trên thiết bị.
- Đọc dữ liệu khi khởi động ứng dụng.
- Sao lưu dữ liệu vào notes_backup.json.
- Khôi phục dữ liệu từ bản sao lưu.
- Xóa toàn bộ dữ liệu chính.
- Xử lý trường hợp tệp không tồn tại.
- Xử lý dữ liệu JSON không hợp lệ.
- Tạo 10 ghi chú mẫu để kiểm thử.
- Xem nội dung dữ liệu JSON.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- Expo FileSystem
- JavaScript
- JSON
- React Hooks
- Animated API
- LocalStorage (dành cho Web)

## 6. Cấu trúc thư mục

```text
Bt02/
├── App.js
├── NoteCard.js
├── noteStorage.js
├── package.json
├── Readme.md
└── images/
    ├── 01_GiaoDienBanDau.png
    ├── ...
    └── 16_NoiDungFileJSON.png
```

## 7. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Mở đường dẫn Expo Snack.
2. Chọn Android, iOS hoặc Web.
3. Chờ ứng dụng khởi động.
4. Thực hiện các chức năng quản lý ghi chú.

### Cài đặt thư viện trên máy tính

Trong project Expo đã được khởi tạo:

```bash
npx expo install expo-file-system
```

### Khởi chạy

```bash
npx expo start
```

Lưu ý: Sử dụng Android hoặc iOS để kiểm thử
chức năng đọc và ghi tệp bằng Expo FileSystem.

## 8. Các component

| Component | Chức năng |
|---|---|
| CyberHeader | Hiển thị tiêu đề và thông tin sinh viên |
| CategoryStats | Thống kê ghi chú theo danh mục |
| CyberButton | Hiển thị các nút chức năng |
| NoteCard | Hiển thị thông tin từng ghi chú |
| FlatList | Hiển thị danh sách ghi chú |
| TextInput | Nhập nội dung và tìm kiếm |
| Modal | Hiển thị xác nhận và thông báo |
| Animated.View | Tạo hiệu ứng xuất hiện |
| App | Quản lý trạng thái và chức năng |

## 9. Các đoạn mã nguồn quan trọng

### 9.1. Khai báo thư viện FileSystem

```javascript
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
```

### 9.2. Khai báo tên tệp dữ liệu

```javascript
const MAIN = 'notes.json';
const BACKUP = 'notes_backup.json';
```

### 9.3. Đường dẫn lưu trữ

```javascript
return FileSystem.documentDirectory + name;
```

### 9.4. Quản lý trạng thái

```javascript
const [notes, setNotes] = useState([]);
const [search, setSearch] = useState('');
const [filter, setFilter] = useState('Tất cả');
```

### 9.5. Cấu trúc ghi chú

```javascript
const note = {
  id: editingId || createId(notes),
  title: form.title.trim(),
  content: form.content.trim(),
  category: form.category,
  updatedAt: new Date().toISOString(),
};
```

Mỗi ghi chú gồm đầy đủ mã, tiêu đề, nội dung,
danh mục và ngày cập nhật.

### 9.6. Thêm ghi chú

```javascript
const updated = [note, ...notes];

await saveNotes(updated);
setNotes(updated);
```

### 9.7. Chỉnh sửa ghi chú

```javascript
const updated = notes.map(item =>
  item.id === editingId ? note : item
);

await saveNotes(updated);
setNotes(updated);
```

### 9.8. Xóa ghi chú

```javascript
const updated = notes.filter(
  note => note.id !== request.noteId
);

await saveNotes(updated);
setNotes(updated);
```

### 9.9. Tìm kiếm và lọc danh mục

```javascript
const matchCategory =
  filter === 'Tất cả' ||
  note.category === filter;

const matchKeyword = normalize(
  note.id + ' ' +
  note.title + ' ' +
  note.content + ' ' +
  note.category
).includes(keyword);

return matchCategory && matchKeyword;
```

### 9.10. Hiển thị danh sách bằng FlatList

```jsx
<FlatList
  data={filteredNotes}
  keyExtractor={item => item.id}
  renderItem={({ item }) => (
    <NoteCard
      note={item}
      onEdit={openEdit}
      onDelete={handleDelete}
      disabled={busy || storageError}
    />
  )}
/>
```

### 9.11. Thống kê danh mục

```javascript
const count = notes.filter(
  note => note.category === category
).length;
```

### 9.12. Ghi dữ liệu vào tệp JSON

```javascript
await FileSystem.writeAsStringAsync(
  nativePath(name),
  raw
);
```

Chuyển danh sách ghi chú sang chuỗi JSON:

```javascript
JSON.stringify(notes, null, 2);
```

### 9.13. Đọc dữ liệu từ tệp

```javascript
const uri = nativePath(name);
const info = await FileSystem.getInfoAsync(uri);

return info.exists
  ? await FileSystem.readAsStringAsync(uri)
  : null;
```

### 9.14. Đọc dữ liệu khi khởi động

```javascript
useEffect(() => {
  initialize();
}, []);
```

### 9.15. Sao lưu dữ liệu

```javascript
export async function backupNotes(notes) {
  await writeJSON(BACKUP, notes);
  return notes.length;
}
```

### 9.16. Khôi phục dữ liệu

```javascript
export async function restoreNotes() {
  const notes = await readJSON(BACKUP);

  if (notes === null) {
    throw new Error('Chưa có bản sao lưu.');
  }

  await writeJSON(MAIN, notes);
  return notes;
}
```

### 9.17. Xóa toàn bộ dữ liệu chính

```javascript
export async function clearNotes() {
  await saveNotes([]);
  return [];
}
```

Bản sao lưu vẫn được giữ nguyên để khôi phục.

### 9.18. Xử lý tệp không tồn tại

```javascript
if (notes === null) {
  await writeJSON(MAIN, []);

  return {
    notes: [],
    created: true,
  };
}
```

### 9.19. Xử lý JSON không hợp lệ

```javascript
try {
  data = JSON.parse(raw);
} catch {
  throw new Error(
    'Tệp JSON không đúng định dạng.'
  );
}
```

Ứng dụng kiểm tra thêm cấu trúc ghi chú,
danh mục, ngày cập nhật và mã bị trùng.

### 9.20. Hỗ trợ lưu trữ trên Web

```javascript
if (Platform.OS === 'web') {
  globalThis.localStorage.setItem(
    PREFIX + name,
    raw
  );

  return;
}
```

Chế độ Web lưu chuỗi JSON trong trình duyệt.
Chế độ Android/iOS sử dụng tệp JSON thật.

## 10. Hình ảnh minh chứng

### Ảnh 01 – Giao diện ban đầu

Hiển thị giao diện NEON CYBER 2077 và bảng thống kê.

![Ảnh 01](images/01_GiaoDienBanDau.png)

### Ảnh 02 – Form thêm ghi chú

Nhập tiêu đề, nội dung và lựa chọn danh mục.

![Ảnh 02](images/02_FormThemGhiChu.png)

### Ảnh 03 – Thêm ghi chú thành công

Hiển thị thông báo kết quả thêm ghi chú.

![Ảnh 03](images/03_ThemGhiChuThanhCong.png)

### Ảnh 04 – Form sửa ghi chú

Hiển thị thông tin ghi chú cần chỉnh sửa.

![Ảnh 04](images/04_FormSuaGhiChu.png)

### Ảnh 05 – Sửa ghi chú thành công

Thông báo cập nhật ghi chú.

![Ảnh 05](images/05_SuaGhiChuThanhCong.png)

### Ảnh 06 – Xác nhận xóa

Hộp thoại xác nhận trước khi xóa.

![Ảnh 06](images/06_XacNhanXoa.png)

### Ảnh 07 – Xóa ghi chú thành công

Hiển thị kết quả xóa ghi chú.

![Ảnh 07](images/07_XoaGhiChuThanhCong.png)

### Ảnh 08 – Tạo 10 ghi chú mẫu

Tạo dữ liệu phục vụ kiểm thử ứng dụng.

![Ảnh 08](images/08_Tao10GhiChu.png)

### Ảnh 09 – Tìm kiếm ghi chú

Tìm kiếm ghi chú theo từ khóa.

![Ảnh 09](images/09_TimKiemGhiChu.png)

### Ảnh 10 – Lọc và thống kê danh mục

Hiển thị ghi chú theo danh mục đã chọn.

![Ảnh 10](images/10_LocVaThongKeDanhMuc.png)

### Ảnh 11 – Sao lưu thành công

Thực hiện sao lưu 10 ghi chú.

![Ảnh 11](images/11_SaoLuuThanhCong.png)

### Ảnh 12 – Xóa toàn bộ dữ liệu

Kiểm tra dữ liệu chính sau khi xóa,
bản sao lưu vẫn được giữ nguyên.

![Ảnh 12](images/12_XoaToanBoDuLieu.png)

### Ảnh 13 – Khôi phục thành công

Khôi phục ghi chú từ bản sao lưu.

![Ảnh 13](images/13_KhoiPhucThanhCong.png)

### Ảnh 14 – Danh sách sau khi khôi phục

Kiểm tra danh sách ghi chú đã được khôi phục.

![Ảnh 14](images/14_DanhSachSauKhoiPhuc.png)

### Ảnh 15 – Mở lại ứng dụng

Kiểm tra khả năng lưu trữ dữ liệu lâu dài.

![Ảnh 15](images/15_MoLaiVanConDuLieu.png)

### Ảnh 16 – Nội dung dữ liệu JSON

Kiểm tra cấu trúc dữ liệu ghi chú.

![Ảnh 16](images/16_NoiDungFileJSON.png)

## 11. Kiểm thử ứng dụng

| STT | Chức năng kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Thêm ghi chú | Xuất hiện ghi chú mới |
| 2 | Sửa ghi chú | Cập nhật nội dung |
| 3 | Xóa ghi chú | Loại bỏ ghi chú |
| 4 | Tìm kiếm | Hiển thị kết quả phù hợp |
| 5 | Lọc danh mục | Hiển thị đúng danh mục |
| 6 | Thống kê | Đếm đúng số ghi chú |
| 7 | Tạo 10 ghi chú | Có đủ dữ liệu mẫu |
| 8 | Sao lưu | Lưu 10 ghi chú |
| 9 | Xóa toàn bộ | Dữ liệu chính còn 0 |
| 10 | Khôi phục | Khôi phục 10 ghi chú |
| 11 | Mở lại ứng dụng | Dữ liệu vẫn còn |
| 12 | Xem JSON | Hiển thị cấu trúc dữ liệu |
| 13 | Tệp không tồn tại | Khởi tạo dữ liệu mới |
| 14 | JSON không hợp lệ | Hiển thị thông báo lỗi |

## 12. Quy trình kiểm thử sao lưu và khôi phục

| Thao tác | Dữ liệu chính | Bản sao lưu |
|---|---:|---:|
| Tạo 10 ghi chú | 10 | Chưa có |
| Sao lưu dữ liệu | 10 | 10 |
| Xóa toàn bộ | 0 | 10 |
| Khôi phục dữ liệu | 10 | 10 |
| Mở lại ứng dụng | 10 | 10 |

Bảng trên mô tả kết quả mong đợi của quy trình
kiểm thử. Hình ảnh minh chứng thể hiện kết quả
thực hiện trên môi trường chạy ứng dụng.

## 13. Kết luận

Qua bài thực hành, em hiểu được cách xây dựng
ứng dụng quản lý ghi chú bằng React Native,
sử dụng FlatList để hiển thị danh sách và
Expo FileSystem để đọc, ghi dữ liệu JSON.

Bài thực hành giúp em nắm được cách sao lưu,
khôi phục dữ liệu, xử lý lỗi lưu trữ và
xây dựng giao diện ứng dụng cá nhân.

---

**NEON CYBER 2077**

**Developed by Đỗ Trung Ngọc Bảo**
