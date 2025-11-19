import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTabParamList } from '@/types';

// Main Tab Screens
import VendorDashboard from '@/screens/app/VendorDashboard';
import BookingList from '@/screens/app/BookingList';
import EarningsDashboard from '@/screens/app/EarningsDashboard';
import VendorProfile from '@/screens/app/VendorProfile';
import ServicesDashboard from '@/screens/app/ServicesDashboard';

// Stack Screens
import BookingDetail from '@/screens/app/BookingDetail';
import ServiceSelectionScreen from '@/screens/auth/ServiceSelectionScreen';
import OnboardingCompleteScreen from '@/screens/auth/OnboardingCompleteScreen';
import BankDetailsScreen from '@/screens/auth/BankDetailsScreen';
import KYCUploadScreen from '@/screens/auth/KYCUploadScreen';
import ProfileSetupScreen from '@/screens/auth/ProfileSetupScreen';
import ServiceAreaScreen from '@/screens/app/ServiceAreaScreen';
import NotificationsScreen from '@/screens/app/NotificationsScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Bookings':
              iconName = focused ? 'clipboard-list' : 'clipboard-list-outline';
              break;
            case 'Earnings':
              iconName = focused ? 'wallet' : 'wallet-outline';
              break;
            case 'Services':
              iconName = focused ? 'briefcase' : 'briefcase-outline';
              break;
            case 'Profile':
              iconName = focused ? 'account' : 'account-outline';
              break;
            default:
              iconName = 'circle';
          }

          return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
          elevation: 20,
          shadowColor: '#6366f1',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={VendorDashboard} />
      <Tab.Screen name="Bookings" component={BookingList} />
      <Tab.Screen name="Earnings" component={EarningsDashboard} />
      <Tab.Screen name="Services" component={ServicesDashboard} />
      <Tab.Screen name="Profile" component={VendorProfile} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen 
        name="BookingDetail" 
        component={BookingDetail}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen
        name="BankDetails"
        component={BankDetailsScreen}
        options={{ headerShown: true, title: 'Bank details' }}
      />
      <Stack.Screen
        name="KYCUpload"
        component={KYCUploadScreen}
        options={{ headerShown: true, title: 'KYC & documents' }}
      />
      <Stack.Screen
        name="ProfileSetup"
        component={ProfileSetupScreen as any}
        options={{ headerShown: true, title: 'Edit profile' }}
      />
      <Stack.Screen
        name="ServiceSelection"
        component={ServiceSelectionScreen}
        options={{ headerShown: true, title: 'Add Services' }}
      />
      <Stack.Screen
        name="OnboardingComplete"
        component={OnboardingCompleteScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ServiceArea"
        component={ServiceAreaScreen}
        options={{ headerShown: true, title: 'Service area' }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ headerShown: true, title: 'Notifications' }}
      />
    </Stack.Navigator>
  );
}
