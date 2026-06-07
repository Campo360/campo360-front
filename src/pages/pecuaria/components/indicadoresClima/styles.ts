import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: 22,
    marginTop: 28,
    gap: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 20,
    color: '#1C1C13',
  },
  indicator: {
    gap: 10,
  },
  indicatorLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  indicatorLabel: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#414941',
  },
  indicatorValue: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#1C1C13',
  },
  barTrack: {
    height: 8,
    backgroundColor: '#E8E6D8',
    borderRadius: 99,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    borderRadius: 99,
  },
});
