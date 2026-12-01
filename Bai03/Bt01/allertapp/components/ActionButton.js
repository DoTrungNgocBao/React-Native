
import React, { useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import {
  COLORS,
  GRADIENTS,
  ACTION_CONFIG,
} from '../theme';

export default function ActionButton({
  type = 'save',
  onPress,
  disabled = false,
}) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const config =
    ACTION_CONFIG[type] || ACTION_CONFIG.save;

  const numbers = {
    save: '01',
    delete: '02',
    exit: '03',
  };

  const number = numbers[type] || '01';

  // Hiệu ứng khi nhấn nút
  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      friction: 5,
      tension: 100,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  // Hiệu ứng khi thả nút
  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 100,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  // Xử lý sự kiện nhấn
  const handlePress = () => {
    if (!disabled && onPress) {
      onPress();
    }
  };

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          transform: [{ scale }],
          opacity: disabled ? 0.4 : 1,
        },
      ]}
    >

      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={config.title}
        accessibilityState={{ disabled }}
      >

        <LinearGradient
          colors={GRADIENTS.card}
          style={[
            styles.container,
            {
              borderColor: config.color,
            },
          ]}
        >

          {/* Đường viền màu bên trái */}
          <View
            style={[
              styles.accentLine,
              {
                backgroundColor: config.color,
              },
            ]}
          />

          <View style={styles.contentRow}>

            {/* Biểu tượng chức năng */}
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor:
                    config.background,

                  borderColor:
                    config.color,
                },
              ]}
            >

              <Ionicons
                name={config.icon}
                size={28}
                color={config.color}
              />

            </View>

            {/* Nội dung nút */}
            <View style={styles.textContainer}>

              <Text
                style={[
                  styles.title,
                  {
                    color: config.color,
                  },
                ]}
              >
                {config.title}
              </Text>

              <Text style={styles.subtitle}>
                {config.subtitle}
              </Text>

              <Text style={styles.description}>
                {config.description}
              </Text>

            </View>

            {/* Số thứ tự và mũi tên */}
            <View style={styles.rightContainer}>

              <Text
                style={[
                  styles.number,
                  {
                    color: config.color,
                  },
                ]}
              >
                {number}
              </Text>

              <Ionicons
                name={
                  disabled
                    ? 'lock-closed-outline'
                    : 'chevron-forward-outline'
                }
                size={22}
                color={config.color}
              />

            </View>

          </View>

          {/* Thanh màu trang trí */}
          <View style={styles.bottomTrack}>

            <View
              style={[
                styles.bottomIndicator,
                {
                  backgroundColor:
                    config.color,
                },
              ]}
            />

          </View>

        </LinearGradient>

      </Pressable>

    </Animated.View>
  );
}

const styles = StyleSheet.create({

  wrapper: {
    marginBottom: 12,
  },

  container: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    overflow: 'hidden',
    position: 'relative',
  },

  accentLine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },

  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textContainer: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 5,
  },

  description: {
    color: COLORS.textMuted,
    fontSize: 10,
    marginTop: 6,
    lineHeight: 14,
  },

  rightContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  number: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  bottomTrack: {
    height: 2,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginTop: 14,
    overflow: 'hidden',
  },

  bottomIndicator: {
    height: 2,
    width: '35%',
    borderRadius: 2,
  },

});
