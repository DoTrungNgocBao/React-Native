import React from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

import CategoryFilter from './CategoryFilter';
import { COLORS } from '../utils/theme';

export default function NoteEditor({
  draft,
  onChange,
  onSave,
  onBack,
  onDiscard,
  onCopy,
  onPaste,
  restored,
  storageStatus,
}) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >

        <View style={styles.topRow}>

          <TouchableOpacity
            style={styles.back}
            onPress={onBack}
          >
            <Text style={styles.backText}>
              ← Quay lại
            </Text>
          </TouchableOpacity>

          <Text style={styles.planet}>🪐</Text>

        </View>

        <Text style={styles.title}>
          {draft.id
            ? 'Chỉnh sửa ghi chú'
            : 'Ghi chú mới'}
        </Text>

        <Text style={styles.subtitle}>
          Lưu giữ ý tưởng trong thiên hà.
        </Text>

        {restored && (
          <View style={styles.restored}>
            <Text style={styles.restoredText}>
              ✓ Đã khôi phục bản nháp
            </Text>
          </View>
        )}

        <Text style={styles.label}>
          TIÊU ĐỀ
        </Text>

        <TextInput
          style={styles.input}
          value={draft.title}
          onChangeText={(text) =>
            onChange('title', text)
          }
          placeholder="Nhập tiêu đề ghi chú..."
          placeholderTextColor={COLORS.muted}
        />

        <Text style={styles.label}>
          PHÂN LOẠI
        </Text>

        <CategoryFilter
          editor
          selected={draft.category}
          onSelect={(category) =>
            onChange('category', category)
          }
        />

        <Text style={styles.label}>
          NỘI DUNG GHI CHÚ
        </Text>

        <TextInput
          style={styles.contentInput}
          multiline
          textAlignVertical="top"
          value={draft.content}
          onChangeText={(text) =>
            onChange('content', text)
          }
          placeholder="Viết những điều bạn muốn ghi nhớ..."
          placeholderTextColor={COLORS.muted}
        />

        <Text style={styles.counter}>
          {draft.content.length} ký tự
        </Text>

        <View style={styles.clipboardRow}>

          <TouchableOpacity
            style={styles.toolButton}
            onPress={() => onCopy(draft.content)}
          >
            <Text style={styles.toolText}>
              ▣ Sao chép
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.toolButton}
            onPress={onPaste}
          >
            <Text style={styles.toolText}>
              ▤ Dán Clipboard
            </Text>
          </TouchableOpacity>

        </View>

        <TouchableOpacity
          style={styles.importantRow}
          onPress={() =>
            onChange(
              'important',
              !draft.important
            )
          }
        >
          <Text style={styles.star}>
            {draft.important ? '★' : '☆'}
          </Text>

          <Text style={styles.importantText}>
            Ghi chú quan trọng
          </Text>
        </TouchableOpacity>

        <Text style={styles.status}>
          {storageStatus}
        </Text>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={onSave}
        >
          <Text style={styles.saveText}>
            LƯU GHI CHÚ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.discardButton}
          onPress={onDiscard}
        >
          <Text style={styles.discardText}>
            Hủy bản nháp
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          GALAXY NOTES • OFFLINE SYSTEM
        </Text>

      </ScrollView>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  back: {
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 10,
  },

  backText: {
    color: COLORS.lightPurple,
    fontSize: 14,
  },

  planet: {
    fontSize: 30,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  subtitle: {
    color: COLORS.purple,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 20,
  },

  label: {
    color: COLORS.lightPurple,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 10,
  },

  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    color: COLORS.text,
    fontSize: 16,
    padding: 15,
    marginBottom: 20,
  },

  contentInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    minHeight: 180,
    padding: 16,
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 24,
  },

  counter: {
    textAlign: 'right',
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 8,
    marginBottom: 15,
  },

  clipboardRow: {
    flexDirection: 'row',
    gap: 10,
  },

  toolButton: {
    flex: 1,
    backgroundColor: '#282044',
    borderWidth: 1,
    borderColor: '#443577',
    borderRadius: 10,
    padding: 13,
    alignItems: 'center',
  },

  toolText: {
    fontSize: 12,
    color: COLORS.lightPurple,
    fontWeight: 'bold',
  },

  importantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },

  star: {
    color: COLORS.yellow,
    fontSize: 30,
    marginRight: 12,
  },

  importantText: {
    color: COLORS.text,
    fontSize: 14,
  },

  status: {
    color: COLORS.green,
    fontSize: 12,
    marginBottom: 15,
  },

  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
  },

  saveText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  discardButton: {
    padding: 15,
    alignItems: 'center',
  },

  discardText: {
    color: COLORS.red,
    fontSize: 13,
  },

  restored: {
    backgroundColor: '#163329',
    padding: 12,
    borderRadius: 9,
    marginBottom: 18,
  },

  restoredText: {
    color: COLORS.green,
    fontSize: 12,
  },

  footer: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 20,
  },
});