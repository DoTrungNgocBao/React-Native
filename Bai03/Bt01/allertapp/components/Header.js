
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import {
  COLORS,
  GRADIENTS,
  APP_INFO,
} from '../theme';

export default function Header({ ended = false }) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (ended) {
      pulse.setValue(1);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.3,
          duration: 800,
          easing: Easing.ease,
          useNativeDriver: true,
        }),

        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [ended, pulse]);

  const statusColor = ended
    ? COLORS.danger
    : COLORS.success;

  return (
    <View style={styles.container}>

      <View style={styles.headerRow}>

        <LinearGradient
          colors={GRADIENTS.primary}
          style={styles.logo}
        >
          <Ionicons
            name="shield-checkmark-outline"
            size={30}
            color={COLORS.white}
          />
        </LinearGradient>

        <View style={styles.titleContainer}>

          <Text style={styles.title}>
            IRON{' '}
            <Text style={styles.highlight}>
              COMMAND
            </Text>
          </Text>

          <Text style={styles.subtitle}>
            {APP_INFO.slogan}
          </Text>

        </View>

        <View style={styles.iconContainer}>
          <Ionicons
            name="pulse-outline"
            size={25}
            color={COLORS.primary}
          />
        </View>

      </View>

      <LinearGradient
        colors={[
          COLORS.primary,
          COLORS.primaryDark,
          COLORS.transparent,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.divider}
      />

      <View style={styles.bottomRow}>

        <View style={styles.statusContainer}>

          <Animated.View
            style={[
              styles.statusDot,
              {
                backgroundColor: statusColor,
                opacity: pulse,
              },
            ]}
          />

          <Text
            style={[
              styles.statusText,
              { color: statusColor },
            ]}
          >
            {ended
              ? 'SYSTEM OFFLINE'
              : 'SYSTEM ONLINE'}
          </Text>

        </View>

        <Text style={styles.version}>
          V{APP_INFO.version} | ALLERTAPP
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 5,
  },

  titleContainer: {
    flex: 1,
    marginLeft: 10,
  },

  title: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  highlight: {
    color: COLORS.primary,
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 8,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 5,
  },

  iconContainer: {
    marginLeft: 5,
  },

  divider: {
    height: 2,
    marginTop: 14,
    marginBottom: 12,
    borderRadius: 2,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  version: {
    color: COLORS.textSecondary,
    fontSize: 9,
    letterSpacing: 0.5,
  },

});
