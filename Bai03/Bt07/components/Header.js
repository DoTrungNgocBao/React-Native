
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../utils/theme';

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.logo}>
        <Text style={styles.icon}>◈</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.brand}>OCEAN JOURNEY</Text>
        <Text style={styles.subtitle}>
          GPS TRACKING SYSTEM
        </Text>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>GPS</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    gap: 12,
    borderBottomWidth: 1,
    borderColor: C.border,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: C.cyan,
    fontSize: 30,
  },
  brand: {
    fontSize: 21,
    fontWeight: '900',
    color: C.cyan,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 10,
    color: C.muted,
    letterSpacing: 2,
    marginTop: 5,
  },
  badge: {
    borderRadius: 8,
    backgroundColor: C.panel,
    padding: 8,
  },
  badgeText: {
    color: C.teal,
    fontWeight: 'bold',
  },
});
