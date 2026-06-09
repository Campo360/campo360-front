import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCFAEB',
  },
  flex: { flex: 1 },
  scroll: { paddingBottom: 48 },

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
    paddingVertical: 14,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  inputError: {
    borderColor: '#D32F2F',
  },
  inputRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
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
    padding: 0,
  },
  inputSuffix: {
    fontFamily: fonts.workSans.bold,
    fontSize: 13,
    color: '#9E9E8D',
    marginLeft: 8,
  },
  textarea: {
    minHeight: 88,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
  errorText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#D32F2F',
  },

  typeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F6F4E5',
    borderRadius: 12,
    padding: 6,
    gap: 4,
  },
  typeOption: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeOptionActive: {
    backgroundColor: '#1E5631',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  typeOptionText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#414941',
  },
  typeOptionTextActive: {
    fontFamily: fonts.workSans.bold,
    color: '#FFFFFF',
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