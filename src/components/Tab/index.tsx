import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PainelGeral } from '../PainelGeral';
import { Home } from '../Home';
import { AuthContext } from '../../context/AuthContext/AuthContext';
import { styles } from './styles';
import type { ProfileType, ScreenConfig, PermissionsMap } from './types';

const Tab = createBottomTabNavigator();

const permissionsMap: PermissionsMap = {
  0: ['Página Inicial', 'Agricultura', 'Clima', 'Maquinários', 'Perfil'],
  1: ['Página Inicial', 'Pecuária', 'Clima', 'Maquinários', 'Perfil'],
  2: ['Página Inicial', 'Agricultura', 'Pecuária', 'Clima', 'Maquinários', 'Perfil'],
};

const allScreens: ScreenConfig[] = [
  { name: 'Página Inicial', component: PainelGeral },
  { name: 'Agricultura', component: Home },
  { name: 'Pecuária', component: Home },
  { name: 'Clima', component: Home },
  { name: 'Maquinários', component: Home },
  { name: 'Perfil', component: Home },
];

interface TabIconProps {
  name: string;
  focused: boolean;
}

function TabIcon({ name, focused }: TabIconProps) {
  const color = focused ? '#FFFFFF' : '#003E1C';
  const size = 20;

  if (name === 'Maquinários') {
    return <FontAwesome6 name="tractor" size={size} color={color} />;
  }

  const icons: Record<string, string> = {
    'Página Inicial': focused ? 'home' : 'home-outline',
    'Agricultura': focused ? 'leaf' : 'leaf-outline',
    'Pecuária': focused ? 'paw' : 'paw-outline',
    'Clima': focused ? 'partly-sunny' : 'partly-sunny-outline',
    'Perfil': focused ? 'person' : 'person-outline',
  };

  return <Ionicons name={(icons[name] ?? 'ellipse-outline') as any} size={size} color={color} />;
}

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.tabBar, { paddingBottom: insets.bottom + 4 }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const shortLabel = route.name === 'Página Inicial' ? 'Início' : route.name;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.tabItem}
            activeOpacity={0.7}
          >
            <View style={[styles.tabContent, isFocused && styles.tabContentActive]}>
              <TabIcon name={route.name} focused={isFocused} />
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                {shortLabel}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export function RootTabs() {
  const { auth, loading } = useContext(AuthContext);

  if (loading || !auth) return null;

  const profileType = auth.user.profileType as ProfileType;
  const allowedNames = permissionsMap[profileType] ?? permissionsMap[0];
  const allowedScreens = allScreens.filter((s) => allowedNames.includes(s.name));

  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      {allowedScreens.map((screen) => (
        <Tab.Screen
          key={screen.name}
          name={screen.name}
          component={screen.component}
        />
      ))}
    </Tab.Navigator>
  );
}
