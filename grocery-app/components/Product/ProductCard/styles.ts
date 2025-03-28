import { AppTheme } from '@/themes';
import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = width / 2.2;

export const styles = StyleSheet.create({
  wrapper: {
    display: 'flex',
    width: cardWidth,
    height: 220,
    backgroundColor: AppTheme.backgroundPrimary,
    borderRadius: 10,
    paddingBottom: 15,
  },

  productImage: {
    width: '100%',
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
    alignItems: 'center',
  },

  productTitle: {
    marginBottom: 20,
    maxWidth: 120,
  },
});
