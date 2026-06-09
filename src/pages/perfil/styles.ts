import { StyleSheet } from 'react-native'
import { fonts } from '@/styles/fonts'

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FCFAEB' },
  scroll: { paddingHorizontal: 22, paddingBottom: 48 },

  pageTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 40,
    color: '#1C1C13',
    marginTop: 16,
    marginBottom: 24,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 32,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1E5631',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fonts.manrope.bold,
    fontSize: 22,
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
    gap: 6,
  },
  profileNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  profileName: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: '#1C1C13',
  },
  roleBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  roleBadgeText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#1E5631',
    letterSpacing: 0.5,
  },
  editProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editProfileText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#1E5631',
  },
  sectionLabel: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    color: '#9E9E8D',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },

  prefCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 28,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  prefIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prefLabel: {
    flex: 1,
    fontFamily: fonts.workSans.medium,
    fontSize: 15,
    color: '#1C1C13',
  },
  prefDivider: {
    height: 1,
    backgroundColor: '#F0F0E8',
    marginLeft: 48,
  },

  sobreCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 32,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  sobreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  sobreLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 15,
    color: '#1C1C13',
  },
  sobreValue: {
    fontFamily: fonts.workSans.regular,
    fontSize: 15,
    color: '#9E9E8D',
  },
  sobreDivider: {
    height: 1,
    backgroundColor: '#F0F0E8',
  },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: '#D32F2F',
    borderRadius: 14,
    paddingVertical: 18,
  },
  logoutText: {
    fontFamily: fonts.workSans.bold,
    fontSize: 16,
    color: '#D32F2F',
  },
})