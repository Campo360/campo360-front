import { StyleSheet } from 'react-native'
import { fonts } from '../../../../styles/fonts'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 100,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
  },

  sectionLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#6F7A6B',
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingHorizontal: 22,
    paddingTop: 20,
    marginBottom: 4,
  },

  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: 22,
    paddingTop: 20,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 6,
  },
  summaryLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#9E9E8D',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  summaryValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  summaryValue: {
    fontFamily: fonts.manrope.extraBold,
    fontSize: 36,
    color: '#1C1C13',
    lineHeight: 40,
  },
  summaryValueGreen: {
    color: '#1E5631',
  },
  summaryUnit: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#9E9E8D',
    marginBottom: 4,
  },
  summaryUnitGreen: {
    color: '#1E5631',
  },

  listSection: {
    paddingHorizontal: 22,
    paddingTop: 24,
    gap: 12,
  },
  listSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  verTodosLink: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#003E1C',
  },
  sectionTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: '#003E1C',
    marginBottom: 4,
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