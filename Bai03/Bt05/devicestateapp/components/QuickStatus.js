import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import {
  colors,
  common,
  appStates,
} from './Theme';

export default function QuickStatus({
  appState,
  network,
}) {
  const app =
    appStates[appState] ||
    appStates.unknown;

  const networkColor =
    network.connected === null
      ? colors.yellow
      : network.connected
      ? colors.green
      : colors.red;

  const networkLabel =
    network.connected === null
      ? 'CHECKING'
      : network.connected
      ? 'ONLINE'
      : 'OFFLINE';

  return (
    <View style={styles.row}>
      <View style={[common.card, styles.card]}>
        <MaterialCommunityIcons
          name="cellphone"
          size={28}
          color={colors.cyan}
        />

        <Text style={styles.label}>
          APP STATE
        </Text>

        <Text
          style={[
            styles.value,
            { color: app.color },
          ]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {app.label}
        </Text>

        <Text style={common.caption}>
          {app.short}
        </Text>
      </View>

      <View style={[common.card, styles.card]}>
        <MaterialCommunityIcons
          name={
            network.connected === false
              ? 'wifi-off'
              : 'wifi'
          }
          size={28}
          color={networkColor}
        />

        <Text style={styles.label}>
          NETWORK
        </Text>

        <Text
          style={[
            styles.value,
            { color: networkColor },
          ]}
        >
          {networkLabel}
        </Text>

        <Text style={common.caption}>
          {network.connected === null
            ? 'Đang kiểm tra'
            : network.connected
            ? 'Đã kết nối'
            : 'Mất kết nối'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    flex: 1,
    minWidth: 0,
  },
  label: {
    color: colors.gray,
    fontSize: 11,
    letterSpacing: 1,
    marginTop: 12,
  },
  value: {
    fontSize: 17,
    fontWeight: '900',
    marginVertical: 8,
  },
});