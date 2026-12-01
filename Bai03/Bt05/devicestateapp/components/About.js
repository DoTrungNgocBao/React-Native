import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import { colors, common } from './Theme';

export default function About({
  onHome,
}) {
  const information = [
    ['Họ và tên', 'Đỗ Trung Ngọc Bảo'],
    ['Lớp', 'CD-CNTT18A'],
    ['Môn học', 'Lập trình React Native'],
    ['Bài học', 'Bài 3 - Sử dụng các API'],
    ['Bài tập', 'Bài tập 05'],
    ['Ứng dụng', 'DeviceStateApp'],
    ['Chủ đề', 'SYSTEM MONITOR PRO'],
    ['Công nghệ', 'React Native, AppState, NetInfo'],
    ['Phiên bản', '1.0.0'],
  ];

  return (
    <View style={common.card}>
      <View style={styles.logo}>
        <MaterialCommunityIcons
          name="pulse"
          size={62}
          color={colors.cyan}
        />
      </View>

      <Text style={styles.name}>
        SYSTEM MONITOR PRO
      </Text>

      <Text style={styles.subtitle}>
        DEVICE STATE APPLICATION
      </Text>

      <View style={common.line} />

      <Text style={common.title}>
        THÔNG TIN SINH VIÊN
      </Text>

      {information.map(([label, value]) => (
        <View
          key={label}
          style={styles.row}
        >
          <Text style={common.caption}>
            {label}
          </Text>

          <Text style={styles.value}>
            {value}
          </Text>
        </View>
      ))}

      <View style={styles.description}>
        <Text style={common.title}>
          GIỚI THIỆU ỨNG DỤNG
        </Text>

        <Text
          style={[
            common.text,
            { marginTop: 12 },
          ]}
        >
          DeviceStateApp giúp giám sát trạng
          thái hoạt động của ứng dụng, kết
          nối mạng và lịch sử sự kiện trong
          thời gian thực bằng các API của
          React Native.
        </Text>
      </View>

      <TouchableOpacity
        style={common.button}
        onPress={onHome}
      >
        <MaterialCommunityIcons
          name="view-dashboard-outline"
          color={colors.cyan}
          size={21}
        />

        <Text style={common.buttonText}>
          VỀ TRANG GIÁM SÁT
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 100,
    height: 100,
    borderRadius: 22,
    backgroundColor: colors.darkCyan,
    borderWidth: 1,
    borderColor: colors.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 22,
  },
  name: {
    color: colors.cyan,
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.gray,
    fontSize: 11,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 8,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 14,
  },
  value: {
    color: colors.white,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },
  description: {
    backgroundColor: colors.background,
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
});
