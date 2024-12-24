import { NavigationContainer } from '@react-navigation/native';

import { AuthNavigation } from './AuthNavigation';
// import { BottomTabNavigation } from './BottomTabNavigation';

export const Navigation = () => {
  return (
    <NavigationContainer>
      <AuthNavigation />
      {/* <BottomTabNavigation /> */}
    </NavigationContainer>
  );
};
