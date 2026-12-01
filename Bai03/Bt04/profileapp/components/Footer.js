
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { colors } from './Theme';

const menus = [
  {
    id: 'home',
    icon: '⌂',
    label: 'Trang chủ',
  },
  {
    id: 'profile',
    icon: '♙',
    label: 'Hồ sơ',
  },
  {
    id: 'storage',
    icon: '▤',
    label: 'Lưu trữ',
  },
  {
    id: 'about',
    icon: 'ⓘ',
    label: 'Giới thiệu',
  },
];

export default function Footer({
  activeTab,
  onChange,
}) {
  return (
    <View style={styles.footer}>
      {menus.map((item) => {
        const active = activeTab === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => onChange(item.id)}
          >
            <Text style={[
              styles.icon,
              active && styles.active,
            ]}>
              {item.icon}
            </Text>

            <Text style={[
              styles.label,
              active && styles.active,
            ]}>
              {item.label}
            </Text>

            <View style={[
              styles.dot,
              {
                backgroundColor: active
                  ? colors.gold
                  : 'transparent',
              },
            ]} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    backgroundColor: '#171717',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 12,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  icon: {
    color: colors.gray,
    fontSize: 27,
  },
  label: {
    color: colors.gray,
    fontSize: 11,
    marginTop: 5,
  },
  active: {
    color: colors.gold,
    fontWeight: 'bold',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    marginTop: 5,
  },
});
