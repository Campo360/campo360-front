import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native'
import type { AuthNav, LoginFormData } from './types/loginTypes'
import { useForm, Controller } from 'react-hook-form'
import { GradientButton } from '../../components/gradientButton'
import { useNavigation } from '@react-navigation/native'
import { PasswordInput } from '../../components/passwordInput'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AuthContext } from '../../context/AuthContext/AuthContext'
import { loginSchema } from '../../schemas/loginSchemas'
import { yupResolver } from '@hookform/resolvers/yup'
import { InputField } from '../../components/inputField'
import { useContext, useEffect } from 'react'
import { StatusBar } from 'expo-status-bar'
import { useLogin } from './hooks/useLogin'
import { colors } from '../../styles/colors'
import { styles } from './styles'
import Toast from 'react-native-toast-message'

const logo = require('@assets/logo.png');

export function Login() {
  const navigation = useNavigation<AuthNav>();
  const { login, auth } = useContext(AuthContext);
  const { mutateAsync, isPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (auth?.token?.token) {
      if (!auth.user.city) {
        navigation.replace('FarmLocation');
      } else {
        navigation.replace('Home');
      }
    }
  }, [auth]);

  async function onSubmit({ email, password }: LoginFormData) {
    try {
      const response = await mutateAsync({ email, password });
      const { token, user } = response.data;
      await login(token, user);
      if (!user.city) {
        navigation.replace('FarmLocation');
      } else {
        navigation.replace('Home');
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Erro ao entrar',
        text2: error.response?.data?.message ?? 'Falha no login.',
      });
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Image source={logo} style={styles.logo} resizeMode="contain" />

          <View style={styles.welcome}>
            <Text style={styles.welcomeTitle}>Bem vindo ao Campo 360!</Text>
            <Text style={styles.welcomeSub}>Seu sistema completo de gestão rural.</Text>
          </View>

          <View style={styles.form}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <InputField
                  label="E-mail"
                  placeholder="exemplo@gmail.com"
                  value={value}
                  onChangeText={onChange}
                  keyboardType="email-address"
                  inputBackground={colors.background.inputWhite}
                  error={errors.email?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <PasswordInput
                  label="Senha"
                  placeholder="••••••••••••••"
                  value={value}
                  onChangeText={onChange}
                  inputBackground={colors.background.inputWhite}
                  error={errors.password?.message}
                />
              )}
            />
          </View>

          <GradientButton
            text={isPending ? 'Entrando...' : 'Entrar'}
            onPress={handleSubmit(onSubmit)}
            disabled={isPending}
            style={styles.button}
          />

          <View style={styles.links}>
            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotText}>Esqueci minha senha</Text>
            </TouchableOpacity>

            <View style={styles.registerRow}>
              <Text style={styles.registerText}>Não tem conta?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerLink}> Cadastre-se</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>©2026 Campo360 - Pequenos produtores</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}