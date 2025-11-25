import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { Home } from "../Home";

const Tab = createBottomTabNavigator();

export function RootTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Página Inicial') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Agricultura') {
                        iconName = focused ? 'leaf' : 'leaf-outline';
                    } else if (route.name === 'Pecuária') {
                        iconName = focused ? 'paw' : 'paw-outline';
                    } else if (route.name === 'Perfil') {
                        iconName = focused ? 'person' : 'person-outline';
                    }
                    return <Ionicons name={iconName} color={color} size={size} />;
                },
                tabBarActiveTintColor: '#1E5631',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen
                name="Página Inicial"
                component={Home}
                options={{
                    headerShown: false
                }}
            />
            <Tab.Screen
                name="Agricultura"
                component={Home}
            />
            <Tab.Screen
                name="Pecuária"
                component={Home}
            />
            <Tab.Screen
                name="Perfil"
                component={Home}
            />
        </Tab.Navigator>
    );
}