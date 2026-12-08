
import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Pressable,
  Modal,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Animated,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

import NoteCard, {
  CATEGORY_COLORS,
} from './NoteCard.js';

import {
  CATEGORIES,
  loadNotes,
  saveNotes,
  backupNotes,
  getBackup,
  restoreNotes,
  clearNotes,
  inspectNotesFile,
} from './noteStorage.js';

// ==========================================
// 1. CẤU HÌNH GIAO DIỆN
// ==========================================

const IS_WEB = Platform.OS === 'web';

const C = {
  bg: '#080A0C',
  card: '#11191D',
  input: '#0B1014',
  yellow: '#FCEE09',
  cyan: '#22D3EE',
  text: '#F8FAFC',
  muted: '#94A3B8',
  border: '#29383E',
  danger: '#FB7185',
  green: '#34D399',
};

const EMPTY_FORM = {
  title: '',
  content: '',
  category: 'Học tập',
};

const SAMPLE_NOTES = [
  [
    'React Native',
    'Ôn tập State, Props và Component.',
    'Học tập',
  ],
  [
    'Expo FileSystem',
    'Thực hành lưu trữ dữ liệu JSON.',
    'Học tập',
  ],
  [
    'SQLite',
    'Tìm hiểu cơ sở dữ liệu cục bộ.',
    'Học tập',
  ],
  [
    'Kế hoạch tuần',
    'Hoàn thành bài tập đúng thời hạn.',
    'Công việc',
  ],
  [
    'GitHub',
    'Cập nhật mã nguồn và README.',
    'Công việc',
  ],
  [
    'Kiểm thử',
    'Kiểm tra chức năng ứng dụng.',
    'Công việc',
  ],
  [
    'Lịch cá nhân',
    'Sắp xếp thời gian học tập.',
    'Cá nhân',
  ],
  [
    'Sổ tay đọc sách',
    'Ghi lại kiến thức hữu ích.',
    'Cá nhân',
  ],
  [
    'Ý tưởng website',
    'Xây dựng website công nghệ.',
    'Ý tưởng',
  ],
  [
    'Cyber Design',
    'Thiết kế giao diện vàng neon.',
    'Ý tưởng',
  ],
];

// ==========================================
// 2. TẠO MÃ VÀ CHUẨN HÓA TÌM KIẾM
// ==========================================

function createId(notes) {
  let id;

  do {
    id =
      'NC' +
      Date.now().toString(36).toUpperCase() +
      Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase();
  } while (notes.some(note => note.id === id));

  return id;
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

// ==========================================
// 3. COMPONENT CYBER BUTTON
// ==========================================

function CyberButton({
  title,
  onPress,
  color = C.yellow,
  outline = false,
  disabled = false,
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: outline
            ? 'transparent'
            : color,

          borderColor: color,

          opacity: disabled
            ? 0.35
            : pressed
            ? 0.75
            : 1,
        },
      ]}
    >
      <Text
        style={{
          color: outline ? color : '#111111',
          fontWeight: '900',
          textAlign: 'center',
          fontSize: 13,
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}

// ==========================================
// 4. COMPONENT HEADER
// ==========================================

function CyberHeader() {
  return (
    <View style={styles.hero}>
      <View style={styles.heroTop}>
        <Text style={styles.heroTag}>
          NIGHT CITY // 2077
        </Text>

        <Text style={styles.heroTag}>
          V1.0
        </Text>
      </View>

      <Text style={styles.heroTitle}>
        NEON CYBER
      </Text>

      <Text style={styles.heroYear}>
        2077
      </Text>

      <Text style={styles.heroSubtitle}>
        PERSONAL NOTEBOOK SYSTEM
      </Text>

      <View style={styles.heroLine} />

      <Text style={styles.author}>
        Đỗ Trung Ngọc Bảo
      </Text>

      <Text style={styles.email}>
        cdcntt18a05@edulabit.com
      </Text>

      <View style={styles.stripeRow}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.stripe,
              {
                width: i % 3 === 0 ? 5 : 2,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.heroCorner} />
    </View>
  );
}

// ==========================================
// 5. COMPONENT THỐNG KÊ
// ==========================================

function CategoryStats({ notes, onSelect }) {
  return (
    <View style={styles.statsGrid}>
      {CATEGORIES.map(category => {
        const count = notes.filter(
          note => note.category === category
        ).length;

        const color =
          CATEGORY_COLORS[category] || C.cyan;

        return (
          <Pressable
            key={category}
            onPress={() => onSelect(category)}
            style={[
              styles.statCard,
              {
                borderColor: color + '80',
              },
            ]}
          >
            <Text
              style={{
                color,
                fontSize: 32,
                fontWeight: '900',
              }}
            >
              {String(count).padStart(2, '0')}
            </Text>

            <Text style={styles.statLabel}>
              {category}
            </Text>

            <View
              style={{
                height: 3,
                width: 30,
                backgroundColor: color,
                marginTop: 12,
              }}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

// ==========================================
// 6. ỨNG DỤNG CHÍNH
// ==========================================

export default function App() {
  const [notes, setNotes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [storageError, setStorageError] =
    useState(false);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tất cả');

  const [screen, setScreen] = useState('home');

  const [form, setForm] = useState({
    ...EMPTY_FORM,
  });

  const [editingId, setEditingId] =
    useState(null);

  const [backupCount, setBackupCount] =
    useState(null);

  const [message, setMessage] = useState('');

  const [errorMessage, setErrorMessage] =
    useState('');

  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState(null);
  const [jsonText, setJsonText] = useState(null);

  const lock = useRef(false);

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  // ========================================
  // 7. ĐỌC DỮ LIỆU KHI KHỞI ĐỘNG
  // ========================================

  async function initialize() {
    setLoading(true);
    setErrorMessage('');

    try {
      const result = await loadNotes();

      setNotes(result.notes);
      setStorageError(false);

      setMessage(
        IS_WEB
          ? result.created
            ? 'Đã khởi tạo dữ liệu JSON trên Web'
            : 'Đã đọc dữ liệu từ Web Storage'
          : result.created
          ? 'Đã tạo tệp notes.json'
          : 'Đã đọc dữ liệu từ notes.json'
      );
    } catch (error) {
      setStorageError(true);
      setErrorMessage(error.message);
    }

    try {
      const backup = await getBackup();

      setBackupCount(
        backup === null ? null : backup.length
      );
    } catch {
      setBackupCount(null);
    }

    setLoading(false);
  }

  useEffect(() => {
    initialize();

    Animated.timing(opacity, {
      toValue: 1,
      duration: 600,
      useNativeDriver: !IS_WEB,
    }).start();
  }, []);

  // ========================================
  // 8. XỬ LÝ THAO TÁC LƯU TRỮ
  // ========================================

  async function runTask(task) {
    if (lock.current) return;

    lock.current = true;
    setBusy(true);

    try {
      await task();
    } catch (error) {
      setNotice({
        title: 'SYSTEM ERROR',
        text: error.message,
        error: true,
      });
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function success(text) {
    setMessage(text);

    setNotice({
      title: 'SYSTEM SUCCESS',
      text,
      error: false,
    });
  }

  // ========================================
  // 9. TÌM KIẾM VÀ LỌC GHI CHÚ
  // ========================================

  const filteredNotes = useMemo(() => {
    const keyword = normalize(search.trim());

    return notes
      .filter(note => {
        const matchCategory =
          filter === 'Tất cả' ||
          note.category === filter;

        const matchKeyword = normalize(
          note.id +
            ' ' +
            note.title +
            ' ' +
            note.content +
            ' ' +
            note.category
        ).includes(keyword);

        return matchCategory && matchKeyword;
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt) -
          new Date(a.updatedAt)
      );
  }, [notes, search, filter]);

  // ========================================
  // 10. THÊM VÀ SỬA GHI CHÚ
  // ========================================

  function openAdd() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setScreen('editor');
  }

  function openEdit(note) {
    setEditingId(note.id);

    setForm({
      title: note.title,
      content: note.content,
      category: note.category,
    });

    setScreen('editor');
  }

  function updateForm(key, value) {
    setForm(previous => ({
      ...previous,
      [key]: value,
    }));
  }

  function handleSave() {
    if (storageError || busy) return;

    if (!form.title.trim() || !form.content.trim()) {
      setNotice({
        title: 'INVALID INPUT',
        text: 'Vui lòng nhập đầy đủ tiêu đề và nội dung.',
        error: true,
      });

      return;
    }

    runTask(async () => {
      const note = {
        id: editingId || createId(notes),
        title: form.title.trim(),
        content: form.content.trim(),
        category: form.category,
        updatedAt: new Date().toISOString(),
      };

      const updated = editingId
        ? notes.map(item =>
            item.id === editingId ? note : item
          )
        : [note, ...notes];

      await saveNotes(updated);

      setNotes(updated);
      setScreen('home');
      setSearch('');
      setFilter('Tất cả');

      success(
        editingId
          ? 'Đã cập nhật ghi chú thành công.'
          : 'Đã thêm ghi chú thành công.'
      );

      setEditingId(null);
    });
  }

  // ========================================
  // 11. HỘP THOẠI XÁC NHẬN
  // ========================================

  function ask(action, title, text, noteId = null) {
    setDialog({
      action,
      title,
      text,
      noteId,
    });
  }

  function handleDelete(note) {
    ask(
      'delete',
      'XÓA GHI CHÚ?',
      'Bạn có muốn xóa "' + note.title + '" không?',
      note.id
    );
  }

  // ========================================
  // 12. XỬ LÝ XÓA, SAO LƯU, KHÔI PHỤC
  // ========================================

  function executeAction() {
    if (!dialog || busy || lock.current) return;

    const request = dialog;

    setDialog(null);

    runTask(async () => {
      if (
        storageError &&
        !['restore', 'repair'].includes(request.action)
      ) {
        throw new Error(
          'Cần khôi phục hoặc sửa lỗi dữ liệu trước.'
        );
      }

      switch (request.action) {
        case 'delete': {
          const updated = notes.filter(
            note => note.id !== request.noteId
          );

          await saveNotes(updated);

          setNotes(updated);

          success('Đã xóa ghi chú thành công.');

          break;
        }

        case 'seed': {
          const updated = [...notes];

          SAMPLE_NOTES.forEach(item => {
            updated.push({
              id: createId(updated),
              title: item[0],
              content: item[1],
              category: item[2],
              updatedAt: new Date().toISOString(),
            });
          });

          await saveNotes(updated);

          setNotes(updated);
          setSearch('');
          setFilter('Tất cả');

          success('Đã tạo thêm 10 ghi chú mẫu.');

          break;
        }

        case 'backup': {
          const count = await backupNotes(notes);

          setBackupCount(count);

          success(
            'Sao lưu thành công ' +
              count +
              ' ghi chú.'
          );

          break;
        }

        case 'restore': {
          const restored = await restoreNotes();

          setNotes(restored);
          setBackupCount(restored.length);
          setStorageError(false);
          setErrorMessage('');
          setFilter('Tất cả');
          setSearch('');

          success(
            'Khôi phục thành công ' +
              restored.length +
              ' ghi chú.'
          );

          break;
        }

        case 'clear': {
          await clearNotes();

          setNotes([]);
          setSearch('');
          setFilter('Tất cả');

          success(
            'Đã xóa toàn bộ ghi chú. Bản sao lưu vẫn còn.'
          );

          break;
        }

        case 'repair': {
          await clearNotes();

          setNotes([]);
          setStorageError(false);
          setErrorMessage('');
          setSearch('');
          setFilter('Tất cả');

          success(
            IS_WEB
              ? 'Đã tạo lại dữ liệu JSON rỗng.'
              : 'Đã tạo lại tệp notes.json rỗng.'
          );

          break;
        }

        default:
          break;
      }
    });
  }

  // ========================================
  // 13. XEM NỘI DUNG JSON
  // ========================================

  function handleViewJSON() {
    runTask(async () => {
      const raw = await inspectNotesFile();

      setJsonText(raw);
    });
  }

  // ========================================
  // 14. HEADER CỦA FLATLIST
  // ========================================

  function renderHeader() {
    return (
      <Animated.View style={{ opacity }}>
        <CyberHeader />

        <View style={styles.totalCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.smallLabel}>
              TOTAL MEMORY / NOTES
            </Text>

            <Text style={styles.totalNumber}>
              {String(notes.length).padStart(2, '0')}
            </Text>

            <Text
              style={[
                styles.systemLabel,
                storageError && {
                  color: C.danger,
                },
              ]}
            >
              {storageError
                ? '● STORAGE ERROR'
                : IS_WEB
                ? '● WEB STORAGE ACTIVE'
                : '● FILE SYSTEM ACTIVE'}
            </Text>
          </View>

          <Text
            style={{
              color: C.cyan,
              fontSize: 45,
            }}
          >
            ◈
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          01 // THỐNG KÊ DANH MỤC
        </Text>

        <CategoryStats
          notes={notes}
          onSelect={setFilter}
        />

        <View style={styles.buttonRow}>
          <View style={{ flex: 1 }}>
            <CyberButton
              title="＋ TẠO GHI CHÚ"
              onPress={openAdd}
              disabled={busy || storageError}
            />
          </View>

          <View style={{ flex: 1 }}>
            <CyberButton
              title="◈ DATA VAULT"
              color={C.cyan}
              outline
              onPress={() => setScreen('vault')}
              disabled={busy}
            />
          </View>
        </View>

        <CyberButton
          title="＋ TẠO 10 GHI CHÚ MẪU"
          outline
          disabled={busy || storageError}
          onPress={() =>
            ask(
              'seed',
              'TẠO DỮ LIỆU MẪU',
              'Thêm 10 ghi chú mới. Dữ liệu cũ vẫn được giữ nguyên.'
            )
          }
        />

        <View style={styles.statusBox}>
          <Text
            style={{
              color: storageError
                ? C.danger
                : C.green,
              fontWeight: '800',
              fontSize: 13,
            }}
          >
            {busy
              ? 'Đang xử lý...'
              : errorMessage || message}
          </Text>

          <Text style={styles.smallLabel}>
            {IS_WEB
              ? 'WEB // LOCAL STORAGE'
              : 'EXPO FILE SYSTEM // JSON STORAGE'}
          </Text>
        </View>

        {storageError && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              {errorMessage}
            </Text>

            <CyberButton
              title="THỬ ĐỌC LẠI"
              onPress={initialize}
              disabled={busy}
            />

            <CyberButton
              title="TẠO LẠI DỮ LIỆU RỖNG"
              color={C.danger}
              outline
              disabled={busy}
              onPress={() =>
                ask(
                  'repair',
                  'ĐẶT LẠI DỮ LIỆU?',
                  'Dữ liệu chính sẽ được thay bằng danh sách rỗng.'
                )
              }
            />
          </View>
        )}

        <Text style={styles.sectionTitle}>
          02 // DANH SÁCH GHI CHÚ
        </Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          style={styles.search}
          placeholder="⌕ Tìm kiếm ghi chú..."
          placeholderTextColor={C.muted}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
          keyboardShouldPersistTaps="handled"
        >
          {['Tất cả', ...CATEGORIES].map(category => (
            <Pressable
              key={category}
              onPress={() => setFilter(category)}
              style={[
                styles.filterChip,
                {
                  backgroundColor:
                    filter === category
                      ? C.yellow
                      : C.card,
                },
              ]}
            >
              <Text
                style={{
                  color:
                    filter === category
                      ? '#111111'
                      : C.muted,
                  fontWeight: '800',
                  fontSize: 12,
                }}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.resultText}>
          Hiển thị {filteredNotes.length}/
          {notes.length} ghi chú
        </Text>
      </Animated.View>
    );
  }

  // ========================================
  // 15. MÀN HÌNH LOADING
  // ========================================

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color={C.yellow}
        />

        <Text
          style={{
            color: C.cyan,
            marginTop: 18,
            fontWeight: '900',
          }}
        >
          INITIALIZING DATABASE...
        </Text>

        <Text style={styles.smallLabel}>
          Đang đọc dữ liệu ghi chú
        </Text>
      </View>
    );
  }

  // ========================================
  // 16. GIAO DIỆN CHÍNH
  // ========================================

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={C.bg}
      />

      {/* MÀN HÌNH TRANG CHỦ */}

      {screen === 'home' && (
        <FlatList
          style={styles.fullScreen}
          data={filteredNotes}
          keyExtractor={item => item.id}
          ListHeaderComponent={renderHeader()}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onEdit={openEdit}
              onDelete={handleDelete}
              disabled={busy || storageError}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text
                style={{
                  color: C.yellow,
                  fontSize: 40,
                }}
              >
                ◈
              </Text>

              <Text style={styles.emptyTitle}>
                {notes.length === 0
                  ? 'CHƯA CÓ GHI CHÚ'
                  : 'KHÔNG TÌM THẤY'}
              </Text>

              <Text style={styles.subtitle}>
                {notes.length === 0
                  ? 'Tạo ghi chú để bắt đầu.'
                  : 'Hãy thử từ khóa khác.'}
              </Text>
            </View>
          }
          ListFooterComponent={
            <View style={styles.footer}>
              <Text
                style={{
                  color: C.yellow,
                  fontWeight: '900',
                  letterSpacing: 3,
                }}
              >
                NEON CYBER 2077
              </Text>

              <Text style={styles.smallLabel}>
                React Native • Expo FileSystem
              </Text>

              <Text style={styles.smallLabel}>
                Developed by Đỗ Trung Ngọc Bảo
              </Text>
            </View>
          }
        />
      )}

      {/* MÀN HÌNH THÊM VÀ SỬA */}

      {screen === 'editor' && (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
        >
          <ScrollView
            style={styles.fullScreen}
            contentContainerStyle={styles.page}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.sectionTitle}>
              SYSTEM // NOTE EDITOR
            </Text>

            <Text style={styles.pageTitle}>
              {editingId
                ? 'CHỈNH SỬA'
                : 'TẠO GHI CHÚ'}
            </Text>

            <View style={styles.editorLine} />

            {editingId && (
              <Text style={styles.smallLabel}>
                MÃ GHI CHÚ: {editingId}
              </Text>
            )}

            <Text style={styles.label}>
              01 // TIÊU ĐỀ
            </Text>

            <TextInput
              value={form.title}
              onChangeText={value =>
                updateForm('title', value)
              }
              style={styles.input}
              placeholder="Nhập tiêu đề..."
              placeholderTextColor={C.muted}
              maxLength={120}
              editable={!busy}
            />

            <Text style={styles.label}>
              02 // DANH MỤC
            </Text>

            <View style={styles.categoryGrid}>
              {CATEGORIES.map(category => {
                const color =
                  CATEGORY_COLORS[category];

                const active =
                  form.category === category;

                return (
                  <Pressable
                    key={category}
                    disabled={busy}
                    onPress={() =>
                      updateForm('category', category)
                    }
                    style={[
                      styles.categoryOption,
                      {
                        borderColor: color,
                        backgroundColor: active
                          ? color
                          : C.card,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: active
                          ? '#111111'
                          : color,
                        fontWeight: '900',
                        textAlign: 'center',
                      }}
                    >
                      {active ? '✓ ' : ''}
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>
              03 // NỘI DUNG
            </Text>

            <TextInput
              multiline
              value={form.content}
              onChangeText={value =>
                updateForm('content', value)
              }
              placeholder="Viết nội dung ghi chú..."
              placeholderTextColor={C.muted}
              maxLength={10000}
              editable={!busy}
              style={[
                styles.input,
                styles.contentInput,
              ]}
            />

            <Text style={styles.counter}>
              {form.content.length}/10000 ký tự
            </Text>

            <CyberButton
              title={
                busy
                  ? 'ĐANG LƯU...'
                  : '✓ LƯU GHI CHÚ'
              }
              onPress={handleSave}
              disabled={busy || storageError}
            />

            <CyberButton
              title="← QUAY LẠI"
              color={C.cyan}
              outline
              disabled={busy}
              onPress={() => setScreen('home')}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      )}

      {/* MÀN HÌNH SAO LƯU */}

      {screen === 'vault' && (
        <ScrollView
          style={styles.fullScreen}
          contentContainerStyle={styles.page}
        >
          <Text style={styles.sectionTitle}>
            SYSTEM // FILE MANAGEMENT
          </Text>

          <Text style={styles.pageTitle}>
            DATA VAULT
          </Text>

          <Text style={styles.subtitle}>
            Trung tâm sao lưu và khôi phục dữ liệu
          </Text>

          <View style={styles.editorLine} />

          <View
            style={[
              styles.fileCard,
              {
                borderColor: C.cyan,
              },
            ]}
          >
            <Text style={styles.fileName}>
              📄 notes.json
            </Text>

            <Text
              style={[
                styles.fileCount,
                {
                  color: C.cyan,
                },
              ]}
            >
              {storageError
                ? 'LỖI DỮ LIỆU'
                : notes.length + ' ghi chú'}
            </Text>

            <Text style={styles.smallLabel}>
              PRIMARY DATA // DỮ LIỆU CHÍNH
            </Text>
          </View>

          <View
            style={[
              styles.fileCard,
              {
                borderColor: C.yellow,
              },
            ]}
          >
            <Text style={styles.fileName}>
              💾 notes_backup.json
            </Text>

            <Text style={styles.fileCount}>
              {backupCount === null
                ? 'Chưa có bản sao lưu hợp lệ'
                : backupCount + ' ghi chú'}
            </Text>

            <Text style={styles.smallLabel}>
              BACKUP DATA // BẢN SAO LƯU
            </Text>
          </View>

          <View style={styles.statusBox}>
            <Text
              style={{
                color: C.cyan,
                fontWeight: '800',
              }}
            >
              {IS_WEB
                ? 'CHẾ ĐỘ WEB STORAGE'
                : 'CHẾ ĐỘ EXPO FILE SYSTEM'}
            </Text>

            <Text style={styles.subtitle}>
              {IS_WEB
                ? 'Dữ liệu JSON được lưu trong bộ nhớ trình duyệt.'
                : 'Dữ liệu được lưu trong tệp JSON trên thiết bị.'}
            </Text>
          </View>

          <CyberButton
            title="↓ SAO LƯU DỮ LIỆU"
            color={C.cyan}
            disabled={
              busy ||
              storageError ||
              notes.length === 0
            }
            onPress={() =>
              ask(
                'backup',
                'SAO LƯU DỮ LIỆU',
                'Sao lưu ' +
                  notes.length +
                  ' ghi chú. Bản sao lưu cũ sẽ được thay thế.'
              )
            }
          />

          <CyberButton
            title="↻ KHÔI PHỤC DỮ LIỆU"
            disabled={busy}
            onPress={() =>
              ask(
                'restore',
                'KHÔI PHỤC DỮ LIỆU',
                'Dữ liệu hiện tại sẽ được thay bằng dữ liệu sao lưu.'
              )
            }
          />

          <CyberButton
            title={
              IS_WEB
                ? '◈ XEM JSON TRÊN WEB'
                : '◈ XEM NỘI DUNG NOTES.JSON'
            }
            color={C.cyan}
            outline
            disabled={busy}
            onPress={handleViewJSON}
          />

          <CyberButton
            title="✕ XÓA TOÀN BỘ GHI CHÚ"
            color={C.danger}
            outline
            disabled={busy || storageError}
            onPress={() =>
              ask(
                'clear',
                'XÓA TOÀN BỘ?',
                'Xóa dữ liệu chính. Bản sao lưu vẫn được giữ nguyên.'
              )
            }
          />

          <CyberButton
            title="← VỀ TRANG CHỦ"
            color={C.muted}
            outline
            disabled={busy}
            onPress={() => setScreen('home')}
          />

          {busy && (
            <ActivityIndicator color={C.yellow} />
          )}
        </ScrollView>
      )}

      {/* HỘP THOẠI XÁC NHẬN */}

      <Modal
        visible={dialog !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setDialog(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.warningIcon}>
              ⚠
            </Text>

            <Text style={styles.dialogTitle}>
              {dialog?.title}
            </Text>

            <Text style={styles.dialogText}>
              {dialog?.text}
            </Text>

            <CyberButton
              title="XÁC NHẬN"
              onPress={executeAction}
              disabled={busy}
            />

            <CyberButton
              title="HỦY"
              color={C.danger}
              outline
              onPress={() => setDialog(null)}
            />
          </View>
        </View>
      </Modal>

      {/* THÔNG BÁO KẾT QUẢ */}

      <Modal
        visible={notice !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setNotice(null)}
      >
        <View style={styles.overlay}>
          <View
            style={[
              styles.dialog,
              {
                borderColor: notice?.error
                  ? C.danger
                  : C.cyan,
              },
            ]}
          >
            <Text
              style={{
                fontSize: 48,
                textAlign: 'center',
                color: notice?.error
                  ? C.danger
                  : C.green,
              }}
            >
              {notice?.error ? '⚠' : '✓'}
            </Text>

            <Text style={styles.dialogTitle}>
              {notice?.title}
            </Text>

            <Text style={styles.dialogText}>
              {notice?.text}
            </Text>

            <CyberButton
              title="OK"
              onPress={() => setNotice(null)}
            />
          </View>
        </View>
      </Modal>

      {/* HỘP THOẠI XEM JSON */}

      <Modal
        visible={jsonText !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setJsonText(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.jsonPanel}>
            <Text style={styles.sectionTitle}>
              {IS_WEB
                ? 'WEB JSON PREVIEW'
                : 'FILE INSPECTOR'}
            </Text>

            <Text style={styles.pageTitle}>
              notes.json
            </Text>

            <ScrollView style={styles.jsonScroll}>
              <Text
                selectable
                style={styles.jsonCode}
              >
                {jsonText}
              </Text>
            </ScrollView>

            <CyberButton
              title="ĐÓNG"
              onPress={() => setJsonText(null)}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ==========================================
// 17. STYLE SHEET – NEON CYBER 2077
// ==========================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  fullScreen: {
    flex: 1,
    width: '100%',
  },

  list: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop:
      Platform.OS === 'android' ? 42 : 18,
    paddingBottom: 35,
  },

  page: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop:
      Platform.OS === 'android' ? 45 : 20,
    paddingBottom: 40,
  },

  hero: {
    backgroundColor: C.yellow,
    padding: 24,
    borderRadius: 5,
    borderBottomRightRadius: 35,
    marginBottom: 20,
    overflow: 'hidden',
  },

  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },

  heroTag: {
    color: '#111111',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  heroTitle: {
    color: '#111111',
    fontSize: 36,
    fontWeight: '900',
    marginTop: 24,
  },

  heroYear: {
    color: '#111111',
    fontSize: 70,
    fontWeight: '900',
    lineHeight: 80,
    letterSpacing: 5,
  },

  heroSubtitle: {
    color: '#222222',
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 1,
  },

  heroLine: {
    height: 3,
    backgroundColor: '#111111',
    marginVertical: 20,
  },

  author: {
    color: '#111111',
    fontSize: 19,
    fontWeight: '900',
  },

  email: {
    color: '#333333',
    fontSize: 13,
    marginTop: 7,
  },

  stripeRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 20,
  },

  stripe: {
    height: 24,
    backgroundColor: '#111111',
  },

  heroCorner: {
    position: 'absolute',
    right: -22,
    bottom: -22,
    width: 70,
    height: 70,
    backgroundColor: '#080A0C',
    transform: [{ rotate: '45deg' }],
  },

  totalCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 5,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  totalNumber: {
    color: C.yellow,
    fontSize: 58,
    fontWeight: '900',
  },

  systemLabel: {
    color: C.cyan,
    fontSize: 11,
    fontWeight: '900',
    marginTop: 7,
  },

  smallLabel: {
    color: C.muted,
    fontSize: 11,
    marginTop: 7,
    letterSpacing: 1,
  },

  sectionTitle: {
    color: C.cyan,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 1,
    marginBottom: 14,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 20,
  },

  statCard: {
    width: '48%',
    backgroundColor: C.card,
    borderWidth: 1,
    borderRadius: 5,
    padding: 18,
  },

  statLabel: {
    color: C.text,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 6,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },

  button: {
    paddingVertical: 17,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 12,
    justifyContent: 'center',
    minHeight: 50,
  },

  statusBox: {
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    borderRadius: 4,
    padding: 16,
    marginBottom: 24,
  },

  search: {
    color: C.text,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 4,
    padding: 16,
    fontSize: 15,
    marginBottom: 14,
  },

  filters: {
    gap: 8,
    paddingBottom: 12,
  },

  filterChip: {
    borderRadius: 4,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  resultText: {
    color: C.muted,
    fontSize: 13,
    marginBottom: 15,
  },

  empty: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 5,
    alignItems: 'center',
    padding: 35,
  },

  emptyTitle: {
    color: C.yellow,
    fontWeight: '900',
    fontSize: 18,
    marginTop: 12,
    textAlign: 'center',
  },

  subtitle: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 8,
  },

  footer: {
    paddingVertical: 30,
    alignItems: 'center',
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: C.bg,
  },

  pageTitle: {
    fontSize: 33,
    fontWeight: '900',
    color: C.yellow,
  },

  editorLine: {
    height: 4,
    width: 80,
    backgroundColor: C.cyan,
    marginVertical: 20,
  },

  label: {
    color: C.cyan,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 1,
    marginTop: 18,
    marginBottom: 12,
  },

  input: {
    color: C.text,
    fontSize: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 4,
    backgroundColor: C.input,
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  categoryOption: {
    flexGrow: 1,
    borderWidth: 1,
    borderRadius: 4,
    padding: 14,
  },

  contentInput: {
    minHeight: 190,
    textAlignVertical: 'top',
  },

  counter: {
    textAlign: 'right',
    color: C.muted,
    fontSize: 11,
    marginTop: 8,
    marginBottom: 20,
  },

  fileCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderRadius: 5,
    padding: 22,
    marginBottom: 18,
  },

  fileName: {
    color: C.text,
    fontSize: 17,
    fontWeight: '900',
  },

  fileCount: {
    color: C.yellow,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 12,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },

  dialog: {
    width: '100%',
    maxWidth: 410,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.yellow,
    borderRadius: 5,
    padding: 24,
  },

  warningIcon: {
    color: C.yellow,
    fontSize: 48,
    textAlign: 'center',
  },

  dialogTitle: {
    color: C.yellow,
    fontWeight: '900',
    fontSize: 22,
    textAlign: 'center',
    marginTop: 12,
  },

  dialogText: {
    color: C.text,
    textAlign: 'center',
    lineHeight: 25,
    fontSize: 16,
    marginVertical: 22,
  },

  errorBox: {
    borderWidth: 1,
    borderColor: C.danger,
    padding: 15,
    marginBottom: 20,
  },

  errorText: {
    color: C.danger,
    lineHeight: 23,
    marginBottom: 15,
  },

  jsonPanel: {
    width: '100%',
    maxWidth: 650,
    maxHeight: '90%',
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cyan,
    padding: 20,
  },

  jsonScroll: {
    flexGrow: 0,
    maxHeight: 400,
    marginVertical: 20,
    backgroundColor: C.input,
    padding: 12,
  },

  jsonCode: {
    fontFamily:
      Platform.OS === 'ios'
        ? 'Menlo'
        : 'monospace',
    color: C.cyan,
    fontSize: 12,
    lineHeight: 20,
  },
});
