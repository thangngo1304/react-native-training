import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundTertiary,
  },
  productList: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 10,
    rowGap: 10,
    paddingTop: 30,
    paddingBottom: 256,
  },
  textWarning: {
    color: AppTheme.textQuinary,
    textAlign: 'center',
  },
});
