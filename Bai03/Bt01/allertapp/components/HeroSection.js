
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, GRADIENTS } from '../theme';

export default function HeroSection({ ended = false }) {
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    rotation.setValue(0);
    pulse.setValue(1);

    if (ended) return;

    const rotateAnimation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 12000,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
      })
    );

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: Platform.OS !== 'web',
        }),

        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );

    rotateAnimation.start();
    pulseAnimation.start();

    return () => {
      rotateAnimation.stop();
      pulseAnimation.stop();
    };
  }, [ended, rotation, pulse]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const reverseSpin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  });

  const accent = ended
    ? COLORS.danger
    : COLORS.primary;

  return (
    <LinearGradient
      colors={GRADIENTS.hero}
      style={styles.container}
    >

      {/* Thông tin phía trên */}
      <View style={styles.topRow}>

        <Text style={[styles.systemCode, { color: accent }]}>
          SYS / 001
        </Text>

        <Text style={styles.security}>
          SECURITY LEVEL: 01
        </Text>

      </View>

      {/* Khu vực logo trung tâm */}
      <View style={styles.radarArea}>

        <View style={styles.leftLine} />
        <View style={styles.rightLine} />

        {/* Vòng tròn ngoài */}
        <Animated.View
          style={[
            styles.outerRing,
            {
              borderColor: accent,
              transform: [{ rotate: spin }],
            },
          ]}
        >
          <View
            style={[
              styles.ringPoint,
              { backgroundColor: accent },
            ]}
          />
        </Animated.View>

        {/* Vòng tròn thứ hai */}
        <Animated.View
          style={[
            styles.middleRing,
            {
              borderColor: accent,
              transform: [{ rotate: reverseSpin }],
            },
          ]}
        />

        {/* Vòng tròn bên trong */}
        <View
          style={[
            styles.innerRing,
            { borderColor: accent },
          ]}
        />

        {/* Logo khiên */}
        <Animated.View
          style={[
            styles.core,
            {
              borderColor: accent,
              shadowColor: accent,
              transform: [{ scale: pulse }],
            },
          ]}
        >
          <Ionicons
            name={
              ended
                ? 'power-outline'
                : 'shield-checkmark-outline'
            }
            size={56}
            color={accent}
          />
        </Animated.View>

        <Text
          style={[
            styles.leftLabel,
            { color: accent },
          ]}
        >
          CORE
        </Text>

        <Text
          style={[
            styles.rightLabel,
            { color: accent },
          ]}
        >
          {ended ? 'OFF' : 'READY'}
        </Text>

      </View>

      {/* Tiêu đề */}
      <Text style={styles.title}>
        TRUNG TÂM ĐIỀU KHIỂN
      </Text>

      <Text style={styles.subtitle}>
        INTELLIGENT ACTION MANAGEMENT
      </Text>

      {/* Trạng thái hệ thống */}
      <View
        style={[
          styles.statusBox,
          {
            borderColor: accent,
            backgroundColor: ended
              ? COLORS.dangerBackground
              : COLORS.orangeBackground,
          },
        ]}
      >

        <View
          style={[
            styles.statusDot,
            { backgroundColor: accent },
          ]}
        />

        <Text
          style={[
            styles.statusText,
            { color: accent },
          ]}
        >
          {ended
            ? 'SYSTEM OFFLINE - SESSION ENDED'
            : 'SYSTEM ONLINE - READY FOR ACTION'}
        </Text>

      </View>

      {/* Thông tin phía dưới */}
      <View style={styles.bottomRow}>

        <Text style={styles.version}>
          IRON CORE V1.0
        </Text>

        <Text
          style={[
            styles.ready,
            {
              color: ended
                ? COLORS.danger
                : COLORS.success,
            },
          ]}
        >
          {ended ? 'SESSION ENDED' : '100% READY'}
        </Text>

      </View>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  container: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  systemCode: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  security: {
    color: COLORS.textSecondary,
    fontSize: 9,
    letterSpacing: 0.5,
  },

  radarArea: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  outerRing: {
    position: 'absolute',
    width: 194,
    height: 194,
    borderRadius: 97,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    opacity: 0.6,
  },

  middleRing: {
    position: 'absolute',
    width: 166,
    height: 166,
    borderRadius: 83,
    borderWidth: 2,
    borderStyle: 'dotted',
    opacity: 0.7,
  },

  innerRing: {
    position: 'absolute',
    width: 138,
    height: 138,
    borderRadius: 69,
    borderWidth: 1,
    opacity: 0.8,
  },

  ringPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    top: 0,
    left: 92,
  },

  core: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 2,
    backgroundColor: COLORS.orangeBackground,
    justifyContent: 'center',
    alignItems: 'center',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.8,
    shadowRadius: 18,
    elevation: 10,
  },

  leftLine: {
    position: 'absolute',
    left: 0,
    width: 40,
    height: 1,
    backgroundColor: COLORS.primary,
    opacity: 0.6,
  },

  rightLine: {
    position: 'absolute',
    right: 0,
    width: 40,
    height: 1,
    backgroundColor: COLORS.primary,
    opacity: 0.6,
  },

  leftLabel: {
    position: 'absolute',
    left: 0,
    top: 90,
    fontSize: 9,
    fontWeight: 'bold',
  },

  rightLabel: {
    position: 'absolute',
    right: 0,
    top: 90,
    fontSize: 9,
    fontWeight: 'bold',
  },

  title: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1.2,
    marginTop: 8,
  },

  statusBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginTop: 18,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  version: {
    color: COLORS.textMuted,
    fontSize: 9,
    letterSpacing: 0.5,
  },

  ready: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

});
