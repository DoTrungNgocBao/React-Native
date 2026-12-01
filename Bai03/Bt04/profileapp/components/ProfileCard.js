
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from './Theme';

export default function ProfileCard({ profile }) {
  const initials = profile
    ? profile.fullName
        .trim()
        .split(/\s+/)
        .slice(-2)
        .map((word) => word.charAt(0))
        .join('')
        .toUpperCase()
    : 'SV';

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.cardTitle}>
          STUDENT IDENTITY CARD
        </Text>

        <Text style={styles.diamond}>◆</Text>
      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {initials}
        </Text>
      </View>

      <Text style={styles.name}>
        {profile
          ? profile.fullName
          : 'Chưa có hồ sơ'}
      </Text>

      <Text style={styles.className}>
        {profile
          ? profile.className
          : 'STUDENT PROFILE'}
      </Text>

      <Text style={[
        styles.status,
        {
          color: profile
            ? colors.green
            : colors.gold,
        },
      ]}>
        {profile
          ? '● Hồ sơ đã được lưu'
          : '● Chưa lưu hồ sơ'}
      </Text>

      <View style={styles.line} />

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.label}>
            MÃ SINH VIÊN
          </Text>

          <Text style={styles.value}>
            {profile ? profile.studentId : '---'}
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.label}>
            LOẠI THẺ
          </Text>

          <Text style={styles.goldText}>
            PREMIUM
          </Text>
        </View>
      </View>

      {profile && (
        <View style={styles.details}>
          <Text style={styles.label}>EMAIL</Text>

          <Text style={styles.value}>
            {profile.email}
          </Text>

          <Text style={[
            styles.label,
            { marginTop: 15 },
          ]}>
            SỞ THÍCH
          </Text>

          <Text style={styles.value}>
            {profile.hobby}
          </Text>
        </View>
      )}

      <View style={styles.barcode}>
        {Array.from({ length: 48 }).map((_, i) => (
          <View
            key={i}
            style={{
              flex: i % 3 === 0 ? 2 : 1,
              height: 27,
              backgroundColor: colors.gold,
              marginRight: 2,
            }}
          />
        ))}
      </View>

      <Text style={styles.footer}>
        BLACK DIAMOND • DIGITAL IDENTITY
      </Text>

      <Text style={styles.note}>
        Thẻ minh họa phục vụ bài tập
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#191711',
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: 22,
    padding: 22,
    marginBottom: 20,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    flex: 1,
  },
  diamond: {
    color: colors.gold,
    fontSize: 28,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: colors.gold,
    backgroundColor: '#27231A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 20,
  },
  avatarText: {
    color: colors.lightGold,
    fontSize: 32,
    fontWeight: '900',
  },
  name: {
    color: colors.lightGold,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  className: {
    color: colors.gray,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
  },
  status: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 12,
  },
  line: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 20,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 15,
  },
  infoItem: {
    flex: 1,
  },
  label: {
    color: colors.gray,
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 7,
  },
  value: {
    color: colors.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  goldText: {
    color: colors.gold,
    fontSize: 15,
    fontWeight: 'bold',
  },
  details: {
    backgroundColor: '#101010',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  barcode: {
    flexDirection: 'row',
    marginTop: 25,
    overflow: 'hidden',
  },
  footer: {
    color: colors.gold,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 12,
    letterSpacing: 1,
  },
  note: {
    color: colors.gray,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 8,
  },
});
