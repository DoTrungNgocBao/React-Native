import React from 'react';

import {
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../utils/theme';

export default function FloatingButton({
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>
        + Ghi chú mới
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 18,
    right: 5,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    paddingHorizontal: 22,
    paddingVertical: 17,

    elevation: 8,

    shadowColor: '#7C3AED',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },

  text: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
});