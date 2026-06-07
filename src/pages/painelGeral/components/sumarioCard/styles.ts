import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 30,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    gap: 20,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  cardIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1E5631',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  cardBadgeGreen: {
    backgroundColor: '#91F78E',
  },
  cardBadgeNeutral: {
    backgroundColor: '#E5E3D4',
  },
  cardBadgeText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  cardBadgeTextGreen: {
    color: '#00731E',
  },
  cardBadgeTextNeutral: {
    color: '#414941',
  },
  cardValue: {
    fontFamily: fonts.manrope.bold,
    fontSize: 48,
    lineHeight: 52,
    color: '#003E1C',
    marginBottom: 5,
    marginTop: -1
  },
  cardLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 18,
    color: '#414941',
  },
})