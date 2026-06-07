import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

export const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FCF9EB',
    paddingTop: 10,
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: 10,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    gap: 4,
    minWidth: 56,
  },
  tabContentActive: {
    backgroundColor: '#1E5631',
  },
  tabLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 10,
    color: '#003E1C',
    textAlign: 'center',
  },
  tabLabelActive: {
    color: '#FFFFFF',
  },
});