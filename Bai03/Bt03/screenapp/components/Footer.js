
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const menus = [
  { id: 'home', icon: '⌂', name: 'Trang chủ' },
  { id: 'favorite', icon: '♡', name: 'Yêu thích' },
  { id: 'about', icon: 'ⓘ', name: 'Giới thiệu' },
];

export default function Footer({ activeTab, onChangeTab }) {
  return (
    <View style={styles.footer}>
      {menus.map((item) => {
        const active = activeTab === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => onChangeTab(item.id)}
          >
            <Text style={[
              styles.icon,
              active && styles.active,
            ]}>
              {item.icon}
            </Text>

            <Text style={[
              styles.name,
              active && styles.active,
            ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    backgroundColor: '#151922',
    borderTopWidth: 1,
    borderTopColor: '#292f3b',
    paddingVertical: 12,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  icon: {
    color: '#94a3b8',
    fontSize: 28,
  },
  name: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 3,
  },
  active: {
    color: '#ef4444',
    fontWeight: 'bold',
  },
});
