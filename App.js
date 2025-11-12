import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { Button } from './src/components/Button'

export default function App() {
  return (
    <View >
      <StatusBar style="auto" />

      <View>
        <Text>Bem-Vindo ao Campo360!</Text>
        <Text>Seu sitema completo de gestão rural</Text>

        <Button variant='primary'></Button>
      </View>

      <View>
        <Text>© 2025 Campo360 - Desenvolvido para pequenos produtores</Text>
      </View>
    </View >
  );
}
