import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Toast from 'react-native-toast-message';

import { useCreateCultura } from './hooks/useCreateCultura';
import { styles } from './styles';

const plantingRowsImg = require('../../../assets/planting-rows.jpg');

const CULTURE_TYPES = ['Grãos', 'Hortaliças', 'Fruticultura'] as const;
type CultureTypeLabel = (typeof CULTURE_TYPES)[number];

const HARVEST_DAYS_DEFAULTS: Record<CultureTypeLabel, number> = {
  'Grãos': 120,
  'Hortaliças': 60,
  'Fruticultura': 365,
};

const CULTURE_TYPE_MAP: Record<CultureTypeLabel, 'graos' | 'hortalicas' | 'fruticultura'> = {
  'Grãos': 'graos',
  'Hortaliças': 'hortalicas',
  'Fruticultura': 'fruticultura',
};

const schema = yup.object({
  cultureName: yup.string().required('Nome da cultura obrigatório').min(2, 'Mínimo 2 caracteres'),
  plantingDate: yup.string().required('Data de plantio obrigatória'),
  area: yup
    .number()
    .typeError('Informe a área')
    .required('Área obrigatória')
    .min(0.01, 'Área deve ser maior que 0'),
  harvestDays: yup
    .number()
    .typeError('Informe os dias')
    .required('Dias para colheita obrigatório')
    .min(1, 'Mínimo 1 dia'),
});

type FormData = yup.InferType<typeof schema>;

function parseDateBR(value: string): string {
  const [day, month, year] = value.split('/');
  if (!day || !month || !year) return value;
  const fullYear = year.length === 2 ? `20${year}` : year;
  return `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

function maskDate(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function RegistrarCultura() {
  const navigation = useNavigation();
  const { mutate: createCultura, isPending } = useCreateCultura();
  const [cultureType, setCultureType] = useState<CultureTypeLabel>('Grãos');

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      cultureName: '',
      plantingDate: '',
      area: undefined,
      harvestDays: HARVEST_DAYS_DEFAULTS['Grãos'],
    },
  });

  function handleTypeSelect(type: CultureTypeLabel) {
    setCultureType(type);
    setValue('harvestDays', HARVEST_DAYS_DEFAULTS[type]);
  }

  function onSubmit(data: FormData) {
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
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color="#003E1C" />
            </TouchableOpacity>
          </View>

          <View style={styles.titleSection}>
            <Text style={styles.badge}>Nova Cultura</Text>
            <Text style={styles.pageTitle}>Registrar{'\n'}Cultura</Text>
            <Text style={styles.pageSubtitle}>Preencha os dados do novo plantio</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Nome da Cultura</Text>
              <Controller
                control={control}
                name="cultureName"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={[styles.input, errors.cultureName && styles.inputError]}
                    placeholder="Ex.: Milho Safrinha"
                    placeholderTextColor="#ABABAB"
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.cultureName && (
                <Text style={styles.errorText}>{errors.cultureName.message}</Text>
              )}
            </View>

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
                    <Ionicons name="calendar-outline" size={20} color="#9E9E8D" />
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
              <>
                <Text style={styles.submitButtonText}>Salvar Cultura</Text>
                <Ionicons name="save-outline" size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>

          <ImageBackground
            source={plantingRowsImg}
            style={styles.quoteCard}
            imageStyle={styles.quoteCardImage}
            resizeMode="cover"
          >
            <View style={styles.quoteBg}>
              <Text style={styles.quoteText}>
                "O segredo de uma boa colheita começa{'\n'}na precisão do registro."
              </Text>
            </View>
          </ImageBackground>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
