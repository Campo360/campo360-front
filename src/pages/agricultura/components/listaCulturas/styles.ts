import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  scroll: { paddingBottom: 48 },

  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingVertical: 8 },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },

  titleSection: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 28, gap: 6 },
  badge: { fontFamily: fonts.workSans.bold, fontSize: 11, color: '#003E1C', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  pageTitle: { fontFamily: fonts.manrope.bold, fontSize: 38, color: '#1C1C13' },
  pageSubtitle: { fontFamily: fonts.workSans.regular, fontSize: 16, color: '#414941', opacity: 0.8 },

  filtersSection: { paddingHorizontal: 22, gap: 12, marginBottom: 20 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#FFFFFF', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: '#EAE9DA',
  },
  searchInput: { flex: 1, fontFamily: fonts.workSans.regular, fontSize: 14, color: '#1C1C13', padding: 0 },
  filterGroupLabel: { fontFamily: fonts.workSans.bold, fontSize: 10, color: '#9E9E8D', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 },
  chipsRow: { gap: 8 },
  chipsRowFull: { flexDirection: 'row', gap: 6 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99,
    backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EAE9DA',
  },
  chipActive: { backgroundColor: '#1E5631', borderColor: '#1E5631' },
  chipLabel: { fontFamily: fonts.workSans.medium, fontSize: 12, color: '#414941' },
  chipLabelActive: { color: '#FFFFFF' },

  listSection: { paddingHorizontal: 22, gap: 12 },
  errorText: { fontFamily: fonts.workSans.medium, fontSize: 14, color: '#6F7A6B' },
  emptyState: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: { fontFamily: fonts.workSans.medium, fontSize: 14, color: '#6F7A6B', textAlign: 'center' },

  cultureCard: {
    backgroundColor: '#FFFFFF', borderRadius: 12, borderLeftWidth: 4,
    padding: 16, gap: 12,
    shadowColor: '#1C1C16', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  cultureCardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  cultureIconBg: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#F6F4E5', alignItems: 'center', justifyContent: 'center' },
  cultureInfo: { flex: 1, gap: 4 },
  cultureName: { fontFamily: fonts.manrope.bold, fontSize: 15, color: '#1C1C13' },
  cultureBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99, borderWidth: 1 },
  cultureBadgeText: { fontFamily: fonts.workSans.bold, fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.3 },
  cultureBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  harvestDate: { fontFamily: fonts.workSans.medium, fontSize: 12, color: '#414941' },
  culturePercent: { fontFamily: fonts.workSans.bold, fontSize: 12 },
  progressBarBg: { height: 8, backgroundColor: '#EAE9DA', borderRadius: 9999, overflow: 'hidden' },
  progressBarFill: { height: 8, borderRadius: 9999 },

  editButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  harvestButton: {
    borderWidth: 1.5, borderColor: '#1C1C13', borderRadius: 99,
    paddingVertical: 12, alignItems: 'center', justifyContent: 'center',
  },
  harvestButtonText: { fontFamily: fonts.workSans.bold, fontSize: 14, color: '#1C1C13' },
  harvestConfirm: { gap: 12 },
  harvestConfirmText: { fontFamily: fonts.workSans.medium, fontSize: 13, color: '#414941', textAlign: 'center' },
  harvestConfirmButton: {
    backgroundColor: '#1E5631', borderRadius: 99,
    paddingVertical: 12, alignItems: 'center', justifyContent: 'center',
  },
  harvestConfirmButtonText: { fontFamily: fonts.workSans.bold, fontSize: 14, color: '#FFFFFF' },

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