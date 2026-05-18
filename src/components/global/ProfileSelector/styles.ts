import { StyleSheet } from 'react-native';
import { colors } from '../../../styles/colors';
import { fonts } from '../../../styles/fonts';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 12,
  },
  label: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    lineHeight: 16.5,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: colors.text.label,
  },
  selector: {
    flexDirection: 'row',
    backgroundColor: colors.background.profileSelector,
    borderRadius: 12,
    padding: 6,
    gap: 2,
  },
  option: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  optionActive: {
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  optionText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.body,
    textAlign: 'center',
  },
  optionTextActive: {
    fontFamily: fonts.workSans.bold,
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#D32F2F',
  },
});
