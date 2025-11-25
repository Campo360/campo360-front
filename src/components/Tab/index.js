import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { Home } from "../Home";

const Tab = createBottomTabNavigator();

// Função para verificar permissões
const hasPermission = (permissionLevel, requiredPermission) => {
    switch (permissionLevel) {
        case 0: // Acesso ao home, agricultura e perfil
            return ['Página Inicial', 'Agricultura', 'Perfil'].includes(requiredPermission);
        case 1: // Acesso ao home, pecuária e perfil
            return ['Página Inicial', 'Pecuária', 'Perfil'].includes(requiredPermission);
        case 2: // Acesso total
            return ['Página Inicial', 'Agricultura', 'Pecuária', 'Perfil'].includes(requiredPermission);
        default:
            return false;
    }
};

// Definição de todas as telas disponíveis
const allScreens = [
    {
        name: "Página Inicial",
        component: Home,
        icon: (focused) => focused ? 'home' : 'home-outline'
    },
    {
        name: "Agricultura",
        component: Home,
        icon: (focused) => focused ? 'leaf' : 'leaf-outline'
    },
    {
        name: "Pecuária",
        component: Home,
        icon: (focused) => focused ? 'paw' : 'paw-outline'
    },
    {
        name: "Perfil",
        component: Home,
        icon: (focused) => focused ? 'person' : 'person-outline'
    },
];

export function RootTabs() {
    // Supondo que você tenha a permissão do usuário salva em algum lugar
    // Pode ser do AsyncStorage, Context, Redux, etc.
    const userPermission = 0; // Altere para 0, 1 ou 2 para testar

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    // Encontra a definição da tela atual
                    const screen = allScreens.find(s => s.name === route.name);
                    if (screen) {
                        iconName = screen.icon(focused);
                    }

                    return <Ionicons name={iconName} color={color} size={size} />;
                },
                tabBarActiveTintColor: '#1E5631',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            {allScreens.map((screen) =>
                hasPermission(userPermission, screen.name) && (
                    <Tab.Screen
                        key={screen.name}
                        name={screen.name}
                        component={screen.component}
                        options={{
                            headerShown: screen.name === "Página Inicial" ? false : true
                        }}
                    />
                )
            )}
        </Tab.Navigator>
    );
}