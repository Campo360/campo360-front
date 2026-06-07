import { StyleSheet } from 'react-native'
import { colors } from '../../../../styles/colors'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
  flex: { flex: 1 },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    gap: 32,
  },
  iconArea: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.brand.iconCircleBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 30,
    lineHeight: 37.5,
    color: colors.text.heading,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    lineHeight: 26,
    color: colors.text.body,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  form: {
    gap: 20,
  },
  searchContainer: {
    gap: 6,
  },
  searchLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    lineHeight: 16.5,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: colors.text.label,
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EAE9DA',
    gap: 8,
  },
  searchInputError: {
    borderColor: '#D32F2F',
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: colors.text.dark,
    padding: 0,
    margin: 0,
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#D32F2F',
    marginTop: -2,
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAE9DA',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
    marginTop: 4,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0E8',
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownTexts: {
    flex: 1,
  },
  dropdownCity: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 14,
    color: colors.text.heading,
  },
  dropdownState: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: colors.text.body,
    marginTop: 2,
  },
});
