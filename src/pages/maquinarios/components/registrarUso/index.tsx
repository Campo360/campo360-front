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
import { useNavigation, useRoute } from '@react-navigation/native'
import { maskDate, parseDateBR } from '@/utils/formatters'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { RegistrarUsoRoute } from '../../types/maquinariosTypes'
import { useQueryClient } from '@tanstack/react-query'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { FilterChips } from '@/components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { ACTIVITIES } from '@/constants/maquinario'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import MaquinariosIcon from '@icons/nav-maquinarios.svg'
import GlobalInfoIcon from '@icons/global-info.svg'
import Toast from 'react-native-toast-message'
import api from '@/services/api'

export function RegistrarUso() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<RegistrarUsoRoute>()
  const { machineId, machineName, machineType, hoursOfUse } = route.params

  const queryClient = useQueryClient()
  const [isPending, setIsPending] = useState(false)

  const [usageDate, setUsageDate] = useState('')
  const [durationHours, setDurationHours] = useState('')
  const [activity, setActivity] = useState('aracao')
  const [operator, setOperator] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (usageDate.length !== 10) next.usageDate = 'Data inválida'
    if (!durationHours || parseFloat(durationHours) < 0.5)
      next.durationHours = 'Mínimo 0.5 horas'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit() {
    if (!validate()) return
    setIsPending(true)
    try {
      await api.post(`/machines/${machineId}/usages`, {
        usageDate: parseDateBR(usageDate),
        durationHours: parseFloat(durationHours),
        activity,
        ...(operator.trim() && { operator: operator.trim() }),
        ...(notes.trim() && { notes: notes.trim() }),
      })
      queryClient.invalidateQueries({ queryKey: ['maquina', machineId] })
      queryClient.invalidateQueries({ queryKey: ['maquinas'] })
      Toast.show({ type: 'success', text1: 'Uso registrado com sucesso!' })
      navigation.goBack()
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Erro ao registrar uso.'
      Toast.show({ type: 'error', text1: msg })
    } finally {
      setIsPending(false)
    }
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
            title="Registrar Uso"
            subtitle="Informe os dados de utilização do maquinário"
          />

          <View style={styles.machineCard}>
            <View style={styles.machineIconBg}>
              <MaquinariosIcon width={24} height={24} color="#FFFFFF" />
            </View>
            <View style={styles.machineInfo}>
              <Text style={styles.machineName}>{machineName}</Text>
              <View style={styles.machineRow}>
                <View style={styles.machineTypeBadge}>
                  <Text style={styles.machineTypeBadgeText}>{machineType.toUpperCase()}</Text>
                </View>
                {hoursOfUse != null && (
                  <Text style={styles.machineHours}>{hoursOfUse.toLocaleString('pt-BR')}h totais</Text>
                )}
              </View>
            </View>
          </View>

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
                <Text style={{ fontFamily: 'WorkSans_700Bold', fontSize: 13, color: '#9E9E8D' }}>horas</Text>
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
                <Text style={{ textTransform: 'none', fontFamily: 'WorkSans_400Regular', fontSize: 10, color: '#9E9E8D', letterSpacing: 0 }}>
                  (opcional)
                </Text>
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
                <Text style={{ textTransform: 'none', fontFamily: 'WorkSans_400Regular', fontSize: 10, color: '#9E9E8D', letterSpacing: 0 }}>
                  (opcional)
                </Text>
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

            <View style={styles.infoBox}>
              <GlobalInfoIcon width={20} height={20} color="#7B3F30" />
              <Text style={styles.infoText}>
                Após o registro as horas totais serão atualizadas automaticamente
              </Text>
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
              : <Text style={styles.submitButtonText}>Confirmar Registro</Text>
            }
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}