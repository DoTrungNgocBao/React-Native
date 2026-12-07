
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import JourneyMap from './JourneyMap';
import JourneyStats from './JourneyStats';

import { C, ui } from '../utils/theme';

import {
  formatDate,
  formatDistance,
  formatDuration,
} from '../utils/distance';

export default function JourneyDetail({
  journey,
  onBack,
  onDelete,
}) {
  const points = journey.points || [];
  const last = points[points.length - 1];

  async function copyJourney() {
    const text = [
      'OCEAN JOURNEY - GPSApp',
      journey.name,
      `Bắt đầu: ${formatDate(journey.startTime)}`,
      `Kết thúc: ${formatDate(journey.endTime)}`,
      `Quãng đường: ${formatDistance(journey.distance)}`,
      `Thời gian: ${formatDuration(journey.duration)}`,
      `Số điểm GPS: ${points.length}`,
    ].join('\n');

    try {
      await Clipboard.setStringAsync(text);

      Alert.alert(
        'Sao chép thành công',
        'Thông tin hành trình đã được sao chép.'
      );
    } catch {
      Alert.alert(
        'Lỗi',
        'Không thể sao chép thông tin.'
      );
    }
  }

  return (
    <View>
      <TouchableOpacity
        onPress={onBack}
        style={{ paddingVertical: 12 }}
      >
        <Text style={{ color: C.cyan }}>
          ‹ Quay lại lịch sử
        </Text>
      </TouchableOpacity>

      <View style={ui.card}>
        <Text style={ui.title}>{journey.name}</Text>
        <Text style={ui.label}>BẮT ĐẦU</Text>
        <Text style={ui.text}>
          {formatDate(journey.startTime)}
        </Text>

        <Text style={[ui.label, { marginTop: 12 }]}>
          KẾT THÚC
        </Text>

        <Text style={ui.text}>
          {formatDate(journey.endTime)}
        </Text>
      </View>

      <JourneyMap points={points} />

      <JourneyStats
        distance={journey.distance}
        seconds={journey.duration}
        accuracy={last?.accuracy}
        pointCount={points.length}
      />

      <TouchableOpacity
        style={ui.button}
        onPress={copyJourney}
      >
        <Text style={ui.buttonText}>
          ▣ SAO CHÉP THÔNG TIN
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onDelete(journey.id)}
        style={[
          ui.button,
          { backgroundColor: '#79283D' }
        ]}
      >
        <Text style={ui.buttonText}>
          XÓA HÀNH TRÌNH
        </Text>
      </TouchableOpacity>

      <Text style={{
        color: C.muted,
        textAlign: 'center',
        fontSize: 11,
        marginTop: 8,
      }}>
        Nội dung sao chép không chứa tọa độ chi tiết
        nhằm bảo vệ quyền riêng tư.
      </Text>
    </View>
  );
}
