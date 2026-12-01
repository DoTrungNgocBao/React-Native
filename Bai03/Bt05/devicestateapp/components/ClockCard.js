import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

import Svg, {
  Path,
  Line,
} from 'react-native-svg';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import { colors, common } from './Theme';

export default function ClockCard() {
  const [now, setNow] = useState(
    () => new Date()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={[common.card, styles.card]}>
      <View style={styles.top}>
        <View style={common.row}>
          <MaterialCommunityIcons
            name="clock-outline"
            color={colors.cyan}
            size={20}
          />

          <Text style={common.caption}>
            SYSTEM TIME
          </Text>
        </View>

        <Text style={styles.platform}>
          {Platform.OS.toUpperCase()}
        </Text>
      </View>

      <Text style={styles.clock}>
        {now.toLocaleTimeString('vi-VN', {
          hour12: false,
        })}
      </Text>

      <Text style={styles.date}>
        {now.toLocaleDateString('vi-VN', {
          weekday: 'long',
          day: 'numeric',
          month: 'numeric',
          year: 'numeric',
        })}
      </Text>

      <Svg
        width="100%"
        height={65}
        viewBox="0 0 320 55"
      >
        {[10, 25, 40].map((y) => (
          <Line
            key={y}
            x1="0"
            y1={y}
            x2="320"
            y2={y}
            stroke="#1C3848"
            strokeWidth="0.7"
          />
        ))}

        <Path
          d="M0 32 L35 32 L45 23 L55 32
          L85 32 L100 5 L111 48 L125 18
          L140 32 L180 32 L193 20 L205 32
          L235 32 L245 8 L257 45 L270 22
          L280 32 L320 32"
          fill="none"
          stroke={colors.cyan}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>

      <Text style={styles.footer}>
        SYSTEM CLOCK • LIVE
      </Text>

      <Text style={styles.note}>
        Đồ họa tín hiệu minh họa
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0E1C2B',
    borderColor: '#164E63',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  platform: {
    color: colors.cyan,
    fontWeight: 'bold',
    fontSize: 12,
  },
  clock: {
    fontSize: 39,
    color: colors.cyan,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 3,
    marginTop: 18,
    fontVariant: ['tabular-nums'],
  },
  date: {
    color: colors.gray,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  footer: {
    color: colors.cyan,
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
  },
  note: {
    color: colors.gray,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 5,
  },
});