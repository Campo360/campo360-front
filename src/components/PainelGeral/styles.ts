import { StyleSheet } from 'react-native';
import { fonts } from '../../styles/fonts';

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FBF9EA',
  },
  scroll: {
    paddingBottom: 32,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCF9EB',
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

  hero: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 24,
    gap: 8,
  },
  heroTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 36,
    lineHeight: 42,
    color: '#1C1C13',
  },
  heroSubtitle: {
    fontFamily: fonts.workSans.regular,
    fontSize: 18,
    lineHeight: 26,
    color: '#414941',
  },

  sectionCards: {
    paddingHorizontal: 22,
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 30,
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    gap: 20,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  cardIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1E5631',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  cardBadgeGreen: {
    backgroundColor: '#91F78E',
  },
  cardBadgeNeutral: {
    backgroundColor: '#E5E3D4',
  },
  cardBadgeText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  cardBadgeTextGreen: {
    color: '#00731E',
  },
  cardBadgeTextNeutral: {
    color: '#414941',
  },
  cardValue: {
    fontFamily: fonts.manrope.bold,
    fontSize: 48,
    lineHeight: 52,
    color: '#003E1C',
    marginBottom: 5,
    marginTop: -1
  },
  cardLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 18,
    color: '#414941',
  },

  sectionActivities: {
    paddingHorizontal: 22,
    paddingTop: 32,
    gap: 16,
  },
  activitiesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  activitiesTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 24,
    color: '#003E1C',
    flex: 1,
  },
  activitiesLink: {
    fontFamily: fonts.workSans.bold,
    fontSize: 14,
    color: '#003E1C',
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#003E1C',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#1C1C16',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  activityInfo: {
    flex: 1,
    gap: 4,
  },
  activityTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: '#1C1C13',
    lineHeight: 22,
  },
  activityLocation: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#414941',
  },
  activityTimeBadge: {
    backgroundColor: '#F0EEDf',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: 'center',
    marginLeft: 12,
  },
  activityTimeText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 11,
    color: '#003E1C',
    textAlign: 'center',
    lineHeight: 16,
  },
  emptyActivities: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyActivitiesText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 14,
    color: '#6F7A6B',
  },

  editorial: {
    marginHorizontal: 22,
    marginTop: 32,
    borderRadius: 16,
    overflow: 'hidden',
    height: 200,
    backgroundColor: '#1E5631',
    justifyContent: 'flex-end',
    padding: 24,
    gap: 12,
  },
  editorialBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  editorialBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  editorialBadgeText: {
    fontFamily: fonts.workSans.semiBold,
    fontSize: 10,
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  editorialTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 24,
    color: '#FFFFFF',
    lineHeight: 30,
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
