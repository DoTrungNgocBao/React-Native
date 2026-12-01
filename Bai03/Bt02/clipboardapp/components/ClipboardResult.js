
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function ClipboardResult({ content }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons
          name="clipboard-outline"
          size={22}
          color={COLORS.primary}
        />

        <Text style={styles.title}>
          CLIPBOARD OUTPUT
        </Text>
      </View>

      <Text style={styles.description}>
        Nội dung được dán từ Clipboard
      </Text>

      <View style={styles.result}>
        <Text
          selectable
          style={[
            styles.content,
            !content && styles.empty,
          ]}
        >
          {content || 'Chưa có nội dung được dán...'}
        </Text>
      </View>

      <Text style={styles.counter}>
        {content.length} ký tự đã dán
      </Text>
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
    fontSize: 15,
    fontWeight: 'bold',
  },

  description: {
    color: COLORS.muted,
    fontSize: 12,
    marginVertical: 12,
  },

  result: {
    minHeight: 90,
    backgroundColor: COLORS.input,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },

  content: {
    color: COLORS.white,
    fontSize: 15,
    lineHeight: 23,
  },

  empty: {
    color: COLORS.muted,
    fontStyle: 'italic',
  },

  counter: {
    color: COLORS.primary,
    fontSize: 11,
    marginTop: 12,
  },
});
