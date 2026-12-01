
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons
          name="clipboard-outline"
          size={30}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>CYBER CLIP</Text>

        <Text style={styles.subtitle}>
          SMART CLIPBOARD SYSTEM
        </Text>
      </View>

      <Ionicons
        name="wifi"
        size={22}
        color={COLORS.success}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 16,
  },

  logo: {
    width: 55,
    height: 55,
    borderRadius: 14,
    backgroundColor: '#12304B',
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 5,
    letterSpacing: 1,
  },
});
