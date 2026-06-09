import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  flex: { flex: 1 },
  scroll: { paddingBottom: 48 },

  form: {
    paddingHorizontal: 22,
    gap: 20,
    marginTop: 8,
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

  submitButton: {
    marginHorizontal: 22,
    marginTop: 28,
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