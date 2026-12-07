
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C, ui } from '../utils/theme';

export default function GPSStatus({
  permission,
  location,
  tracking,
  appState,
  message,
}) {
  const ready = permission === 'granted';
  const connected = ready && !!location;

  return (
    <View style={ui.card}>
      <View style={styles.row}>
        <View style={[
          styles.dot,
          {
            backgroundColor: connected
              ? C.teal
              : C.red
          }
        ]} />

        <Text style={{
          color: connected ? C.teal : C.red,
          fontWeight: 'bold',
          flex: 1,
        }}>
          {connected
            ? 'GPS CONNECTED'
            : ready
            ? 'ĐANG CHỜ TỌA ĐỘ'
            : 'CHƯA CẤP QUYỀN GPS'}
        </Text>

        <Text style={styles.status}>
          {tracking ? '● REC' : 'STANDBY'}
        </Text>
      </View>

      <Text style={ui.text}>
        Quyền vị trí: {
          ready ? 'Đã cấp quyền'
          : permission === 'denied'
          ? 'Bị từ chối'
          : 'Chưa cấp quyền'
        }
      </Text>

      <Text style={ui.text}>
        AppState: {appState}
      </Text>

      {!!message && (
        <Text style={styles.message}>
          {message}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  status: {
    color: C.cyan,
    fontSize: 11,
    fontWeight: 'bold',
  },
  message: {
    color: C.muted,
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },
});
