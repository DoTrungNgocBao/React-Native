
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { C, ui } from '../utils/theme';

export default function JourneyControls({
  permission,
  tracking,
  busy,
  onPermission,
  onRefresh,
  onStart,
  onStop,
}) {
  const granted = permission === 'granted';

  function Button({ title, action, color, outline }) {
    return (
      <TouchableOpacity
        disabled={busy}
        onPress={action}
        activeOpacity={0.8}
        style={[
          ui.button,
          {
            backgroundColor: outline
              ? C.card
              : color || '#087C9C',
            borderWidth: outline ? 1 : 0,
            borderColor: C.cyan,
            opacity: busy ? 0.5 : 1,
          }
        ]}
      >
        <Text style={ui.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={ui.card}>
      <Text style={ui.title}>Điều khiển hành trình</Text>

      {busy && (
        <ActivityIndicator color={C.cyan} />
      )}

      {!granted && (
        <Button title="◎ CẤP QUYỀN VỊ TRÍ"
          action={onPermission} />
      )}

      {granted && !tracking && (
        <>
          <Button title="↻ CẬP NHẬT VỊ TRÍ"
            action={onRefresh} outline />

          <Button title="▶ BẮT ĐẦU HÀNH TRÌNH"
            action={onStart} />
        </>
      )}

      {tracking && (
        <Button
          title="■ KẾT THÚC VÀ LƯU HÀNH TRÌNH"
          action={onStop}
          color="#C13A55"
        />
      )}

      <Text style={{
        color: C.muted,
        fontSize: 11,
        textAlign: 'center',
        marginTop: 8,
      }}>
        {tracking
          ? 'Đang ghi nhận GPS khi ứng dụng hoạt động.'
          : 'Sẵn sàng ghi lại hành trình mới.'}
      </Text>
    </View>
  );
}
