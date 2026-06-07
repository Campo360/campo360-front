import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#003E1C',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  activityInfo: {
    flex: 1,
    gap: 4,
  },
  activityTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#1C1C13',
    lineHeight: 22,
  },
  activityLocation: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#414941',
  },
  activityTimeBadge: {
    backgroundColor: '#F0EEDf',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: 'center',
    marginLeft: 12,
  },
  activityTimeText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 11,
    color: '#003E1C',
    textAlign: 'center',
    lineHeight: 16,
  },
})