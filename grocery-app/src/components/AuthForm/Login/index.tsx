import { NavigationProp, useNavigation } from '@react-navigation/native';
import { View } from 'react-native';
import { useState } from 'react';

// Component
import Text from '@/components/Text';
import { InputField } from '@/components/InputField';
import { Button } from '@/components/Button';
import { NavLink } from '@/components/NavLink';
import { EyeIcon, EyeOffIcon } from '@/components/icons';

// Interface
import { AuthParamList, IAuthParam } from '@/interfaces';

// Constants
import { SCREENS } from '@/constants';

// Style
import { styles } from './styles';

interface AuthFormProps {
  error: string | null;
  isLoading?: boolean;
  onSubmit: (param: IAuthParam) => void;
}

export const LoginForm = ({ error, isLoading, onSubmit }: AuthFormProps) => {
  const { navigate } =
    useNavigation<NavigationProp<AuthParamList, typeof SCREENS.LOGIN>>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isShowPassword, onShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.headerText}>
        <Text variant="title" size="xl">
          Welcome to tradly
        </Text>
        <Text size="sm">Login to your account</Text>
      </View>
      <View style={styles.formInput}>
        <InputField
          placeHolder="Email/Mobile Number"
          value={email.toLowerCase()}
          onChangeText={e => setEmail(e)}
        />
        <InputField
          placeHolder="Password"
          value={password}
          onChangeText={e => setPassword(e)}
          autoCorrect={false}
          rightIcon={isShowPassword ? <EyeOffIcon /> : <EyeIcon />}
          secureTextEntry={isShowPassword ? false : true}
          onPress={() => onShowPassword(prev => !prev)}
        />
      </View>
      {error && (
        <Text size="sm" style={styles.error}>
          {error}
        </Text>
      )}
      <View style={styles.button}>
        <Button
          variant="primary"
          isLoading={isLoading}
          onPress={() => onSubmit({ email, password })}>
          Login
        </Button>
      </View>
      <View style={styles.forgotPassword}>
        <Text size="md">Forgot your password?</Text>
      </View>
      <NavLink
        text="Don’t have an account?"
        link="Sign up"
        onPress={() => navigate(SCREENS.SIGNUP)}
      />
    </View>
  );
};
