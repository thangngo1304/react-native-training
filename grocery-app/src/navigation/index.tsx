import { NavigationContainer } from '@react-navigation/native';
import BootSplash from 'react-native-bootsplash';

// navigation
import { AuthNavigation } from './AuthNavigation';
import { RootNavigation } from './RootNavigation';

// Context
import { authStore } from '@/store';

export const Navigation = () => {
  const hideSplashScreen = () => {
    BootSplash.hide({ fade: true });
  };
  const isToken = authStore(state => state.accessToken);

  return (
    <NavigationContainer onReady={hideSplashScreen}>
      {isToken ? <RootNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
};
