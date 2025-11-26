import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Home } from "../Home";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";

const Tab = createBottomTabNavigator();

// Função para verificar permissões
const hasPermission = (level, screenName) => permissionsMap[level]?.includes(screenName)

const permissionsMap = {
    0: ['Página Inicial', 'Agricultura', 'Maquinários', 'Perfil'],
    1: ['Página Inicial', 'Pecuária', 'Maquinários', 'Perfil'],
    2: ['Página Inicial', 'Agricultura', 'Pecuária', 'Maquinários', 'Perfil']
}

const allScreens = [
    {
        name: "Página Inicial",
        component: Home,
        icon: (focused) => focused ? "home" : "home-outline",
        hideHeader: true,
    },
    {
        name: "Agricultura",
        component: Home,
        icon: (focused) => focused ? "leaf" : "leaf-outline",
    },
    {
        name: "Pecuária",
        component: Home,
        icon: (focused) => focused ? "paw" : "paw-outline",
    },
    {
        name: "Maquinários",
        component: Home,
        icon: (focused) => focused ? "tractor" : "tractor-outline",
    },
    {
        name: "Perfil",
        component: Home,
        icon: (focused) => focused ? "person" : "person-outline",
    },
];

export function RootTabs() {
    const { auth, loading } = useContext(AuthContext)

    if (loading) return null
    if (!auth) return null

    const profileType = auth.user.profileType

    const allowedScreens = allScreens.filter(screen =>
        hasPermission(profileType, screen.name)
    );

    return (
        <Tab.Navigator
            screenOptions={({ route }) => {
                const screen = allowedScreens.find(s => s.name === route.name);

                return {
                    tabBarIcon: ({ focused, color, size }) => {
                        if (route.name === 'Maquinários') {
                            return <FontAwesome6 name="tractor" size={size} color={color} />
                        }
                        return (
                            <Ionicons
                                name={screen.icon(focused)}
                                color={color}
                                size={size}
                            />
                        );

                    },
                    tabBarActiveTintColor: '#1E5631',
                    tabBarInactiveTintColor: 'gray',
                    headerShown: !(screen.hideHeader ?? false),
                };
            }}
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