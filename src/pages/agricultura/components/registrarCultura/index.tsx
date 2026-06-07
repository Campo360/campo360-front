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
import { CreateEditCulturaFormData, CultureTypeLabel } from '../../types/agriculturaTypes'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { createEditCulturaSchema } from '@/schemas/agriculturaSchemas'
import { maskDate, parseDateBR } from '@/utils/formatters'
import { useForm, Controller } from 'react-hook-form'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useCreateCultura } from '../../hooks/useCreateCultura'
import { CULTURE_TYPE_MAP } from '@/enum/agricultura'
import { HeroImageCard } from '@/components/heroImageCard'
import { useNavigation } from '@react-navigation/native'
import { CULTURE_TYPES } from '@/constants/agricultura'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { InputField } from '../../../../components/inputField'
import { PageHeader } from '@/components/pageHeader'
import { useState } from 'react'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import Toast from 'react-native-toast-message'

const plantingRowsImg = require('@assets/planting-rows.jpg');

export function RegistrarCultura() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { mutate: createCultura, isPending } = useCreateCultura();
  const [cultureType, setCultureType] = useState<CultureTypeLabel>('Grãos');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateEditCulturaFormData>({
    resolver: yupResolver(createEditCulturaSchema),
    defaultValues: {
      cultureName: '',
      plantingDate: '',
      area: undefined,
      harvestDays: undefined,
    },
  });

  function handleTypeSelect(type: CultureTypeLabel) {
    setCultureType(type);
  }

  function onSubmit(data: CreateEditCulturaFormData) {
    createCultura(
      {
        cultureName: data.cultureName,
        area: data.area,
        plantingDate: parseDateBR(data.plantingDate),
        harvestDays: data.harvestDays,
        status: 'ativa',
        cultureType: CULTURE_TYPE_MAP[cultureType],
      },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Cultura registrada com sucesso!' });
          navigation.goBack();
        },
        onError: () => {
          Toast.show({ type: 'error', text1: 'Erro ao registrar cultura.' });
        },
      }
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <ScreenHeader />

          <PageHeader badge="Nova Cultura" title={"Registrar\nCultura"} subtitle="Preencha os dados do novo plantio" />

          <View style={styles.form}>
            <Controller
              control={control}
              name="cultureName"
              render={({ field: { onChange, value } }) => (
                <InputField
                  label="Nome da Cultura"
                  placeholder="Ex.: Milho Safrinha"
                  value={value}
                  onChangeText={onChange}
                  inputBackground="#FFFFFF"
                  error={errors.cultureName?.message}
                />
              )}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Data de Plantio</Text>
              <Controller
                control={control}
                name="plantingDate"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.plantingDate && styles.inputError]}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="dd/mm/aaaa"
                      placeholderTextColor="#ABABAB"
                      value={value}
                      onChangeText={(text) => onChange(maskDate(text))}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                    <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
                  </View>
                )}
              />
              {errors.plantingDate && (
                <Text style={styles.errorText}>{errors.plantingDate.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Área Plantada</Text>
              <Controller
                control={control}
                name="area"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.area && styles.inputError]}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="0,00"
                      placeholderTextColor="#ABABAB"
                      value={value !== undefined ? String(value) : ''}
                      onChangeText={(text) => onChange(parseFloat(text.replace(',', '.')) || undefined)}
                      keyboardType="decimal-pad"
                    />
                    <Text style={styles.inputSuffix}>Hectares</Text>
                  </View>
                )}
              />
              {errors.area && (
                <Text style={styles.errorText}>{errors.area.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Dias para Colheita</Text>
              <Controller
                control={control}
                name="harvestDays"
                render={({ field: { onChange, value } }) => (
                  <View style={[styles.inputRow, errors.harvestDays && styles.inputError]}>
                    <TextInput
                      style={styles.inputRowText}
                      placeholder="120"
                      placeholderTextColor="#ABABAB"
                      value={value !== undefined ? String(value) : ''}
                      onChangeText={(text) => onChange(parseInt(text) || undefined)}
                      keyboardType="number-pad"
                    />
                    <Text style={styles.inputSuffix}>Dias</Text>
                  </View>
                )}
              />
              {errors.harvestDays && (
                <Text style={styles.errorText}>{errors.harvestDays.message}</Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Cultura</Text>
              <View style={styles.typeSelector}>
                {CULTURE_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[styles.typeOption, cultureType === type && styles.typeOptionSelected]}
                    onPress={() => handleTypeSelect(type)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.typeOptionText,
                        cultureType === type && styles.typeOptionTextSelected,
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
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
              <Text style={styles.submitButtonText}>Salvar Cultura</Text>
            )}
          </TouchableOpacity>

          <HeroImageCard source={plantingRowsImg} height={200} overlay style={{ marginTop: 32 }}>
            <Text style={styles.quoteText}>
              "O segredo de uma boa colheita começa{'\n'}na precisão do registro."
            </Text>
          </HeroImageCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}