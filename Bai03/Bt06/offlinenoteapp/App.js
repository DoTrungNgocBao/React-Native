
import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  ScrollView,
  StyleSheet,
  AppState,
  Keyboard,
  Alert,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import EmptyState from './components/EmptyState';
import FloatingButton from './components/FloatingButton';

import { COLORS } from './utils/theme';

import {
  saveNotes,
  loadNotes,
  saveDraft,
  loadDraft,
  clearDraft,
} from './utils/storage';

// DỮ LIỆU GHI CHÚ MẪU

const initialNotes = [
  {
    id: 'note-001',
    title: 'Ôn tập React Native',
    content:
      'Tìm hiểu AsyncStorage, AppState, Clipboard và PanResponder.',
    category: 'Học tập',
    important: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'note-002',
    title: 'Kế hoạch tuần mới',
    content:
      'Hoàn thành các bài thực hành và sắp xếp thời gian học tập.',
    category: 'Cá nhân',
    important: false,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'note-003',
    title: 'Ý tưởng Galaxy Notes',
    content:
      'Xây dựng ứng dụng ghi chú Offline mang phong cách vũ trụ.',
    category: 'Ý tưởng',
    important: false,
    updatedAt: new Date().toISOString(),
  },
];

// TẠO BẢN NHÁP MỚI

const createDraft = () => ({
  id: null,
  title: '',
  content: '',
  category: 'Học tập',
  important: false,
});

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(createDraft);
  const [hasDraft, setHasDraft] = useState(false);
  const [restored, setRestored] = useState(false);

  const [appStatus, setAppStatus] = useState(
    AppState.currentState || 'active'
  );

  const [storageStatus, setStorageStatus] = useState(
    'Bản nháp được lưu tự động'
  );

  const [message, setMessage] = useState('');
  const [dialog, setDialog] = useState(null);

  const notesRef = useRef([]);
  const draftRef = useRef(createDraft());
  const hasDraftRef = useRef(false);
  const editingRef = useRef(false);
  const busyRef = useRef(false);
  const timerRef = useRef(null);

  // THÔNG BÁO

  function notify(text) {
    setMessage(text);

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setMessage('');
    }, 3000);
  }

  // HỘP THOẠI THÔNG BÁO

  function showAlert(title, description) {
    if (Platform.OS === 'web') {
      setDialog({
        title,
        description,
        actionLabel: 'OK',
        single: true,
        action: () => {},
      });
    } else {
      Alert.alert(title, description);
    }
  }

  // HỘP THOẠI XÁC NHẬN

  function confirm(
    title,
    description,
    actionLabel,
    action
  ) {
    if (Platform.OS === 'web') {
      setDialog({
        title,
        description,
        actionLabel,
        action,
      });
    } else {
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
    }
  }

  // KHÔI PHỤC DỮ LIỆU ASYNCSTORAGE

  async function initialize() {
    setReady(false);
    setLoadError(false);

    try {
      let savedNotes = await loadNotes();

      if (savedNotes === null) {
        savedNotes = initialNotes;
        await saveNotes(savedNotes);
      }

      notesRef.current = savedNotes;
      setNotes(savedNotes);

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

      setReady(true);
    } catch (error) {
      console.log(error);
      setLoadError(true);
    }
  }

  useEffect(() => {
    initialize();

    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  // APPSTATE: LƯU KHI XUỐNG BACKGROUND

  useEffect(() => {
    if (!ready) return;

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

        if (
          nextState === 'active' &&
          editingRef.current
        ) {
          notify('Đã trở lại Galaxy Notes');
        }
      }
    );

    return () => {
      subscription.remove();
    };
  }, [ready]);

  // CẬP NHẬT BẢN NHÁP

  function updateDraft(field, value) {
    if (busyRef.current) return;

    const updated = {
      ...draftRef.current,
      [field]: value,
    };

    draftRef.current = updated;
    hasDraftRef.current = true;

    setDraft(updated);
    setHasDraft(true);
    setRestored(false);

    setStorageStatus('Đang lưu bản nháp...');

    saveDraft(updated)
      .then(() => {
        if (draftRef.current === updated) {
          setStorageStatus(
            '✓ Bản nháp đã được lưu'
          );
        }
      })
      .catch(() => {
        setStorageStatus(
          'Không thể lưu bản nháp'
        );
      });
  }

  // LƯU DANH SÁCH GHI CHÚ

  async function persistNotes(updatedNotes) {
    await saveNotes(updatedNotes);

    notesRef.current = updatedNotes;
    setNotes(updatedNotes);
  }

  // MỞ MÀN HÌNH SOẠN THẢO

  async function openEditor(data) {
    if (busyRef.current) return;

    busyRef.current = true;

    try {
      await saveDraft(data);

      draftRef.current = data;
      hasDraftRef.current = true;
      editingRef.current = true;

      setDraft(data);
      setHasDraft(true);
      setEditing(true);
      setRestored(false);

      setStorageStatus(
        '✓ Bản nháp được lưu tự động'
      );
    } catch (error) {
      notify('Không thể mở bản nháp');
    } finally {
      busyRef.current = false;
    }
  }

  // THÊM GHI CHÚ

  function addNote() {
    if (busyRef.current) return;

    Keyboard.dismiss();

    if (hasDraftRef.current) {
      editingRef.current = true;

      setDraft(draftRef.current);
      setEditing(true);
      setRestored(true);

      return;
    }

    openEditor(createDraft());
  }

  // SỬA GHI CHÚ

  function editNote(note) {
    if (busyRef.current) return;

    Keyboard.dismiss();

    if (hasDraftRef.current) {
      if (draftRef.current.id === note.id) {
        addNote();
        return;
      }

      confirm(
        'Đang có bản nháp',
        'Bạn có muốn thay thế bản nháp hiện tại không?',
        'Tiếp tục',
        () => openEditor({ ...note })
      );

      return;
    }

    openEditor({ ...note });
  }

  // LƯU GHI CHÚ

  async function handleSave() {
    if (busyRef.current) return;

    const current = draftRef.current;

    const title = current.title.trim();
    const content = current.content.trim();

    if (!title) {
      showAlert(
        'Thiếu tiêu đề',
        'Vui lòng nhập tiêu đề ghi chú.'
      );

      return;
    }

    if (!content) {
      showAlert(
        'Thiếu nội dung',
        'Vui lòng nhập nội dung ghi chú.'
      );

      return;
    }

    busyRef.current = true;

    const note = {
      ...current,
      id:
        current.id ||
        Date.now().toString() +
          '-' +
          Math.random().toString(36).slice(2, 8),
      title,
      content,
      updatedAt: new Date().toISOString(),
    };

    const updatedNotes = [
      note,
      ...notesRef.current.filter(
        (item) => item.id !== note.id
      ),
    ];

    try {
      Keyboard.dismiss();

      await persistNotes(updatedNotes);

      draftRef.current = note;
      setDraft(note);

      // Không lưu lại bản nháp đang được xóa
      hasDraftRef.current = false;

      await saveDraft(note);
      await clearDraft();

      editingRef.current = false;
      draftRef.current = createDraft();

      setDraft(createDraft());
      setHasDraft(false);
      setEditing(false);
      setRestored(false);

      setSearch('');
      setCategory('Tất cả');

      notify('✓ Đã lưu ghi chú thành công');
    } catch (error) {
      hasDraftRef.current = true;
      setHasDraft(true);

      notify(
        'Không thể hoàn tất lưu ghi chú'
      );
    } finally {
      busyRef.current = false;
    }
  }

  // QUAY LẠI VÀ GIỮ BẢN NHÁP

  async function handleBack() {
    if (busyRef.current) return;

    busyRef.current = true;

    try {
      Keyboard.dismiss();

      await saveDraft(draftRef.current);

      editingRef.current = false;
      hasDraftRef.current = true;

      setEditing(false);
      setHasDraft(true);

      notify('✓ Đã giữ lại bản nháp');
    } catch (error) {
      notify('Không thể lưu bản nháp');
    } finally {
      busyRef.current = false;
    }
  }

  // HỦY BẢN NHÁP

  function discardDraft() {
    confirm(
      'Hủy bản nháp?',
      'Nội dung đang soạn sẽ bị xóa.',
      'Hủy bản nháp',
      async () => {
        if (busyRef.current) return;

        busyRef.current = true;
        hasDraftRef.current = false;

        try {
          await clearDraft();

          draftRef.current = createDraft();
          editingRef.current = false;

          setDraft(createDraft());
          setHasDraft(false);
          setEditing(false);
          setRestored(false);

          Keyboard.dismiss();

          notify('Đã hủy bản nháp');
        } catch (error) {
          hasDraftRef.current = true;
          notify('Không thể hủy bản nháp');
        } finally {
          busyRef.current = false;
        }
      }
    );
  }

  // ĐÁNH DẤU QUAN TRỌNG

  async function toggleImportant(id) {
    if (busyRef.current) return;

    busyRef.current = true;

    try {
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

      const current = updatedNotes.find(
        (note) => note.id === id
      );

      if (
        current &&
        hasDraftRef.current &&
        draftRef.current.id === id
      ) {
        const updatedDraft = {
          ...draftRef.current,
          important: current.important,
        };

        draftRef.current = updatedDraft;

        setDraft(updatedDraft);

        await saveDraft(updatedDraft);
      }

      notify(
        current?.important
          ? '★ Đã đánh dấu quan trọng'
          : 'Đã bỏ đánh dấu quan trọng'
      );
    } catch (error) {
      notify('Không thể cập nhật ghi chú');
    } finally {
      busyRef.current = false;
    }
  }

  // XÓA GHI CHÚ

  function deleteNote(note) {
    confirm(
      'Xác nhận xóa',
      `Bạn có muốn xóa ghi chú "${note.title}" không?`,
      'Xóa',
      async () => {
        if (busyRef.current) return;

        busyRef.current = true;

        try {
          if (
            hasDraftRef.current &&
            draftRef.current.id === note.id
          ) {
            hasDraftRef.current = false;

            try {
              await clearDraft();
            } catch (error) {
              hasDraftRef.current = true;
              throw error;
            }

            draftRef.current = createDraft();
            editingRef.current = false;

            setHasDraft(false);
            setDraft(createDraft());
            setEditing(false);
          }

          const updatedNotes =
            notesRef.current.filter(
              (item) => item.id !== note.id
            );

          await persistNotes(updatedNotes);

          notify('✓ Đã xóa ghi chú');
        } catch (error) {
          notify('Không thể hoàn tất xóa');
        } finally {
          busyRef.current = false;
        }
      }
    );
  }

  // CLIPBOARD: SAO CHÉP

  async function copyNote(content) {
    if (!content || !content.trim()) {
      showAlert(
        'Thông báo',
        'Không có nội dung để sao chép.'
      );

      return;
    }

    try {
      const result =
        await Clipboard.setStringAsync(content);

      if (result === false) {
        throw new Error('Clipboard error');
      }

      Keyboard.dismiss();

      notify('✓ Đã sao chép nội dung');
    } catch (error) {
      showAlert(
        'Lỗi Clipboard',
        'Không thể sao chép nội dung.'
      );
    }
  }

  // CLIPBOARD: DÁN NỘI DUNG

  async function pasteNote() {
    if (busyRef.current) return;

    try {
      const text =
        await Clipboard.getStringAsync();

      if (!text) {
        showAlert(
          'Clipboard',
          'Clipboard không có nội dung hoặc chưa được cấp quyền.'
        );

        return;
      }

      if (
        !editingRef.current ||
        busyRef.current
      ) {
        return;
      }

      const currentContent =
        draftRef.current.content;

      updateDraft(
        'content',
        currentContent
          ? currentContent + '\n' + text
          : text
      );

      notify('✓ Đã dán từ Clipboard');
    } catch (error) {
      showAlert(
        'Lỗi Clipboard',
        'Vui lòng kiểm tra quyền truy cập Clipboard.'
      );
    }
  }

  // TÌM KIẾM VÀ PHÂN LOẠI

  const keyword = search.trim().toLowerCase();

  const filteredNotes = notes
    .filter((note) => {
      const matchesSearch =
        note.title
          .toLowerCase()
          .includes(keyword) ||
        note.content
          .toLowerCase()
          .includes(keyword);

      const matchesCategory =
        category === 'Tất cả' ||
        (
          category === 'Quan trọng' &&
          note.important
        ) ||
        note.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    })
    .sort((a, b) => {
      if (a.important !== b.important) {
        return (
          Number(b.important) -
          Number(a.important)
        );
      }

      return (
        new Date(b.updatedAt) -
        new Date(a.updatedAt)
      );
    });

  const importantCount = notes.filter(
    (note) => note.important
  ).length;

  // MÀN HÌNH KHỞI ĐỘNG

  if (!ready) {
    return (
      <SafeAreaView style={styles.loading}>
        <StatusBar barStyle="light-content" />

        <Text style={styles.loadingPlanet}>
          🪐
        </Text>

        <Text style={styles.loadingTitle}>
          GALAXY NOTES
        </Text>

        {loadError ? (
          <TouchableOpacity
            style={styles.retry}
            onPress={initialize}
          >
            <Text style={styles.retryText}>
              Lỗi tải dữ liệu - Thử lại
            </Text>
          </TouchableOpacity>
        ) : (
          <>
            <ActivityIndicator
              size="large"
              color={COLORS.purple}
            />

            <Text style={styles.loadingText}>
              Đang khôi phục dữ liệu...
            </Text>
          </>
        )}
      </SafeAreaView>
    );
  }

  // GIAO DIỆN CHÍNH

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.container}>
        {editing ? (
          <NoteEditor
            draft={draft}
            onChange={updateDraft}
            onSave={handleSave}
            onBack={handleBack}
            onDiscard={discardDraft}
            onCopy={copyNote}
            onPaste={pasteNote}
            restored={restored}
            storageStatus={storageStatus}
          />
        ) : (
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingBottom: 110,
              }}
            >
              <Header
                total={notes.length}
                important={importantCount}
                appStatus={appStatus}
              />

              {hasDraft && (
                <TouchableOpacity
                  style={styles.draftBanner}
                  onPress={addNote}
                >
                  <Text style={styles.draftText}>
                    ✎ Tiếp tục bản nháp đang soạn →
                  </Text>
                </TouchableOpacity>
              )}

              <SearchBar
                value={search}
                onChange={setSearch}
              />

              <CategoryFilter
                selected={category}
                onSelect={setCategory}
              />

              <View style={styles.listHeader}>
                <Text style={styles.listTitle}>
                  Ghi chú của bạn
                </Text>

                <Text style={styles.listCount}>
                  {filteredNotes.length} ghi chú
                </Text>
              </View>

              <Text style={styles.swipeHint}>
                Vuốt phải ★ Quan trọng · Vuốt trái ✕ Xóa
              </Text>

              {filteredNotes.length > 0 ? (
                filteredNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={editNote}
                    onDelete={deleteNote}
                    onImportant={toggleImportant}
                    onCopy={copyNote}
                  />
                ))
              ) : (
                <EmptyState
                  searching={
                    search.length > 0 ||
                    category !== 'Tất cả'
                  }
                />
              )}

              <Text style={styles.footer}>
                OFFLINENOTEAPP
              </Text>

              <Text style={styles.student}>
                Đỗ Trung Ngọc Bảo
              </Text>
            </ScrollView>

            <FloatingButton
              onPress={addNote}
            />
          </>
        )}

        {message !== '' && (
          <View
            pointerEvents="none"
            style={styles.toast}
          >
            <Text style={styles.toastText}>
              {message}
            </Text>
          </View>
        )}
      </View>

      {/* HỘP THOẠI DÀNH CHO WEB */}

      <Modal
        visible={dialog !== null}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setDialog(null)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {dialog?.title}
            </Text>

            <Text style={styles.modalDescription}>
              {dialog?.description}
            </Text>

            <View style={styles.modalButtons}>
              {!dialog?.single && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() =>
                    setDialog(null)
                  }
                >
                  <Text style={styles.cancelText}>
                    Hủy
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={() => {
                  const action =
                    dialog?.action;

                  setDialog(null);

                  if (action) {
                    action();
                  }
                }}
              >
                <Text style={styles.confirmText}>
                  {dialog?.actionLabel}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// CSS GIAO DIỆN GALAXY NOTES

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },

  loading: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },

  loadingPlanet: {
    fontSize: 75,
  },

  loadingTitle: {
    color: COLORS.lightPurple,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 3,
  },

  loadingText: {
    color: COLORS.muted,
    fontSize: 13,
  },

  retry: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
  },

  retryText: {
    color: '#FFFFFF',
  },

  draftBanner: {
    backgroundColor: '#3A2A60',
    borderWidth: 1,
    borderColor: COLORS.purple,
    borderRadius: 10,
    padding: 13,
    marginBottom: 15,
  },

  draftText: {
    color: COLORS.lightPurple,
    fontSize: 12,
    fontWeight: 'bold',
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  listTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },

  listCount: {
    color: COLORS.purple,
    fontSize: 12,
  },

  swipeHint: {
    color: COLORS.muted,
    fontSize: 10,
    marginBottom: 15,
  },

  footer: {
    textAlign: 'center',
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 25,
  },

  student: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 8,
  },

  toast: {
    position: 'absolute',
    bottom: 85,
    left: 12,
    right: 12,
    backgroundColor: '#263A38',
    borderWidth: 1,
    borderColor: '#4ADE80',
    padding: 14,
    borderRadius: 12,
    zIndex: 100,
  },

  toastText: {
    textAlign: 'center',
    color: COLORS.green,
    fontSize: 13,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.surface,
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.purple,
  },

  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  modalDescription: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 25,
  },

  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#343B55',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },

  cancelText: {
    color: COLORS.text,
  },

  confirmButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },

  confirmText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
