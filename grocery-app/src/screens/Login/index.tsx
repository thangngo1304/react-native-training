import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import Toast from 'react-native-toast-message';
import notifee from '@notifee/react-native';

// Apis
import { useAuthLogin } from '@/apis';

// Components
import { LoginForm } from '@/components';

// Constants
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';

// Interfaces
import { IAuthParam } from '@/interfaces';

// Style
import { styles } from './styles';

export const LoginScreen = () => {
  const { mutate, isPending, error } = useAuthLogin();

  const handleSubmit = (param: IAuthParam) => {
    mutate(param, {
      onSuccess: async () => {
        await notifee.requestPermission();
        Toast.show({
          type: 'success',
          text1: 'Login success',
          text2: SUCCESS_MESSAGES.LOGIN,
        });
      },
      onError: err => {
        Toast.show({
          type: 'error',
          text1: 'Login failed',
          text2: err,
        });
      },
    });
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <LoginForm
          onSubmit={handleSubmit}
          error={error}
          isLoading={isPending}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};
