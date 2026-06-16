import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  RefreshControl,
} from 'react-native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { usePreferences } from '@/hooks/usePreferences'
import { useNavigation } from '@react-navigation/native'
import { PROFILE_LABEL } from '@/enum/perfil'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AuthContext } from '@/context/AuthContext/AuthContext'
import { getInitials } from '@/utils/general'
import { useRefresh } from '@/hooks/useRefresh'
import { useContext } from 'react'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import NavPartyCloudyDayIcon from '@icons/nav-party-cloudy-day.svg'
import PecChevronRightIcon from '@icons/pec-chevron-right.svg'
import GlobalSettingsIcon from '@icons/global-settings.svg'
import GlobalLogoutIcon from '@icons/global-logout.svg'
import PecVaccinesIcon from '@icons/pec-vaccines.svg'
import GlobalEditIcon from '@icons/global-edit.svg'

export function Perfil() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const { auth, logout } = useContext(AuthContext)

  const { prefs, toggle } = usePreferences()
  const { refreshing, onRefresh } = useRefresh()

  const user = auth?.user
  const initials = getInitials(user?.fullName ?? null)
  const roleLabel = PROFILE_LABEL[user?.profileType ?? 0] ?? 'Agricultor'

  async function handleLogout() {
    await logout()
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'Login' }] })
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>

        <Text style={styles.pageTitle}>Perfil</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.profileNameRow}>
              <Text style={styles.profileName}>{user?.fullName ?? '—'}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleBadgeText}>{roleLabel.toUpperCase()}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editProfileRow} activeOpacity={0.6} onPress={() => navigation.navigate('EditarPerfil')}>
              <Text style={styles.editProfileText}>Editar perfil</Text>
              <GlobalEditIcon width={14} height={14} color="#1E5631" style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionLabel}>PREFERÊNCIAS</Text>

        <View style={styles.prefCard}>
          <View style={styles.prefRow}>
            <View style={styles.prefIconBg}>
              <GlobalSettingsIcon width={20} height={20} color="#1E5631" />
            </View>
            <Text style={styles.prefLabel}>Notificações de manutenção</Text>
            <Switch
              value={prefs.notifManutencao}
              onValueChange={(v) => toggle('notifManutencao', v)}
              trackColor={{ false: '#D5D9D4', true: '#1E5631' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.prefDivider} />

          <View style={styles.prefRow}>
            <View style={styles.prefIconBg}>
              <NavPartyCloudyDayIcon width={20} height={20} color="#1E5631" />
            </View>
            <Text style={styles.prefLabel}>Alertas climáticos</Text>
            <Switch
              value={prefs.alertasClimaticos}
              onValueChange={(v) => toggle('alertasClimaticos', v)}
              trackColor={{ false: '#D5D9D4', true: '#1E5631' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.prefDivider} />

          <View style={styles.prefRow}>
            <View style={styles.prefIconBg}>
              <PecVaccinesIcon width={20} height={20} color="#1E5631" />
            </View>
            <Text style={styles.prefLabel}>Lembretes de vacinação</Text>
            <Switch
              value={prefs.lembretesVacina}
              onValueChange={(v) => toggle('lembretesVacina', v)}
              trackColor={{ false: '#D5D9D4', true: '#1E5631' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Text style={styles.sectionLabel}>SOBRE</Text>

        <View style={styles.sobreCard}>
          <View style={styles.sobreRow}>
            <Text style={styles.sobreLabel}>Versão do aplicativo</Text>
            <Text style={styles.sobreValue}>1.0.0</Text>
          </View>

          <View style={styles.sobreDivider} />

          <TouchableOpacity style={styles.sobreRow} activeOpacity={0.6} onPress={() => navigation.navigate('TermosDeUso')}>
            <Text style={styles.sobreLabel}>Termos de uso</Text>
            <PecChevronRightIcon width={18} height={18} color="#9E9E8D" />
          </TouchableOpacity>

          <View style={styles.sobreDivider} />

          <TouchableOpacity style={styles.sobreRow} activeOpacity={0.6} onPress={() => navigation.navigate('PoliticaPrivacidade')}>
            <Text style={styles.sobreLabel}>Política de privacidade</Text>
            <PecChevronRightIcon width={18} height={18} color="#9E9E8D" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
          <GlobalLogoutIcon width={20} height={20} color="#D32F2F" />
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  )
}