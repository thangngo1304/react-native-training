import { NavigationContainer } from '@react-navigation/native';

// navigation
import { AuthNavigation } from './AuthNavigation';
import { RootNavigation } from './RootNavigation';

// Context
import { authStore } from '@/store';

export const Navigation = () => {
  const isToken = authStore(state => state.accessToken);

  return (
    <NavigationContainer>
      {isToken ? <RootNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
};
