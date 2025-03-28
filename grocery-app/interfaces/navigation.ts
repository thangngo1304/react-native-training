import { SCREENS } from '@/constants';
import { MaterialBottomTabNavigationProp } from '@react-navigation/material-bottom-tabs';
import {
  CompositeNavigationProp,
  NavigatorScreenParams,
  RouteProp,
} from '@react-navigation/native';

import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

export type AuthParamList = {
  [SCREENS.BOARDING]: undefined;
  [SCREENS.LOGIN]: undefined;
  [SCREENS.SIGNUP]: undefined;
};

export type TabParamList = {
  [SCREENS.HOME_TAB]: undefined;
  [SCREENS.BROWSE_TAB]: undefined;
  [SCREENS.ORDER_TAB]: undefined;
  [SCREENS.PROFILE_TAB]: undefined;
};

export type RootParamList = {
  [SCREENS.BOTTOM_TAB]: NavigatorScreenParams<TabParamList>;
  [SCREENS.CART]: undefined;
  [SCREENS.PRODUCT_DETAIL]: { id: string };
  [SCREENS.PRODUCT_INFO]: undefined;
  [SCREENS.CATEGORY]: { category: string };
};

// AppStack
export type AppStackScreenProps<Screen extends keyof AuthParamList> =
  NativeStackScreenProps<AuthParamList, Screen>;

export type RootScreenNavigationProps<Screen extends keyof RootParamList> = {
  navigation: CompositeNavigationProp<
    NativeStackNavigationProp<RootParamList, Screen>,
    MaterialBottomTabNavigationProp<TabParamList>
  >;
  route: RouteProp<RootParamList, Screen>;
};

export type BottomTabNavigationProps<Screen extends keyof TabParamList> = {
  navigation: CompositeNavigationProp<
    NativeStackNavigationProp<TabParamList, Screen>,
    MaterialBottomTabNavigationProp<RootParamList>
  >;
  route: RouteProp<TabParamList, Screen>;
};
