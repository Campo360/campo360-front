import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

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
    fontFamily: fonts.manrope.extraBold,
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