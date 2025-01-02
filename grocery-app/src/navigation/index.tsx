import { NavigationContainer } from '@react-navigation/native';

// navigation
import { AuthNavigation } from './AuthNavigation';
import { NestedNavigation } from './NestedNavigation';

// Context
import { useAuthCtx } from '@/context';

export const Navigation = () => {
  const { token } = useAuthCtx();
  return (
    <NavigationContainer>
      {token ? <NestedNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
};
