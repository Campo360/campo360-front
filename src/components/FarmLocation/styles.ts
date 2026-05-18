import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import { fonts } from '../../styles/fonts';

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    gap: 32,
  },
  iconArea: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.brand.iconCircleBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 30,
    lineHeight: 37.5,
    color: colors.text.heading,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    lineHeight: 26,
    color: colors.text.body,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  form: {
    gap: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  cityField: {
    flex: 1,
  },
  stateField: {
    width: 80,
  },
});
