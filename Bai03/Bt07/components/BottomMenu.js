
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { C } from '../utils/theme';

export default function BottomMenu({
  screen,
  onChange,
  count,
}) {
  const items = [
    { key: 'home', icon: '◎', label: 'Hành trình' },
    {
      key: 'history',
      icon: '◷',
      label: `Lịch sử (${count})`,
    },
  ];

  return (
    <View style={styles.menu}>
      {items.map(item => {
        const active = item.key === screen;

        return (
          <TouchableOpacity
            key={item.key}
            onPress={() => onChange(item.key)}
            style={[
              styles.item,
              active && styles.active,
            ]}
          >
            <Text style={{
              color: active ? C.cyan : C.muted,
              fontSize: 26,
            }}>
              {item.icon}
            </Text>

            <Text style={{
              color: active ? C.cyan : C.muted,
              fontWeight: 'bold',
              fontSize: 12,
              marginTop: 5,
            }}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    flexDirection: 'row',
    backgroundColor: C.card,
    padding: 10,
    borderTopWidth: 1,
    borderColor: C.border,
    gap: 10,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 14,
  },
  active: {
    backgroundColor: C.panel,
  },
});
