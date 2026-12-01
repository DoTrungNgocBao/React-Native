
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, GRADIENTS, STUDENT } from '../theme';

export default function StudentInfo() {
  return (
    <LinearGradient
      colors={GRADIENTS.card}
      style={styles.container}
    >

      {/* Tiêu đề thẻ sinh viên */}
      <View style={styles.header}>

        <View style={styles.headerLeft}>
          <Ionicons
            name="id-card-outline"
            size={20}
            color={COLORS.primary}
          />

          <Text style={styles.headerTitle}>
            DIGITAL ID CARD
          </Text>
        </View>

        <View style={styles.verified}>
          <View style={styles.statusDot} />

          <Text style={styles.verifiedText}>
            VERIFIED
          </Text>
        </View>

      </View>

      <View style={styles.divider} />

      {/* Avatar và thông tin sinh viên */}
      <View style={styles.profileRow}>

        <LinearGradient
          colors={[
            COLORS.orangeBackground,
            COLORS.surface,
          ]}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>
            {STUDENT.avatar}
          </Text>

          <Text style={styles.avatarLabel}>
            STUDENT
          </Text>
        </LinearGradient>

        <View style={styles.profileInfo}>

          <Text style={styles.label}>
            HỌ VÀ TÊN
          </Text>

          <Text style={styles.studentName}>
            {STUDENT.name}
          </Text>

          <View style={styles.idRow}>

            <Ionicons
              name="scan-outline"
              size={15}
              color={COLORS.primary}
            />

            <Text style={styles.studentId}>
              {STUDENT.id}
            </Text>

          </View>

          <Text style={styles.major}>
            {STUDENT.major}
          </Text>

        </View>

      </View>

      {/* Thông tin lớp và môn học */}
      <View style={styles.infoRow}>

        <View style={styles.infoCard}>

          <Ionicons
            name="people-outline"
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.infoLabel}>
            LỚP HỌC
          </Text>

          <Text style={styles.infoValue}>
            {STUDENT.className}
          </Text>

        </View>

        <View style={styles.infoCard}>

          <Ionicons
            name="code-slash-outline"
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.infoLabel}>
            MÔN HỌC
          </Text>

          <Text style={styles.infoValue}>
            React Native
          </Text>

        </View>

      </View>

      <View style={styles.divider} />

      {/* Thông tin bài tập */}
      <View style={styles.footer}>

        <View style={styles.assignmentInfo}>

          <Text style={styles.assignmentLabel}>
            ASSIGNMENT / 01
          </Text>

          <Text style={styles.assignmentText}>
            BÀI 03 - SỬ DỤNG CÁC API
          </Text>

        </View>

        {/* Họa tiết mã vạch trang trí */}
        <View style={styles.barcode}>

          {Array.from({ length: 24 }).map((_, index) => (
            <View
              key={index}
              style={{
                width: index % 3 === 0 ? 2 : 1,
                height: 28,
                backgroundColor: COLORS.primary,
                marginRight: 2,
                opacity: index % 4 === 0 ? 0.4 : 1,
              }}
            />
          ))}

        </View>

      </View>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  container: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.primaryDark,
    padding: 14,
    marginBottom: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 7,
  },

  verified: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successBackground,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
    marginRight: 5,
  },

  verifiedText: {
    color: COLORS.success,
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: 30,
    fontWeight: '900',
  },

  avatarLabel: {
    color: COLORS.primaryLight,
    fontSize: 8,
    letterSpacing: 1.5,
    marginTop: 3,
  },

  profileInfo: {
    flex: 1,
    marginLeft: 13,
  },

  label: {
    color: COLORS.textSecondary,
    fontSize: 9,
    letterSpacing: 1,
  },

  studentName: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5,
  },

  idRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  studentId: {
    color: COLORS.primaryLight,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },

  major: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 5,
  },

  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },

  infoCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },

  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: 9,
    letterSpacing: 0.5,
    marginTop: 8,
  },

  infoValue: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 5,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  assignmentInfo: {
    flex: 1,
  },

  assignmentLabel: {
    color: COLORS.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },

  assignmentText: {
    color: COLORS.primaryLight,
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 5,
  },

  barcode: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },

});
