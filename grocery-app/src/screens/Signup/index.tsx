import Toast from 'react-native-toast-message';
import { View } from 'react-native';

// Apis
import { useAuthSignup } from '@/apis';

// Constants
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';

// Components
import { SignupForm } from '@/components';

// Interface
import { ISignupParam } from '@/interfaces';

// Styles
import { styles } from './styles';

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
