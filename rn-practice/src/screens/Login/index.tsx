import { useCallback } from 'react';
import Config from 'react-native-config';
import { StyleSheet, Text, View } from 'react-native';

// Components
import { Button, InputField } from '@/components';

// Constants
import { FONTS, SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleRegister = useCallback(() => {
    navigation.navigate(SCREENS.REGISTER);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text
        style={{
          fontFamily: FONTS.montserratRegular,
        }}>{`We are running on ${Config.ENVIRONMENT}`}</Text>
      <InputField />
      <Button onPress={handleRegister}>Register</Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#33907C',
  },
  text: {
    fontFamily: 'Montserrat',
  },
});
