import Toast from 'react-native-toast-message';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';

// Apis
import { useAuthSignup, useCreateCart } from '@/apis';

// Constants
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';

// Components
import { SignupForm } from '@/components';

// Interface
import { ISignupParam } from '@/interfaces';

// Styles
import { styles } from './styles';

export const SignupScreen = () => {
  const { mutateAsync: createUser, isPending } = useAuthSignup();
  const { mutateAsync: createCart } = useCreateCart();

  const handleSubmit = async (value: ISignupParam) => {
    try {
      const response = await createUser(value);

      await createCart({
        cartItems: [],
        userId: response.user.id!,
        token: response.accessToken,
      });

      Toast.show({
        type: 'success',
        text1: 'Register success',
        text2: SUCCESS_MESSAGES.REGISTER,
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Register failed',
        text2: ERROR_MESSAGES.EMAIL_EXIST,
      });
    }
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
      </View>
    </TouchableWithoutFeedback>
  );
};
