import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import {
  CartScreen,
  CategoryScreen,
  Notification,
  ProductDetailScreen,
} from '@/screens';

// Interface
import { RootParamList } from '@/interfaces';

// constants
import { SCREENS } from '@/constants';
import { BottomTabNavigation } from './BottomTabNavigation';

const RootStack = createNativeStackNavigator<RootParamList>();

export const RootNavigation = () => (
  <RootStack.Navigator screenOptions={{ headerShown: false }}>
    <RootStack.Screen
      name={SCREENS.BOTTOM_TAB}
      component={BottomTabNavigation}
    />
    <RootStack.Screen
      name={SCREENS.PRODUCT_DETAIL}
      component={ProductDetailScreen}
    />
    <RootStack.Screen name={SCREENS.CART} component={CartScreen} />
    <RootStack.Screen name={SCREENS.CATEGORY} component={CategoryScreen} />
    <RootStack.Screen name={SCREENS.NOTIFICATION} component={Notification} />
  </RootStack.Navigator>
);
