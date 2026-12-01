
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, STUDENT } from '../theme';

export default function Footer() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="code-slash-outline"
        size={25}
        color={COLORS.primary}
      />

      <Text style={styles.title}>
        CYBER CLIP © 2026
      </Text>

      <Text style={styles.student}>
        Developed by {STUDENT.name}
      </Text>

      <Text style={styles.description}>
        REACT NATIVE • CLIPBOARD API
      </Text>

      <Text style={styles.version}>
        VERSION 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 24,
    marginTop: 8,
  },

  title: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
    letterSpacing: 1,
  },

  student: {
    color: COLORS.white,
    fontSize: 12,
    marginTop: 8,
  },

  description: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 8,
    letterSpacing: 1,
  },

  version: {
    color: COLORS.primary,
    fontSize: 10,
    marginTop: 8,
  },
});
