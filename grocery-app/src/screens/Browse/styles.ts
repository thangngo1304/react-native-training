import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundTertiary,
  },

  productList: {
    alignItems: 'center',
    gap: 10,
    paddingTop: 30,
    paddingBottom: 256,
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
});
