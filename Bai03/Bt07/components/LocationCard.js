
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C, ui } from '../utils/theme';
import { formatDate } from '../utils/distance';

export default function LocationCard({ location }) {
  const coords = location?.coords;

  return (
    <View style={ui.card}>
      <Text style={ui.title}>◎ Tọa độ hiện tại</Text>

      <View style={styles.row}>
        <View style={styles.item}>
          <Text style={ui.label}>VĨ ĐỘ</Text>
          <Text style={styles.coordinate}>
            {coords
              ? coords.latitude.toFixed(6)
              : '--'}
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={ui.label}>KINH ĐỘ</Text>
          <Text style={styles.coordinate}>
            {coords
              ? coords.longitude.toFixed(6)
              : '--'}
          </Text>
        </View>
      </View>

      <View style={styles.line} />

      <Text style={ui.label}>ĐỘ CHÍNH XÁC</Text>
      <Text style={ui.value}>
        {coords?.accuracy != null
          ? `± ${coords.accuracy.toFixed(1)} m`
          : '--'}
      </Text>

      <View style={styles.line} />

      <Text style={ui.label}>THỜI GIAN GHI NHẬN</Text>
      <Text style={ui.text}>
        {formatDate(location?.timestamp)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  item: {
    flex: 1,
    backgroundColor: C.panel,
    padding: 12,
    borderRadius: 12,
  },
  coordinate: {
    color: C.cyan,
    fontSize: 16,
    fontWeight: 'bold',
  },
  line: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 12,
  },
});
