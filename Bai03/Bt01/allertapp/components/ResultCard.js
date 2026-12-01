
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { COLORS, GRADIENTS } from '../theme';

const CONFIG = {
  idle: {
    color: COLORS.primary,
    icon: 'time-outline',
    label: 'STANDBY',
  },
  success: {
    color: COLORS.success,
    icon: 'checkmark-circle-outline',
    label: 'SUCCESS',
  },
  danger: {
    color: COLORS.danger,
    icon: 'trash-outline',
    label: 'DELETED',
  },
  warning: {
    color: COLORS.warning,
    icon: 'alert-circle-outline',
    label: 'CANCELLED',
  },
  offline: {
    color: COLORS.danger,
    icon: 'power-outline',
    label: 'OFFLINE',
  },
};

export default function ResultCard({
  result = {},
}) {
  const config =
    CONFIG[result.type] || CONFIG.idle;

  return (
    <LinearGradient
      colors={GRADIENTS.card}
      style={[
        styles.container,
        { borderColor: config.color },
      ]}
    >
      <View style={styles.header}>
        <Ionicons
          name="terminal-outline"
          size={20}
          color={COLORS.primary}
        />

        <Text style={styles.heading}>
          OPERATION RESULT
        </Text>

        <Text style={[
          styles.badge,
          { color: config.color },
        ]}>
          {config.label}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View style={[
          styles.iconBox,
          { borderColor: config.color },
        ]}>
          <Ionicons
            name={config.icon}
            size={30}
            color={config.color}
          />
        </View>

        <View style={styles.content}>
          <Text style={[
            styles.title,
            { color: config.color },
          ]}>
            {result.title || 'Đang chờ thao tác'}
          </Text>

          <Text style={styles.message}>
            {result.message ||
              'Vui lòng chọn một chức năng.'}
          </Text>
        </View>
      </View>

      <Text style={styles.time}>
        LAST UPDATE: {result.time || '--:--:--'}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heading: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '900',
    marginLeft: 7,
  },

  badge: {
    fontSize: 9,
    fontWeight: 'bold',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 52,
    height: 52,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  message: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },

  time: {
    color: COLORS.textMuted,
    fontSize: 9,
    letterSpacing: 0.5,
    marginTop: 15,
  },
});
