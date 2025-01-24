import { StyleSheet, View } from 'react-native';

// Apis
import { useAuthSignup } from '@/apis';

// Components
import { SignupForm } from '@/components';

// Themes
import { styles } from './styles';

// Interface
import { ISignupParam } from '@/interfaces';
import Toast from 'react-native-toast-message';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';
import { userStore } from '@/store';

export const SignupScreen = () => {
  const { mutate, isPending } = useAuthSignup();

  const handleSubmit = (value: ISignupParam) => {
    mutate(value, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: 'Register success',
          text2: SUCCESS_MESSAGES.REGISTER,
        });
      },
      onError: () => {
        Toast.show({
          type: 'error',
          text1: 'Register failed',
          text2: ERROR_MESSAGES.EMAIL_EXIST,
        });
      },
    });
  };

  return (
    <View style={styles.container}>
      <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
    </View>
  );
};
