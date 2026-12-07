import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../utils/theme';

export default function Header({
  total,
  important,
  appStatus,
}) {
  return (
    <View style={styles.container}>

      <View style={styles.topRow}>
        <Text style={styles.logo}>🪐</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            ● OFFLINE READY
          </Text>
        </View>
      </View>

      <Text style={styles.title}>
        GALAXY NOTES
      </Text>

      <Text style={styles.subtitle}>
        Không gian ghi nhớ của bạn
      </Text>

      <View style={styles.banner}>

        <View style={styles.bannerContent}>
          <Text style={styles.smallTitle}>
            YOUR PERSONAL SPACE
          </Text>

          <Text style={styles.bannerTitle}>
            Ghi lại ý tưởng
          </Text>

          <Text style={styles.bannerText}>
            Lưu trữ ngay trên thiết bị.
          </Text>
        </View>

        <Text style={styles.planet}>🪐</Text>

        {Array.from({ length: 16 }).map(
          (_, index) => (
            <View
              key={index}
              style={[
                styles.star,
                {
                  left: `${(index * 31 + 7) % 96}%`,
                  top: `${(index * 17 + 5) % 94}%`,
                },
              ]}
            />
          )
        )}

      </View>

      <View style={styles.stats}>

        <View style={styles.statCard}>
          <Text style={styles.number}>
            {String(total).padStart(2, '0')}
          </Text>

          <Text style={styles.statLabel}>
            Tổng ghi chú
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[
            styles.number,
            { color: COLORS.yellow },
          ]}>
            {String(important).padStart(2, '0')}
          </Text>

          <Text style={styles.statLabel}>
            Quan trọng
          </Text>
        </View>

      </View>

      <Text style={styles.status}>
        ● AppState: {appStatus}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 32,
  },

  badge: {
    backgroundColor: '#163329',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  badgeText: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: 'bold',
  },

  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 12,
  },

  subtitle: {
    color: COLORS.purple,
    fontSize: 14,
    marginTop: 5,
    marginBottom: 18,
  },

  banner: {
    backgroundColor: '#281D54',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    minHeight: 115,
  },

  bannerContent: {
    flex: 1,
    zIndex: 2,
  },

  smallTitle: {
    color: COLORS.lightPurple,
    fontSize: 9,
    letterSpacing: 1,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 8,
  },

  bannerText: {
    color: COLORS.lightPurple,
    fontSize: 11,
  },

  planet: {
    fontSize: 62,
    zIndex: 2,
  },

  star: {
    position: 'absolute',
    width: 3,
    height: 3,
    backgroundColor: '#C4B5FD',
    borderRadius: 2,
    opacity: 0.55,
  },

  stats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  number: {
    fontSize: 30,
    color: COLORS.lightPurple,
    fontWeight: 'bold',
  },

  statLabel: {
    color: COLORS.muted,
    marginTop: 6,
    fontSize: 12,
  },

  status: {
    color: COLORS.green,
    fontSize: 10,
    marginTop: 12,
  },
});