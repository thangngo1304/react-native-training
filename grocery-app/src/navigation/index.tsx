import { NavigationContainer } from '@react-navigation/native';

import { AuthNavigation } from './AuthNavigation';
import { useAuthCtx } from '@/context';
import { BottomTabNavigation } from './BottomTabNavigation';

export const Navigation = () => {
  const { token } = useAuthCtx();
  return (
    <NavigationContainer>
      {token ? <BottomTabNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
};
