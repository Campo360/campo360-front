import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
    gap: 12,
    paddingRight: 12,
  },
  image: {
    width: 76,
    height: 76,
    resizeMode: 'cover',
    marginLeft: 8,
    marginRight: 3,
    marginTop: 4,
    marginBottom: 4,
    borderRadius: 10,
  },
  imagePlaceholder: {
    width: 88,
    height: 88,
    backgroundColor: '#EEF4EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 4,
    paddingVertical: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  typeLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#9E9E8D',
    letterSpacing: 0.6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    borderWidth: 1,
  },
  badgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  name: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#1C1C13',
    marginRight: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metric: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#6F7A6B',
  },
  metricSecondary: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#6F7A6B',
  },
})