import { StyleSheet } from 'react-native';
import { colors } from '../../../styles/colors';
import { fonts } from '../../../styles/fonts';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    lineHeight: 16.5,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: colors.text.label,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: colors.text.dark,
  },
  inputError: {
    borderWidth: 1,
    borderColor: '#D32F2F',
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#D32F2F',
    marginTop: -2,
  },
});
