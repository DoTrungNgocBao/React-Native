
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

export const CATEGORIES = [
  'Học tập',
  'Công việc',
  'Cá nhân',
  'Ý tưởng',
];

const MAIN = 'notes.json';
const BACKUP = 'notes_backup.json';
const PREFIX = 'NotebookApp.neon2077.';

// Đường dẫn tệp trên Android và iOS
function nativePath(name) {
  if (!FileSystem.documentDirectory) {
    throw new Error(
      'Không tìm thấy thư mục lưu trữ trên thiết bị.'
    );
  }

  return FileSystem.documentDirectory + name;
}

// Đọc dữ liệu trên Web hoặc điện thoại
async function readRaw(name) {
  if (Platform.OS === 'web') {
    return globalThis.localStorage.getItem(
      PREFIX + name
    );
  }

  const uri = nativePath(name);

  const info = await FileSystem.getInfoAsync(uri);

  return info.exists
    ? await FileSystem.readAsStringAsync(uri)
    : null;
}

// Ghi dữ liệu trên Web hoặc điện thoại
async function writeRaw(name, raw) {
  if (Platform.OS === 'web') {
    globalThis.localStorage.setItem(
      PREFIX + name,
      raw
    );

    return;
  }

  await FileSystem.writeAsStringAsync(
    nativePath(name),
    raw
  );
}

// Kiểm tra dữ liệu ghi chú
export function validateNotes(data) {
  if (!Array.isArray(data)) {
    throw new Error(
      'Dữ liệu JSON phải là một danh sách.'
    );
  }

  const ids = new Set();

  for (const n of data) {
    if (
      !n ||
      typeof n.id !== 'string' ||
      !n.id.trim() ||
      typeof n.title !== 'string' ||
      !n.title.trim() ||
      typeof n.content !== 'string' ||
      !n.content.trim() ||
      !CATEGORIES.includes(n.category) ||
      typeof n.updatedAt !== 'string' ||
      Number.isNaN(Date.parse(n.updatedAt)) ||
      ids.has(n.id)
    ) {
      throw new Error(
        'Dữ liệu ghi chú không hợp lệ hoặc trùng mã.'
      );
    }

    ids.add(n.id);
  }

  return data;
}

// Đọc dữ liệu JSON
async function readJSON(name) {
  const raw = await readRaw(name);

  if (raw === null) {
    return null;
  }

  let data;

  try {
    data = JSON.parse(raw);

  } catch {
    throw new Error(
      'Tệp JSON không đúng định dạng.'
    );
  }

  return validateNotes(data);
}

// Ghi dữ liệu JSON
async function writeJSON(name, notes) {
  validateNotes(notes);

  await writeRaw(
    name,
    JSON.stringify(notes, null, 2)
  );
}

// Đọc dữ liệu khi khởi động
export async function loadNotes() {
  const notes = await readJSON(MAIN);

  if (notes === null) {
    await writeJSON(MAIN, []);

    return {
      notes: [],
      created: true,
    };
  }

  return {
    notes,
    created: false,
  };
}

// Lưu danh sách ghi chú
export async function saveNotes(notes) {
  await writeJSON(MAIN, notes);

  return notes;
}

// Sao lưu dữ liệu
export async function backupNotes(notes) {
  await writeJSON(BACKUP, notes);

  return notes.length;
}

// Đọc bản sao lưu
export async function getBackup() {
  return await readJSON(BACKUP);
}

// Khôi phục dữ liệu
export async function restoreNotes() {
  const notes = await readJSON(BACKUP);

  if (notes === null) {
    throw new Error(
      'Chưa có bản sao lưu.'
    );
  }

  await writeJSON(MAIN, notes);

  return notes;
}

// Xóa dữ liệu chính, giữ lại bản sao lưu
export async function clearNotes() {
  await saveNotes([]);

  return [];
}

// Xem nội dung JSON
export async function inspectNotesFile() {
  const raw = await readRaw(MAIN);

  if (raw === null) {
    throw new Error(
      'Chưa có dữ liệu notes.json.'
    );
  }

  return raw;
}
