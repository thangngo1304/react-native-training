import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import { ProductDetailScreen } from '@/screens';

// Interface
import { NestedParamList } from '@/interfaces';

// constants
import { SCREENS } from '@/constants';
import { BottomTabNavigation } from './BottomTabNavigation';

const NestedStack = createNativeStackNavigator<NestedParamList>();

export const NestedNavigation = () => (
  <NestedStack.Navigator screenOptions={{ headerShown: false }}>
    <NestedStack.Screen
      name={SCREENS.BOTTOM_TAB}
      component={BottomTabNavigation}
    />
    <NestedStack.Screen
      name={SCREENS.PRODUCT_DETAIL}
      component={ProductDetailScreen}
    />
  </NestedStack.Navigator>
);
