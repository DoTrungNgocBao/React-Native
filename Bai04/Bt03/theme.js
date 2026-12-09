
import { StyleSheet } from 'react-native';

export const C = {
  bg: '#060C14',
  panel: '#101E30',
  input: '#091420',
  cyan: '#00E5FF',
  orange: '#FF8C00',
  green: '#39FF14',
  purple: '#A78BFA',
  red: '#FB7185',
  text: '#F8FAFC',
  muted: '#94A3B8',
  border: '#203C50',
};

export const AUTHOR = {
  name: 'Đỗ Trung Ngọc Bảo',
  code: 'CD-CNTT18A05',
};

export const SORT_OPTIONS = [
  ['default', 'Mặc định'],
  ['nameAsc', 'Tên A–Z'],
  ['nameDesc', 'Tên Z–A'],
  ['scoreDesc', 'Điểm cao → thấp'],
  ['scoreAsc', 'Điểm thấp → cao'],
];

export const RANK_OPTIONS = [
  ['all', 'Tất cả'],
  ['excellent', 'Xuất sắc'],
  ['good', 'Giỏi'],
  ['fair', 'Khá'],
  ['average', 'Trung bình'],
  ['weak', 'Yếu'],
];

export function getRank(score) {
  if (score >= 9)
    return { label: 'Xuất sắc', color: C.purple };

  if (score >= 8)
    return { label: 'Giỏi', color: C.green };

  if (score >= 6.5)
    return { label: 'Khá', color: C.cyan };

  if (score >= 5)
    return { label: 'Trung bình', color: C.orange };

  return { label: 'Yếu', color: C.red };
}

export function initials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase();
}

export const S = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.bg,
  },

  page: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    padding: 16,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },

  hero: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 18,
    padding: 22,
    marginBottom: 20,
    shadowColor: C.cyan,
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 4,
  },

  heading: {
    color: C.cyan,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 1,
  },

  section: {
    color: C.cyan,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 15,
    marginBottom: 12,
  },

  text: {
    color: C.text,
    fontSize: 15,
  },

  bold: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
  },

  muted: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 20,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  label: {
    color: C.cyan,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 14,
    marginBottom: 8,
  },

  input: {
    backgroundColor: C.input,
    borderColor: C.border,
    borderWidth: 1,
    borderRadius: 10,
    color: C.text,
    padding: 14,
    fontSize: 15,
    marginBottom: 10,
  },

  line: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 14,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#083344',
    borderWidth: 1,
    borderColor: C.cyan,
    justifyContent: 'center',
    alignItems: 'center',
  },

  track: {
    height: 9,
    backgroundColor: C.bg,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 10,
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: C.panel,
    borderTopWidth: 1,
    borderColor: C.border,
    paddingVertical: 12,
    paddingHorizontal: 5,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  dialog: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderRadius: 18,
    padding: 24,
  },
});
