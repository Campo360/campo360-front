import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  harvestCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14,
    borderLeftWidth: 4, borderLeftColor: '#3B82F6',
    shadowColor: '#1C1C16', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  harvestIconBg: {
    width: 44, height: 44, borderRadius: 10,
    backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center',
  },
  harvestInfo: { flex: 1, gap: 3 },
  harvestName: { fontFamily: fonts.manrope.bold, fontSize: 14, color: '#1C1C13' },
  harvestDateLabel: { fontFamily: fonts.workSans.regular, fontSize: 12, color: '#6F7A6B' },
  harvestDateValue: { fontFamily: fonts.workSans.medium, fontSize: 12, color: '#1D4ED8' },
})