import React, {
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';

import Svg, {
  Circle,
  Path,
} from 'react-native-svg';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import {
  colors,
  common,
  getNetworkLabel,
} from './Theme';

export default function NetworkStatus({
  network,
  checking,
  onRefresh,
}) {
  const connected = network.connected;

  const pulse = useRef(
    new Animated.Value(1)
  ).current;

  useEffect(() => {
    if (connected !== true) {
      pulse.setValue(1);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.92,
          duration: 900,
          useNativeDriver: Platform.OS !== 'web',
        }),

        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [connected, pulse]);

  const color =
    connected === null
      ? colors.yellow
      : connected
      ? colors.green
      : colors.red;

  const background =
    connected === null
      ? '#292315'
      : connected
      ? '#09251E'
      : '#32151C';

  const circleBackground =
    connected === null
      ? '#493A18'
      : connected
      ? '#103B2B'
      : '#450A0A';

  return (
    <View
      style={[
        common.card,
        {
          backgroundColor: background,
          borderColor: color,
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            common.title,
            { color, flex: 1 },
          ]}
        >
          TRẠNG THÁI KẾT NỐI
        </Text>

        <MaterialCommunityIcons
          name="web"
          color={color}
          size={24}
        />
      </View>

      <View style={styles.center}>
        <Animated.View
          style={{
            transform: [
              { scale: pulse },
            ],
          }}
        >
          <Svg
            width={160}
            height={160}
            viewBox="0 0 150 150"
          >
            <Circle
              cx="75"
              cy="75"
              r="68"
              stroke={color}
              strokeWidth="1"
              opacity={0.3}
              fill="none"
            />

            <Circle
              cx="75"
              cy="75"
              r="55"
              stroke={color}
              strokeWidth="2"
              opacity={0.2}
              fill="none"
            />

            <Circle
              cx="75"
              cy="75"
              r="55"
              stroke={color}
              strokeWidth="5"
              strokeDasharray={[275, 71]}
              strokeLinecap="round"
              rotation={-90}
              originX={75}
              originY={75}
              fill="none"
            />

            <Circle
              cx="75"
              cy="75"
              r="43"
              fill={circleBackground}
            />

            <Path
              d="M44 65 Q75 38 106 65
              M53 77 Q75 57 97 77
              M64 88 Q75 77 86 88"
              stroke={color}
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />

            <Circle
              cx="75"
              cy="99"
              r="4"
              fill={color}
            />

            {connected === false && (
              <Path
                d="M45 43 L105 109"
                stroke={color}
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
          </Svg>
        </Animated.View>

        <Text style={[styles.status, { color }]}>
          {connected === null
            ? 'CHECKING'
            : connected
            ? 'ONLINE'
            : 'OFFLINE'}
        </Text>

        <Text
          style={[
            styles.description,
            { color },
          ]}
        >
          {connected === null
            ? 'Đang kiểm tra kết nối'
            : connected
            ? 'Đã kết nối mạng'
            : 'Mất kết nối mạng'}
        </Text>
      </View>

      <View style={common.line} />

      <View style={styles.infoRow}>
        <Text style={common.caption}>
          Loại kết nối
        </Text>

        <Text style={styles.infoValue}>
          {getNetworkLabel(network)}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={common.caption}>
          Truy cập Internet
        </Text>

        <Text
          style={[
            styles.infoValue,
            {
              color:
                network.reachable === null
                  ? colors.yellow
                  : network.reachable
                  ? colors.green
                  : colors.red,
            },
          ]}
        >
          {network.reachable === null
            ? 'Chưa xác định'
            : network.reachable
            ? 'Có thể truy cập'
            : 'Không thể truy cập'}
        </Text>
      </View>

      <Text style={styles.api}>
        NetInfo API • Real-time Monitoring
      </Text>

      <TouchableOpacity
        style={[
          common.button,
          {
            backgroundColor: circleBackground,
            borderColor: color,
          },
        ]}
        onPress={onRefresh}
        disabled={checking}
      >
        {checking ? (
          <ActivityIndicator
            size="small"
            color={color}
          />
        ) : (
          <MaterialCommunityIcons
            name="refresh"
            color={color}
            size={21}
          />
        )}

        <Text
          style={[
            common.buttonText,
            { color },
          ]}
        >
          {checking
            ? 'ĐANG KIỂM TRA...'
            : 'KIỂM TRA KẾT NỐI'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  center: {
    alignItems: 'center',
    marginVertical: 20,
  },
  status: {
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 3,
    marginTop: 12,
  },
  description: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  infoValue: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 13,
    flexShrink: 1,
    textAlign: 'right',
  },
  api: {
    color: colors.gray,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});