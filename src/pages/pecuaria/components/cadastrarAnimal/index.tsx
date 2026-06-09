import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
} from 'react-native'
import type { AnimalType, CreateEditAnimalFormData } from '../../types/pecuariaTypes'
import { ANIMAL_TYPES, BREEDS, POULTRY_BREEDS } from '@/constants/pecuaria'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { maskDate, parseDateBR } from '@/utils/formatters'
import api, { uploadFormData } from '../../../../services/api'
import { useForm, Controller } from 'react-hook-form'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useCreateAnimal } from '../../hooks/useCreateAnimal'
import { HeroImageCard } from '@/components/heroImageCard'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { SelectField } from '@/components/selectField'
import { SelectModal } from '../../../../components/selectModal'
import { PageHeader } from '@/components/pageHeader'
import { InputField } from '../../../../components/inputField'
import { pickImage } from '../../../../utils/pickImage'
import { useState } from 'react'
import { styles } from './styles'
import PecPhotoCameraIcon from '@icons/pec-photo-camera.svg'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

const vacaNormalImg = require('@assets/vaca-normal.jpg')

export function CadastrarAnimal() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { mutate: createAnimal, isPending } = useCreateAnimal();
  const [animalType, setAnimalType] = useState<AnimalType>('corte');
  const [selectedBreed, setSelectedBreed] = useState('');
  const [customBreed, setCustomBreed] = useState('');
  const [breedModalOpen, setBreedModalOpen] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);

  async function handlePickImage() {
    const uri = await pickImage();
    if (uri) setImageUri(uri);
  }

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<CreateEditAnimalFormData>({
    defaultValues: { identification: '', breed: '', birthDate: '' },
  });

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

    const payload: Parameters<typeof createAnimal>[0] = {
      identification: data.identification,
      breed: data.breed,
      type: animalType,
      birthDate: parseDateBR(data.birthDate),
      status: 'ativo',
    };

    if (data.entryDate) payload.entryDate = parseDateBR(data.entryDate);
    if (data.lot) payload.lot = data.lot;
    if (data.notes) payload.notes = data.notes;

    createAnimal(payload, {
      onSuccess: async (animal) => {
        if (data.initialWeight) {
          const weight = parseFloat(data.initialWeight.replace(',', '.'));
          if (!isNaN(weight) && weight > 0) {
            try {
              await api.post(`/animals/${animal.id}/weights`, {
                weight,
                weighingDate: data.entryDate
                  ? parseDateBR(data.entryDate)
                  : new Date().toISOString().split('T')[0],
                notes: 'Peso inicial',
              });
            } catch (_) { }
          }
        }
        if (imageUri) {
          try {
            const formData = new FormData();
            formData.append('image', {
              uri: imageUri,
              type: 'image/jpeg',
              name: 'animal.jpg',
            } as any);
            await uploadFormData(`/animals/${animal.id}/image`, formData);
          } catch (_) { }
        }
        Toast.show({ type: 'success', text1: 'Cadastro realizado!' });
        navigation.goBack();
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? 'Erro ao cadastrar animal.';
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

          <PageHeader badge="PECUÁRIA" title={"Cadastrar\nAnimal"} subtitle="Preencha os dados do novo animal para registro no sistema." />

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

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Peso Inicial <Text style={styles.optional}>(opcional)</Text></Text>
              <Controller
                control={control}
                name="initialWeight"
                render={({ field: { onChange, value } }) => (
                  <View style={styles.inputRow}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="0,0"
                      placeholderTextColor="#ABABAB"
                      value={value ?? ''}
                      onChangeText={onChange}
                      keyboardType="decimal-pad"
                    />
                    <Text style={styles.inputSuffix}>kg</Text>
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

            <View style={{ ...styles.fieldGroup, marginTop: 32 }}>
              <Text style={styles.fieldLabel}>Foto do Animal <Text style={styles.optional}>(opcional)</Text></Text>
              <TouchableOpacity
                style={styles.imagePickerButton}
                onPress={handlePickImage}
                activeOpacity={0.8}
              >
                {imageUri ? (
                  <Image source={{ uri: imageUri }} style={styles.imagePreview} resizeMode="cover" />
                ) : (
                  <>
                    <PecPhotoCameraIcon width={28} height={28} color="#9E9E8D" />
                    <Text style={styles.imagePickerText}>Toque para selecionar uma foto</Text>
                  </>
                )}
              </TouchableOpacity>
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
              <Text style={styles.submitButtonText}>Cadastrar Animal</Text>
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