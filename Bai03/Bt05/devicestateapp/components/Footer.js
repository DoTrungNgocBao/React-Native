import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import { colors } from './Theme';

const menus = [
  {
    id: 'home',
    icon: 'view-dashboard-outline',
    label: 'Giám sát',
  },
  {
    id: 'history',
    icon: 'history',
    label: 'Lịch sử',
  },
  {
    id: 'about',
    icon: 'information-outline',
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
        const active =
          activeTab === item.id;

        const color = active
          ? colors.cyan
          : colors.gray;

        return (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => onChange(item.id)}
          >
            <View
              style={[
                styles.iconBox,
                active && styles.activeBox,
              ]}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={25}
                color={color}
              />
            </View>

            <Text
              style={[
                styles.label,
                { color },
                active && {
                  fontWeight: 'bold',
                },
              ]}
            >
              {item.label}
            </Text>

            <View
              style={[
                styles.dot,
                {
                  backgroundColor: active
                    ? colors.cyan
                    : 'transparent',
                },
              ]}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
    paddingBottom: 12,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  iconBox: {
    width: 48,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  activeBox: {
    backgroundColor: '#164E63',
  },
  label: {
    fontSize: 11,
    marginTop: 7,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 6,
  },
});