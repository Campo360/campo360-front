import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FCFAEB',
  },
  scroll: { paddingBottom: 48 },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
  },
  errorText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
  },

  imageHero: {
    marginHorizontal: 16,
    height: 280,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  imageHeroImg: {
    width: '100%',
    height: '100%',
  },
  imageHeroCameraBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroSection: {
    paddingHorizontal: 22,
    paddingBottom: 20,
    gap: 4,
  },
  heroLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#6F7A6B',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  heroName: {
    fontFamily: fonts.manrope.bold,
    fontSize: 30,
    color: '#1C1C13',
  },
  heroSub: {
    fontFamily: fonts.workSans.medium,
    fontSize: 16,
    color: '#414941',
    fontStyle: 'italic',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
  },
  statusBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    letterSpacing: 0.5,
  },

  infoGrid: {
    flexDirection: 'row',
    paddingHorizontal: 22,
    gap: 10,
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    gap: 4,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  infoCardLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 9,
    color: '#9E9E8D',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  infoCardValue: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: '#003E1C',
    textAlign: 'center',
  },

  section: {
    paddingHorizontal: 22,
    marginBottom: 24,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: '#1C1C13',
  },
  sectionIcon: {
    opacity: 0.5,
  },

  maintenanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  maintenanceIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  maintenanceInfo: {
    flex: 1,
    gap: 2,
  },
  maintenanceName: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#1C1C13',
  },
  maintenanceSub: {
    fontFamily: fonts.workSans.regular,
    fontSize: 11,
    color: '#9E9E8D',
  },
  maintenanceDate: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#6F7A6B',
  },

  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 13,
    color: '#9E9E8D',
    textAlign: 'center',
  },

  consumoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    gap: 20,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  consumoRow: {
    gap: 6,
  },
  consumoTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  consumoLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#1C1C13',
  },
  consumoValue: {
    fontFamily: fonts.manrope.bold,
    fontSize: 14,
    color: '#003E1C',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#EAE9DA',
    borderRadius: 99,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1E5631',
    borderRadius: 99,
  },

  notesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  notesText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#414941',
    lineHeight: 20,
  },

  actionBar: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 32,
    gap: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: '#003E1C',
    borderRadius: 10,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  actionButtonPrimary: {
    backgroundColor: '#1E5631',
    borderColor: '#1E5631',
  },
  actionButtonText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 15,
    color: '#003E1C',
  },
  actionButtonTextPrimary: {
    color: '#FFFFFF',
  },

  editCardButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  fab: {
    position: 'absolute',
    bottom: 32,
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
    shadowRadius: 6,
    elevation: 6,
  },
})