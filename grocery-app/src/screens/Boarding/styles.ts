import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundPrimary,
    height: '100%',
  },

  productList: {
    gap: 10,
    paddingTop: 30,
    paddingBottom: 56,
    paddingHorizontal: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 10,
  },
  textWarning: {
    color: AppTheme.textQuinary,
    textAlign: 'center',
  },
  dotStyle: {
    backgroundColor: AppTheme.backgroundBody,
    opacity: 0.6,
  },
  activeDot: {
    backgroundColor: AppTheme.backgroundBody,
  },
});
