import { AppTheme } from '@/themes';
import { Dimensions, StyleSheet } from 'react-native';

const { height } = Dimensions.get('window');
const cardHeight = height / 2.5;

export const styles = StyleSheet.create({
  container: {},
  wrapperImage: {
    height: cardHeight,
    backgroundColor: AppTheme.backgroundBody,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 200,
  },
  image: {
    width: 308,
    height: 334,
    backgroundColor: AppTheme.backgroundPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    top: 160,
  },
  title: {
    paddingHorizontal: 66,
    justifyContent: 'center',
    textAlign: 'center',
  },
});
