
export const COLORS = {
  background: '#101214',
  surface: '#171A1D',
  card: '#222629',
  cardLight: '#292D31',
  border: '#353B40',

  primary: '#FF7800',
  primaryLight: '#FF9500',
  primaryDark: '#C94E00',

  white: '#FFFFFF',
  text: '#F5F5F5',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',

  success: '#22C55E',
  successLight: '#4ADE80',
  successBackground: '#132C20',

  danger: '#EF4444',
  dangerLight: '#F87171',
  dangerBackground: '#351C20',

  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningBackground: '#39291B',

  info: '#38BDF8',
  infoBackground: '#132B38',

  orangeBackground: '#392419',
  overlay: 'rgba(0,0,0,0.80)',
  transparent: 'transparent',
};

export const GRADIENTS = {
  background: [
    '#101214',
    '#171A1D',
    '#101214',
  ],

  primary: [
    '#FF9500',
    '#FF7800',
    '#E65100',
  ],

  card: [
    '#292D31',
    '#171A1D',
  ],

  hero: [
    '#392419',
    '#222629',
    '#101214',
  ],

  success: [
    '#166534',
    '#132C20',
  ],

  danger: [
    '#7F1D1D',
    '#351C20',
  ],

  warning: [
    '#78350F',
    '#39291B',
  ],
};

export const STUDENT = {
  name: 'Đỗ Trung Ngọc Bảo',
  id: 'CD-CNTT18A05',
  className: 'CD-CNTT18A',
  major: 'Công nghệ thông tin',
  subject: 'Lập trình React Native',
  lesson: 'Bài 03 - Sử dụng các API',
  assignment: 'Bài tập 01',
  avatar: 'NB',
};

export const APP_INFO = {
  name: 'AllertApp',
  brand: 'IRON COMMAND',
  slogan: 'ADVANCED CONTROL SYSTEM',
  version: '1.0.0',
  year: 2026,
  technology: 'React Native - Alert API',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  xxl: 24,
  round: 100,
};

export const FONT_SIZE = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  title: 28,
  display: 36,
};

export const ACTIONS = {
  SAVE: 'save',
  DELETE: 'delete',
  EXIT: 'exit',
  CANCEL: 'cancel',
  RESTART: 'restart',
};

export const ACTION_CONFIG = {
  save: {
    title: 'LƯU THÔNG TIN',
    subtitle: 'SAVE INFORMATION',
    description: 'Lưu thông tin vào phiên làm việc',
    icon: 'save-outline',
    color: COLORS.success,
    background: COLORS.successBackground,
  },

  delete: {
    title: 'XÓA DỮ LIỆU',
    subtitle: 'DELETE INFORMATION',
    description: 'Xác nhận trước khi xóa dữ liệu',
    icon: 'trash-outline',
    color: COLORS.danger,
    background: COLORS.dangerBackground,
  },

  exit: {
    title: 'THOÁT',
    subtitle: 'END SESSION',
    description: 'Kết thúc phiên làm việc hiện tại',
    icon: 'log-out-outline',
    color: COLORS.primary,
    background: COLORS.orangeBackground,
  },
};

export const formatTime = (date = new Date()) => {
  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
};

export const formatDate = (date = new Date()) => {
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const formatNumber = (number) => {
  return String(number).padStart(2, '0');
};

export default {
  COLORS,
  GRADIENTS,
  STUDENT,
  APP_INFO,
  SPACING,
  RADIUS,
  FONT_SIZE,
  ACTIONS,
  ACTION_CONFIG,
  formatTime,
  formatDate,
  formatNumber,
};
