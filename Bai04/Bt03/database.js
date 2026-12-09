
import * as SQLite from 'expo-sqlite';

let databasePromise;

async function initializeDatabase() {
  const db = await SQLite.openDatabaseAsync(
    'cyber_student_x.db'
  );

  try {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS classes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL COLLATE NOCASE UNIQUE
      );

      CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        class_id INTEGER NOT NULL,
        code TEXT NOT NULL COLLATE NOCASE UNIQUE,
        fullname TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        score REAL NOT NULL CHECK(score BETWEEN 0 AND 10),
        FOREIGN KEY (class_id)
          REFERENCES classes(id) ON DELETE RESTRICT
      );
    `);

    const version = await db.getFirstAsync(
      'PRAGMA user_version'
    );

    // Chỉ tạo dữ liệu mẫu lần đầu tiên
    if (version.user_version === 0) {
      await db.withTransactionAsync(async () => {
        const classNames = [
          'CD-CNTT18A',
          'CD-QTKD18A',
          'CD-KT18A',
        ];

        const ids = [];

        for (const name of classNames) {
          await db.runAsync(
            'INSERT OR IGNORE INTO classes (name) VALUES (?)',
            [name]
          );

          const item = await db.getFirstAsync(
            'SELECT id FROM classes WHERE name = ?',
            [name]
          );

          ids.push(item.id);
        }

        const names = [
          'Đỗ Trung Ngọc Bảo',
          'Rah Lan Thiên',
          'Võ Thành Phúc',
          'Nguyễn Hoàng Minh',
          'Lê Thanh Tùng',
          'Phạm Gia Huy',
          'Trần Quốc Khánh',
          'Nguyễn Minh Khang',
          'Lê Ngọc Anh',
          'Trần Bảo Châu',
          'Phạm Thanh Hà',
          'Nguyễn Hải Yến',
          'Lê Minh Tuấn',
          'Vũ Hoàng Long',
          'Đặng Phương Linh',
          'Nguyễn Gia Bảo',
          'Trần Ngọc Mai',
          'Lê Quốc Hưng',
          'Phạm Minh Thư',
          'Đặng Anh Khoa',
        ];

        const scores = [
          8.8, 8.5, 9.0, 7.5, 8.2,
          9.4, 6.8, 8.0, 7.2, 8.6,
          9.1, 6.5, 7.9, 8.3, 9.2,
          7.4, 8.1, 6.9, 9.3, 7.6,
        ];

        const codes = [
          'CD-CNTT18A05',
          'CD-CNTT18A30',
          'CD-CNTT18A22',
        ];

        for (let i = 0; i < names.length; i++) {
          const group = i < 8 ? 0 : i < 15 ? 1 : 2;

          const code =
            codes[i] ||
            `DEMO-${String(i + 1).padStart(3, '0')}`;

          await db.runAsync(
            `INSERT OR IGNORE INTO students
             (class_id, code, fullname, email, phone, score)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
              ids[group],
              code,
              names[i],
              `student${i + 1}@example.com`,
              '0000000000',
              scores[i],
            ]
          );
        }

        await db.execAsync('PRAGMA user_version = 1');
      });
    }

    return db;
  } catch (error) {
    await db.closeAsync().catch(() => {});
    throw error;
  }
}

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = initializeDatabase().catch(error => {
      databasePromise = undefined;
      throw error;
    });
  }

  return databasePromise;
}

// LẤY DANH SÁCH LỚP

export async function getClasses() {
  const db = await getDatabase();

  return db.getAllAsync(`
    SELECT c.id, c.name,
      COUNT(s.id) AS student_count,
      COALESCE(AVG(s.score), 0) AS average_score
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id, c.name
    ORDER BY c.name COLLATE NOCASE
  `);
}

// THÊM VÀ SỬA LỚP

export async function saveClass(name, id = null) {
  const db = await getDatabase();
  const value = String(name || '').trim();

  if (!value) {
    throw new Error('Tên lớp không được để trống.');
  }

  const duplicate = await db.getFirstAsync(
    'SELECT id FROM classes WHERE name = ? AND id != ?',
    [value, id ?? -1]
  );

  if (duplicate) {
    throw new Error('Tên lớp đã tồn tại.');
  }

  if (id != null) {
    await db.runAsync(
      'UPDATE classes SET name = ? WHERE id = ?',
      [value, id]
    );
  } else {
    await db.runAsync(
      'INSERT INTO classes (name) VALUES (?)',
      [value]
    );
  }
}

// XÓA LỚP

export async function deleteClass(id) {
  const db = await getDatabase();

  const row = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM students WHERE class_id = ?',
    [id]
  );

  if (row.total > 0) {
    throw new Error(
      'Lớp vẫn còn sinh viên. Hãy chuyển sinh viên sang lớp khác trước.'
    );
  }

  await db.runAsync(
    'DELETE FROM classes WHERE id = ?',
    [id]
  );
}

// TÌM KIẾM, LỌC VÀ SẮP XẾP

export async function getStudents({
  search = '',
  classId = null,
  sort = 'default',
  rank = 'all',
} = {}) {
  const db = await getDatabase();
  const conditions = [];
  const params = [];

  if (search.trim()) {
    conditions.push(
      '(s.code LIKE ? OR s.fullname LIKE ?)'
    );

    const keyword = `%${search.trim()}%`;
    params.push(keyword, keyword);
  }

  if (classId != null) {
    conditions.push('s.class_id = ?');
    params.push(Number(classId));
  }

  const rankOptions = {
    excellent: 's.score >= 9',
    good: 's.score >= 8 AND s.score < 9',
    fair: 's.score >= 6.5 AND s.score < 8',
    average: 's.score >= 5 AND s.score < 6.5',
    weak: 's.score < 5',
  };

  if (Object.prototype.hasOwnProperty.call(rankOptions, rank)) {
    conditions.push(rankOptions[rank]);
  }

  const sortOptions = {
    default: 's.id ASC',
    nameAsc: 's.fullname COLLATE NOCASE ASC',
    nameDesc: 's.fullname COLLATE NOCASE DESC',
    scoreAsc: 's.score ASC',
    scoreDesc: 's.score DESC',
  };

  const order =
    Object.prototype.hasOwnProperty.call(sortOptions, sort)
      ? sortOptions[sort]
      : sortOptions.default;

  const where = conditions.length
    ? 'WHERE ' + conditions.join(' AND ')
    : '';

  return db.getAllAsync(
    `SELECT s.*, c.name AS class_name
     FROM students s
     JOIN classes c ON c.id = s.class_id
     ${where}
     ORDER BY ${order}, s.id ASC`,
    params
  );
}

// THÊM VÀ SỬA SINH VIÊN

export async function saveStudent(form) {
  const db = await getDatabase();

  const code = String(form.code || '').trim().toUpperCase();
  const fullname = String(form.fullname || '').trim();
  const email = String(form.email || '').trim();
  const phone = String(form.phone || '').trim();
  const rawScore = String(form.score ?? '').trim();
  const score = Number(rawScore.replace(',', '.'));
  const classId = Number(form.class_id);

  if (!code || !fullname) {
    throw new Error('Vui lòng nhập mã và họ tên.');
  }

  if (!/^[A-Z0-9_-]{1,30}$/.test(code)) {
    throw new Error('Mã sinh viên không hợp lệ.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Email không hợp lệ.');
  }

  if (!/^\d{9,11}$/.test(phone)) {
    throw new Error('Số điện thoại phải có 9–11 chữ số.');
  }

  if (
    !rawScore ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 10
  ) {
    throw new Error('Điểm phải nằm trong khoảng 0–10.');
  }

  const cls = await db.getFirstAsync(
    'SELECT id FROM classes WHERE id = ?',
    [classId]
  );

  if (!cls) {
    throw new Error('Vui lòng chọn lớp học.');
  }

  const duplicate = await db.getFirstAsync(
    'SELECT id FROM students WHERE code = ? AND id != ?',
    [code, form.id ?? -1]
  );

  if (duplicate) {
    throw new Error('Mã sinh viên đã tồn tại.');
  }

  const values = [
    classId, code, fullname, email, phone, score,
  ];

  if (form.id != null) {
    await db.runAsync(
      `UPDATE students SET
        class_id = ?, code = ?, fullname = ?,
        email = ?, phone = ?, score = ?
       WHERE id = ?`,
      [...values, form.id]
    );
  } else {
    await db.runAsync(
      `INSERT INTO students
       (class_id, code, fullname, email, phone, score)
       VALUES (?, ?, ?, ?, ?, ?)`,
      values
    );
  }
}

// XÓA SINH VIÊN

export async function deleteStudent(id) {
  const db = await getDatabase();

  await db.runAsync(
    'DELETE FROM students WHERE id = ?',
    [id]
  );
}

// THỐNG KÊ

export async function getStatistics() {
  const db = await getDatabase();

  const totals = await db.getFirstAsync(`
    SELECT COUNT(*) AS total,
      COALESCE(AVG(score), 0) AS average,
      COALESCE(SUM(
        CASE WHEN score >= 8 THEN 1 ELSE 0 END
      ), 0) AS high_score
    FROM students
  `);

  const classes = await getClasses();

  const top = await db.getAllAsync(`
    SELECT s.*, c.name AS class_name
    FROM students s
    JOIN classes c ON c.id = s.class_id
    ORDER BY s.score DESC, s.id ASC
    LIMIT 5
  `);

  const ranks = await db.getFirstAsync(`
    SELECT
      COALESCE(SUM(CASE WHEN score >= 9
        THEN 1 ELSE 0 END), 0) AS excellent,
      COALESCE(SUM(CASE WHEN score >= 8 AND score < 9
        THEN 1 ELSE 0 END), 0) AS good,
      COALESCE(SUM(CASE WHEN score >= 6.5 AND score < 8
        THEN 1 ELSE 0 END), 0) AS fair,
      COALESCE(SUM(CASE WHEN score >= 5 AND score < 6.5
        THEN 1 ELSE 0 END), 0) AS average,
      COALESCE(SUM(CASE WHEN score < 5
        THEN 1 ELSE 0 END), 0) AS weak
    FROM students
  `);

  return {
    ...totals,
    classCount: classes.length,
    classes,
    top,
    ranks,
  };
}
