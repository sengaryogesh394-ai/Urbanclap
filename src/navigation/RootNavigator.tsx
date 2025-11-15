import React, { useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAppDispatch, useAppSelector } from '@/store';
import { loadUserFromStorage } from '@/store/slices/authSlice';

// Navigation
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

// Components
import LoadingScreen from '@/components/LoadingScreen';
import BookingRequestModal from '@/components/BookingRequestModal';

// Types
import { RootStackParamList } from '@/types';

const Stack = createStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const { isRequestVisible } = useAppSelector((state) => state.booking);

  useEffect(() => {
    // Try to load user from storage on app start
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="App" component={AppNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
      
      {/* Global Booking Request Modal */}
      {isRequestVisible && <BookingRequestModal />}
    </>
  );
}
