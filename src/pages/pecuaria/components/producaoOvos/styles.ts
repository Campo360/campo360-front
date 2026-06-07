import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingBottom: 40 },

  section: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 0,
    gap: 4,
  },
  sectionLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#6F7A6B',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 20,
    color: '#1C1C13',
  },
  sectionDesc: {
    fontFamily: fonts.workSans.regular,
    fontSize: 13,
    color: '#6F7A6B',
    lineHeight: 18,
    marginBottom: 12
  },
  form: {
    marginTop: 16,
    paddingHorizontal: 32,
    gap: 20,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#414941',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#EAE9DA',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  selectorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#1C1C13',
  },
  selectorPlaceholder: {
    color: '#ABABAB',
  },
  dropdownList: {
    borderWidth: 1,
    borderColor: '#D5D9D4',
    borderRadius: 10,
    marginTop: 4,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0EA',
  },
  dropdownItemText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#1C1C13',
  },
  dropdownEmpty: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#9E9E8D',
    padding: 14,
  },

  coopInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F0F7F0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  coopInfoText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#1E5631',
  },

  input: {
    borderWidth: 1,
    borderColor: '#EAE9DA',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
    backgroundColor: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAE9DA',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  inputRowText: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
  },

  submitButton: {
    backgroundColor: '#1E5631',
    borderRadius: 99,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 15,
    color: '#FFFFFF',
  },

  avgCard: {
    marginHorizontal: 22,
    marginTop: 24,
    backgroundColor: '#003E1C',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 22,
    gap: 8,
  },
  avgLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#8CBE98',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  avgRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  avgNumber: {
    fontFamily: fonts.manrope.bold,
    fontSize: 52,
    color: '#FFFFFF',
    lineHeight: 60,
  },
  avgUnit: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    color: '#FFFFFF',
  },

  listSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  verTodosLink: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#003E1C',
  },
  historySection: {
    paddingHorizontal: 22,
    paddingTop: 16,
    gap: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  historySectionTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: '#003E1C',
    marginBottom: 4,
  },
  mediaBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  mediaBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#166534',
  },
  imageCardText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 16,
    color: '#FFFFFF',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
    textAlign: 'center',
  },
});