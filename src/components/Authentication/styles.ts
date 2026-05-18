import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import { fonts } from '../../styles/fonts';

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 16,
  },
  logo: {
    width: 187,
    height: 187,
    alignSelf: 'center',
  },
  welcome: {
    marginTop: 16,
    alignItems: 'center',
    gap: 4,
  },
  welcomeTitle: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    lineHeight: 22.75,
    color: colors.text.medium,
    textAlign: 'center',
  },
  welcomeSub: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    lineHeight: 22.75,
    color: colors.text.medium,
    textAlign: 'center',
  },
  form: {
    marginTop: 24,
    gap: 21,
  },
  button: {
    marginTop: 24,
  },
  links: {
    marginTop: 24,
    gap: 10,
    alignItems: 'center',
  },
  forgotText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.link,
    textAlign: 'center',
  },
  registerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    lineHeight: 22.75,
    color: colors.text.medium,
  },
  registerLink: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.link,
    marginTop: 0.6,
  },
  footer: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: colors.border.separator,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.text.muted,
    textAlign: 'center',
  },
});
