import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  slaughterCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14,
    borderLeftWidth: 4, borderLeftColor: '#D1D5DB',
    shadowColor: '#1C1C16', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  slaughterIconBg: {
    width: 44, height: 44, borderRadius: 10,
    backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center',
  },
  slaughterInfo: { flex: 1, gap: 3 },
  slaughterName: { fontFamily: fonts.manrope.bold, fontSize: 14, color: '#1C1C13' },
  slaughterBreed: { fontFamily: fonts.workSans.regular, fontSize: 12, color: '#6F7A6B' },
  slaughterDateLabel: { fontFamily: fonts.workSans.regular, fontSize: 12, color: '#6F7A6B' },
  slaughterDateValue: { fontFamily: fonts.workSans.medium, fontSize: 12, color: '#374151' },
})