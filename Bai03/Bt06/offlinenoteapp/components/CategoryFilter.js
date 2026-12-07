import React from 'react';

import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  CATEGORIES,
} from '../utils/theme';

export default function CategoryFilter({
  selected,
  onSelect,
  editor = false,
}) {
  const categories = editor
    ? CATEGORIES
    : [
        'Tất cả',
        'Quan trọng',
        ...CATEGORIES,
      ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => onSelect(category)}
          style={[
            styles.button,
            selected === category &&
              styles.active,
          ]}
        >
          <Text
            style={[
              styles.text,
              selected === category &&
                styles.activeText,
            ]}
          >
            {category === 'Quan trọng'
              ? '★ Quan trọng'
              : category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
    marginBottom: 16,
  },

  button: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 22,
    marginRight: 8,
  },

  active: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  text: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '600',
  },

  activeText: {
    color: COLORS.text,
  },
});
