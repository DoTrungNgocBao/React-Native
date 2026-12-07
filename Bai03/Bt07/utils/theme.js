
import { StyleSheet } from 'react-native';

export const C = {
  bg: '#041321',
  card: '#0B253A',
  panel: '#10334C',
  cyan: '#36DAFF',
  teal: '#36E7BF',
  white: '#F0F9FF',
  muted: '#8EADC3',
  border: '#19425D',
  red: '#FF637D',
};

export const ui = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    color: C.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  label: {
    color: C.muted,
    fontSize: 12,
    marginBottom: 5,
  },
  value: {
    color: C.cyan,
    fontSize: 20,
    fontWeight: 'bold',
  },
  text: {
    color: C.white,
    fontSize: 14,
    lineHeight: 23,
  },
  button: {
    backgroundColor: '#087C9C',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginVertical: 5,
  },
  buttonText: {
    color: C.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
});
