import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  side: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fonts.manrope.extraBold,
    fontSize: 18,
    color: '#1C1C13',
    textAlign: 'center',
  },
});