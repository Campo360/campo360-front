import type { ProfileType, ScreenConfig, PermissionsMap, TabIconProps } from './types/tabBarTypes'
import { View, Text, TouchableOpacity } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { AuthContext } from '../../context/AuthContext/AuthContext'
import { PainelGeral } from '@/pages/painelGeral'
import { Agricultura } from '@/pages/agricultura'
import { Maquinarios } from '@/pages/maquinarios'
import { useContext } from 'react'
import { Pecuaria } from '@/pages/pecuaria'
import { Perfil } from '@/pages/perfil'
import { styles } from './styles'
import { Clima } from '@/pages/clima'
import NavPartyCloudyDayIcon from '@icons/nav-party-cloudy-day.svg'
import AgriculturaIcon from '@icons/nav-agricultura.svg'
import MaquinariosIcon from '@icons/nav-maquinarios.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'
import PerfilIcon from '@icons/nav-perfil.svg'
import HomeIcon from '@icons/nav-home.svg'

const Tab = createBottomTabNavigator();

const permissionsMap: PermissionsMap = {
  0: ['Página Inicial', 'Agricultura', 'Clima', 'Maquinários', 'Perfil'],
  1: ['Página Inicial', 'Pecuária', 'Clima', 'Maquinários', 'Perfil'],
  2: ['Página Inicial', 'Agricultura', 'Pecuária', 'Clima', 'Maquinários', 'Perfil'],
};

const allScreens: ScreenConfig[] = [
  { name: 'Página Inicial', component: PainelGeral },
  { name: 'Agricultura', component: Agricultura },
  { name: 'Pecuária', component: Pecuaria },
  { name: 'Clima', component: Clima },
  { name: 'Maquinários', component: Maquinarios },
  { name: 'Perfil', component: Perfil },
];

function TabIcon({
  name,
  focused
}: TabIconProps) {
  const color = focused ? '#FFFFFF' : '#003E1C';
  const size = 20;

  switch (name) {
    case 'Página Inicial':
      return <HomeIcon width={size} height={size} color={color} />;
    case 'Agricultura':
      return <AgriculturaIcon width={size} height={size} color={color} />;
    case 'Pecuária':
      return <PecuariaIcon width={size} height={size} color={color} />;
    case 'Maquinários':
      return <MaquinariosIcon width={size} height={size} color={color} />;
    case 'Perfil':
      return <PerfilIcon width={size} height={size} color={color} />;
    default:
      return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
          <NavPartyCloudyDayIcon width={size} height={size} color={color} />
        </View>
      );
  }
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