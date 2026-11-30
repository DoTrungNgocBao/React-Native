import { StyleSheet } from 'react-native';

// FLASHORA 2.0 - CYBER NEON
export const c = {
  bg: '#060B16',
  panel: '#101B2E',
  panelLight: '#17263D',

  cyan: '#00E5FF',
  purple: '#C084FC',
  green: '#34F5A5',
  orange: '#FFB547',
  pink: '#F472B6',

  white: '#F8FAFC',
  muted: '#94A3B8',
  border: '#203B52',

  cyanDark: '#0D293A',
  purpleDark: '#261B40',
  greenDark: '#0B2B27',
  orangeDark: '#322317',
};

export const s = StyleSheet.create({
  panel: {
    backgroundColor: c.panel,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: c.border,
    padding: 18,
    marginVertical: 8,
  },

  title: {
    color: c.white,
    fontSize: 30,
    fontWeight: '900',
  },

  text: {
    color: c.white,
    fontSize: 16,
    fontWeight: '600',
  },

  muted: {
    color: c.muted,
    fontSize: 14,
  },

  button: {
    backgroundColor: c.cyan,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginVertical: 5,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  neonCyan: {
    borderWidth: 1.5,
    borderColor: c.cyan,
    shadowColor: c.cyan,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 5,
  },

  neonPurple: {
    borderWidth: 1.5,
    borderColor: c.purple,
    shadowColor: c.purple,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 5,
  },

  neonGreen: {
    borderWidth: 1.5,
    borderColor: c.green,
    shadowColor: c.green,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 5,
  },
});