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
import { EditarPesoRoute } from '../../types/pecuariaTypes'
import { useUpdateWeight } from '../../hooks/useWeights'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { PageHeader } from '@/components/pageHeader'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import PecScaleIcon from '@icons/pec-scale.svg'
import Toast from 'react-native-toast-message'

export function EditarPeso() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const route = useRoute<EditarPesoRoute>()
  const { weight, animalId, identification } = route.params

  const { mutate: updateWeight, isPending } = useUpdateWeight(weight.id, animalId)

  const [weighingDate, setWeighingDate] = useState(isoToBR(weight.weighingDate))
  const [weightValue, setWeightValue] = useState(String(weight.weight))
  const [notes, setNotes] = useState(weight.notes ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (weighingDate.length !== 10) next.weighingDate = 'Data inválida'
    if (!weightValue || parseFloat(weightValue) <= 0) next.weight = 'Peso deve ser maior que zero'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit() {
    if (!validate()) return

    updateWeight(
      {
        weighingDate: parseDateBR(weighingDate),
        weight: parseFloat(weightValue),
        ...(notes.trim() && { notes: notes.trim() }),
      },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Peso atualizado com sucesso!' })
          navigation.goBack()
        },
        onError: (err: any) => {
          const msg = err?.response?.data?.message ?? ''
          if (msg === 'ANIMAL_ALREADY_HAS_WEIGHT_IN_THIS_MONTH') {
            setErrors({ weighingDate: 'Já existe um peso registrado neste mês.' })
          } else if (msg === 'WEIGHING_DATE_CANNOT_BE_IN_THE_FUTURE') {
            setErrors({ weighingDate: 'Data não pode ser no futuro.' })
          } else {
            Toast.show({ type: 'error', text1: msg || 'Erro ao atualizar peso.' })
          }
        },
      }
    )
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
            title="Editar Peso"
            subtitle={`Atualize o registro de peso de ${identification}`}
          />

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data da Pesagem</Text>
              <View style={[styles.inputRow, errors.weighingDate && styles.inputError]}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={weighingDate}
                  onChangeText={(v) => {
                    setWeighingDate(maskDate(v))
                    if (errors.weighingDate) setErrors((e) => ({ ...e, weighingDate: '' }))
                  }}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
              </View>
              {errors.weighingDate ? <Text style={styles.errorText}>{errors.weighingDate}</Text> : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Peso</Text>
              <View style={[styles.inputRow, errors.weight && styles.inputError]}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="0.00"
                  placeholderTextColor="#ABABAB"
                  value={weightValue}
                  onChangeText={(v) => {
                    setWeightValue(v)
                    if (errors.weight) setErrors((e) => ({ ...e, weight: '' }))
                  }}
                  keyboardType="decimal-pad"
                />
                <PecScaleIcon width={20} height={20} color="#9E9E8D" />
              </View>
              {errors.weight ? <Text style={styles.errorText}>{errors.weight}</Text> : null}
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
                textAlignVertical="top"
              />
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                Apenas um peso por mês é permitido. Para registrar outro peso neste mês, edite este registro.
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
              : <Text style={styles.submitButtonText}>Salvar Alterações</Text>
            }
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}