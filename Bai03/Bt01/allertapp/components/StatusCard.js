
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import {
  COLORS,
  GRADIENTS,
  formatNumber,
} from '../theme';

// Component hiển thị từng thẻ thống kê
function StatItem({
  icon,
  label,
  value,
  subtitle,
  color,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    scale.setValue(0.95);

    const animation = Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 80,
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start();

    return () => animation.stop();
  }, [value, scale]);

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          transform: [{ scale }],
        },
      ]}
    >
      <LinearGradient
        colors={GRADIENTS.card}
        style={styles.card}
      >

        {/* Biểu tượng */}
        <View style={styles.iconBox}>
          <Ionicons
            name={icon}
            size={22}
            color={COLORS.primary}
          />
        </View>

        {/* Tên thống kê */}
        <Text style={styles.label}>
          {label}
        </Text>

        {/* Giá trị thống kê */}
        <Text
          style={[
            styles.value,
            { color },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {value}
        </Text>

        {/* Chú thích */}
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>

        {/* Thanh màu trang trí */}
        <View style={styles.track}>
          <View
            style={[
              styles.indicator,
              {
                backgroundColor: color,
              },
            ]}
          />
        </View>

      </LinearGradient>
    </Animated.View>
  );
}

// Component thống kê chính
export default function StatusCard({
  count = 0,
  saved = false,
  ended = false,
}) {

  return (
    <View style={styles.container}>

      {/* Tiêu đề khu vực */}
      <View style={styles.header}>

        <View style={styles.headerLeft}>
          <Ionicons
            name="analytics-outline"
            size={20}
            color={COLORS.primary}
          />

          <Text style={styles.headerTitle}>
            SYSTEM OVERVIEW
          </Text>
        </View>

        <View style={styles.liveBox}>

          <View
            style={[
              styles.liveDot,
              {
                backgroundColor: ended
                  ? COLORS.danger
                  : COLORS.success,
              },
            ]}
          />

          <Text
            style={[
              styles.liveText,
              {
                color: ended
                  ? COLORS.danger
                  : COLORS.success,
              },
            ]}
          >
            {ended ? 'OFFLINE' : 'LIVE STATUS'}
          </Text>

        </View>

      </View>

      {/* Ba thẻ thống kê */}
      <View style={styles.row}>

        <StatItem
          icon="pulse-outline"
          label="THAO TÁC"
          value={formatNumber(count)}
          subtitle="Tổng hoạt động"
          color={COLORS.primary}
        />

        <StatItem
          icon="server-outline"
          label="DỮ LIỆU"
          value={saved ? 'Đã lưu' : 'Chưa lưu'}
          subtitle="Data status"
          color={
            saved
              ? COLORS.success
              : COLORS.textSecondary
          }
        />

        <StatItem
          icon="power-outline"
          label="HỆ THỐNG"
          value={ended ? 'Offline' : 'Online'}
          subtitle={
            ended
              ? 'Session ended'
              : 'Session active'
          }
          color={
            ended
              ? COLORS.danger
              : COLORS.success
          }
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginBottom: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginLeft: 6,
  },

  liveBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },

  liveText: {
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  row: {
    flexDirection: 'row',
    gap: 8,
  },

  cardWrapper: {
    flex: 1,
    minWidth: 0,
  },

  card: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: COLORS.orangeBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  label: {
    color: COLORS.textSecondary,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  value: {
    fontSize: 18,
    fontWeight: '900',
    marginTop: 7,
  },

  subtitle: {
    color: COLORS.textMuted,
    fontSize: 9,
    marginTop: 6,
  },

  track: {
    height: 3,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    marginTop: 12,
    overflow: 'hidden',
  },

  indicator: {
    width: '65%',
    height: 3,
    borderRadius: 3,
  },

});

