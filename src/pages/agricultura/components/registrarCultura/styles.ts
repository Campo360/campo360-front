import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCFAEB',
  },
  keyboardView: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 48,
  },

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
    marginRight: 8,
  },

  titleSection: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 28,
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

  form: {
    paddingHorizontal: 22,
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
  inputError: {
    borderColor: '#D32F2F',
  },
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
    fontSize: 15,
    color: '#1C1C13',
  },
  inputSuffix: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#9E9E8D',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  errorText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#D32F2F',
    marginTop: 2,
  },

  typeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F6F4E5',
    borderRadius: 12,
    padding: 6,
    gap: 2,
  },
  typeOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  typeOptionSelected: {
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
  typeOptionTextSelected: {
    fontFamily: fonts.workSans.bold,
    color: '#FFFFFF',
  },

  submitButton: {
    marginHorizontal: 22,
    marginTop: 32,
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

  quoteCard: {
    marginHorizontal: 22,
    marginTop: 32,
    borderRadius: 16,
    overflow: 'hidden',
    height: 200,
    backgroundColor: '#1C1C13',
  },
  quoteCardImage: {
    borderRadius: 16,
  },
  quoteBg: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  quoteText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 15,
    color: '#FFFFFF',
    fontStyle: 'italic',
    lineHeight: 22,
    opacity: 0.9,
  },
});