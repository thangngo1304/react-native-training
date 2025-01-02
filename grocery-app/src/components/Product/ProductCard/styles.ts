import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    display: 'flex',
    width: 160,
    height: 200,
    backgroundColor: AppTheme.backgroundPrimary,
    borderRadius: 10,
    paddingBottom: 15,
  },

  productImage: {
    width: 160,
    height: 128,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginBottom: 12,
  },

  productWrapper: {
    display: 'flex',
    width: '100%',
    flexDirection: 'column',
    paddingHorizontal: 12,
  },
  productInfo: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  productTitle: {
    marginBottom: 20,
    maxWidth: 120,
  },
});
