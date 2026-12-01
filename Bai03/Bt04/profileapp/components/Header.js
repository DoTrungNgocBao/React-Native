
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from './Theme';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Text style={styles.diamond}>◆</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.logo}>BLACK DIAMOND</Text>

        <Text style={styles.subtitle}>
          PREMIUM STUDENT PROFILE
        </Text>

        <Text style={styles.description}>
          Quản lý hồ sơ cá nhân
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 25,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: '#252017',
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  diamond: {
    color: colors.gold,
    fontSize: 35,
  },
  content: {
    flex: 1,
  },
  logo: {
    color: colors.lightGold,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    color: colors.gold,
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 5,
  },
  description: {
    color: colors.gray,
    fontSize: 13,
    marginTop: 7,
  },
});
