import React from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../utils/theme';

export default function SearchBar({
  value,
  onChange,
}) {
  return (
    <View style={styles.container}>

      <Text style={styles.icon}>⌕</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm ghi chú..."
        placeholderTextColor={COLORS.muted}
        value={value}
        onChangeText={onChange}
      />

      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChange('')}
        >
          <Text style={styles.clear}>✕</Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    minHeight: 52,
    marginBottom: 14,
  },

  icon: {
    fontSize: 28,
    color: COLORS.purple,
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 12,
  },

  clear: {
    fontSize: 18,
    color: COLORS.purple,
    padding: 5,
  },
});