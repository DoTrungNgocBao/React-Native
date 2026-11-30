
// ==========================================
// TITAN TECH - DESIGN SYSTEM
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// ==========================================

export const COLORS = {
  background: '#0C0C0E',
  surface: '#141418',
  card: '#1C1C20',
  cardLight: '#26262C',

  primary: '#FF6500',
  primaryLight: '#FF8533',
  primaryDark: '#B34700',
  orangeGlow: 'rgba(255, 101, 0, 0.15)',

  gold: '#FFB347',
  silver: '#C5C5C5',

  white: '#FFFFFF',
  text: '#F5F5F7',
  textSecondary: '#A1A1AA',
  muted: '#71717A',

  border: '#303038',
  borderOrange: '#FF6500',

  success: '#22C55E',
  successDark: '#10291C',

  danger: '#EF4444',
  dangerDark: '#301414',

  warning: '#F59E0B',
  black: '#000000',
  transparent: 'transparent',
};

// Khoảng cách giao diện
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

// Bo góc
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  round: 100,
};

// Kích thước chữ
export const FONT = {
  tiny: 10,
  small: 12,
  normal: 14,
  medium: 16,
  large: 20,
  title: 26,
  hero: 34,
  display: 42,
};

// Màu gradient
export const GRADIENTS = {
  primary: ['#FF8500', '#FF4500'],
  dark: ['#24242A', '#0C0C0E'],
  hero: ['#351B0D', '#17100C', '#0C0C0E'],
  gold: ['#FFB347', '#FF6500'],
  success: ['#22C55E', '#15803D'],
};

// Hiệu ứng đổ bóng
export const SHADOWS = {
  orange: {
    shadowColor: '#FF6500',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },

  card: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
};

// Định dạng tiền Việt Nam
export const formatPrice = (price) => {
  return Number(price).toLocaleString('vi-VN') + 'đ';
};

// Thông tin sinh viên
export const STUDENT = {
  name: 'Đỗ Trung Ngọc Bảo',
  id: 'CD-CNTT18A05',
  className: 'CD-CNTT18A',
  appName: 'TITAN TECH',
  projectName: 'ShoppingApp',
  version: '1.0.0',
};
