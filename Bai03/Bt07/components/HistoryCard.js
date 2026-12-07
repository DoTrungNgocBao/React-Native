
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { C, ui } from '../utils/theme';
import {
  formatDistance,
  formatDuration,
  formatDate,
} from '../utils/distance';

export default function HistoryCard({
  journey,
  onPress,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={ui.card}
    >
      <View style={styles.row}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>↗</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>
            {journey.name}
          </Text>

          <Text style={ui.label}>
            {formatDate(journey.startTime)}
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>

      <View style={styles.info}>
        <View>
          <Text style={ui.label}>QUÃNG ĐƯỜNG</Text>
          <Text style={ui.value}>
            {formatDistance(journey.distance)}
          </Text>
        </View>

        <View>
          <Text style={ui.label}>THỜI GIAN</Text>
          <Text style={styles.duration}>
            {formatDuration(journey.duration)}
          </Text>
        </View>
      </View>

      <Text style={styles.saved}>
        ✓ Đã lưu trên thiết bị
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: C.panel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: C.cyan,
    fontSize: 28,
  },
  title: {
    color: C.white,
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  arrow: {
    color: C.cyan,
    fontSize: 30,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: C.border,
  },
  duration: {
    color: C.white,
    fontSize: 19,
    fontWeight: 'bold',
  },
  saved: {
    color: C.teal,
    fontSize: 12,
    marginTop: 12,
  },
});
