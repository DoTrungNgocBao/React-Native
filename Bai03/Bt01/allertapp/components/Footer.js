
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  COLORS,
  STUDENT,
  APP_INFO,
} from '../theme';

export default function Footer() {
  return (
    <View style={styles.container}>

      <View style={styles.line} />

      <Ionicons
        name="shield-checkmark-outline"
        size={30}
        color={COLORS.primary}
      />

      <Text style={styles.brand}>
        {APP_INFO.brand}
      </Text>

      <Text style={styles.label}>
        DEVELOPED BY
      </Text>

      <Text style={styles.name}>
        {STUDENT.name}
      </Text>

      <Text style={styles.info}>
        {STUDENT.id} | {STUDENT.className}
      </Text>

      <Text style={styles.technology}>
        REACT NATIVE | ALERT API
      </Text>

      <Text style={styles.copyright}>
        © {APP_INFO.year} AllertApp
        {' • Version '}{APP_INFO.version}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 25,
  },

  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.primaryDark,
    marginBottom: 20,
  },

  brand: {
    color: COLORS.primary,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 10,
    letterSpacing: 1,
  },

  label: {
    color: COLORS.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 15,
  },

  name: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 7,
  },

  info: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 6,
  },

  technology: {
    color: COLORS.primaryLight,
    fontSize: 10,
    marginTop: 12,
  },

  copyright: {
    color: COLORS.textMuted,
    fontSize: 9,
    marginTop: 15,
  },
});
