import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import { pickImage, appendImageToFormData } from '@/utils/pickImage'
import { formatMonthYear, formatFullDate } from '@/utils/formatters'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ACTIVITY_LABEL, TYPE_LABEL } from '@/enum/maquinario'
import { DetalhesMaquinarioRoute } from '../../types/maquinariosTypes'
import { useNavigation, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useMaintenances } from '../../hooks/useMaintenances'
import { uploadFormData } from '../../../../services/api'
import { useQueryClient } from '@tanstack/react-query'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { STATUS_INFO } from '@/constants/maquinario'
import { useMaquina } from '../../hooks/useMaquina'
import { useUsages } from '../../hooks/useUsages'
import { useState } from 'react'
import { styles } from './styles'
import PecPhotoCameraIcon from '@icons/pec-photo-camera.svg'
import MaqWorkHistoryIcon from '@icons/maq-work-history.svg'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import PecMonitoringIcon from '@icons/pec-monitoring.svg'
import MaquinariosIcon from '@icons/nav-maquinarios.svg'
import noImageFallback from '@assets/no-image.jpg'
import GlobalEditIcon from '@icons/global-edit.svg'
import MaqBuildIcon from '@icons/maq-build.svg'
import Toast from 'react-native-toast-message'

export function DetalhesMaquinario() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<DetalhesMaquinarioRoute>()
  const { machineId } = route.params

  const { data: machine, isLoading, isError } = useMaquina(machineId)
  const { data: maintenances = [] } = useMaintenances(machineId)
  const { data: usages = [] } = useUsages(machineId)
  const [uploadingImage, setUploadingImage] = useState(false)
  const queryClient = useQueryClient()
  const { refreshing, onRefresh } = useRefresh()

  async function handleChangeImage() {
    const uri = await pickImage()
    if (!uri) return
    setUploadingImage(true)
    try {
      const formData = new FormData()
      appendImageToFormData(formData, uri)
      await uploadFormData(`/machines/${machineId}/image`, formData)
      queryClient.invalidateQueries({ queryKey: ['maquina', machineId] })
      queryClient.invalidateQueries({ queryKey: ['maquinas'] })
      Toast.show({ type: 'success', text1: 'Foto atualizada!' })
    } catch {
      Toast.show({ type: 'error', text1: 'Erro ao enviar foto.' })
    } finally {
      setUploadingImage(false)
    }
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <ActivityIndicator color="#1E5631" />
        </View>
      </SafeAreaView>
    )
  }

  if (isError || !machine) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <Text style={styles.errorText}>Maquinário não encontrado.</Text>
        </View>
      </SafeAreaView>
    )
  }

  const status = STATUS_INFO[machine.status]
  const typeLabel = TYPE_LABEL[machine.type]

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <ScreenHeader />

        <TouchableOpacity
          style={styles.imageHero}
          activeOpacity={0.85}
          onPress={handleChangeImage}
          disabled={uploadingImage}
        >
          <Image
            source={machine.image_url ? { uri: machine.image_url } : noImageFallback}
            style={styles.imageHeroImg}
            resizeMode="cover"
          />
          <View style={styles.imageHeroCameraBtn}>
            {uploadingImage
              ? <ActivityIndicator color="#FFFFFF" size="small" />
              : <PecPhotoCameraIcon width={18} height={18} color="#FFFFFF" />
            }
          </View>
        </TouchableOpacity>

        <View style={styles.heroSection}>
          <Text style={styles.heroLabel}>DETALHES DO MAQUINÁRIO</Text>
          <Text style={styles.heroName}>{machine.name}</Text>
          <Text style={styles.heroSub}>{typeLabel[0] + typeLabel.slice(1).toLowerCase()}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusBadgeText, { color: status.text }]}>
              {status.label.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>HORAS TOTAIS</Text>
            <Text style={styles.infoCardValue}>
              {machine.hoursOfUse != null ? `${machine.hoursOfUse.toLocaleString('pt-BR')}h` : '—'}
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>AQUISIÇÃO</Text>
            <Text style={styles.infoCardValue}>
              {machine.acquisitionDate ? formatMonthYear(machine.acquisitionDate) : '—'}
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>PRÓX. REVISÃO</Text>
            <Text style={styles.infoCardValue}>
              {machine.nextMaintenanceDate ? formatMonthYear(machine.nextMaintenanceDate) : '—'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Histórico de Uso</Text>
            <MaqWorkHistoryIcon width={20} height={20} color="#9E9E8D" />
          </View>
          {usages.length === 0 ? (
            <View style={styles.emptyState}>
              <MaqWorkHistoryIcon width={28} height={28} color="#C0C9BE" />
              <Text style={styles.emptyText}>Nenhum uso registrado ainda.</Text>
            </View>
          ) : (
            usages.slice(0, 3).map((u) => (
              <View key={u.id} style={styles.maintenanceCard}>
                <View style={styles.maintenanceIconBg}>
                  <MaqWorkHistoryIcon width={20} height={20} color="#6F7A6B" />
                </View>
                <View style={styles.maintenanceInfo}>
                  <Text style={styles.maintenanceName}>
                    {ACTIVITY_LABEL[u.activity] ?? u.activity}
                  </Text>
                  <Text style={styles.maintenanceSub}>
                    {u.durationHours}h{u.operator ? ` · ${u.operator}` : ''}
                  </Text>
                </View>
                <Text style={styles.maintenanceDate}>{formatFullDate(u.usageDate)}</Text>
                <TouchableOpacity
                  style={styles.editCardButton}
                  onPress={() => navigation.navigate('EditarUso', { usage: u, machineId })}
                  activeOpacity={0.6}
                >
                  <GlobalEditIcon width={16} height={16} color="#9E9E8D" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Histórico de Manutenção</Text>
            <MaqBuildIcon width={20} height={20} color="#9E9E8D" />
          </View>
          {maintenances.length === 0 ? (
            <View style={styles.emptyState}>
              <MaqBuildIcon width={28} height={28} color="#C0C9BE" />
              <Text style={styles.emptyText}>Nenhuma manutenção registrada ainda.</Text>
            </View>
          ) : (
            maintenances.slice(0, 3).map((m) => (
              <View key={m.id} style={styles.maintenanceCard}>
                <View style={styles.maintenanceIconBg}>
                  <MaqBuildIcon width={20} height={20} color="#6F7A6B" />
                </View>
                <View style={styles.maintenanceInfo}>
                  <Text style={styles.maintenanceName}>{m.service}</Text>
                  <Text style={styles.maintenanceSub}>
                    {m.type === 'preventiva' ? 'Serviço preventivo' : 'Serviço corretivo'}
                    {m.technician ? ` · ${m.technician}` : ''}
                  </Text>
                </View>
                <Text style={styles.maintenanceDate}>{formatFullDate(m.scheduledDate)}</Text>
                <TouchableOpacity
                  style={styles.editCardButton}
                  onPress={() => navigation.navigate('EditarManutencao', { maintenance: m, machineId })}
                  activeOpacity={0.6}
                >
                  <GlobalEditIcon width={16} height={16} color="#9E9E8D" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Consumo</Text>
            <PecMonitoringIcon width={20} height={20} color="#9E9E8D" />
          </View>
          <View style={styles.consumoCard}>
            <View style={styles.consumoRow}>
              <View style={styles.consumoTopRow}>
                <Text style={styles.consumoLabel}>Combustível</Text>
                <Text style={styles.consumoValue}>{machine.fuelConsumption ?? 0}L/h</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.min(((machine.fuelConsumption ?? 0) / 30) * 100, 100)}%` }]} />
              </View>
            </View>
            <View style={styles.consumoRow}>
              <View style={styles.consumoTopRow}>
                <Text style={styles.consumoLabel}>Eficiência</Text>
                <Text style={styles.consumoValue}>{machine.efficiency ?? 0}%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${machine.efficiency ?? 0}%` }]} />
              </View>
            </View>
          </View>
        </View>

        {machine.notes ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Observações</Text>
            </View>
            <View style={styles.notesCard}>
              <Text style={styles.notesText}>{machine.notes}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles.actionBar}>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonPrimary]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('AgendarManutencao', {
              machineId: machine.id,
              machineName: machine.name,
              machineType: typeLabel[0] + typeLabel.slice(1).toLowerCase(),
            })}
          >
            <GlobalCalendarIcon width={18} height={18} color="#FFFFFF" />
            <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Agendar Manutenção</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('RegistrarUso', {
              machineId: machine.id,
              machineName: machine.name,
              machineType: typeLabel[0] + typeLabel.slice(1).toLowerCase(),
              hoursOfUse: machine.hoursOfUse ?? null,
            })}
          >
            <MaquinariosIcon width={18} height={18} color="#003E1C" />
            <Text style={styles.actionButtonText}>Registrar Uso</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('EditarMaquinario', { machineId: machine.id })}
      >
        <GlobalEditIcon width={24} height={24} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  )
}