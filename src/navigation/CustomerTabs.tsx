import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/customer/HomeScreen';
import { PlaceholderScreen } from '../screens/customer/PlaceholderScreen';
import { HomeIcon, OrdersIcon, ProfileIcon, WalletIcon } from '../components/icons/TabIcons';
import { colors, type } from '../theme';

export type CustomerTabParamList = {
  Home: undefined;
  Orders: undefined;
  Wallet: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<CustomerTabParamList>();

export function CustomerTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.flameAmber,
        tabBarInactiveTintColor: '#A39A88',
        tabBarLabelStyle: { fontSize: type.tabLabel, fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: 'rgba(255,255,255,0.92)',
          borderTopColor: 'rgba(0,0,0,0.06)',
          height: 84,
          paddingTop: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ color }) => <HomeIcon color={color} /> }}
      />
      <Tab.Screen
        name="Orders"
        options={{ tabBarIcon: ({ color }) => <OrdersIcon color={color} /> }}
      >
        {() => <PlaceholderScreen title="Orders" />}
      </Tab.Screen>
      <Tab.Screen
        name="Wallet"
        options={{ tabBarIcon: ({ color }) => <WalletIcon color={color} /> }}
      >
        {() => <PlaceholderScreen title="Wallet" />}
      </Tab.Screen>
      <Tab.Screen
        name="Profile"
        options={{ tabBarIcon: ({ color }) => <ProfileIcon color={color} /> }}
      >
        {() => <PlaceholderScreen title="Profile" />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
