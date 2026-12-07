
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../utils/theme';
import {
  formatDistance,
  formatDuration,
} from '../utils/distance';

function Stat({ icon, label, value, color }) {
  return (
    <View style={styles.card}>
      <Text style={[styles.icon, { color }]}>
        {icon}
      </Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>
        {value}
      </Text>
    </View>
  );
}

export default function JourneyStats({
  distance = 0,
  seconds = 0,
  accuracy,
  pointCount = 0,
}) {
  return (
    <View style={styles.grid}>
      <Stat icon="↗"
        label="QUÃNG ĐƯỜNG"
        value={formatDistance(distance)}
        color={C.cyan}
      />

      <Stat icon="◷"
        label="THỜI GIAN"
        value={formatDuration(seconds)}
        color={C.white}
      />

      <Stat icon="◎"
        label="ĐỘ CHÍNH XÁC"
        value={accuracy != null
          ? `± ${accuracy.toFixed(1)} m`
          : '--'}
        color={C.teal}
      />

      <Stat icon="◈"
        label="ĐIỂM GPS"
        value={String(pointCount)}
        color={C.cyan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 12,
  },
  card: {
    width: '48.5%',
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    padding: 14,
  },
  icon: {
    fontSize: 24,
    marginBottom: 8,
  },
  label: {
    color: C.muted,
    fontSize: 10,
    letterSpacing: 0.6,
    marginBottom: 7,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
