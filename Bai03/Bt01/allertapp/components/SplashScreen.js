
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  COLORS,
  GRADIENTS,
  STUDENT,
  APP_INFO,
} from '../theme';

export default function SplashScreen({
  onFinish,
}) {
  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const progress = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    const fade = Animated.timing(opacity, {
      toValue: 1,
      duration: 700,
      useNativeDriver: Platform.OS !== 'web',
    });

    const loading = Animated.timing(progress, {
      toValue: 1,
      duration: 2200,
      easing: Easing.linear,
      useNativeDriver: false,
    });

    fade.start();

    loading.start(({ finished }) => {
      if (finished) {
        onFinish?.();
      }
    });

    return () => {
      fade.stop();
      loading.stop();
    };
  }, [opacity, progress, onFinish]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient
      colors={GRADIENTS.hero}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.content,
          { opacity },
        ]}
      >

        <View style={styles.logo}>
          <Ionicons
            name="shield-checkmark-outline"
            size={85}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.title}>
          {APP_INFO.brand}
        </Text>

        <Text style={styles.subtitle}>
          {APP_INFO.slogan}
        </Text>

        <View style={styles.track}>
          <Animated.View
            style={[
              styles.progress,
              { width },
            ]}
          />
        </View>

        <Text style={styles.loading}>
          INITIALIZING SYSTEM...
        </Text>

        <Text style={styles.name}>
          {STUDENT.name}
        </Text>

        <Text style={styles.info}>
          {STUDENT.id} | {STUDENT.className}
        </Text>

        <Text style={styles.footer}>
          ALLERTAPP - VERSION {APP_INFO.version}
        </Text>

      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },

  logo: {
    width: 155,
    height: 155,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.orangeBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    color: COLORS.primary,
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 10,
    textAlign: 'center',
  },

  track: {
    width: '85%',
    height: 5,
    backgroundColor: COLORS.border,
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 35,
  },

  progress: {
    height: 5,
    backgroundColor: COLORS.primary,
    borderRadius: 5,
  },

  loading: {
    color: COLORS.primaryLight,
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 15,
  },

  name: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 40,
    textAlign: 'center',
  },

  info: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 8,
  },

  footer: {
    color: COLORS.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 45,
  },
});

