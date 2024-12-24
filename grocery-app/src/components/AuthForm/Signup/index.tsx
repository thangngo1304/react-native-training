import { useState } from 'react';

// Component
import Text from '@/components/Text';
import { InputField } from '@/components/InputFiled';

// Interface
import { AuthParamList, ISignupParam } from '@/interfaces';
import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/Button';
import { AppTheme } from '@/themes';
import { NavLink } from '@/components/NavLink';
import { SCREENS } from '@/constants';
import { NavigationProp, useNavigation } from '@react-navigation/native';

interface SignupFormProps {
  error: string | null;
  onSubmit: (param: ISignupParam) => void;
}

export const SignupForm = ({ error, onSubmit }: SignupFormProps) => {
  const { navigate } =
    useNavigation<NavigationProp<AuthParamList, typeof SCREENS.SIGNUP>>();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.headerText}>
        <Text variant="title" size="xl">
          Welcome to tradly
        </Text>
        <Text size="sm">Signup to your account</Text>
      </View>
      <View style={styles.formInput}>
        <InputField
          placeHolder="First name"
          value={firstName}
          onChangeText={e => setFirstName(e)}
        />
        <InputField
          placeHolder="Last name"
          value={lastName}
          onChangeText={e => setLastName(e)}
        />
        <InputField
          placeHolder="Email/Mobile Number"
          value={email}
          onChangeText={e => setEmail(e)}
        />
        <InputField
          placeHolder="Password"
          value={password}
          onChangeText={e => setPassword(e)}
        />
        <InputField
          placeHolder="Confirm password"
          value={confirmPassword}
          onChangeText={e => setConfirmPassword(e)}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.button}>
        <Button
          onPress={() =>
            onSubmit({ email, password, firstName, lastName, confirmPassword })
          }
          variant="primary">
          Create
        </Button>
      </View>

      <NavLink
        text="Have an account ?"
        link="Sign in"
        onPress={() => navigate(SCREENS.LOGIN)}
      />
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
  error: {
    fontSize: 16,
    color: AppTheme.textError,
    marginLeft: 15,
  },
});
