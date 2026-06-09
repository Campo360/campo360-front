import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { isoToBR, maskDate, parseDateBR } from '@/utils/formatters'
import { useNavigation, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { EditarUsoRoute } from '../../types/maquinariosTypes'
import { useUpdateUsage } from '../../hooks/useUpdateUsage'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { FilterChips } from '@/components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { ACTIVITIES } from '@/constants/maquinario'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

export function EditarUso() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<EditarUsoRoute>()
  const { usage, machineId } = route.params

  const { mutate: updateUsage, isPending } = useUpdateUsage(machineId, usage.id)

  const [usageDate, setUsageDate] = useState(isoToBR(usage.usageDate))
  const [durationHours, setDurationHours] = useState(String(usage.durationHours))
  const [activity, setActivity] = useState(usage.activity)
  const [operator, setOperator] = useState(usage.operator ?? '')
  const [notes, setNotes] = useState(usage.notes ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (usageDate.length !== 10) next.usageDate = 'Data inválida'
    if (!durationHours || parseFloat(durationHours) < 0.5)
      next.durationHours = 'Mínimo 0.5 horas'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit() {
    if (!validate()) return

    updateUsage(
      {
        usageDate: parseDateBR(usageDate),
        durationHours: parseFloat(durationHours),
        activity,
        ...(operator.trim() && { operator: operator.trim() }),
        ...(notes.trim() && { notes: notes.trim() }),
      },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Uso atualizado com sucesso!' })
          navigation.goBack()
        },
        onError: (err: any) => {
          const msg = err?.response?.data?.message ?? 'Erro ao atualizar uso.'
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
            badge="REGISTRO DE USO"
            title="Editar Uso"
            subtitle="Atualize os dados de utilização do maquinário"
          />

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data de Uso</Text>
              <View style={[styles.inputRow, errors.usageDate && styles.inputRowError]}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={usageDate}
                  onChangeText={(v) => {
                    setUsageDate(maskDate(v))
                    if (errors.usageDate) setErrors((e) => ({ ...e, usageDate: '' }))
                  }}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
              </View>
              {errors.usageDate ? <Text style={styles.errorText}>{errors.usageDate}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Duração</Text>
              <View style={[styles.inputRow, errors.durationHours && styles.inputRowError]}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="0.0"
                  placeholderTextColor="#ABABAB"
                  value={durationHours}
                  onChangeText={(v) => {
                    setDurationHours(v)
                    if (errors.durationHours) setErrors((e) => ({ ...e, durationHours: '' }))
                  }}
                  keyboardType="decimal-pad"
                />
                <Text style={styles.inputSuffix}>horas</Text>
              </View>
              {errors.durationHours ? <Text style={styles.errorText}>{errors.durationHours}</Text> : null}
            </View>

            <FilterChips
              label="ATIVIDADE REALIZADA"
              chips={ACTIVITIES}
              value={activity}
              onChange={setActivity}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Operador Responsável{' '}
                <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Nome do operador"
                placeholderTextColor="#ABABAB"
                value={operator}
                onChangeText={setOperator}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Observações{' '}
                <Text style={styles.optional}>(opcional)</Text>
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
    </SafeAreaView>
  )
}