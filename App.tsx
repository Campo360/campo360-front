import React from 'react';
import { View } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, Manrope_700Bold, Manrope_800ExtraBold } from '@expo-google-fonts/manrope';
import {
  WorkSans_400Regular,
  WorkSans_500Medium,
  WorkSans_600SemiBold,
  WorkSans_700Bold,
} from '@expo-google-fonts/work-sans';
import Toast from 'react-native-toast-message';

import { Authentication } from './src/components/Authentication';
import { FarmLocation } from './src/components/FarmLocation';
import { Register } from './src/components/Register';
import { ForgotPassword } from './src/components/ForgotPassword';
import { EmailSent } from './src/components/EmailSent';
import { ResetPassword } from './src/components/ResetPassword';
import { AuthProvider } from './src/context/AuthContext/AuthContext';
import { RootTabs } from './src/components/Tab';
import { RegistrarCultura } from './src/components/RegistrarCultura';
import type { RootStackParamList } from './src/components/Tab/types';

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [process.env.EXPO_PUBLIC_APP_URL, 'campo360://'],
  config: {
    screens: {
      ResetPassword: {
        path: 'reset-password',
        parse: { token: (token: string) => token },
      },
    },
  },
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  const [fontsLoaded] = useFonts({
    Manrope_700Bold,
    Manrope_800ExtraBold,
    WorkSans_400Regular,
    WorkSans_500Medium,
    WorkSans_600SemiBold,
    WorkSans_700Bold,
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#FCF9EF' }} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NavigationContainer linking={linking}>
          <Stack.Navigator
            initialRouteName="Authentication"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="Authentication" component={Authentication} />
            <Stack.Screen name="Register" component={Register} />
            <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
            <Stack.Screen name="FarmLocation" component={FarmLocation} />
            <Stack.Screen name="EmailSent" component={EmailSent} />
            <Stack.Screen name="ResetPassword" component={ResetPassword} />
            <Stack.Screen name="Home" component={RootTabs} />
            <Stack.Screen name="RegistrarCultura" component={RegistrarCultura} />
          </Stack.Navigator>
        </NavigationContainer>
      </AuthProvider>
      <Toast />
    </QueryClientProvider>
  );
}
