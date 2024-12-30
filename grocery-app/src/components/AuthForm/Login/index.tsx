import { useState } from 'react';

// Component
import Text from '@/components/Text';
import { InputField } from '@/components/InputFiled';

// Interface
import { AuthParamList, IAuthParam } from '@/interfaces';
import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/Button';
import { AppTheme } from '@/themes';
import { NavLink } from '@/components/NavLink';
import { SCREENS } from '@/constants';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { EyeIcon, EyeOffIcon } from '@/components/icons';

interface AuthFormProps {
  error: string | null;
  onSubmit: (param: IAuthParam) => void;
}

export const LoginForm = ({ error, onSubmit }: AuthFormProps) => {
  const { navigate } = useNavigation<NavigationProp<AuthParamList, typeof SCREENS.LOGIN>>();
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
        <InputField placeHolder="Email/Mobile Number" value={email} onChangeText={e => setEmail(e)} />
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
      {error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.button}>
        <Button onPress={() => onSubmit({ email, password })} variant="primary">
          Login
        </Button>
      </View>
      <View style={styles.forgotPassword}>
        <Text size="md">Forgot your password?</Text>
      </View>
      <NavLink text="Don’t have an account?" link="Sign up" onPress={() => navigate(SCREENS.SIGNUP)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  headerText: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 66,
    marginBottom: 45,
  },
  formInput: {
    width: '100%',
    paddingHorizontal: 32,
    gap: 16,
    marginBottom: 38,
  },
  button: {
    width: '100%',
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  forgotPassword: {
    marginBottom: 46,
  },
  error: {
    fontSize: 16,
    color: AppTheme.textError,
    marginLeft: 15,
  },
});
