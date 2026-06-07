import { StyleSheet } from "react-native"
import { fonts } from "@/styles/fonts"

export const styles = StyleSheet.create({
  titleSection: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 28, gap: 6 },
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
    color: '#1C1C13',
  },
  pageSubtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    color: '#414941',
    opacity: 0.8,
  },
});