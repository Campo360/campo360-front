import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCFAEB',
  },
  scroll: { paddingBottom: 48 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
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
    color: '#1C1C13',
  },
  pageSubtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 16,
    color: '#414941',
    opacity: 0.8,
  },

  filtersSection: {
    paddingHorizontal: 22,
    gap: 12,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#1C1C13',
    padding: 0,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  chip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 99,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE9DA',
  },
  chipActive: {
    backgroundColor: '#1E5631',
    borderColor: '#1E5631',
  },
  chipLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#414941',
  },
  chipLabelActive: {
    color: '#FFFFFF',
  },

  listSection: {
    paddingHorizontal: 22,
    gap: 10,
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
    textAlign: 'center',
  },

  vaccineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#1E5631',
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  vaccineIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vaccineInfo: {
    flex: 1,
    gap: 2,
  },
  vaccineName: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#1C1C13',
  },
  vaccineNext: {
    fontFamily: fonts.workSans.regular,
    fontSize: 11,
    color: '#9E9E8D',
  },
  vaccineDate: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#6F7A6B',
  },
  editCardButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});