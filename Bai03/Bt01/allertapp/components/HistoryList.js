
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, formatNumber } from '../theme';

const CONFIG = {
  success: {
    icon: 'checkmark-circle-outline',
    color: COLORS.success,
  },
  danger: {
    icon: 'trash-outline',
    color: COLORS.danger,
  },
  warning: {
    icon: 'alert-circle-outline',
    color: COLORS.warning,
  },
  offline: {
    icon: 'power-outline',
    color: COLORS.danger,
  },
};

export default function HistoryList({
  history = [],
}) {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Ionicons
          name="time-outline"
          size={22}
          color={COLORS.primary}
        />

        <Text style={styles.heading}>
          ACTIVITY LOG
        </Text>

        <Text style={styles.count}>
          {formatNumber(history.length)} RECORDS
        </Text>
      </View>

      {history.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="document-text-outline"
            size={35}
            color={COLORS.textMuted}
          />

          <Text style={styles.emptyText}>
            Chưa có lịch sử thao tác
          </Text>
        </View>
      ) : (
        history.map((item) => {
          const config =
            CONFIG[item.type] || CONFIG.success;

          return (
            <View
              key={item.id}
              style={styles.item}
            >
              <View style={[
                styles.iconBox,
                { borderColor: config.color },
              ]}>
                <Ionicons
                  name={config.icon}
                  size={22}
                  color={config.color}
                />
              </View>

              <View style={styles.content}>
                <Text style={styles.title}>
                  {item.title}
                </Text>

                <Text style={styles.time}>
                  {item.time}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward-outline"
                size={18}
                color={config.color}
              />
            </View>
          );
        })
      )}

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
    marginBottom: 12,
  },

  heading: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 7,
  },

  count: {
    color: COLORS.textSecondary,
    fontSize: 9,
  },

  empty: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 25,
    alignItems: 'center',
  },

  emptyText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 10,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },

  time: {
    color: COLORS.textMuted,
    fontSize: 10,
    marginTop: 5,
  },
});
