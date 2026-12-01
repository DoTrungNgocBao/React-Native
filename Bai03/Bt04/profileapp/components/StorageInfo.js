
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, common } from './Theme';

export default function StorageInfo({ profile, form }) {
  const keys = [
    'studentId',
    'fullName',
    'className',
    'email',
    'hobby',
  ];

  const completed = keys.filter(
    (key) => form[key].trim() !== ''
  ).length;

  const percent = completed * 20;

  const lastSaved = profile?.updatedAt
    ? new Date(profile.updatedAt)
        .toLocaleString('vi-VN')
    : 'Chưa lưu dữ liệu';

  return (
    <View style={common.card}>
      <Text style={common.title}>
        ◆ TRẠNG THÁI HỒ SƠ
      </Text>

      <View style={styles.row}>
        <View style={styles.item}>
          <Text style={styles.icon}>▤</Text>

          <Text style={styles.value}>
            AsyncStorage
          </Text>

          <Text style={[
            styles.caption,
            {
              color: profile
                ? colors.green
                : colors.gray,
            },
          ]}>
            {profile ? '● Đã lưu' : 'Chưa có dữ liệu'}
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.icon}>◈</Text>

          <Text style={styles.value}>
            {percent}%
          </Text>

          <Text style={styles.caption}>
            Đã nhập thông tin
          </Text>
        </View>
      </View>

      <View style={styles.progressHeader}>
        <Text style={styles.caption}>
          Tiến độ nhập hồ sơ
        </Text>

        <Text style={styles.gold}>
          {completed}/5
        </Text>
      </View>

      <View style={styles.progress}>
        <View style={[
          styles.progressFill,
          { width: `${percent}%` },
        ]} />
      </View>

      <View style={styles.timeBox}>
        <Text style={styles.caption}>
          THỜI GIAN LƯU GẦN NHẤT
        </Text>

        <Text style={styles.time}>
          {lastSaved}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  item: {
    flex: 1,
    backgroundColor: '#090909',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  icon: {
    color: colors.gold,
    fontSize: 25,
  },
  value: {
    color: colors.white,
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 8,
  },
  caption: {
    color: colors.gray,
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
  },
  gold: {
    color: colors.gold,
    fontWeight: 'bold',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 10,
  },
  progress: {
    height: 9,
    backgroundColor: '#333333',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.gold,
    borderRadius: 10,
  },
  timeBox: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 15,
  },
  time: {
    color: colors.white,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
