import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  flex: { flex: 1 },
  scroll: { paddingBottom: 48 },

  machineCard: {
    marginHorizontal: 22,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#E8F5E9',
    borderRadius: 14,
    padding: 16,
  },
  machineIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1E5631',
    alignItems: 'center',
    justifyContent: 'center',
  },
  machineInfo: { flex: 1, gap: 4 },
  machineName: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#1C1C13',
  },
  machineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  machineTypeBadge: {
    backgroundColor: '#1E5631',
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  machineTypeBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  machineHours: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#414941',
  },

  form: {
    paddingHorizontal: 22,
    gap: 20,
    marginTop: 24,
  },
  fieldGroup: { gap: 8 },
  fieldLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#414941',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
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
  inputRowError: {
    borderColor: '#D32F2F',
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

  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F9EDE8',
    borderRadius: 12,
    padding: 14,
  },
  infoText: {
    flex: 1,
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#7B3F30',
    lineHeight: 18,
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