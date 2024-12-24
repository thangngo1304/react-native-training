import { useCallback } from 'react';
// import Config from 'react-native-config';
import { StyleSheet, View } from 'react-native';

// Components
import { Button, InputField, Text } from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';
import { AppTheme, FONTS } from '@/themes';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleSignup = useCallback(() => {
    navigation.navigate(SCREENS.SIGNUP);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text
        variant="heading"
        size="lg"
        style={{
          fontFamily: FONTS.regular,
        }}>
        Welcome to tradly
      </Text>
      <InputField placeHolder="Text placeHolder" />
      <Button onPress={handleSignup} variant="primary">
        Signup
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppTheme.backgroundBody,
  },
});
