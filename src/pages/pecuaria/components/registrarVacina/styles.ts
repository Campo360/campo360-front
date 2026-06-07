import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  flex: { flex: 1 },
  scroll: { paddingBottom: 48 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  headerTitle: {
    fontFamily: fonts.manrope.extraBold,
    fontSize: 18,
    color: '#1C1C13',
  },
  headerRight: {
    width: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  titleSection: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 20,
    gap: 6,
  },
  badge: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#003E1C',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  pageTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 38,
    lineHeight: 42,
    color: '#1C1C13',
  },
  pageSubtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    color: '#414941',
    opacity: 0.8,
  },

  contextCard: {
    marginHorizontal: 22,
    marginBottom: 24,
    backgroundColor: '#ECFDF5',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  contextCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contextCardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contextIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#1E5631',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contextInfo: { flex: 1, gap: 2 },
  contextIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contextId: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#1C1C13',
  },
  contextBreed: {
    fontFamily: fonts.workSans.regular,
    fontSize: 13,
    color: '#414941',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
  },
  statusBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    letterSpacing: 0.3,
  },
  contextLast: {
    fontFamily: fonts.workSans.regular,
    fontSize: 13,
    color: '#414941',
  },
  contextLastValue: {
    fontFamily: fonts.workSans.bold,
    color: '#003E1C',
  },

  form: {
    paddingHorizontal: 22,
    gap: 20,
  },
  fieldGroup: { gap: 8 },
  fieldLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#414941',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  optional: {
    fontFamily: fonts.workSans.regular,
    fontSize: 10,
    color: '#9E9E8D',
    textTransform: 'none',
    letterSpacing: 0,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  textarea: {
    height: undefined,
    minHeight: 80,
    paddingTop: 14,
    paddingVertical: undefined,
  },
  inputError: { borderColor: '#D32F2F' },
  inputRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  inputRowText: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
  },
  errorText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#D32F2F',
    marginTop: 2,
  },

  alertCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginHorizontal: 22,
    marginTop: 20,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    padding: 14,
  },
  alertText: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },

  submitButton: {
    marginHorizontal: 22,
    marginTop: 24,
    backgroundColor: '#1E5631',
    borderRadius: 99,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  submitButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});