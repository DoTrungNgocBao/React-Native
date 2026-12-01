
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, GRADIENTS } from '../theme';

const DIALOG_CONFIG = {

  save: {
    title: 'LƯU THÀNH CÔNG',
    message: 'Thông tin đã được lưu thành công!',
    icon: 'checkmark-circle-outline',
    color: COLORS.success,
    background: COLORS.successBackground,
    confirmText: 'OK',
    showCancel: false,
  },

  delete: {
    title: 'XÁC NHẬN XÓA',
    message: 'Bạn có chắc chắn muốn xóa dữ liệu không?',
    icon: 'trash-outline',
    color: COLORS.danger,
    background: COLORS.dangerBackground,
    confirmText: 'ĐỒNG Ý',
    showCancel: true,
  },

  exit: {
    title: 'XÁC NHẬN THOÁT',
    message: 'Bạn có muốn kết thúc phiên làm việc không?',
    icon: 'power-outline',
    color: COLORS.primary,
    background: COLORS.orangeBackground,
    confirmText: 'ĐỒNG Ý',
    showCancel: true,
  },

};

export default function ConfirmDialog({
  visible = false,
  type = 'save',
  onConfirm,
  onCancel,
}) {

  const scale = useRef(
    new Animated.Value(0.85)
  ).current;

  const config =
    DIALOG_CONFIG[type] || DIALOG_CONFIG.save;

  // Hiệu ứng khi mở hộp thoại
  useEffect(() => {
    if (!visible) return;

    scale.setValue(0.85);

    const animation = Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      tension: 80,
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start();

    return () => animation.stop();

  }, [visible, scale]);

  const handleClose = () => {
    if (config.showCancel) {
      onCancel?.();
    } else {
      onConfirm?.();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleClose}
      statusBarTranslucent
    >

      <View style={styles.overlay}>

        <Animated.View
          style={[
            styles.dialogWrapper,
            {
              transform: [{ scale }],
            },
          ]}
        >

          <LinearGradient
            colors={GRADIENTS.card}
            style={[
              styles.dialog,
              {
                borderColor: config.color,
              },
            ]}
          >

            {/* Thanh màu phía trên */}
            <View
              style={[
                styles.topLine,
                {
                  backgroundColor: config.color,
                },
              ]}
            />

            {/* Thông tin hệ thống */}
            <View style={styles.header}>

              <Text style={styles.systemName}>
                IRON COMMAND
              </Text>

              <TouchableOpacity
                onPress={handleClose}
                accessibilityLabel="Đóng hộp thoại"
              >
                <Ionicons
                  name="close-outline"
                  size={24}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>

            </View>

            {/* Biểu tượng hộp thoại */}
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor:
                    config.background,

                  borderColor:
                    config.color,

                  shadowColor:
                    config.color,
                },
              ]}
            >

              <Ionicons
                name={config.icon}
                size={44}
                color={config.color}
              />

            </View>

            <Text
              style={[
                styles.securityLabel,
                {
                  color: config.color,
                },
              ]}
            >
              {type === 'save'
                ? 'OPERATION SUCCESSFUL'
                : 'CONFIRMATION REQUIRED'}
            </Text>

            {/* Tiêu đề */}
            <Text style={styles.title}>
              {config.title}
            </Text>

            {/* Nội dung thông báo */}
            <Text style={styles.message}>
              {config.message}
            </Text>

            <View style={styles.divider} />

            {/* Các nút chức năng */}
            <View style={styles.buttonRow}>

              {config.showCancel && (

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={onCancel}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                >

                  <Ionicons
                    name="close-circle-outline"
                    size={18}
                    color={COLORS.textSecondary}
                  />

                  <Text style={styles.cancelText}>
                    HỦY BỎ
                  </Text>

                </TouchableOpacity>

              )}

              <TouchableOpacity
                style={[
                  styles.confirmButton,
                  {
                    backgroundColor:
                      config.background,

                    borderColor:
                      config.color,
                  },
                ]}
                onPress={onConfirm}
                activeOpacity={0.7}
                accessibilityRole="button"
              >

                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color={config.color}
                />

                <Text
                  style={[
                    styles.confirmText,
                    {
                      color: config.color,
                    },
                  ]}
                >
                  {config.confirmText}
                </Text>

              </TouchableOpacity>

            </View>

            {/* Chú thích phía dưới */}
            <Text style={styles.footer}>
              IRON COMMAND • ACTION CONFIRMATION
            </Text>

          </LinearGradient>

        </Animated.View>

      </View>

    </Modal>
  );
}

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  dialogWrapper: {
    width: '100%',
    maxWidth: 380,
  },

  dialog: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    overflow: 'hidden',
  },

  topLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  systemName: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 8,
  },

  securityLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 18,
  },

  title: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 10,
  },

  message: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 22,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.textMuted,
    borderRadius: 8,
    gap: 6,
  },

  cancelText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: 'bold',
  },

  confirmButton: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    gap: 6,
  },

  confirmText: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  footer: {
    color: COLORS.textMuted,
    fontSize: 8,
    letterSpacing: 0.8,
    textAlign: 'center',
    marginTop: 20,
  },

});
