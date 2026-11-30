import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  Animated,
  StyleSheet,
} from 'react-native';

import { c } from './theme';

export default function ProgressBar({ current, total }) {
  const progress = total > 0
    ? Math.min(100, Math.max(0, current / total * 100))
    : 0;

  const animation = useRef(
    new Animated.Value(0)
  ).current;

  const pulse = useRef(
    new Animated.Value(0.5)
  ).current;

  // Hiệu ứng tăng giảm tiến độ
  useEffect(() => {
    Animated.timing(animation, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progress, animation]);

  // Hiệu ứng đèn tín hiệu
  useEffect(() => {
    const glow = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),

        Animated.timing(pulse, {
          toValue: 0.5,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    glow.start();

    return () => glow.stop();
  }, [pulse]);

  const progressWidth = animation.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const color = progress === 100
    ? c.green
    : c.cyan;

  return (
    <View style={styles.container}>

      {/* Tiêu đề thanh tiến độ */}

      <View style={styles.header}>
        <View>
          <View style={styles.systemRow}>
            <Animated.View
              style={[
                styles.dot,
                {
                  opacity: pulse,
                  backgroundColor: color,
                },
              ]}
            />

            <Text style={styles.system}>
              LEARNING SYSTEM
            </Text>
          </View>

          <Text style={styles.title}>
            Tiến độ học tập
          </Text>
        </View>

        <View style={styles.counter}>
          <Text
            style={[
              styles.current,
              { color },
            ]}
          >
            {String(current).padStart(2, '0')}
          </Text>

          <Text style={styles.total}>
            / {String(total).padStart(2, '0')}
          </Text>
        </View>
      </View>

      {/* Thanh năng lượng chia ô */}

      <View style={styles.segments}>
        {Array.from(
          { length: Math.max(0, total) },
          (_, index) => {
            const active = index < current;

            return (
              <View
                key={index}
                style={[
                  styles.segment,
                  {
                    backgroundColor: active
                      ? color
                      : '#203149',

                    borderColor: active
                      ? color
                      : '#30445D',

                    shadowColor: color,
                    shadowOpacity: active ? 0.6 : 0,
                  },
                ]}
              />
            );
          }
        )}
      </View>

      {/* Thanh tiến độ chuyển động */}

      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: progressWidth,
              backgroundColor: color,
            },
          ]}
        />
      </View>

      {/* Thông tin phần trăm */}

      <View style={styles.footer}>
        <View style={styles.status}>
          <Text
            style={[
              styles.energy,
              { color },
            ]}
          >
            ⚡
          </Text>

          <Text style={styles.statusText}>
            {progress === 100
              ? 'FINAL CARD'
              : 'TRAINING IN PROGRESS'}
          </Text>
        </View>

        <View
          style={[
            styles.percentBox,
            { borderColor: color },
          ]}
        >
          <Text
            style={[
              styles.percent,
              { color },
            ]}
          >
            {Math.round(progress)}%
          </Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: c.panel,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: c.border,
    padding: 18,
    marginVertical: 12,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  systemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 7,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  system: {
    color: c.cyan,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  title: {
    color: c.white,
    fontSize: 16,
    fontWeight: '900',
  },

  counter: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },

  current: {
    fontSize: 32,
    fontWeight: '900',
  },

  total: {
    color: c.muted,
    fontSize: 16,
    fontWeight: 'bold',
  },

  segments: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 10,
  },

  segment: {
    flex: 1,
    height: 13,
    borderRadius: 4,
    borderWidth: 1,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowRadius: 7,
  },

  track: {
    height: 4,
    backgroundColor: '#203149',
    borderRadius: 10,
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 10,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },

  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  energy: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  statusText: {
    color: c.muted,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },

  percentBox: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#0D293A',
  },

  percent: {
    fontSize: 13,
    fontWeight: '900',
  },
});