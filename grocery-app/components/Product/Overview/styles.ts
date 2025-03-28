import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 28,
    paddingLeft: 20,
    marginBottom: 36,
  },
  subHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
    marginBottom: 16,
  },
  productCard: {
    flexDirection: 'row',
    gap: 10,
  },
  title: {
    color: AppTheme.textQuinary,
  },
});
