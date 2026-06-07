import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    borderLeftColor: '#1E5631',
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardSlaughtered: {
    borderLeftColor: '#D1D5DB',
    opacity: 0.85,
  },
  cardIconBgSlaughtered: {
    backgroundColor: '#F3F4F6',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  cardIconBg: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F0F7F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  cardId: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#1C1C13',
  },
  cardBreed: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#6F7A6B',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    borderWidth: 1,
  },
  badgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
})