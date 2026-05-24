import { StyleSheet } from 'react-native';
import { fonts } from '../../styles/fonts';

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCFAEB',
  },
  scroll: {
    paddingBottom: 40,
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
    fontFamily: fonts.workSans.bold,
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

  heroCard: {
    marginHorizontal: 22,
    height: 192,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    justifyContent: 'flex-end',
    padding: 24,
    gap: 4,
  },
  heroBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroBgImage: {
    borderRadius: 12,
  },
  heroPercent: {
    fontFamily: fonts.workSans.bold,
    fontSize: 30,
    color: '#003E1C',
    lineHeight: 36,
  },
  heroLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#1C1C13',
    lineHeight: 20,
  },

  listSection: {
    paddingHorizontal: 22,
    paddingTop: 28,
    gap: 16,
  },
  sectionTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 20,
    color: '#003E1C',
    marginBottom: 8,
  },

  cultureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: 24,
    gap: 16,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cultureCardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  cultureIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F6F4E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cultureInfo: {
    flex: 1,
    gap: 6,
  },
  cultureName: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: '#1C1C13',
    lineHeight: 22,
  },
  cultureBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    borderWidth: 1,
  },
  cultureBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },

  progressBarBg: {
    height: 8,
    backgroundColor: '#EAE9DA',
    borderRadius: 9999,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 8,
    borderRadius: 9999,
  },

  cultureBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  harvestDate: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#414941',
  },
  culturePercent: {
    fontFamily: fonts.workSans.bold,
    fontSize: 12,
  },

  harvestButton: {
    borderWidth: 1.5,
    borderColor: '#1C1C13',
    borderRadius: 99,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  harvestButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#1C1C13',
  },
  harvestConfirm: {
    gap: 12,
  },
  harvestConfirmText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 13,
    color: '#414941',
    textAlign: 'center',
  },
  harvestConfirmButton: {
    backgroundColor: '#1E5631',
    borderRadius: 99,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  harvestConfirmButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#FFFFFF',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 8,
  },
  emptyStateText: {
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

  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
  },
});
