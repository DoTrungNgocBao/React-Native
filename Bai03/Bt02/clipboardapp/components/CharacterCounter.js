
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function CharacterCounter({ count, copied }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons
          name="text-outline"
          size={24}
          color={COLORS.primary}
        />

        <Text style={styles.label}>SỐ KÝ TỰ</Text>

        <Text style={styles.number}>
          {String(count).padStart(2, '0')}
        </Text>
      </View>

      <View style={styles.card}>
        <Ionicons
          name="clipboard-outline"
          size={24}
          color={COLORS.success}
        />

        <Text style={styles.label}>CLIPBOARD</Text>

        <Text style={styles.status}>
          {copied ? 'Đã sao chép' : 'Sẵn sàng'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },

  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  label: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 10,
  },

  number: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },

  status: {
    color: COLORS.success,
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 10,
  },
});
