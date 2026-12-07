
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { C, ui } from '../utils/theme';

export default function JourneyMap({
  points = [],
  tracking = false,
}) {
  const [width, setWidth] = useState(300);
  const height = 210;

  const valid = points.filter(
    p =>
      Number.isFinite(p.latitude) &&
      Number.isFinite(p.longitude)
  );

  const centerX = width / 2;
  const centerY = height / 2;

  let projected = [];

  // Chuyển tọa độ GPS thành vị trí trên radar
  if (valid.length > 0) {
    const base = valid[0];

    const cos = Math.cos(
      base.latitude * Math.PI / 180
    );

    const local = valid.map(p => ({
      x: (p.longitude - base.longitude) * cos,
      y: p.latitude - base.latitude,
    }));

    const xs = local.map(p => p.x);
    const ys = local.map(p => p.y);

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);

    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const rangeX = Math.max(
      maxX - minX,
      0.000001
    );

    const rangeY = Math.max(
      maxY - minY,
      0.000001
    );

    const scale = Math.min(
      Math.max(width - 50, 1) / rangeX,
      (height - 50) / rangeY
    );

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    projected = local.map(p => ({
      x: centerX + (p.x - midX) * scale,
      y: centerY - (p.y - midY) * scale,
    }));
  }

  // Vẽ các đoạn đường nối tọa độ GPS
  const segments = projected
    .slice(1)
    .map((point, index) => {
      const previous = projected[index];

      const dx = point.x - previous.x;
      const dy = point.y - previous.y;

      const length = Math.sqrt(
        dx * dx + dy * dy
      );

      const angle =
        Math.atan2(dy, dx) * 180 / Math.PI;

      return {
        length,
        angle,
        left:
          (previous.x + point.x) / 2 -
          length / 2,
        top:
          (previous.y + point.y) / 2 - 1.5,
      };
    });

  const first = projected[0];

  const last =
    projected[projected.length - 1];

  return (
    <View style={ui.card}>
      <View style={styles.header}>
        <Text style={styles.title}>
          OCEAN RADAR
        </Text>

        <Text style={[
          styles.status,
          {
            color: tracking
              ? C.teal
              : C.muted,
          }
        ]}>
          {tracking
            ? '● LIVE TRACKING'
            : 'STANDBY'}
        </Text>
      </View>

      <View
        style={styles.radar}
        onLayout={event => {
          setWidth(
            event.nativeEvent.layout.width
          );
        }}
      >

        {/* Lưới radar dọc */}
        {Array.from(
          { length: Math.ceil(width / 25) },
          (_, i) => (
            <View
              key={`vertical-${i}`}
              style={{
                position: 'absolute',
                left: i * 25,
                top: 0,
                bottom: 0,
                width: 1,
                backgroundColor: '#174059',
              }}
            />
          )
        )}

        {/* Lưới radar ngang */}
        {Array.from(
          { length: 9 },
          (_, i) => (
            <View
              key={`horizontal-${i}`}
              style={{
                position: 'absolute',
                top: i * 25,
                left: 0,
                right: 0,
                height: 1,
                backgroundColor: '#174059',
              }}
            />
          )
        )}

        {/* Các vòng tròn radar */}
        {[50, 100, 150, 190].map(size => (
          <View
            key={size}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth: 1,
              borderColor: '#267994',
              borderStyle: 'dashed',
              left: centerX - size / 2,
              top: centerY - size / 2,
            }}
          />
        ))}

        {/* Trục dọc */}
        <View style={{
          position: 'absolute',
          left: centerX,
          top: 15,
          bottom: 15,
          width: 1,
          backgroundColor: '#25809D',
        }} />

        {/* Trục ngang */}
        <View style={{
          position: 'absolute',
          top: centerY,
          left: 15,
          right: 15,
          height: 1,
          backgroundColor: '#25809D',
        }} />

        {/* Hướng Bắc */}
        <Text style={{
          position: 'absolute',
          top: 5,
          left: centerX - 5,
          color: C.cyan,
          fontSize: 11,
          fontWeight: 'bold',
        }}>
          N
        </Text>

        {/* Đường hành trình */}
        {segments.map((segment, index) => (
          <View
            key={`route-${index}`}
            style={{
              position: 'absolute',
              left: segment.left,
              top: segment.top,
              width: segment.length,
              height: 3,
              borderRadius: 3,
              backgroundColor: C.cyan,
              transform: [
                {
                  rotate:
                    `${segment.angle}deg`,
                },
              ],
            }}
          />
        ))}

        {/* Điểm bắt đầu */}
        {first && (
          <View style={{
            position: 'absolute',
            left: first.x - 6,
            top: first.y - 6,
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: C.teal,
            borderWidth: 2,
            borderColor: '#FFFFFF',
          }} />
        )}

        {/* Điểm GPS cuối cùng */}
        {last && (
          <>
            <View style={{
              position: 'absolute',
              left: last.x - 14,
              top: last.y - 14,
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor:
                'rgba(54,218,255,0.20)',
            }} />

            <View style={{
              position: 'absolute',
              left: last.x - 6,
              top: last.y - 6,
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: C.cyan,
              borderWidth: 2,
              borderColor: '#FFFFFF',
            }} />
          </>
        )}

        {/* Tâm radar khi chưa ghi hành trình */}
        {!last && (
          <View style={{
            position: 'absolute',
            left: centerX - 6,
            top: centerY - 6,
            width: 12,
            height: 12,
            borderRadius: 6,
            borderWidth: 2,
            borderColor: C.cyan,
          }} />
        )}

        <Text style={styles.pointCount}>
          {valid.length} GPS POINTS
        </Text>

        <Text style={styles.radarLabel}>
          OCEAN SYSTEM
        </Text>
      </View>

      <Text style={styles.note}>
        {valid.length > 0
          ? 'Sơ đồ đường đi từ tọa độ GPS thực tế.'
          : 'Chưa có dữ liệu hành trình.'}
      </Text>

      <View style={styles.legend}>
        <Text style={{
          color: C.teal,
          fontSize: 12,
        }}>
          ● Điểm đầu
        </Text>

        <Text style={{
          color: C.cyan,
          fontSize: 12,
        }}>
          ◉ Điểm cuối
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  title: {
    color: C.white,
    fontSize: 18,
    fontWeight: '900',
  },

  status: {
    fontSize: 10,
    fontWeight: 'bold',
  },

  radar: {
    width: '100%',
    height: 210,
    backgroundColor: '#082B42',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#20536B',
    overflow: 'hidden',
    position: 'relative',
  },

  pointCount: {
    position: 'absolute',
    bottom: 9,
    left: 10,
    color: '#79C8E8',
    fontSize: 10,
    fontWeight: 'bold',
  },

  radarLabel: {
    position: 'absolute',
    bottom: 9,
    right: 10,
    color: '#79C8E8',
    fontSize: 9,
  },

  note: {
    color: C.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
  },

  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 10,
  },
});
