import React, { useContext } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { InputField } from '../global/InputField';
import { PasswordInput } from '../global/PasswordInput';
import { GradientButton } from '../global/GradientButton';
import { AuthContext } from '../../context/AuthContext/AuthContext';
import { loginSchema } from '../../schemas/authSchemas';
import { useLogin } from './hooks/useLogin';
import { colors } from '../../styles/colors';
import { styles } from './styles';
import type { LoginFormData } from './types';
import type { RootStackParamList } from '../Tab/types';

const logo = require('../../../assets/logo.png');

type AuthNav = NativeStackNavigationProp<RootStackParamList>;

export function Authentication() {
  const navigation = useNavigation<AuthNav>();
  const { login } = useContext(AuthContext);
  const { mutate, isPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  function onSubmit({ email, password }: LoginFormData) {
    mutate({ email, password }, {
      onSuccess: async (response) => {
        await login(response.data.token, response.data.user);
        if (!response.data.user.city) {
          navigation.replace('FarmLocation');
        } else {
          navigation.replace('Home');
        }
      },
      onError: (error: any) => {
        Toast.show({
          type: 'error',
          text1: 'Erro ao entrar',
          text2: error.response?.data?.message || 'Falha no login.',
        });
      },
    });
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
