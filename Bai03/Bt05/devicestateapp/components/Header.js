import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import { colors } from './Theme';

export default function Header() {
  const pulse = useRef(
    new Animated.Value(1)
  ).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [pulse]);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.logo}>
          <MaterialCommunityIcons
            name="pulse"
            size={36}
            color={colors.cyan}
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>
            SYSTEM MONITOR
          </Text>

          <Text style={styles.subtitle}>
            PRO • DEVICE STATE
          </Text>
        </View>

        <MaterialCommunityIcons
          name="shield-check-outline"
          size={26}
          color={colors.cyan}
        />
      </View>

      <View style={styles.bottom}>
        <View style={styles.live}>
          <Animated.View
            style={[
              styles.dot,
              { opacity: pulse },
            ]}
          />

          <Text style={styles.liveText}>
            LIVE MONITORING
          </Text>
        </View>

        <Text style={styles.version}>
          VERSION 1.0
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 15,
    paddingBottom: 20,
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 15,
    backgroundColor: colors.darkCyan,
    borderWidth: 1,
    borderColor: '#155E75',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    color: colors.cyan,
    fontSize: 22,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.gray,
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 7,
  },
  bottom: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  live: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.green,
  },
  liveText: {
    color: colors.green,
    fontSize: 11,
    fontWeight: 'bold',
  },
  version: {
    color: colors.gray,
    fontSize: 10,
  },
});