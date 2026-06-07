import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 3,
  },
  date: {
    fontFamily: fonts.manrope.bold,
    fontSize: 14,
    color: '#1C1C13',
  },
  subtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#6F7A6B',
  },
  right: {
    alignItems: 'flex-end',
    gap: 3,
  },
  qty: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#003E1C',
  },
  status: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#6F7A6B',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
})
