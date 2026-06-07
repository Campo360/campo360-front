import { View, Text, ScrollView } from 'react-native'
import { GradientButton } from '../../../../components/gradientButton'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { EmailSentNav } from '../../types/loginTypes'
import { StatusBar } from 'expo-status-bar'
import { colors } from '../../../../styles/colors'
import { styles } from './styles'
import MailMarkReadIcon from '@icons/mail-mark-read.svg'
import MailIcon from '@icons/mail.svg'

export function EmailSent() {
  const navigation = useNavigation<EmailSentNav>();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.successCluster}>
          <View style={styles.iconCircle}>
            <MailIcon width={40} height={40} color="#00731E" />
          </View>
          <View style={styles.successText}>
            <Text style={styles.title}>E-mail enviado!</Text>
            <Text style={styles.subtitle}>
              Verifique sua caixa de entrada e{'\n'}siga as instruções para redefinir{'\n'}sua senha
            </Text>
          </View>
        </View>

        <View style={styles.illustration}>
          <MailMarkReadIcon width={72} height={72} color={colors.text.placeholder} />
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <MailIcon width={16} height={16} color="#003E1C" />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Não encontrou o e-mail?</Text>
            <Text style={styles.infoBody}>
              Verifique sua caixa de spam{'\n'}ou lixo eletrônico.
            </Text>
          </View>
        </View>

        <GradientButton
          text="Voltar para o login"
          onPress={() => navigation.navigate('Login')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}