import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScreenInfo({ width, height, columns }) {
  const items = [
    { icon: '↔', label: 'CHIỀU RỘNG', value: Math.round(width) + ' dp' },
    { icon: '↕', label: 'CHIỀU CAO', value: Math.round(height) + ' dp' },
    { icon: '▣', label: 'CHẾ ĐỘ', value: width > height ? 'Ngang' : 'Dọc' },
    { icon: '▦', label: 'SỐ CỘT', value: columns + ' cột' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ◉ THÔNG TIN MÀN HÌNH
      </Text>

      <View style={styles.row}>
        {items.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.value}>{item.value}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.status}>
        ● Responsive đang hoạt động
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#151922',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#292f3b',
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  item: {
    flex: 1,
    backgroundColor: '#090b10',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  icon: {
    color: '#ef4444',
    fontSize: 26,
  },
  value: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  label: {
    color: '#94a3b8',
    fontSize: 10,
    textAlign: 'center',
  },
  status: {
    color: '#22c55e',
    fontSize: 13,
    marginTop: 15,
  },
});