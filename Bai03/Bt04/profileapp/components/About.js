
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { colors, common } from './Theme';

export default function About({ onHome }) {
  const information = [
    ['Họ và tên', 'Đỗ Trung Ngọc Bảo'],
    ['Lớp', 'CD-CNTT18A'],
    ['Môn học', 'Lập trình React Native'],
    ['Bài học', 'Bài 3 - Sử dụng các API'],
    ['Bài tập', 'Bài tập 04'],
    ['Ứng dụng', 'ProfileApp'],
    ['Chủ đề', 'BLACK DIAMOND'],
    ['Công nghệ', 'React Native + AsyncStorage'],
  ];

  return (
    <View style={common.card}>
      <View style={styles.logoBox}>
        <Text style={styles.logo}>◆</Text>
      </View>

      <Text style={styles.name}>
        BLACK DIAMOND
      </Text>

      <Text style={styles.subtitle}>
        PREMIUM STUDENT PROFILE
      </Text>

      <Text style={common.title}>
        THÔNG TIN SINH VIÊN
      </Text>

      {information.map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={common.caption}>
            {label}
          </Text>

          <Text style={common.text}>
            {value}
          </Text>
        </View>
      ))}

      <Text style={styles.description}>
        Ứng dụng giúp sinh viên quản lý hồ sơ
        cá nhân, lưu trữ, cập nhật, đọc và xóa
        thông tin bằng AsyncStorage.
      </Text>

      <TouchableOpacity
        style={common.button}
        onPress={onHome}
      >
        <Text style={common.buttonText}>
          VỀ TRANG CHỦ
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  logoBox: {
    alignItems: 'center',
    marginVertical: 20,
  },
  logo: {
    color: colors.gold,
    fontSize: 65,
  },
  name: {
    color: colors.lightGold,
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.gray,
    fontSize: 11,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 25,
  },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#292929',
  },
  description: {
    color: colors.gray,
    fontSize: 14,
    lineHeight: 24,
    marginTop: 20,
  },
});
