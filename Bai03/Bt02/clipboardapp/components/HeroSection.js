
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function HeroSection() {
  return (
    <View style={styles.container}>
      <View style={styles.outerCircle}>
        <View style={styles.middleCircle}>
          <View style={styles.innerCircle}>
            <Ionicons
              name="clipboard-outline"
              size={58}
              color={COLORS.primary}
            />
          </View>
        </View>
      </View>

      <Text style={styles.title}>
        CLIPBOARD CONTROL
      </Text>

      <Text style={styles.subtitle}>
        Trung tâm quản lý văn bản
      </Text>

      <Text style={styles.online}>
        ● SYSTEM ONLINE
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    padding: 20,
    marginBottom: 16,
  },

  outerCircle: {
    width: 155,
    height: 155,
    borderRadius: 80,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  middleCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: '#0B243B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  innerCircle: {
    width: 105,
    height: 105,
    borderRadius: 55,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    color: COLORS.primary,
    fontSize: 19,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 16,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 7,
  },

  online: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 12,
  },
});
