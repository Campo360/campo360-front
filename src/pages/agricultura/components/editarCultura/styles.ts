import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  flex: { flex: 1 },
  scroll: { paddingBottom: 48 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 22, paddingVertical: 8,
  },
  headerTitle: { fontFamily: fonts.manrope.extraBold, fontSize: 18, color: '#1C1C13' },
  headerRight: { width: 40 },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },

  titleSection: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 28, gap: 6 },
  badge: {
    fontFamily: fonts.workSans.bold, fontSize: 11, color: '#003E1C',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4,
  },
  pageTitle: { fontFamily: fonts.manrope.bold, fontSize: 38, color: '#1C1C13' },
  pageSubtitle: { fontFamily: fonts.workSans.regular, fontSize: 16, color: '#414941', opacity: 0.8 },

  form: { paddingHorizontal: 22, gap: 20 },
  fieldGroup: { gap: 8 },
  fieldLabel: {
    fontFamily: fonts.workSans.bold, fontSize: 11, color: '#414941',
    textTransform: 'uppercase', letterSpacing: 0.8,
  },

  inputRow: {
    backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, height: 48,
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#EAE9DA',
  },
  inputRowText: { flex: 1, fontFamily: fonts.workSans.regular, fontSize: 14, color: '#1C1C13' },
  inputError: { borderColor: '#D32F2F' },
  errorText: { fontFamily: fonts.workSans.regular, fontSize: 12, color: '#D32F2F', marginTop: 2 },

  typeSelector: {
    flexDirection: 'row', backgroundColor: '#F6F4E5', borderRadius: 12, padding: 6, gap: 2,
  },
  typeOption: {
    flex: 1, paddingVertical: 14, borderRadius: 8, alignItems: 'center', justifyContent: 'center',
  },
  typeOptionSelected: {
    backgroundColor: '#1E5631',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1, shadowRadius: 2, elevation: 2,
  },
  typeOptionText: { fontFamily: fonts.workSans.medium, fontSize: 11, color: '#414941' },
  typeOptionTextSelected: { fontFamily: fonts.workSans.bold, color: '#FFFFFF' },

  submitButton: {
    marginHorizontal: 22, marginTop: 32, backgroundColor: '#1E5631', borderRadius: 99,
    paddingVertical: 18, alignItems: 'center', justifyContent: 'center',
  },
  submitButtonText: { fontFamily: fonts.workSans.bold, fontSize: 16, color: '#FFFFFF' },

  deleteButton: {
    marginHorizontal: 22, marginTop: 12, borderWidth: 1.5, borderColor: '#EF9A9A',
    borderRadius: 99, paddingVertical: 16, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  deleteButtonText: { fontFamily: fonts.workSans.bold, fontSize: 15, color: '#B91C1C' },

  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center', justifyContent: 'center', padding: 24,
  },
  modalCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, width: '100%', gap: 12 },
  modalCampo360: {
    fontFamily: fonts.manrope.extraBold, fontSize: 20, color: '#003E1C', textAlign: 'center',
  },
  modalTitle: { fontFamily: fonts.manrope.bold, fontSize: 18, color: '#1C1C13' },
  modalDesc: { fontFamily: fonts.workSans.regular, fontSize: 14, color: '#414941', lineHeight: 20 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  modalCancel: {
    flex: 1, borderWidth: 1.5, borderColor: '#D5D9D4', borderRadius: 10,
    paddingVertical: 12, alignItems: 'center',
  },
  modalCancelText: { fontFamily: fonts.workSans.bold, fontSize: 14, color: '#414941' },
  modalConfirm: {
    flex: 1, backgroundColor: '#B91C1C', borderRadius: 10,
    paddingVertical: 12, alignItems: 'center',
  },
  modalConfirmText: { fontFamily: fonts.workSans.bold, fontSize: 14, color: '#FFFFFF' },

  campo360Center: {
    fontFamily: fonts.manrope.extraBold, fontSize: 24, color: '#003E1C',
    textAlign: 'center', paddingVertical: 8,
  },
  successCard: {
    backgroundColor: '#FFFFFF', borderRadius: 20, padding: 28,
    alignItems: 'center', gap: 12,
    shadowColor: '#1C1C16', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 4,
    marginHorizontal: 24,
  },
  successTitle: { fontFamily: fonts.manrope.bold, fontSize: 18, color: '#1C1C13', textAlign: 'center' },
  successDesc: { fontFamily: fonts.workSans.regular, fontSize: 14, color: '#6F7A6B', textAlign: 'center', lineHeight: 20 },
  backActionButton: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8,
    backgroundColor: '#1E5631', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12,
  },
  backActionText: { fontFamily: fonts.workSans.bold, fontSize: 14, color: '#FFFFFF' },
});