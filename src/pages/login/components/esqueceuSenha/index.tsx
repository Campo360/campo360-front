import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
} from 'react-native'
import { ForgotNav, ForgotPasswordFormData } from '../../types/loginTypes'
import { forgotPasswordSchema } from '../../../../schemas/loginSchemas'
import { useForm, Controller } from 'react-hook-form'
import { useForgotPassword } from '../../hooks/useForgotPassword'
import { GradientButton } from '../../../../components/gradientButton'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { InputField } from '../../../../components/inputField'
import { StatusBar } from 'expo-status-bar'
import { colors } from '../../../../styles/colors'
import { styles } from './styles'
import GlobalLockIcon from '@icons/global-lock.svg'
import Toast from 'react-native-toast-message'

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
              <GlobalLockIcon width={36} height={36} color="#00731E" />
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