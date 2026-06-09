import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  flex: { flex: 1 },
  scroll: { paddingBottom: 48 },

  form: { paddingHorizontal: 22, gap: 20 },

  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderBottomWidth: 1,
    borderBottomColor: '#EAE9DA',
    paddingBottom: 8,
    marginTop: 4,
  },
  sectionDividerText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 13,
    color: '#414941',
  },
  sectionDividerHint: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#9E9E8D',
  },

  searchContainer: { gap: 6 },
  searchLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#414941',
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
  searchInputError: { borderColor: '#D32F2F' },
  searchInput: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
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
  dropdownItemLast: { borderBottomWidth: 0 },
  dropdownTexts: { flex: 1 },
  dropdownCity: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 14,
    color: '#1C1C13',
  },
  dropdownState: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#414941',
    marginTop: 2,
  },

  submitButton: {
    marginHorizontal: 22,
    marginTop: 32,
    backgroundColor: '#1E5631',
    borderRadius: 99,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 16,
    color: '#FFFFFF',
  },
})