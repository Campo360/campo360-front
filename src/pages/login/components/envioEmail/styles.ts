import { StyleSheet } from 'react-native'
import { colors } from '../../../../styles/colors'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.emailSent,
  },
  scroll: {
    paddingHorizontal: 54,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 24,
  },
  successCluster: {
    alignItems: 'center',
    gap: 32,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.brand.iconCircleBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successText: {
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
  },
  illustration: {
    height: 192,
    borderRadius: 12,
    backgroundColor: colors.background.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: colors.background.infoCard,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.infoIcon,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  infoText: {
    flex: 1,
    gap: 4,
  },
  infoTitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    lineHeight: 17.5,
    color: colors.text.heading,
  },
  infoBody: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.text.body,
  },
});