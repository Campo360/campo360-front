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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { ScreenHeader } from '../global/ScreenHeader';
import { InputField } from '../global/InputField';
import { GradientButton } from '../global/GradientButton';
import { forgotPasswordSchema } from '../../schemas/authSchemas';
import { useForgotPassword } from './hooks/useForgotPassword';
import { colors } from '../../styles/colors';
import { styles } from './styles';
import type { ForgotPasswordFormData } from './types';
import type { RootStackParamList } from '../Tab/types';

type ForgotNav = NativeStackNavigationProp<RootStackParamList>;

export function ForgotPassword() {
  const navigation = useNavigation<ForgotNav>();
  const { mutate, isPending } = useForgotPassword();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  function onSubmit({ email }: ForgotPasswordFormData) {
    mutate({ email }, {
      onSuccess: () => {
        navigation.navigate('EmailSent');
      },
      onError: (error: any) => {
        Toast.show({
          type: 'error',
          text1: 'Erro',
          text2: error.response?.data?.message || 'Falha ao enviar instruções.',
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
              <Ionicons name="lock-closed-outline" size={36} color="#00731E" />
            </View>
          </View>

          <View style={styles.headerText}>
            <Text style={styles.title}>Redefinir senha</Text>
            <Text style={styles.subtitle}>
              Digite seu e-mail cadastrado e enviaremos as instruções de redefinição
            </Text>
          </View>

          <View style={styles.form}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <InputField
                  label="Seu e-mail"
                  placeholder="exemplo@gmail.com"
                  value={value}
                  onChangeText={onChange}
                  keyboardType="email-address"
                  inputBackground={colors.background.inputWhite}
                  error={errors.email?.message}
                />
              )}
            />
            <GradientButton
              text={isPending ? 'Enviando...' : 'Enviar instruções'}
              onPress={handleSubmit(onSubmit)}
              disabled={isPending}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
