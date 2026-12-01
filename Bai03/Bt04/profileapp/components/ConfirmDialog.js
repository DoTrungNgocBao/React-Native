
import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { colors } from './Theme';

export default function ConfirmDialog({
  visible,
  onCancel,
  onConfirm,
  busy,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View style={styles.iconBox}>
            <Text style={styles.icon}>!</Text>
          </View>

          <Text style={styles.title}>
            XÁC NHẬN XÓA
          </Text>

          <Text style={styles.message}>
            Bạn có chắc chắn muốn xóa hồ sơ
            cá nhân không?
          </Text>

          <Text style={styles.warning}>
            Dữ liệu hồ sơ trong AsyncStorage
            sẽ bị xóa.
          </Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.button, styles.cancel]}
              onPress={onCancel}
              disabled={busy}
            >
              <Text style={styles.goldText}>
                HỦY
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.confirm]}
              onPress={onConfirm}
              disabled={busy}
            >
              <Text style={styles.whiteText}>
                {busy
                  ? 'ĐANG XÓA...'
                  : 'XÁC NHẬN XÓA'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  dialog: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#191711',
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  iconBox: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#450A0A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  icon: {
    color: '#FCA5A5',
    fontSize: 40,
    fontWeight: 'bold',
  },
  title: {
    color: colors.gold,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 15,
  },
  message: {
    color: colors.white,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
  },
  warning: {
    color: '#FCA5A5',
    fontSize: 12,
    marginTop: 12,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 25,
    width: '100%',
  },
  button: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancel: {
    borderWidth: 1,
    borderColor: colors.gold,
  },
  confirm: {
    backgroundColor: '#B91C1C',
  },
  goldText: {
    color: colors.gold,
    fontWeight: 'bold',
  },
  whiteText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
});
