import { useCallback } from 'react';
// import Config from 'react-native-config';
import { StyleSheet, View } from 'react-native';

// Components
import { LoginForm } from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';
import { AppTheme } from '@/themes';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleSignup = useCallback(() => {
    navigation.navigate(SCREENS.SIGNUP);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <LoginForm onSubmit={handleSignup} error={''} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.backgroundBody,
  },
});
