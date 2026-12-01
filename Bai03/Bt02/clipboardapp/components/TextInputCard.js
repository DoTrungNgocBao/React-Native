
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function TextInputCard({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons
          name="document-text-outline"
          size={22}
          color={COLORS.primary}
        />

        <Text style={styles.title}>TEXT INPUT</Text>
      </View>

      <Text style={styles.description}>
        Nhập nội dung văn bản cần sao chép
      </Text>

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

      <View style={styles.bottom}>
        <Text style={styles.counter}>
          {value.length} ký tự
        </Text>

        <Ionicons
          name="create-outline"
          size={18}
          color={COLORS.primary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  title: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  description: {
    color: COLORS.muted,
    fontSize: 12,
    marginVertical: 12,
  },

  input: {
    backgroundColor: COLORS.input,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.white,
    fontSize: 16,
    minHeight: 130,
    padding: 14,
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  counter: {
    color: COLORS.primary,
    fontSize: 12,
  },
});
