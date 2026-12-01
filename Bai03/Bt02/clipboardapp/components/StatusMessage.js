
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function StatusMessage({
  message,
  type = 'info',
}) {
  const options = {
    info: {
      color: COLORS.primary,
      icon: 'information-circle-outline',
      background: '#102138',
    },

    success: {
      color: COLORS.success,
      icon: 'checkmark-circle-outline',
      background: '#123326',
    },

    warning: {
      color: COLORS.warning,
      icon: 'warning-outline',
      background: '#332814',
    },

    error: {
      color: COLORS.danger,
      icon: 'close-circle-outline',
      background: '#351C25',
    },
  };

  const config = options[type] || options.info;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: config.background,
          borderColor: config.color,
        },
      ]}
    >
      <Ionicons
        name={config.icon}
        size={25}
        color={config.color}
      />

      <View style={styles.content}>
        <Text
          style={[
            styles.label,
            { color: config.color },
          ]}
        >
          SYSTEM STATUS
        </Text>

        <Text style={styles.message}>
          {message}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 12,
  },

  content: {
    flex: 1,
  },

  label: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  message: {
    color: COLORS.white,
    fontSize: 13,
    marginTop: 5,
  },
});
