import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  field: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  fieldError: {
    borderColor: '#D32F2F',
  },
  fieldText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 15,
    color: '#1C1C13',
    flex: 1,
  },
  fieldPlaceholder: {
    color: '#ABABAB',
  },
})