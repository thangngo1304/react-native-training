import { useCallback } from 'react';
// import Config from 'react-native-config';
import { StyleSheet, View } from 'react-native';

// Apis
import { useAuthLogin } from '@/apis';

// Components
import { LoginForm } from '@/components';

// Interfaces
import { IAuthParam } from '@/interfaces';

// Style
import { styles } from './styles';
import Toast from 'react-native-toast-message';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';

export const LoginScreen = () => {
  const { mutate, isPending, error } = useAuthLogin();

  const handleSubmit = (param: IAuthParam) => {
    mutate(param, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: 'Login success',
          text2: SUCCESS_MESSAGES.LOGIN,
        });
      },
      onError: () => {
        Toast.show({
          type: 'error',
          text1: 'Login failed',
          text2: ERROR_MESSAGES.AUTH_INCORRECT,
        });
      },
    });
  };

  return (
    <View style={styles.container}>
      <LoginForm onSubmit={handleSubmit} error={error} isLoading={isPending} />
    </View>
  );
};
