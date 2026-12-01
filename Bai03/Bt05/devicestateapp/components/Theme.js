import { StyleSheet } from 'react-native';

export const colors = {
  background: '#070C15',
  card: '#111C2D',
  border: '#263B50',
  cyan: '#22D3EE',
  white: '#F8FAFC',
  gray: '#94A3B8',
  green: '#4ADE80',
  red: '#F87171',
  yellow: '#FBBF24',
  darkCyan: '#102B35',
};

export const common = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  title: {
    color: colors.cyan,
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  text: {
    color: colors.white,
    fontSize: 15,
    lineHeight: 24,
  },
  caption: {
    color: colors.gray,
    fontSize: 12,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  line: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  button: {
    backgroundColor: '#164E63',
    borderWidth: 1,
    borderColor: colors.cyan,
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  buttonText: {
    color: colors.cyan,
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export const appStates = {
  active: {
    label: 'ACTIVE',
    description: 'Ứng dụng đang hoạt động ở foreground',
    short: 'Đang hoạt động',
    color: colors.green,
  },
  background: {
    label: 'BACKGROUND',
    description: 'Ứng dụng đang ở chế độ nền',
    short: 'Đang chạy nền',
    color: colors.yellow,
  },
  inactive: {
    label: 'INACTIVE',
    description: 'Ứng dụng tạm thời không hoạt động',
    short: 'Tạm ngừng',
    color: colors.yellow,
  },
  unknown: {
    label: 'UNKNOWN',
    description: 'Đang xác định trạng thái',
    short: 'Đang kiểm tra',
    color: colors.gray,
  },
};

export const networkNames = {
  wifi: 'Wi-Fi',
  cellular: 'Mạng di động',
  ethernet: 'Ethernet',
  bluetooth: 'Bluetooth',
  vpn: 'VPN',
  wimax: 'WiMAX',
  other: 'Kết nối khác',
  none: 'Không có kết nối',
  unknown: 'Không xác định',
};

export function getNetworkLabel(network) {
  const label =
    networkNames[network.type] || 'Không xác định';

  if (
    network.type === 'cellular' &&
    network.generation
  ) {
    return (
      label +
      ' (' +
      network.generation.toUpperCase() +
      ')'
    );
  }

  return label;
}