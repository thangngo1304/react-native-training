import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundPrimary,
    marginBottom: 60,
    marginTop: 10,
  },
  infoCart: {
    flexDirection: 'row',
    gap: 15,
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 12,
  },
  image: {
    borderRadius: 10,
    width: 102,
    height: 102,
  },
  price: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  buttonRemove: {
    borderTopWidth: 1,
    borderColor: AppTheme.borderSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  groupInfo: {
    paddingHorizontal: 15,
    flexDirection: 'column',
    gap: 12,
  },
});
