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
import type { EditarManutencaoRoute, MaintenanceType } from '../../types/maquinariosTypes'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { isoToBR, maskDate, parseDateBR } from '@/utils/formatters'
import { SERVICES, TIPOS_MANUTENCAO } from '@/constants/maquinario'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useUpdateMaintenance } from '../../hooks/useUpdateMaintenance'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { PageHeader } from '@/components/pageHeader'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { styles } from './styles'
import SelectExpandMoreIcon from '@icons/select-expand-more.svg'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

export function EditarManutencao() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<EditarManutencaoRoute>()
  const { maintenance, machineId } = route.params

  const { mutate: updateMaintenance, isPending } = useUpdateMaintenance(machineId, maintenance.id)

  const [type, setType] = useState<MaintenanceType>(maintenance.type as MaintenanceType)
  const [service, setService] = useState(maintenance.service)
  const [scheduledDate, setScheduledDate] = useState(isoToBR(maintenance.scheduledDate))
  const [technician, setTechnician] = useState(maintenance.technician ?? '')
  const [notes, setNotes] = useState(maintenance.notes ?? '')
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

    updateMaintenance(
      {
        type,
        service,
        scheduledDate: parseDateBR(scheduledDate),
        ...(technician.trim() && { technician: technician.trim() }),
        ...(notes.trim() && { notes: notes.trim() }),
      },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Manutenção atualizada com sucesso!' })
          navigation.goBack()
        },
        onError: (err: any) => {
          const msg = err?.response?.data?.message ?? 'Erro ao atualizar manutenção.'
          Toast.show({ type: 'error', text1: msg })
        },
      }
    )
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
            title="Editar Manutenção"
            subtitle="Atualize os dados da manutenção agendada"
          />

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
                <Text style={[styles.pickerButtonText, !service && styles.pickerPlaceholder]}>
                  {service || 'Selecione o tipo de serviço'}
                </Text>
                <SelectExpandMoreIcon width={20} height={20} color="#9E9E8D" />
              </TouchableOpacity>
              {errors.service ? <Text style={styles.errorText}>{errors.service}</Text> : null}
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
              {errors.scheduledDate ? <Text style={styles.errorText}>{errors.scheduledDate}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Responsável Técnico <Text style={styles.optional}>(opcional)</Text>
              </Text>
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
              <Text style={styles.fieldLabel}>
                Observações <Text style={styles.optional}>(opcional)</Text>
              </Text>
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
              : <Text style={styles.submitButtonText}>Salvar Alterações</Text>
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