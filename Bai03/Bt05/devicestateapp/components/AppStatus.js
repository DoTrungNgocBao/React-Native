import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import {
  colors,
  common,
  appStates,
} from './Theme';

export default function AppStatus({
  appState,
}) {
  const current =
    appStates[appState] ||
    appStates.unknown;

  return (
    <View style={common.card}>
      <View style={common.row}>
        <MaterialCommunityIcons
          name="cellphone"
          size={22}
          color={colors.cyan}
        />

        <Text style={common.title}>
          TRẠNG THÁI ỨNG DỤNG
        </Text>
      </View>

      <View style={styles.statusRow}>
        <View
          style={[
            styles.dot,
            {
              backgroundColor: current.color,
            },
          ]}
        />

        <Text
          style={[
            styles.status,
            {
              color: current.color,
            },
          ]}
        >
          {current.label}
        </Text>
      </View>

      <Text style={common.caption}>
        {current.description}
      </Text>

      <View style={common.line} />

      <Text style={common.caption}>
        API ĐANG SỬ DỤNG
      </Text>

      <Text style={styles.api}>
        {Platform.OS === 'web'
          ? 'Page Visibility API'
          : 'React Native AppState'}
      </Text>

      <View style={styles.autoRow}>
        <MaterialCommunityIcons
          name="check-circle-outline"
          color={colors.cyan}
          size={18}
        />

        <Text style={styles.auto}>
          Tự động cập nhật trạng thái
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 22,
    marginBottom: 10,
  },
  dot: {
    width: 13,
    height: 13,
    borderRadius: 7,
  },
  status: {
    fontSize: 26,
    fontWeight: '900',
    flexShrink: 1,
  },
  api: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 7,
  },
  autoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
  },
  auto: {
    color: colors.cyan,
    fontSize: 12,
    flex: 1,
  },
});