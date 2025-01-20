import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
  },
  wrapper: {
    marginTop: -50,
    backgroundColor: AppTheme.backgroundBody,
    height: 250,
  },
  subHeader: {
    padding: 26,
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 150,
    borderWidth: 1,
    borderColor: AppTheme.borderPrimary,
  },
  infoUser: {
    flexDirection: 'column',
    gap: 6,
  },
  card: {
    backgroundColor: AppTheme.backgroundPrimary,
    padding: 18,
    marginHorizontal: 20,
    borderRadius: 8,
  },
});
