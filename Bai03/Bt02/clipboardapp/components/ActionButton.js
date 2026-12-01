
import React, { useRef } from 'react';

import {
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ActionButton({
  title,
  icon,
  color,
  background,
  onPress,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = (value) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { transform: [{ scale }] },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.8}
        onPressIn={() => animate(0.94)}
        onPressOut={() => animate(1)}
        onPress={onPress}
        accessibilityRole="button"
        style={[
          styles.button,
          {
            backgroundColor: background,
            borderColor: color,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={28}
          color={color}
        />

        <Text style={[styles.title, { color }]}>
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },

  button: {
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 18,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 9,
    textAlign: 'center',
  },
});
