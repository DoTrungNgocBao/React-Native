import React, { useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { c } from './theme';

const themes = {
  it: {
    color: c.cyan,
    background: c.cyanDark,
    level: '01',
    label: 'TECHNOLOGY',
  },

  daily: {
    color: c.purple,
    background: c.purpleDark,
    level: '02',
    label: 'COMMUNICATION',
  },

  travel: {
    color: c.green,
    background: c.greenDark,
    level: '03',
    label: 'EXPLORATION',
  },
};

export default function DeckCard({ deck, onPress }) {
  const theme = themes[deck.id] || themes.it;

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const animate = (value) => {
    Animated.spring(scale, {
      toValue: value,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => onPress(deck)}
        onPressIn={() => animate(0.96)}
        onPressOut={() => animate(1)}
        style={[
          styles.card,
          {
            borderColor: theme.color,
            shadowColor: theme.color,
          },
        ]}
      >
        {/* Họa tiết trang trí */}

        <View
          style={[
            styles.circle,
            { borderColor: theme.color },
          ]}
        />

        <View
          style={[
            styles.line,
            { backgroundColor: theme.color },
          ]}
        />

        {/* Biểu tượng chủ đề */}

        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: theme.background,
              borderColor: theme.color,
            },
          ]}
        >
          <Text style={styles.icon}>
            {deck.icon}
          </Text>
        </View>

        {/* Thông tin bộ từ */}

        <View style={styles.content}>
          <Text
            style={[
              styles.level,
              { color: theme.color },
            ]}
          >
            LEVEL {theme.level} / {theme.label}
          </Text>

          <Text style={styles.title}>
            {deck.title}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.subtitle}>
              {deck.words.length} từ vựng
            </Text>

            <View
              style={[
                styles.dot,
                { backgroundColor: theme.color },
              ]}
            />

            <Text
              style={[
                styles.ready,
                { color: theme.color },
              ]}
            >
              READY
            </Text>
          </View>
        </View>

        {/* Nút mũi tên */}

        <View
          style={[
            styles.arrowBox,
            {
              backgroundColor: theme.background,
              borderColor: theme.color,
            },
          ]}
        >
          <Text
            style={[
              styles.arrow,
              { color: theme.color },
            ]}
          >
            →
          </Text>
        </View>

      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: c.panel,
    borderRadius: 22,
    borderWidth: 1.2,
    padding: 17,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },

  circle: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    opacity: 0.12,
    right: -50,
    top: -50,
  },

  line: {
    position: 'absolute',
    width: 4,
    height: 48,
    left: 0,
    top: 25,
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
  },

  iconBox: {
    width: 57,
    height: 57,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 28,
  },

  content: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },

  level: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 7,
  },

  title: {
    color: c.white,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 7,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  subtitle: {
    color: c.muted,
    fontSize: 12,
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },

  ready: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  arrowBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrow: {
    fontSize: 23,
    fontWeight: 'bold',
  },
});