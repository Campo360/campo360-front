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
import { RegisterWeightFormData, RegistrarPesoRoute } from '../../types/pecuariaTypes'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation, useRoute } from '@react-navigation/native'
import { maskDate, parseDateBR } from '@/utils/formatters'
import { registerWeightSchema } from '@/schemas/pecuariaSchemas'
import { useForm, Controller } from 'react-hook-form'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useCreateWeight } from '../../hooks/useCreateWeight'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { PageHeader } from '@/components/pageHeader'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import GlobalInfoIcon from '@icons/global-info.svg'
import PecScaleIcon from '@icons/pec-scale.svg'
import Toast from 'react-native-toast-message'

export function RegistrarPeso() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RegistrarPesoRoute>();
  const { animalId, identification, lastWeight, breed, type, status } = route.params;
  const typeLabel = type === 'corte' ? 'Gado de Corte' : type === 'leite' ? 'Gado de Leite' : 'Aves';
  const STATUS_INFO: Record<string, { label: string; bg: string; text: string }> = {
    ativo: { label: 'Ativo', bg: '#DCFCE7', text: '#166534' },
    vendido: { label: 'Vendido', bg: '#DBEAFE', text: '#1D4ED8' },
    abatido: { label: 'Abatido', bg: '#F3F4F6', text: '#374151' },
    morto: { label: 'Morto', bg: '#FEE2E2', text: '#B91C1C' },
  };
  const statusInfo = STATUS_INFO[status] ?? STATUS_INFO.ativo;
  const { mutate: createWeight, isPending } = useCreateWeight(animalId);
  const [notes, setNotes] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterWeightFormData>({
    resolver: yupResolver(registerWeightSchema),
    defaultValues: { weight: 0, weighingDate: '' },
  });

  function onSubmit(data: RegisterWeightFormData) {
    createWeight(
      {
        weight: data.weight,
        weighingDate: parseDateBR(data.weighingDate),
        notes,
      },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'O peso foi salvo com sucesso!' });
          navigation.goBack();
        },
        onError: (err: any) => {
          const msg = err?.response?.data?.message ?? 'Erro ao salvar peso.';
          Toast.show({ type: 'error', text1: msg });
        },
      }
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <ScreenHeader />

          <PageHeader badge="PECUÁRIA" title={"Registrar\nPeso"} subtitle="Informe o novo peso do animal" />

          <View style={styles.contextCard}>
            <View style={styles.contextCardTop}>
              <View style={styles.contextIcon}>
                <PecScaleIcon width={22} height={22} color="#FFFFFF" />
              </View>
              <View style={styles.contextInfo}>
                <View style={styles.contextIdRow}>
                  <Text style={styles.contextId}>{identification}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: statusInfo.text }]}>
                      {statusInfo.label.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <Text style={styles.contextBreed}>{breed} — {typeLabel}</Text>
              </View>
            </View>
            <View style={styles.contextCardBottom}>
              <PecScaleIcon width={14} height={14} color="#6F7A6B" />
              <Text style={styles.contextLast}>
                Último peso registrado:{' '}
                <Text style={styles.contextLastWeight}>
                  {lastWeight !== undefined ? `${lastWeight} kg` : '—'}
                </Text>
              </Text>
            </View>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Novo Peso</Text>
              <Controller
                control={control}
                name="weight"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.weight && styles.inputError]}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="0,0"
                      placeholderTextColor="#ABABAB"
                      value={value !== undefined ? String(value) : ''}
                      onChangeText={(t) => onChange(parseFloat(t.replace(',', '.')) || undefined)}
                      keyboardType="decimal-pad"
                    />
                    <Text style={styles.inputSuffix}>kg</Text>
                  </View>
                )}
              />
              {errors.weight && <Text style={styles.errorText}>{errors.weight.message}</Text>}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data da Pesagem</Text>
              <Controller
                control={control}
                name="weighingDate"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.weighingDate && styles.inputError]}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="dd/mm/aaaa"
                      placeholderTextColor="#ABABAB"
                      value={value}
                      onChangeText={(t) => onChange(maskDate(t))}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                    <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
                  </View>
                )}
              />
              {errors.weighingDate && (
                <Text style={styles.errorText}>{errors.weighingDate.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Observações</Text>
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
          </View>

          <View style={styles.infoCard}>
            <GlobalInfoIcon width={16} height={16} color="#6F7A6B" />
            <Text style={styles.infoText}>
              O histórico de peso será atualizado automaticamente após o registro.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit(onSubmit)}
            activeOpacity={0.85}
            disabled={isPending}
          >
            {isPending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.submitButtonText}>Salvar Peso</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}