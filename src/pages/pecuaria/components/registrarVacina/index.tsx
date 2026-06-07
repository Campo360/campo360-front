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
import { RegisterVaccineFormData, RegistrarVacinaRoute } from '../../types/pecuariaTypes'
import { maskDate, parseDateBR, formatFullDate } from '@/utils/formatters'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { STATUS_INFO, VACCINE_TYPES } from '@/constants/pecuaria'
import { useNavigation, useRoute } from '@react-navigation/native'
import { registerVaccineSchema } from '@/schemas/pecuariaSchemas'
import { useForm, Controller } from 'react-hook-form'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useCreateVaccine } from '../../hooks/useVaccines'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { SelectModal } from '../../../../components/selectModal'
import { yupResolver } from '@hookform/resolvers/yup'
import { SelectField } from '../../../../components/selectField'
import { InputField } from '../../../../components/inputField'
import { PageHeader } from '@/components/pageHeader'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import GlobalErrorIcon from '@icons/global-error.svg'
import PecVaccinesIcon from '@icons/pec-vaccines.svg'
import Toast from 'react-native-toast-message'

export function RegistrarVacina() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RegistrarVacinaRoute>();
  const { animalId, identification, breed, type, status, lastVaccineType, lastVaccineDate } = route.params;
  const typeLabel = type === 'corte' ? 'Gado de Corte' : type === 'leite' ? 'Gado de Leite' : 'Aves';
  const statusInfo = STATUS_INFO[status] ?? STATUS_INFO.ativo;

  const { mutate: createVaccine, isPending } = useCreateVaccine(animalId);
  const [selectedType, setSelectedType] = useState('');
  const [typeModalOpen, setTypeModalOpen] = useState(false);
  const [nextDoseDate, setNextDoseDate] = useState('');
  const [responsible, setResponsible] = useState('');
  const [observations, setObservations] = useState('');

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterVaccineFormData>({
    resolver: yupResolver(registerVaccineSchema),
    defaultValues: { vaccineType: '', applicationDate: '' },
  });

  function onSubmit(data: RegisterVaccineFormData) {
    const payload: Parameters<typeof createVaccine>[0] = {
      vaccineType: data.vaccineType,
      applicationDate: parseDateBR(data.applicationDate),
    };

    if (nextDoseDate.length === 10) payload.nextDoseDate = parseDateBR(nextDoseDate);
    if (responsible.trim()) payload.responsible = responsible.trim();
    if (observations.trim()) payload.observations = observations.trim();

    createVaccine(payload, {
      onSuccess: () => {
        Toast.show({ type: 'success', text1: 'Vacina salva com sucesso!' });
        navigation.goBack();
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? 'Erro ao salvar vacina.';
        Toast.show({ type: 'error', text1: msg });
      },
    });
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

          <PageHeader badge="PECUÁRIA" title={"Registrar\nVacina"} subtitle="Registre a vacinação do animal" />

          <View style={styles.contextCard}>
            <View style={styles.contextCardTop}>
              <View style={styles.contextIcon}>
                <PecVaccinesIcon width={22} height={22} color="#FFFFFF" />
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
              <GlobalCalendarIcon width={14} height={14} color="#6F7A6B" />
              <Text style={styles.contextLast}>
                Última vacina:{' '}
                <Text style={styles.contextLastValue}>
                  {lastVaccineType && lastVaccineDate
                    ? `${lastVaccineType} — ${formatFullDate(lastVaccineDate)}`
                    : '—'}
                </Text>
              </Text>
            </View>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Vacina</Text>
              <SelectField
                value={selectedType}
                placeholder="Selecione a vacina"
                onPress={() => setTypeModalOpen(true)}
                hasError={!!errors.vaccineType}
              />
              {errors.vaccineType && (
                <Text style={styles.errorText}>{errors.vaccineType.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data de Aplicação</Text>
              <Controller
                control={control}
                name="applicationDate"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.applicationDate && styles.inputError]}>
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
              {errors.applicationDate && (
                <Text style={styles.errorText}>{errors.applicationDate.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Próxima Dose <Text style={styles.optional}>(opcional)</Text></Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.inputRowText}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#ABABAB"
                  value={nextDoseDate}
                  onChangeText={(t) => setNextDoseDate(maskDate(t))}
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
              <Text style={styles.fieldLabel}>Observações <Text style={styles.optional}>(opcional)</Text></Text>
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

          <View style={styles.alertCard}>
            <GlobalErrorIcon width={18} height={18} color="#78350F" />
            <Text style={styles.alertText}>
              Mantenha o calendário de vacinação em dia para garantir a rastreabilidade do rebanho.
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
                <Text style={styles.submitButtonText}>Salvar Vacina</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <SelectModal
        visible={typeModalOpen}
        title="Tipo de Vacina"
        options={[...VACCINE_TYPES]}
        selected={selectedType}
        onSelect={(val) => {
          setSelectedType(val);
          setValue('vaccineType', val, { shouldValidate: true });
        }}
        onClose={() => setTypeModalOpen(false)}
      />
    </SafeAreaView>
  );
}