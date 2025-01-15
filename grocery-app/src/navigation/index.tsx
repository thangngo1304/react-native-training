import { NavigationContainer } from '@react-navigation/native';

// navigation
import { AuthNavigation } from './AuthNavigation';
import { NestedNavigation } from './NestedNavigation';

// Context
import { authStore } from '@/store';

export const Navigation = () => {
  const isToken = authStore(state => state.accessToken);

  return (
    <NavigationContainer>
      {isToken ? <NestedNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
};
