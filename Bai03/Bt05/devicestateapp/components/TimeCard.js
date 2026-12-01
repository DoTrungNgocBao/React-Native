import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import { colors, common } from './Theme';

export default function TimeCard({
  foregroundTime,
  backgroundTime,
}) {
  return (
    <View style={common.card}>
      <View style={common.row}>
        <MaterialCommunityIcons
          name="clock-outline"
          color={colors.cyan}
          size={22}
        />

        <Text style={common.title}>
          THỜI GIAN HOẠT ĐỘNG
        </Text>
      </View>

      <View style={styles.item}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: '#102B35',
            },
          ]}
        >
          <MaterialCommunityIcons
            name="arrow-top-right"
            color={colors.cyan}
            size={30}
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.label}>
            FOREGROUND
          </Text>

          <Text style={common.caption}>
            Lần cuối quay lại ứng dụng
          </Text>

          <Text style={styles.foreground}>
            {foregroundTime ||
              'Chưa ghi nhận'}
          </Text>
        </View>
      </View>

      <View style={common.line} />

      <View style={styles.item}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: '#302615',
            },
          ]}
        >
          <MaterialCommunityIcons
            name="arrow-bottom-left"
            color={colors.yellow}
            size={30}
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.label}>
            BACKGROUND
          </Text>

          <Text style={common.caption}>
            Lần cuối chuyển sang nền
          </Text>

          <Text style={styles.background}>
            {backgroundTime ||
              'Chưa ghi nhận'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 20,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  label: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  foreground: {
    color: colors.cyan,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
  },
  background: {
    color: colors.yellow,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
  },
});