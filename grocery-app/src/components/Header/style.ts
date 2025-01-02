import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const style = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundBody,
    paddingHorizontal: 16,
    paddingVertical: 52,
  },
  subHeader: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 23,
  },
  groupNav: {
    display: 'flex',
    flexDirection: 'row',
    gap: 19,
  },
  navLink: {
    width: 24,
    height: 24,
  },
  groupDropdown: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  feature: {
    width: '100%',
  },
});
