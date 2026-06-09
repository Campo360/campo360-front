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
import type { EditarMaquinarioRoute, MaquinaType } from '../../types/maquinariosTypes'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { isoToBR, maskDate, parseDateBR } from '@/utils/formatters'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useState, useEffect } from 'react'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { TIPOS_MAQUINARIOS } from '@/constants/maquinario'
import { useUpdateMaquina } from '../../hooks/useUpdateMaquina'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { PageHeader } from '@/components/pageHeader'
import { useMaquina } from '../../hooks/useMaquina'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

export function EditarMaquinario() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<EditarMaquinarioRoute>()
  const { machineId } = route.params

  const { data: machine, isLoading } = useMaquina(machineId)
  const { mutate: updateMaquina, isPending } = useUpdateMaquina(machineId)

  const [name, setName] = useState('')
  const [type, setType] = useState<MaquinaType>('trator')
  const [year, setYear] = useState('')
  const [acquisitionDate, setAcquisitionDate] = useState('')
  const [serialNumber, setSerialNumber] = useState('')
  const [fuelConsumption, setFuelConsumption] = useState('')
  const [efficiency, setEfficiency] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!machine) return
    setName(machine.name ?? '')
    setType(machine.type)
    setYear(machine.year != null ? String(machine.year) : '')
    setAcquisitionDate(isoToBR(machine.acquisitionDate))
    setSerialNumber(machine.serialNumber ?? '')
    setFuelConsumption(machine.fuelConsumption != null ? String(machine.fuelConsumption) : '')
    setEfficiency(machine.efficiency != null ? String(machine.efficiency) : '')
    setNotes(machine.notes ?? '')
    setReady(true)
  }, [machine])

  function validate() {
    const next: Record<string, string> = {}
    if (!name.trim() || name.trim().length < 2)
      next.name = 'Nome obrigatório (mínimo 2 caracteres)'
    if (!serialNumber.trim() || serialNumber.trim().length < 3)
      next.serialNumber = 'Número de série obrigatório (mínimo 3 caracteres)'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit() {
    if (!validate()) return

    const payload: Parameters<typeof updateMaquina>[0] = {
      name: name.trim(),
      type,
      serialNumber: serialNumber.trim(),
    }

    if (year) payload.year = parseInt(year, 10)
    if (acquisitionDate.length === 10) payload.acquisitionDate = parseDateBR(acquisitionDate)
    if (notes.trim()) payload.notes = notes.trim()
    if (fuelConsumption) payload.fuelConsumption = parseFloat(fuelConsumption)
    if (efficiency) payload.efficiency = parseInt(efficiency, 10)

    updateMaquina(payload, {
      onSuccess: () => {
        Toast.show({ type: 'success', text1: 'Maquinário atualizado com sucesso!' })
        navigation.goBack()
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? ''
        if (msg === 'MACHINE_SERIAL_NUMBER_ALREADY_EXISTS') {
          setErrors({ serialNumber: 'Este número de série já está cadastrado.' })
        } else {
          Toast.show({ type: 'error', text1: msg || 'Erro ao atualizar maquinário.' })
        }
      },
    })
  }

  if (isLoading || !ready) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color="#1E5631" />
        </View>
      </SafeAreaView>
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
            badge="MAQUINÁRIOS"
            title="Editar Maquinário"
            subtitle="Atualize os dados do equipamento"
          />

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Nome do Equipamento</Text>
              <TextInput
                style={[styles.input, errors.name && styles.inputError]}
                placeholder="Ex.: John Deere 8R 370"
                placeholderTextColor="#ABABAB"
                value={name}
                onChangeText={(v) => { setName(v); if (errors.name) setErrors((e) => ({ ...e, name: '' })) }}
                autoCapitalize="words"
              />
              {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo</Text>
              <View style={styles.typeSelector}>
                {TIPOS_MAQUINARIOS.map(({ key, label }) => {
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
              <Text style={styles.fieldLabel}>
                Ano de Fabricação <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Ex.: 2023"
                placeholderTextColor="#ABABAB"
                value={year}
                onChangeText={setYear}
                keyboardType="number-pad"
                maxLength={4}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Data de Aquisição <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={acquisitionDate}
                  onChangeText={(v) => setAcquisitionDate(maskDate(v))}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Número de Série</Text>
              <TextInput
                style={[styles.input, errors.serialNumber && styles.inputError]}
                placeholder="Ex.: JD8R370-2023-001"
                placeholderTextColor="#ABABAB"
                value={serialNumber}
                onChangeText={(v) => { setSerialNumber(v); if (errors.serialNumber) setErrors((e) => ({ ...e, serialNumber: '' })) }}
                autoCapitalize="characters"
              />
              {errors.serialNumber ? <Text style={styles.errorText}>{errors.serialNumber}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Consumo de Combustível <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="0.0"
                  placeholderTextColor="#ABABAB"
                  value={fuelConsumption}
                  onChangeText={setFuelConsumption}
                  keyboardType="decimal-pad"
                />
                <Text style={styles.inputSuffix}>L/h</Text>
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Eficiência de Campo <Text style={styles.optional}>(opcional)</Text>
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="0"
                  placeholderTextColor="#ABABAB"
                  value={efficiency}
                  onChangeText={setEfficiency}
                  keyboardType="number-pad"
                  maxLength={3}
                />
                <Text style={styles.inputSuffix}>%</Text>
              </View>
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
    </SafeAreaView>
  )
}