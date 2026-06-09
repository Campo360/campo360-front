import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },

  scroll: {
    paddingHorizontal: 22,
    paddingBottom: 48,
  },

  header: {
    paddingTop: 8,
    paddingBottom: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE9DA',
    marginBottom: 8,
    gap: 8,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 32,
    color: '#1C1C13',
  },
  updated: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#9E9E8D',
  },
  intro: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#414941',
    lineHeight: 22,
    marginTop: 4,
  },

  section: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0E8',
    gap: 10,
  },
  sectionTitle: {
    fontFamily: fonts.workSans.bold,
    fontSize: 15,
    color: '#1C1C13',
  },
  sectionText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#414941',
    lineHeight: 23,
  },

  footer: {
    paddingTop: 28,
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 12,
    color: '#9E9E8D',
    textAlign: 'center',
  },
})