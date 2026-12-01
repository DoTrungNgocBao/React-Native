import { StyleSheet } from 'react-native';

export const colors = {
  background: '#090909',
  card: '#171717',
  input: '#101010',
  gold: '#D4AF6A',
  lightGold: '#F5D99B',
  border: '#51452E',
  white: '#FFFFFF',
  gray: '#A3A3A3',
  green: '#4ADE80',
  red: '#EF4444',
};

export const common = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.gold,
    marginBottom: 15,
  },
  text: {
    color: colors.white,
    fontSize: 15,
    lineHeight: 24,
  },
  caption: {
    color: colors.gray,
    fontSize: 12,
    marginBottom: 6,
  },
  button: {
    backgroundColor: colors.gold,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#090909',
    fontWeight: 'bold',
    fontSize: 14,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  outlineText: {
    color: colors.gold,
    fontWeight: 'bold',
  },
  dangerButton: {
    backgroundColor: '#450A0A',
    borderWidth: 1,
    borderColor: '#7F1D1D',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  dangerText: {
    color: '#FCA5A5',
    fontWeight: 'bold',
  },
});