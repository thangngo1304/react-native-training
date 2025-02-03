import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import { BoardingScreen, LoginScreen, SignupScreen } from '@/screens';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AuthParamList } from '@/interfaces';

const AuthStack = createNativeStackNavigator<AuthParamList>();

export const AuthNavigation = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name={SCREENS.BOARDING} component={BoardingScreen} />
      <AuthStack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
      <AuthStack.Screen name={SCREENS.SIGNUP} component={SignupScreen} />
    </AuthStack.Navigator>
  );
};
