
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, STUDENT } from '../theme';

export default function StudentInfo() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Ionicons
          name="person-outline"
          size={30}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>
          STUDENT PROFILE
        </Text>

        <Text style={styles.name}>
          {STUDENT.name}
        </Text>

        <Text style={styles.details}>
          {STUDENT.id} | {STUDENT.className}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 16,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#12304B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  label: {
    color: COLORS.muted,
    fontSize: 10,
    letterSpacing: 1,
  },

  name: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
    marginVertical: 6,
  },

  details: {
    color: COLORS.primary,
    fontSize: 11,
  },
});
