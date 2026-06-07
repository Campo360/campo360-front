import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCFAEB',
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontFamily: fonts.manrope.extraBold,
    fontSize: 24,
    color: '#003E1C',
  },
  logoutButton: { padding: 4 },
});