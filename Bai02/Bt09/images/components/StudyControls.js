import React, { useRef } from 'react';

import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { c } from './theme';

// Component nút có hiệu ứng động
function ActionButton({
  title,
  subtitle,
  icon,
  color,
  background,
  onPress,
  selected,
  disabled,
  primary,
}) {
  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const animate = (value) => {
    Animated.spring(scale, {
      toValue: value,
      friction: 4,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={{
        flex: 1,
        transform: [{ scale }],
        opacity: disabled ? 0.35 : 1,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => animate(0.93)}
        onPressOut={() => animate(1)}
        style={[
          styles.actionButton,
          {
            backgroundColor: background,
            borderColor: color,
            borderWidth: selected ? 2 : 1,
            shadowColor: color,
            shadowOpacity: selected ? 0.5 : 0.15,
          },
        ]}
      >
        {/* Họa tiết trang trí */}

        <View
          style={[
            styles.decorCircle,
            { borderColor: color },
          ]}
        />

        {/* Đèn trạng thái */}

        <View
          style={[
            styles.signal,
            {
              backgroundColor: selected
                ? color
                : '#64748B',
            },
          ]}
        />

        {/* Biểu tượng nút */}

        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: primary
                ? '#060B1620'
                : color + '15',

              borderColor: color,
            },
          ]}
        >
          <Text
            style={[
              styles.icon,
              { color },
            ]}
          >
            {icon}
          </Text>
        </View>

        <Text
          style={[
            styles.buttonText,
            { color },
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: primary
                ? '#123A52'
                : c.muted,
            },
          ]}
        >
          {subtitle}
        </Text>

        {selected && (
          <View
            style={[
              styles.selectedBox,
              { backgroundColor: color },
            ]}
          >
            <Text style={styles.selectedText}>
              ✓ ĐÃ ĐÁNH DẤU
            </Text>
          </View>
        )}

      </TouchableOpacity>
    </Animated.View>
  );
}

export default function StudyControls({
  current,
  total,
  status,
  onRemember,
  onReview,
  onPrevious,
  onNext,
}) {
  const isLast = current === total;

  const statusColor =
    status === 'remembered'
      ? c.green
      : status === 'review'
      ? c.orange
      : c.cyan;

  return (
    <View style={styles.container}>

      {/* Tiêu đề điều khiển */}

      <View style={styles.sectionHeader}>
        <View style={styles.line} />

        <Text style={styles.sectionLabel}>
          MEMORY CHECK
        </Text>

        <View style={styles.line} />
      </View>

      <Text style={styles.heading}>
        Bạn đã nhớ từ này chưa?
      </Text>

      {/* Hai nút đánh dấu từ vựng */}

      <View style={styles.row}>

        <ActionButton
          title="Cần ôn tập"
          subtitle="REVIEW REQUIRED"
          icon="↻"
          color={c.orange}
          background={c.orangeDark}
          selected={status === 'review'}
          onPress={onReview}
        />

        <ActionButton
          title="Đã nhớ"
          subtitle="MEMORY SAVED"
          icon="✓"
          color={c.green}
          background={c.greenDark}
          selected={status === 'remembered'}
          onPress={onRemember}
        />

      </View>

      {/* Thông báo trạng thái */}

      <View
        style={[
          styles.statusBox,
          { borderColor: statusColor },
        ]}
      >
        <View
          style={[
            styles.statusDot,
            { backgroundColor: statusColor },
          ]}
        />

        <View style={{ flex: 1 }}>

          <Text
            style={[
              styles.statusLabel,
              { color: statusColor },
            ]}
          >
            SYSTEM STATUS
          </Text>

          <Text style={styles.statusText}>
            {status === 'remembered'
              ? 'Đã lưu trạng thái ghi nhớ'
              : status === 'review'
              ? 'Đã thêm vào danh sách ôn tập'
              : 'Đang chờ lựa chọn của bạn'}
          </Text>

        </View>

        <Text
          style={{
            color: statusColor,
            fontSize: 20,
            fontWeight: 'bold',
          }}
        >
          {status ? '✓' : '⌁'}
        </Text>

      </View>

      {/* Điều hướng */}

      <View style={styles.sectionHeader}>
        <View style={styles.line} />

        <Text style={styles.sectionLabel}>
          NAVIGATION
        </Text>

        <View style={styles.line} />
      </View>

      <View style={styles.row}>

        <ActionButton
          title="Quay lại"
          subtitle="PREVIOUS CARD"
          icon="←"
          color={c.purple}
          background={c.purpleDark}
          disabled={current <= 1}
          onPress={onPrevious}
        />

        <ActionButton
          title={
            isLast
              ? 'Hoàn thành'
              : 'Tiếp theo'
          }
          subtitle={
            isLast
              ? 'FINISH MISSION'
              : 'NEXT CARD'
          }
          icon={isLast ? '★' : '→'}
          color={c.bg}
          background={
            isLast ? c.green : c.cyan
          }
          primary
          onPress={onNext}
        />

      </View>

      {/* Số thứ tự thẻ */}

      <Text style={styles.footer}>
        CARD {String(current).padStart(2, '0')}
        {' / '}
        {String(total).padStart(2, '0')}
        {' • FLASHORA SYSTEM'}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 16,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: c.border,
  },

  sectionLabel: {
    color: c.cyan,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  heading: {
    color: c.white,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },

  actionButton: {
    flex: 1,
    minHeight: 150,
    borderRadius: 22,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowRadius: 12,
    elevation: 4,
  },

  decorCircle: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    opacity: 0.12,
    right: -50,
    bottom: -60,
  },

  signal: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    top: 13,
    right: 13,
  },

  iconBox: {
    width: 47,
    height: 47,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  icon: {
    fontSize: 28,
    fontWeight: '900',
  },

  buttonText: {
    fontSize: 15,
    fontWeight: '900',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 0.7,
    marginTop: 6,
    textAlign: 'center',
  },

  selectedBox: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    marginTop: 10,
  },

  selectedText: {
    color: c.bg,
    fontSize: 8,
    fontWeight: '900',
  },

  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: c.panel,
    borderWidth: 1,
    borderRadius: 15,
    padding: 14,
    gap: 12,
    marginTop: 16,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },

  statusLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 5,
  },

  statusText: {
    color: c.muted,
    fontSize: 12,
  },

  footer: {
    color: c.muted,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 20,
  },
});