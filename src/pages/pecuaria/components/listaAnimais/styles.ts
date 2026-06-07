import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  scroll: { paddingBottom: 100 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontFamily: fonts.manrope.extraBold, fontSize: 18, color: '#1C1C13' },
  headerRight: { width: 40 },

  titleSection: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 28, gap: 6 },
  badge: {
    fontFamily: fonts.workSans.bold, fontSize: 11, color: '#003E1C',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4,
  },
  pageTitle: { fontFamily: fonts.manrope.bold, fontSize: 38, color: '#1C1C13' },
  pageSubtitle: { fontFamily: fonts.workSans.regular, fontSize: 16, color: '#414941', opacity: 0.8 },

  filtersSection: { paddingHorizontal: 22, gap: 12, marginBottom: 20 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#FFFFFF', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: '#EAE9DA',
  },
  searchInput: {
    flex: 1, fontFamily: fonts.workSans.regular,
    fontSize: 14, color: '#1C1C13', padding: 0,
  },
  chipsRow: { gap: 8, paddingRight: 4 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 99,
    backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EAE9DA',
  },
  chipActive: { backgroundColor: '#1E5631', borderColor: '#1E5631' },
  chipLabel: { fontFamily: fonts.workSans.medium, fontSize: 12, color: '#414941' },
  chipLabelActive: { color: '#FFFFFF' },

  listSection: { paddingHorizontal: 22, gap: 10 },
  errorText: { fontFamily: fonts.workSans.medium, fontSize: 14, color: '#6F7A6B' },
  emptyState: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: {
    fontFamily: fonts.workSans.medium, fontSize: 14,
    color: '#6F7A6B', textAlign: 'center',
  },

  fab: {
    position: 'absolute',
    bottom: 96,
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