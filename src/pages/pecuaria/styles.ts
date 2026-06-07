import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCFAEB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCFAEB',
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontFamily: fonts.manrope.extraBold,
    fontSize: 24,
    color: '#003E1C',
  },
  logoutButton: {
    padding: 4,
  },
  titleSection: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 20,
    gap: 6,
  },
  tabSectionLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#6F7A6B',
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingHorizontal: 22,
    marginTop: 2,
    marginBottom: 8,
  },
  pageTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 36,
    lineHeight: 40,
    color: '#1C1C13',
  },
  pageSubtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    color: '#414941',
    opacity: 0.8,
  },
  tabBar: {
    flexDirection: 'row',
    marginHorizontal: 22,
    marginBottom: 8,
    backgroundColor: '#FCFAEB',
    borderRadius: 12,
    padding: 6,
    gap: 2,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabItemActive: {
    backgroundColor: '#1E5631',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#414941',
  },
  tabLabelActive: {
    fontFamily: fonts.workSans.bold,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1E5631',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
});