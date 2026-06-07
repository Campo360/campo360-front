import { StyleSheet } from 'react-native'
import { colors } from '../../../../styles/colors'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: 21,
    paddingTop: 20,
    paddingBottom: 32,
    gap: 16,
  },
  cardShadow: {
    backgroundColor: colors.background.card,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    elevation: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 32,
    gap: 32,
  },
  cardHeader: {
    gap: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.brand.badgeBg,
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.brand.badgeText,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.75,
    color: colors.text.dark,
  },
  subtitle: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    lineHeight: 22.75,
    color: colors.text.placeholder,
  },
  form: {
    gap: 20,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.body,
  },
  loginLink: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.link,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border.separator,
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