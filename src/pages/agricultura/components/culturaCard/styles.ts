import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  cultureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: 16,
    gap: 12,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cultureCardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  cultureIconBg: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F6F4E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cultureInfo: {
    flex: 1,
    gap: 4,
  },
  cultureName: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#1C1C13',
  },
  cultureBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    borderWidth: 1,
  },
  cultureBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  cultureBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  harvestDate: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#414941',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#EAE9DA',
    borderRadius: 9999,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 8,
    borderRadius: 9999,
  },
  culturePercent: {
    fontFamily: fonts.workSans.bold,
    fontSize: 12,
  },
  harvestButton: {
    borderWidth: 1.5,
    borderColor: '#1C1C13',
    borderRadius: 99,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  harvestButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#1C1C13',
  },
  harvestConfirm: {
    gap: 12,
  },
  harvestConfirmText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#414941',
    textAlign: 'center',
  },
  harvestConfirmButton: {
    backgroundColor: '#1E5631',
    borderRadius: 99,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  harvestConfirmButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#FFFFFF',
  },
  editButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
})