import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { isoToBR, maskDate, parseDateBR } from '@/utils/formatters'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { EditarVacinaRoute } from '../../types/pecuariaTypes'
import { useUpdateVaccine } from '../../hooks/useVaccines'
import { VACCINE_TYPES } from '@/constants/pecuaria'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { SelectModal } from '@/components/selectModal'
import { SelectField } from '@/components/selectField'
import { InputField } from '@/components/inputField'
import { PageHeader } from '@/components/pageHeader'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

export function EditarVacina() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<EditarVacinaRoute>()
  const { vaccine, animalId } = route.params

  const { mutate: updateVaccine, isPending } = useUpdateVaccine(vaccine.id, animalId)

  const [selectedType, setSelectedType] = useState(vaccine.vaccineType)
  const [typeModalOpen, setTypeModalOpen] = useState(false)
  const [applicationDate, setApplicationDate] = useState(isoToBR(vaccine.applicationDate))
  const [nextDoseDate, setNextDoseDate] = useState(isoToBR(vaccine.nextDoseDate))
  const [responsible, setResponsible] = useState(vaccine.responsible ?? '')
  const [observations, setObservations] = useState(vaccine.observations ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (!selectedType) next.vaccineType = 'Selecione um tipo de vacina'
    if (applicationDate.length !== 10) next.applicationDate = 'Data inválida'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit() {
    if (!validate()) return

    const payload: Parameters<typeof updateVaccine>[0] = {
      vaccineType: selectedType,
      applicationDate: parseDateBR(applicationDate),
    }

    if (nextDoseDate.length === 10) payload.nextDoseDate = parseDateBR(nextDoseDate)
    if (responsible.trim()) payload.responsible = responsible.trim()
    if (observations.trim()) payload.observations = observations.trim()

    updateVaccine(payload, {
      onSuccess: () => {
        Toast.show({ type: 'success', text1: 'Vacina atualizada com sucesso!' })
        navigation.goBack()
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? 'Erro ao atualizar vacina.'
        Toast.show({ type: 'error', text1: msg })
      },
    })
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <ScreenHeader />

          <PageHeader
            badge="PECUÁRIA"
            title="Editar Vacina"
            subtitle="Atualize os dados da vacinação"
          />

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Vacina</Text>
              <SelectField
                value={selectedType}
                placeholder="Selecione a vacina"
                onPress={() => setTypeModalOpen(true)}
                hasError={!!errors.vaccineType}
              />
              {errors.vaccineType ? <Text style={styles.errorText}>{errors.vaccineType}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data de Aplicação</Text>
              <View style={[styles.inputRow, errors.applicationDate && styles.inputError]}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={applicationDate}
                  onChangeText={(v) => {
                    setApplicationDate(maskDate(v))
                    if (errors.applicationDate) setErrors((e) => ({ ...e, applicationDate: '' }))
                  }}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
              </View>
              {errors.applicationDate ? <Text style={styles.errorText}>{errors.applicationDate}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Próxima Dose <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={nextDoseDate}
                  onChangeText={(v) => setNextDoseDate(maskDate(v))}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
              </View>
            </View>

            <InputField
              label="Responsável Técnico (opcional)"
              placeholder="Nome do veterinário ou responsável"
              value={responsible}
              onChangeText={setResponsible}
              inputBackground="#FFFFFF"
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Observações <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Descreva detalhes adicionais..."
                placeholderTextColor="#ABABAB"
                value={observations}
                onChangeText={setObservations}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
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

      <SelectModal
        visible={typeModalOpen}
        title="Tipo de Vacina"
        options={[...VACCINE_TYPES]}
        selected={selectedType}
        onSelect={(val) => {
          setSelectedType(val)
          if (errors.vaccineType) setErrors((e) => ({ ...e, vaccineType: '' }))
        }}
        onClose={() => setTypeModalOpen(false)}
      />
    </SafeAreaView>
  )
}