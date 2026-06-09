import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Modal,
  ActivityIndicator,
} from 'react-native'
import type { AgendarManutencaoRoute, MaintenanceType } from '../../types/maquinariosTypes'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { SERVICES, TIPOS_MANUTENCAO } from '@/constants/maquinario'
import { useNavigation, useRoute } from '@react-navigation/native'
import { maskDate, parseDateBR } from '@/utils/formatters'
import { useCreateMaintenance } from '../../hooks/useMaintenances'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { PageHeader } from '@/components/pageHeader'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { styles } from './styles'
import SelectExpandMoreIcon from '@icons/select-expand-more.svg'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import MaqBuildIcon from '@icons/maq-build.svg'
import Toast from 'react-native-toast-message'

export function AgendarManutencao() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<AgendarManutencaoRoute>()
  const { machineId, machineName, machineType } = route.params

  const { mutate: createMaintenance, isPending } = useCreateMaintenance(machineId)

  const [type, setType] = useState<MaintenanceType>('preventiva')
  const [service, setService] = useState('')
  const [scheduledDate, setScheduledDate] = useState('')
  const [technician, setTechnician] = useState('')
  const [notes, setNotes] = useState('')
  const [showPicker, setShowPicker] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (!service) next.service = 'Selecione um serviço'
    if (scheduledDate.length !== 10) next.scheduledDate = 'Data inválida'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit() {
    if (!validate()) return

    const payload = {
      type,
      service,
      scheduledDate: parseDateBR(scheduledDate),
      ...(technician.trim() && { technician: technician.trim() }),
      ...(notes.trim() && { notes: notes.trim() }),
    }

    createMaintenance(payload, {
      onSuccess: () => {
        Toast.show({ type: 'success', text1: 'Manutenção agendada com sucesso!' })
        navigation.goBack()
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? 'Erro ao agendar manutenção.'
        Toast.show({ type: 'error', text1: msg })
      },
    })
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <ScreenHeader />

          <PageHeader
            badge="MANUTENÇÃO"
            title="Agendar Manutenção"
            subtitle="Preencha os dados para agendar a manutenção do maquinário"
          />

          <View style={styles.machineCard}>
            <View style={styles.machineIconBg}>
              <MaqBuildIcon width={24} height={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.machineName}>{machineName}</Text>
              <Text style={styles.machineType}>{machineType}</Text>
            </View>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Manutenção</Text>
              <View style={styles.typeSelector}>
                {TIPOS_MANUTENCAO.map(({ key, label }) => {
                  const active = type === key
                  return (
                    <TouchableOpacity
                      key={key}
                      style={[styles.typeOption, active && styles.typeOptionActive]}
                      onPress={() => setType(key)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.typeOptionText, active && styles.typeOptionTextActive]}>
                        {label}
                      </Text>
                    </TouchableOpacity>
                  )
                })}
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Serviço</Text>
              <TouchableOpacity
                style={[styles.pickerButton, errors.service && { borderColor: '#D32F2F' }]}
                onPress={() => setShowPicker(true)}
                activeOpacity={0.8}
              >
                <Text style={[styles.pickerButtonText, !service && styles.pickerButtonPlaceholder]}>
                  {service || 'Selecione o tipo de serviço'}
                </Text>
                <SelectExpandMoreIcon width={20} height={20} color="#9E9E8D" />
              </TouchableOpacity>
              {errors.service ? <Text style={{ color: '#D32F2F', fontSize: 12, fontFamily: 'WorkSans_400Regular' }}>{errors.service}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data Agendada</Text>
              <View style={[styles.inputRow, errors.scheduledDate && { borderColor: '#D32F2F' }]}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={scheduledDate}
                  onChangeText={(v) => {
                    setScheduledDate(maskDate(v))
                    if (errors.scheduledDate) setErrors((e) => ({ ...e, scheduledDate: '' }))
                  }}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
              </View>
              {errors.scheduledDate ? <Text style={{ color: '#D32F2F', fontSize: 12, fontFamily: 'WorkSans_400Regular' }}>{errors.scheduledDate}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Responsável Técnico <Text style={{ textTransform: 'none', fontFamily: 'WorkSans_400Regular', fontSize: 10, color: '#9E9E8D', letterSpacing: 0 }}>(opcional)</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="Nome do mecânico ou oficina"
                placeholderTextColor="#ABABAB"
                value={technician}
                onChangeText={setTechnician}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Observações <Text style={{ textTransform: 'none', fontFamily: 'WorkSans_400Regular', fontSize: 10, color: '#9E9E8D', letterSpacing: 0 }}>(opcional)</Text></Text>
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Descreva detalhes adicionais..."
                placeholderTextColor="#ABABAB"
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.85}
            disabled={isPending}
          >
            {isPending
              ? <ActivityIndicator color="#FFFFFF" />
              : <Text style={styles.submitButtonText}>Confirmar Agendamento</Text>
            }
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal transparent visible={showPicker} animationType="slide" onRequestClose={() => setShowPicker(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowPicker(false)}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Selecionar Serviço</Text>
            {SERVICES.map((s) => (
              <TouchableOpacity
                key={s}
                style={styles.modalOption}
                onPress={() => {
                  setService(s)
                  if (errors.service) setErrors((e) => ({ ...e, service: '' }))
                  setShowPicker(false)
                }}
                activeOpacity={0.7}
              >
                <Text style={[styles.modalOptionText, service === s && styles.modalOptionTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  )
}