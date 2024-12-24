import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';

// interface
import { TabParamList } from '@/interfaces';
import { SCREENS } from '@/constants';
import {
  BrowseScreen,
  HomeScreen,
  OrderHistoryScreen,
  ProfileScreen,
} from '@/screens';

const BottomTab = createMaterialBottomTabNavigator<TabParamList>();

export const BottomTabNavigation = () => (
  <BottomTab.Navigator>
    <BottomTab.Screen name={SCREENS.HOME_TAB} component={HomeScreen} />
    <BottomTab.Screen name={SCREENS.BROWSE_TAB} component={BrowseScreen} />
    <BottomTab.Screen name={SCREENS.ORDER_TAB} component={OrderHistoryScreen} />
    <BottomTab.Screen name={SCREENS.PROFILE_TAB} component={ProfileScreen} />
  </BottomTab.Navigator>
);
