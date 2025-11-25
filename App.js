// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Authentication } from './src/components/Authentication';
import { Home } from './src/components/Home';
import { AuthProvider } from './src/context/AuthContext/AuthContext';
import { RootTabs } from './src/components/Tab';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Authentication'>

          <Stack.Screen
            name='Authentication'
            component={Authentication}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name='Home'
            component={RootTabs}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}