import { StyleSheet, Dimensions } from 'react-native'
import { fonts } from '../../styles/fonts'

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.6,
    paddingBottom: 32,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D5D9D4',
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0EA',
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 17,
    color: '#1C1C13',
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingVertical: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F0',
  },
  itemSelected: {
    backgroundColor: '#EEF5EC',
  },
  itemText: {
    fontFamily: fonts.workSans.medium,
    fontSize: 15,
    color: '#1C1C13',
  },
  itemTextSelected: {
    fontFamily: fonts.workSans.bold,
    color: '#003E1C',
  },
  emptyText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 14,
    color: '#9E9E8D',
    textAlign: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
});