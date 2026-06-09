import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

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
    fontSize: 14,
    color: '#414941',
  },
  typeOptionTextActive: {
    fontFamily: fonts.workSans.bold,
    color: '#FFFFFF',
  },

  pickerButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  pickerButtonText: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
  },
  pickerPlaceholder: {
    color: '#ABABAB',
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

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D5D9D4',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#1C1C13',
    paddingHorizontal: 22,
    marginBottom: 12,
  },
  modalOption: {
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0E8',
  },
  modalOptionText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 15,
    color: '#1C1C13',
  },
  modalOptionTextActive: {
    fontFamily: fonts.workSans.bold,
    color: '#1E5631',
  },
})