import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useNavigation } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'

const logo = require('@assets/logo.png');

export function Home() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      enabled={Platform.OS === 'ios'}
    >
      <View style={styles.contentContainer}>
        <ScrollView
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <StatusBar style="auto" />

            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={{ color: 'blue', textAlign: 'center', marginTop: 10 }}>
                  Ir para Login
                </Text>
              </TouchableOpacity>
              <Image source={logo} style={styles.logo} resizeMode="contain" />
              <Text style={styles.subTitle}>Bem vindo ao Campo360!</Text>
              <Text style={styles.title}>Em Desenvolvimento</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}