import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
  TouchableOpacity,
} from 'react-native'
import { RegisterFormData, RegisterNav } from '../../types/loginTypes'
import { useForm, Controller, Resolver } from 'react-hook-form'
import { ProfileSelector } from '../../../../components/profileSelector'
import { registerSchema } from '../../../../schemas/loginSchemas'
import { GradientButton } from '../../../../components/gradientButton'
import { useNavigation } from '@react-navigation/native'
import { PasswordInput } from '../../../../components/passwordInput'
import { PasswordRules } from '../../../../components/passwordRules'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRegister } from '../../hooks/useRegister'
import { InputField } from '../../../../components/inputField'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import Toast from 'react-native-toast-message'

export function Register() {
  const navigation = useNavigation<RegisterNav>();
  const { mutate, isPending } = useRegister();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema) as Resolver<RegisterFormData>,
    defaultValues: {
      full_name: '',
      email: '',
      password: '',
      confirm_password: '',
      profile_type: null,
    },
  });

  const passwordValue = watch('password');

  function onSubmit({ full_name, email, password, profile_type }: RegisterFormData) {
    mutate({ full_name, email, password, profile_type }, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: 'Conta criada!',
          text2: 'Faça login para continuar.',
        });
        navigation.goBack();
      },
      onError: (error: any) => {
        Toast.show({
          type: 'error',
          text1: 'Erro no cadastro',
          text2: error.response?.data?.message || 'Falha no cadastro.',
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
          <View style={styles.cardShadow}>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>NOVO USUÁRIO</Text>
                </View>
                <Text style={styles.title}>Criar conta</Text>
                <Text style={styles.subtitle}>
                  Junte-se à maior rede de gestão{'\n'}agropecuária do país e transforme seus{'\n'}resultados.
                </Text>
              </View>

              <View style={styles.form}>
                <PasswordRules password={passwordValue} />

                <Controller
                  control={control}
                  name="full_name"
                  render={({ field: { onChange, value } }) => (
                    <InputField
                      label="Nome completo"
                      placeholder="Digite o seu nome"
                      value={value}
                      onChangeText={onChange}
                      autoCapitalize="words"
                      error={errors.full_name?.message}
                    />
                  )}
                />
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
                      placeholder="Mínimo 12 caracteres"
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
                      label="Confirmar senha"
                      placeholder="Repita a senha"
                      value={value}
                      onChangeText={onChange}
                      error={errors.confirm_password?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="profile_type"
                  render={({ field: { onChange, value } }) => (
                    <ProfileSelector
                      value={value}
                      onChange={onChange}
                      error={errors.profile_type?.message}
                    />
                  )}
                />
              </View>

              <GradientButton
                text={isPending ? 'Cadastrando...' : 'Cadastrar'}
                onPress={handleSubmit(onSubmit)}
                disabled={isPending}
              />
            </View>
          </View>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Já tem uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Faça Login</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2026 Campo360 Tecnologias Agrícolas S.A.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}