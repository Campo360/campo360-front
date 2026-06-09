import {
  WorkSans_400Regular,
  WorkSans_500Medium,
  WorkSans_600SemiBold,
  WorkSans_700Bold,
} from '@expo-google-fonts/work-sans'
import { useFonts, Manrope_700Bold, Manrope_800ExtraBold } from '@expo-google-fonts/manrope'
import { NavigationContainer, LinkingOptions } from '@react-navigation/native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { PoliticaPrivacidade } from './src/pages/perfil/components/politicaPrivacidade'
import { TermosDeUso } from './src/pages/perfil/components/termosDeUso'
import { EditarPerfil } from './src/pages/perfil/components/editarPerfil'
import { AgendarManutencao } from './src/pages/maquinarios/components/agendarManutencao'
import { EditarVacina } from './src/pages/pecuaria/components/editarVacina'
import { EditarPeso } from './src/pages/pecuaria/components/editarPeso'
import { EditarManutencao } from './src/pages/maquinarios/components/editarManutencao'
import { EditarMaquinario } from './src/pages/maquinarios/components/editarMaquinario'
import { EditarUso } from './src/pages/maquinarios/components/editarUso'
import { RegistrarUso } from './src/pages/maquinarios/components/registrarUso'
import { DetalhesMaquinario } from './src/pages/maquinarios/components/detalhesMaquinario'
import { CadastrarMaquinario } from './src/pages/maquinarios/components/cadastrarMaquinario'
import { HistoricoProducaoLeite } from './src/pages/pecuaria/components/historicoProducaoLeite'
import { HistoricoProducaoOvos } from './src/pages/pecuaria/components/historicoProducaoOvos'
import { HistoricoColheitas } from './src/pages/agricultura/components/historicoColheita'
import { HistoricoVacinacao } from './src/pages/pecuaria/components/historicoVacinacao'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { RegistrarCultura } from './src/pages/agricultura/components/registrarCultura'
import { CadastrarAnimal } from './src/pages/pecuaria/components/cadastrarAnimal'
import { HistoricoAbates } from './src/pages/pecuaria/components/historicoAbates'
import { RegistrarVacina } from './src/pages/pecuaria/components/registrarVacina'
import { DetalhesAnimal } from './src/pages/pecuaria/components/detalhesAnimal'
import { ForgotPassword } from './src/pages/login/components/esqueceuSenha'
import { EditarCultura } from './src/pages/agricultura/components/editarCultura'
import { ListaCulturas } from './src/pages/agricultura/components/listaCulturas'
import { RegistrarPeso } from './src/pages/pecuaria/components/registrarPeso'
import { ResetPassword } from './src/pages/login/components/resetSenha'
import { FarmLocation } from './src/pages/login/components/localizacaoFazenda'
import { EditarAnimal } from './src/pages/pecuaria/components/editarAnimal'
import { ListaAnimais } from './src/pages/pecuaria/components/listaAnimais'
import { AuthProvider } from './src/context/AuthContext/AuthContext'
import { EmailSent } from './src/pages/login/components/envioEmail'
import { Register } from './src/pages/login/components/registroUsuario'
import { RootTabs } from '@/components/tabBar'
import { Agenda } from './src/pages/painelGeral/components/agenda'
import { Login } from './src/pages/login'
import { View } from 'react-native'
import Toast from 'react-native-toast-message'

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
            initialRouteName="Login"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
            <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
            <Stack.Screen name="FarmLocation" component={FarmLocation} />
            <Stack.Screen name="EmailSent" component={EmailSent} />
            <Stack.Screen name="ResetPassword" component={ResetPassword} />
            <Stack.Screen name="Home" component={RootTabs} />
            <Stack.Screen name="RegistrarCultura" component={RegistrarCultura} />
            <Stack.Screen name="CadastrarAnimal" component={CadastrarAnimal} />
            <Stack.Screen name="DetalhesAnimal" component={DetalhesAnimal} />
            <Stack.Screen name="RegistrarPeso" component={RegistrarPeso} />
            <Stack.Screen name="RegistrarVacina" component={RegistrarVacina} />
            <Stack.Screen name="HistoricoVacinacao" component={HistoricoVacinacao} />
            <Stack.Screen name="Agenda" component={Agenda} />
            <Stack.Screen name="EditarAnimal" component={EditarAnimal} />
            <Stack.Screen name="ListaAnimais" component={ListaAnimais} />
            <Stack.Screen name="ListaCulturas" component={ListaCulturas} />
            <Stack.Screen name="HistoricoColheitas" component={HistoricoColheitas} />
            <Stack.Screen name="HistoricoAbates" component={HistoricoAbates} />
            <Stack.Screen name="HistoricoProducaoOvos" component={HistoricoProducaoOvos} />
            <Stack.Screen name="HistoricoProducaoLeite" component={HistoricoProducaoLeite} />
            <Stack.Screen name="EditarCultura" component={EditarCultura} />
            <Stack.Screen name="CadastrarMaquinario" component={CadastrarMaquinario} />
            <Stack.Screen name="DetalhesMaquinario" component={DetalhesMaquinario} />
            <Stack.Screen name="AgendarManutencao" component={AgendarManutencao} />
            <Stack.Screen name="RegistrarUso" component={RegistrarUso} />
            <Stack.Screen name="EditarMaquinario" component={EditarMaquinario} />
            <Stack.Screen name="EditarUso" component={EditarUso} />
            <Stack.Screen name="EditarManutencao" component={EditarManutencao} />
            <Stack.Screen name="EditarVacina" component={EditarVacina} />
            <Stack.Screen name="EditarPeso" component={EditarPeso} />
            <Stack.Screen name="EditarPerfil" component={EditarPerfil} />
            <Stack.Screen name="TermosDeUso" component={TermosDeUso} />
            <Stack.Screen name="PoliticaPrivacidade" component={PoliticaPrivacidade} />
          </Stack.Navigator>
        </NavigationContainer>
      </AuthProvider>
      <Toast />
    </QueryClientProvider>
  );
}