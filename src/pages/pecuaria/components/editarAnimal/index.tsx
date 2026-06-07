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
import type { AnimalType, CreateEditAnimalFormData, EditarAnimalRoute } from '../../types/pecuariaTypes'
import { ANIMAL_TYPES, BREEDS, POULTRY_BREEDS } from '@/constants/pecuaria'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { isoToBR, maskDate, parseDateBR } from '@/utils/formatters'
import { useAnimal, useUpdateAnimal } from '../../hooks/useAnimais'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useForm, Controller } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { HeroImageCard } from '@/components/heroImageCard'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { SelectField } from '@/components/selectField'
import { SelectModal } from '../../../../components/selectModal'
import { InputField } from '../../../../components/inputField'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'

const vacaNormalImg = require('@assets/vaca-normal.jpg')
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

export function EditarAnimal() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EditarAnimalRoute>();
  const { animalId } = route.params;

  const { data: animal, isLoading } = useAnimal(animalId);
  const { mutate: updateAnimal, isPending } = useUpdateAnimal(animalId);

  const [animalType, setAnimalType] = useState<AnimalType>('corte');
  const [selectedBreed, setSelectedBreed] = useState('');
  const [customBreed, setCustomBreed] = useState('');
  const [breedModalOpen, setBreedModalOpen] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<CreateEditAnimalFormData>({
    defaultValues: { identification: '', breed: '', birthDate: '' },
  });

  useEffect(() => {
    if (!animal) return;
    setAnimalType(animal.type as AnimalType);
    setSelectedBreed(animal.breed ?? '');
    reset({
      identification: animal.identification ?? '',
      breed: animal.breed ?? '',
      birthDate: isoToBR(animal.birthDate),
      entryDate: isoToBR(animal.entryDate),
      lot: animal.lot ?? '',
      notes: animal.notes ?? '',
    });
  }, [animal]);

  function onSubmit(data: CreateEditAnimalFormData) {
    let hasError = false;
    if (!data.identification || data.identification.length < 2) {
      setError('identification', { message: 'Identificação obrigatória (mínimo 2 caracteres)' });
      hasError = true;
    }
    if (!data.breed) {
      setError('breed', { message: 'Raça obrigatória' });
      hasError = true;
    }
    if (!data.birthDate) {
      setError('birthDate', { message: 'Data de nascimento obrigatória' });
      hasError = true;
    }
    if (!data.lot || data.lot.trim().length === 0) {
      setError('lot', { message: 'Lote / Curral / Galinheiro obrigatório' });
      hasError = true;
    }
    if (hasError) return;

    const payload: Parameters<typeof updateAnimal>[0] = {
      identification: data.identification,
      breed: data.breed,
      type: animalType,
      birthDate: parseDateBR(data.birthDate),
    };

    if (data.entryDate) payload.entryDate = parseDateBR(data.entryDate);
    payload.lot = data.lot;
    if (data.notes) payload.notes = data.notes;

    updateAnimal(payload, {
      onSuccess: () => {
        Toast.show({ type: 'success', text1: 'Animal atualizado com sucesso!' });
        navigation.goBack();
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? 'Erro ao atualizar animal.';
        Toast.show({ type: 'error', text1: msg });
      },
    });
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <ActivityIndicator color="#1E5631" />
        </View>
      </SafeAreaView>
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

          <PageHeader badge="PECUÁRIA" title={"Editar\nAnimal"} subtitle="Altere os dados do seu animal para registro no sistema." />

          <View style={styles.form}>
            <Controller
              control={control}
              name="identification"
              render={({ field: { onChange, value } }) => (
                <InputField
                  label="Identificação ID"
                  placeholder="Ex.: BR-2024-150"
                  value={value}
                  onChangeText={onChange}
                  autoCapitalize="none"
                  inputBackground="#FFFFFF"
                  error={errors.identification?.message}
                />
              )}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Produção</Text>
              <View style={styles.typeSelector}>
                {ANIMAL_TYPES.map(({ key, label, Icon }) => {
                  const active = animalType === key;
                  return (
                    <TouchableOpacity
                      key={key}
                      style={[styles.typeOption, active && styles.typeOptionSelected]}
                      onPress={() => {
                        setAnimalType(key);
                        setSelectedBreed('');
                        setCustomBreed('');
                        setValue('breed', '');
                        clearErrors('breed');
                      }}
                      activeOpacity={0.7}
                    >
                      <Icon width={16} height={16} color={active ? '#FFFFFF' : '#414941'} />
                      <Text style={[styles.typeOptionText, active && styles.typeOptionTextSelected]}>
                        {label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Raça</Text>
              <SelectField
                value={selectedBreed}
                placeholder="Selecione a raça"
                onPress={() => setBreedModalOpen(true)}
                hasError={!!errors.breed && selectedBreed !== 'Outra'}
              />
              {selectedBreed === 'Outra' && (
                <InputField
                  label="Digite a Raça"
                  placeholder="Ex.: Cruzamento Angus/Nelore"
                  value={customBreed}
                  onChangeText={(val) => {
                    setCustomBreed(val);
                    setValue('breed', val);
                    if (val) clearErrors('breed');
                  }}
                  inputBackground="#FFFFFF"
                  error={errors.breed?.message}
                />
              )}
              {errors.breed && selectedBreed !== 'Outra' && (
                <Text style={styles.errorText}>{errors.breed.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data de Nascimento</Text>
              <Controller
                control={control}
                name="birthDate"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.birthDate && styles.inputError]}>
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
              {errors.birthDate && <Text style={styles.errorText}>{errors.birthDate.message}</Text>}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data de Entrada <Text style={styles.optional}>(opcional)</Text></Text>
              <Controller
                control={control}
                name="entryDate"
                render={({ field: { onChange, value } }) => (
                  <View style={styles.inputRow}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="dd/mm/aaaa"
                      placeholderTextColor="#ABABAB"
                      value={value ?? ''}
                      onChangeText={(t) => onChange(maskDate(t))}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                    <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
                  </View>
                )}
              />
            </View>

            <Controller
              control={control}
              name="lot"
              render={({ field: { onChange, value } }) => (
                <InputField
                  label="Lote / Curral / Galinheiro"
                  placeholder="Ex.: Lote 02 - Curral Norte - Galinheiro Sul"
                  value={value ?? ''}
                  onChangeText={onChange}
                  inputBackground="#FFFFFF"
                  error={errors.lot?.message}
                />
              )}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Observações <Text style={styles.optional}>(opcional)</Text></Text>
              <Controller
                control={control}
                name="notes"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={[styles.input, styles.textarea]}
                    placeholder="Descreva detalhes adicionais..."
                    placeholderTextColor="#ABABAB"
                    value={value ?? ''}
                    onChangeText={onChange}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                  />
                )}
              />
            </View>
          </View>

          <HeroImageCard source={vacaNormalImg} height={200} overlay style={{ marginTop: 32 }}>
            <Text style={styles.imageCardTitle}>Gestão Rural Inteligente</Text>
            <Text style={styles.imageCardSubtitle}>Mantenha seu rebanho atualizado para melhores resultados.</Text>
          </HeroImageCard>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit(onSubmit)}
            activeOpacity={0.85}
            disabled={isPending}
          >
            {isPending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitButtonText}>Salvar Alterações</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <SelectModal
        visible={breedModalOpen}
        title="Selecione a Raça"
        options={animalType === 'galinha' ? POULTRY_BREEDS : BREEDS}
        selected={selectedBreed}
        onSelect={(val) => {
          setSelectedBreed(val);
          if (val === 'Outra') {
            setCustomBreed('');
            setValue('breed', '');
          } else {
            setValue('breed', val);
            clearErrors('breed');
          }
        }}
        onClose={() => setBreedModalOpen(false)}
      />
    </SafeAreaView>
  );
}