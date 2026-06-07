import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
} from 'react-native'
import { ResetPasswordFormData, ResetPasswordNav, ResetPasswordRoute } from '../../types/loginTypes'
import { useNavigation, useRoute } from '@react-navigation/native'
import { resetPasswordSchema } from '../../../../schemas/loginSchemas'
import { useForm, Controller } from 'react-hook-form'
import { useResetPassword } from '../../hooks/useResetPassword'
import { GradientButton } from '../../../../components/gradientButton'
import { PasswordInput } from '../../../../components/passwordInput'
import { PasswordRules } from '../../../../components/passwordRules'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import GlobalKeyIcon from '@icons/global-key.svg'
import Toast from 'react-native-toast-message'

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
        navigation.replace('Login');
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
              <GlobalKeyIcon width={36} height={36} color="#00731E" />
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