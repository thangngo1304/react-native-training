import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';

// Components
import { HomeIcon, OrderIcon, ProfileIcon, SearchIcon } from '@/components';

// Screens
import {
  BrowseScreen,
  HomeScreen,
  OrderHistoryScreen,
  ProfileScreen,
} from '@/screens';

// Constants
import { SCREENS } from '@/constants';

// interface
import { TabParamList } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';

const BottomTab = createMaterialBottomTabNavigator<TabParamList>();

export const BottomTabNavigation = () => (
  <BottomTab.Navigator
    initialRouteName="Home"
    activeColor={AppTheme.textQuaternary}
    inactiveColor={AppTheme.textBottomTab}
    barStyle={{ backgroundColor: AppTheme.backgroundPrimary }}
    activeIndicatorStyle={{ backgroundColor: 'transparent' }}>
    <BottomTab.Screen
      name={SCREENS.HOME_TAB}
      component={HomeScreen}
      options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color }) => <HomeIcon color={color} />,
      }}
    />
    <BottomTab.Screen
      name={SCREENS.BROWSE_TAB}
      component={BrowseScreen}
      options={{
        tabBarLabel: 'Browse',
        tabBarIcon: ({ color }) => <SearchIcon color={color} />,
      }}
    />
    <BottomTab.Screen
      name={SCREENS.ORDER_TAB}
      component={OrderHistoryScreen}
      options={{
        tabBarLabel: 'Order History',
        tabBarIcon: ({ color }) => <OrderIcon color={color} />,
        tabBarColor: 'transparent',
      }}
    />
    <BottomTab.Screen
      name={SCREENS.PROFILE_TAB}
      component={ProfileScreen}
      options={{
        tabBarLabel: 'Profile',
        tabBarIcon: ({ color }) => <ProfileIcon color={color} />,
      }}
    />
  </BottomTab.Navigator>
);
