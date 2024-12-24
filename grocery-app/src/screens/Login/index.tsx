import { useCallback } from 'react';
import Config from 'react-native-config';
import { StyleSheet, View } from 'react-native';

// Components
import { Button, InputField, ProductCard, Text } from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';
import { AppTheme, FONTS } from '@/themes';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleRegister = useCallback(() => {
    navigation.navigate(SCREENS.REGISTER);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text
        variant="heading"
        size="lg"
        style={{
          fontFamily: FONTS.regular,
        }}>{`We are running on ${Config.ENVIRONMENT}`}</Text>
      <ProductCard
        image="https://cdn.britannica.com/22/75922-050-D3982BD0/flowers-fruits-garden-strawberry-plant-species.jpg"
        title="Straw berry"
      />
      <InputField placeHolder="Text placeHolder" />
      <Button onPress={handleRegister} variant="primary">
        Register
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
