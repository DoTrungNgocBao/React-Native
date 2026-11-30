import React, {
  useRef,
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { c } from './theme';

export default function Flashcard({ word }) {
  const rotation = useRef(
    new Animated.Value(0)
  ).current;

  const pulse = useRef(
    new Animated.Value(0.5)
  ).current;

  const [flipped, setFlipped] = useState(false);
  const busy = useRef(false);

  // Hiệu ứng phát sáng liên tục
  useEffect(() => {
    const glow = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),

        Animated.timing(pulse, {
          toValue: 0.5,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    glow.start();

    return () => glow.stop();
  }, [pulse]);

  // Đặt lại thẻ khi chuyển từ
  useEffect(() => {
    rotation.stopAnimation();
    rotation.setValue(0);
    setFlipped(false);
    busy.current = false;
  }, [word.en, word.vi, rotation]);

  // Hiệu ứng lật thẻ 3D
  const flipCard = () => {
    if (busy.current) return;

    busy.current = true;

    const next = !flipped;

    Animated.timing(rotation, {
      toValue: next ? 180 : 0,
      duration: 550,
      useNativeDriver: true,
    }).start(({ finished }) => {
      busy.current = false;

      if (finished) {
        setFlipped(next);
      }
    });
  };

  const frontRotate = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = rotation.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = rotation.interpolate({
    inputRange: [0, 90, 91, 180],
    outputRange: [0, 0, 1, 1],
  });

  // Thiết kế nội dung hai mặt thẻ
  const renderFace = (isBack) => {
    const color = isBack ? c.green : c.cyan;

    return (
      <>
        {/* Họa tiết vòng tròn công nghệ */}

        <View
          style={[
            styles.circle,
            { borderColor: color },
          ]}
        />

        <View
          style={[
            styles.circleSmall,
            { borderColor: color },
          ]}
        />

        {/* Bốn góc neon */}

        <View
          style={[
            styles.corner,
            styles.topLeft,
            { borderColor: color },
          ]}
        />

        <View
          style={[
            styles.corner,
            styles.topRight,
            { borderColor: color },
          ]}
        />

        <View
          style={[
            styles.corner,
            styles.bottomLeft,
            { borderColor: color },
          ]}
        />

        <View
          style={[
            styles.corner,
            styles.bottomRight,
            { borderColor: color },
          ]}
        />

        {/* Tiêu đề thẻ */}

        <View style={styles.top}>
          <View style={styles.language}>
            <Animated.View
              style={[
                styles.dot,
                {
                  backgroundColor: color,
                  opacity: pulse,
                },
              ]}
            />

            <Text
              style={[
                styles.label,
                { color },
              ]}
            >
              {isBack ? 'VIETNAMESE' : 'ENGLISH'}
            </Text>
          </View>

          <Text
            style={[
              styles.scan,
              { color },
            ]}
          >
            ⌗
          </Text>
        </View>

        {/* Nội dung từ vựng */}

        <View style={styles.center}>
          <Animated.View
            style={[
              styles.iconBox,
              {
                borderColor: color,
                backgroundColor: color + '15',
                shadowColor: color,
                opacity: pulse,
              },
            ]}
          >
            <Text
              style={[
                styles.bigIcon,
                { color },
              ]}
            >
              {isBack ? '文' : 'Aa'}
            </Text>
          </Animated.View>

          <Text style={styles.word}>
            {isBack ? word.vi : word.en}
          </Text>

          <Text
            style={[
              styles.description,
              { color },
            ]}
          >
            {isBack
              ? 'TRANSLATION UNLOCKED'
              : 'VOCABULARY CARD'}
          </Text>

          <View style={styles.indicators}>
            {[0, 1, 2, 3, 4].map(item => (
              <View
                key={item}
                style={[
                  styles.indicator,
                  {
                    backgroundColor: color,
                    opacity: item === 2 ? 1 : 0.25,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Hướng dẫn lật thẻ */}

        <View style={styles.bottom}>
          <Text style={styles.hint}>
            ↻ {isBack
              ? 'Chạm để quay lại'
              : 'Chạm để xem nghĩa'}
          </Text>
        </View>
      </>
    );
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={flipCard}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel="Lật thẻ từ vựng"
    >
      {/* MẶT TIẾNG ANH */}

      <Animated.View
        style={[
          styles.card,
          styles.front,
          {
            opacity: frontOpacity,
            transform: [
              { perspective: 1200 },
              { rotateY: frontRotate },
            ],
          },
        ]}
      >
        {renderFace(false)}
      </Animated.View>

      {/* MẶT TIẾNG VIỆT */}

      <Animated.View
        style={[
          styles.card,
          styles.back,
          {
            opacity: backOpacity,
            transform: [
              { perspective: 1200 },
              { rotateY: backRotate },
            ],
          },
        ]}
      >
        {renderFace(true)}
      </Animated.View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 330,
    width: '100%',
    marginVertical: 20,
  },

  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 28,
    borderWidth: 1.5,
    padding: 24,
    backfaceVisibility: 'hidden',
    justifyContent: 'space-between',
    overflow: 'hidden',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.4,
    shadowRadius: 18,
    elevation: 6,
  },

  front: {
    backgroundColor: '#0C2037',
    borderColor: c.cyan,
    shadowColor: c.cyan,
  },

  back: {
    backgroundColor: '#0B2B27',
    borderColor: c.green,
    shadowColor: c.green,
  },

  circle: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 1,
    opacity: 0.08,
    alignSelf: 'center',
    top: 25,
  },

  circleSmall: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    opacity: 0.12,
    alignSelf: 'center',
    top: 55,
  },

  corner: {
    position: 'absolute',
    width: 22,
    height: 22,
  },

  topLeft: {
    top: 12,
    left: 12,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: 6,
  },

  topRight: {
    top: 12,
    right: 12,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderTopRightRadius: 6,
  },

  bottomLeft: {
    bottom: 12,
    left: 12,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderBottomLeftRadius: 6,
  },

  bottomRight: {
    bottom: 12,
    right: 12,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 6,
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  language: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  label: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  scan: {
    fontSize: 28,
  },

  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.5,
    shadowRadius: 12,
  },

  bigIcon: {
    fontSize: 39,
    fontWeight: '900',
  },

  word: {
    color: c.white,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
  },

  description: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 14,
    textAlign: 'center',
  },

  indicators: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 18,
  },

  indicator: {
    width: 14,
    height: 3,
    borderRadius: 3,
  },

  bottom: {
    alignItems: 'center',
  },

  hint: {
    color: c.muted,
    fontSize: 13,
    fontWeight: '600',
  },
});