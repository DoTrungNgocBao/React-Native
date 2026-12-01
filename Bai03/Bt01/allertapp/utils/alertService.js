
import { Alert, Platform } from 'react-native';

const ALERT_CONFIG = {
  save: {
    title: 'Lưu thành công',
    message: 'Thông tin đã được lưu thành công!',
  },

  delete: {
    title: 'Xác nhận xóa dữ liệu',
    message: 'Bạn có chắc chắn muốn xóa dữ liệu không?',
  },

  exit: {
    title: 'Xác nhận thoát',
    message: 'Bạn có muốn kết thúc phiên làm việc không?',
  },
};

export function showActionAlert(
  type,
  onConfirm,
  onCancel,
  openWebDialog
) {
  const config = ALERT_CONFIG[type];

  if (!config) return;

  // Hỗ trợ Expo Snack Web
  if (Platform.OS === 'web') {
    openWebDialog(type);
    return;
  }

  // Thông báo lưu thành công
  if (type === 'save') {
    Alert.alert(
      config.title,
      config.message,
      [
        {
          text: 'OK',
          onPress: onConfirm,
        },
      ],
      { cancelable: false }
    );

    return;
  }

  // Xác nhận xóa hoặc thoát
  Alert.alert(
    config.title,
    config.message,
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: onCancel,
      },

      {
        text: 'Đồng ý',
        style: type === 'delete'
          ? 'destructive'
          : 'default',
        onPress: onConfirm,
      },
    ],
    { cancelable: false }
  );
}
