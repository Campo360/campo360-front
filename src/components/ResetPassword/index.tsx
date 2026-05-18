import React from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { ScreenHeader } from '../global/ScreenHeader';
import { PasswordInput } from '../global/PasswordInput';
import { GradientButton } from '../global/GradientButton';
import { PasswordRules } from '../global/PasswordRules';
import { resetPasswordSchema } from '../../schemas/authSchemas';
import { useResetPassword } from './hooks/useResetPassword';
import { styles } from './styles';
import type { ResetPasswordFormData } from './types';
import type { RootStackParamList } from '../Tab/types';

type ResetPasswordNav = NativeStackNavigationProp<RootStackParamList>;
type ResetPasswordRoute = RouteProp<RootStackParamList, 'ResetPassword'>;

export function ResetPassword() {
  const navigation = useNavigation<ResetPasswordNav>();
  const route = useRoute<ResetPasswordRoute>();
  const { token } = route.params;
  const { mutate, isPending } = useResetPassword();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: { password: '', confirm_password: '' },
  });

  const passwordValue = watch('password');

  function onSubmit({ password }: ResetPasswordFormData) {
    mutate({ token, password }, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: 'Senha redefinida!',
          text2: 'Faça login com sua nova senha.',
        });
        navigation.replace('Authentication');
      },
      onError: (error: any) => {
        Toast.show({
          type: 'error',
          text1: 'Erro',
          text2: error.response?.data?.message || 'Link inválido ou expirado.',
        });
      },
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.iconArea}>
            <View style={styles.iconCircle}>
              <Ionicons name="key-outline" size={36} color="#00731E" />
            </View>
          </View>

          <View style={styles.headerText}>
            <Text style={styles.title}>Nova senha</Text>
            <Text style={styles.subtitle}>
              Escolha uma senha forte para proteger sua conta
            </Text>
          </View>

          <View style={styles.form}>
            <PasswordRules password={passwordValue} />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <PasswordInput
                  label="Nova senha"
                  placeholder="••••••••••••••"
                  value={value}
                  onChangeText={onChange}
                  error={errors.password?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="confirm_password"
              render={({ field: { onChange, value } }) => (
                <PasswordInput
                  label="Confirmar nova senha"
                  placeholder="••••••••••••••"
                  value={value}
                  onChangeText={onChange}
                  error={errors.confirm_password?.message}
                />
              )}
            />

            <GradientButton
              text={isPending ? 'Salvando...' : 'Salvar nova senha'}
              onPress={handleSubmit(onSubmit)}
              disabled={isPending}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
