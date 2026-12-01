
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { colors, common } from './Theme';

const fields = [
  {
    key: 'studentId',
    label: 'Mã sinh viên',
    placeholder: 'Nhập mã sinh viên',
    icon: '#',
  },
  {
    key: 'fullName',
    label: 'Họ và tên',
    placeholder: 'Nhập họ và tên',
    icon: '♙',
  },
  {
    key: 'className',
    label: 'Lớp',
    placeholder: 'Nhập tên lớp',
    icon: '▦',
  },
  {
    key: 'email',
    label: 'Email',
    placeholder: 'student@example.com',
    icon: '✉',
  },
  {
    key: 'hobby',
    label: 'Sở thích',
    placeholder: 'Nhập sở thích cá nhân',
    icon: '♡',
  },
];

export default function ProfileForm({
  form,
  errors,
  profile,
  busy,
  onChange,
  onSave,
  onRestore,
  onClear,
  onDelete,
}) {
  return (
    <View style={common.card}>
      <Text style={common.title}>
        ◆ THÔNG TIN CÁ NHÂN
      </Text>

      <Text style={styles.description}>
        Vui lòng nhập đầy đủ các trường thông tin.
      </Text>

      {fields.map((field) => (
        <View key={field.key} style={styles.field}>
          <Text style={styles.label}>
            {field.label}
            <Text style={styles.required}> *</Text>
          </Text>

          <View style={[
            styles.inputBox,
            errors[field.key] && styles.errorBorder,
          ]}>
            <Text style={styles.icon}>
              {field.icon}
            </Text>

            <TextInput
              style={[
                styles.input,
                field.key === 'hobby' &&
                  styles.multiline,
              ]}
              placeholder={field.placeholder}
              placeholderTextColor="#888888"
              value={form[field.key]}
              onChangeText={(value) =>
                onChange(field.key, value)
              }
              keyboardType={
                field.key === 'email'
                  ? 'email-address'
                  : 'default'
              }
              autoCapitalize={
                field.key === 'email'
                  ? 'none'
                  : field.key === 'studentId'
                  ? 'characters'
                  : 'sentences'
              }
              multiline={field.key === 'hobby'}
              editable={!busy}
              accessibilityLabel={field.label}
            />
          </View>

          {errors[field.key] && (
            <Text style={styles.error}>
              ⚠ {errors[field.key]}
            </Text>
          )}
        </View>
      ))}

      <TouchableOpacity
        style={common.button}
        onPress={onSave}
        disabled={busy}
      >
        <Text style={common.buttonText}>
          {busy
            ? 'ĐANG XỬ LÝ...'
            : profile
            ? '✓ CẬP NHẬT HỒ SƠ'
            : '✓ LƯU HỒ SƠ'}
        </Text>
      </TouchableOpacity>

      {profile && (
        <TouchableOpacity
          style={common.outlineButton}
          onPress={onRestore}
          disabled={busy}
        >
          <Text style={common.outlineText}>
            ↻ KHÔI PHỤC DỮ LIỆU ĐÃ LƯU
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.clearButton}
        onPress={onClear}
        disabled={busy}
      >
        <Text style={styles.clearText}>
          LÀM TRỐNG FORM
        </Text>
      </TouchableOpacity>

      {profile && (
        <TouchableOpacity
          style={common.dangerButton}
          onPress={onDelete}
          disabled={busy}
        >
          <Text style={common.dangerText}>
            XÓA HỒ SƠ
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  description: {
    color: colors.gray,
    fontSize: 13,
    marginBottom: 22,
  },
  field: {
    marginBottom: 17,
  },
  label: {
    color: colors.lightGold,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  required: {
    color: colors.red,
  },
  inputBox: {
    backgroundColor: colors.input,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    color: colors.gold,
    fontSize: 23,
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: colors.white,
    fontSize: 15,
    minHeight: 50,
    paddingVertical: 14,
  },
  multiline: {
    minHeight: 85,
    textAlignVertical: 'top',
  },
  errorBorder: {
    borderColor: colors.red,
  },
  error: {
    color: '#FCA5A5',
    fontSize: 12,
    marginTop: 7,
  },
  clearButton: {
    backgroundColor: '#292929',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  clearText: {
    color: colors.gray,
    fontWeight: 'bold',
  },
});
