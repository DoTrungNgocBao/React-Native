import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../utils/theme';

export default function EmptyState({
  searching,
}) {
  return (
    <View style={styles.container}>

      <Text style={styles.icon}>🌌</Text>

      <Text style={styles.title}>
        {searching
          ? 'Không tìm thấy ghi chú'
          : 'Thiên hà đang trống'}
      </Text>

      <Text style={styles.description}>
        {searching
          ? 'Hãy thử từ khóa hoặc danh mục khác.'
          : 'Nhấn nút + để tạo ghi chú mới.'}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },

  icon: {
    fontSize: 65,
    marginBottom: 15,
  },

  title: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  description: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 20,
  },
});