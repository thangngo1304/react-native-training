import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import { CartScreen, CategoryScreen, ProductDetailScreen } from '@/screens';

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
    <NestedStack.Screen name={SCREENS.CART} component={CartScreen} />
    <NestedStack.Screen name={SCREENS.CATEGORY} component={CategoryScreen} />
  </NestedStack.Navigator>
);
