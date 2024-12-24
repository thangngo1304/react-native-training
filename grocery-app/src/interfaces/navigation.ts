import { SCREENS } from '@/constants';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AuthParamList = {
  [SCREENS.LOGIN]: undefined;
  [SCREENS.SIGNUP]: undefined;
};

export type TabParamList = {
  [SCREENS.HOME_TAB]: undefined;
  [SCREENS.BROWSE_TAB]: undefined;
  [SCREENS.ORDER_TAB]: undefined;
  [SCREENS.PROFILE_TAB]: undefined;
};

export type NestedParamList = {
  [SCREENS.CART]: undefined;
  [SCREENS.PRODUCT_DETAIL]: undefined;
  [SCREENS.PRODUCT_INFO]: undefined;
};

// AppStack
export type AppStackScreenProps<Screen extends keyof AuthParamList> =
  NativeStackScreenProps<AuthParamList, Screen>;
