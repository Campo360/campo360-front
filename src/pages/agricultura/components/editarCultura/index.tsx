import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Modal,
} from 'react-native'
import { CreateEditCulturaFormData, CultureTypeLabel, EditarCulturaRoute } from '../../types/agriculturaTypes'
import { useCultura, useDeleteCultura, useUpdateCultura } from '../../hooks/useCulturas'
import { CULTURE_TYPE_MAP, CULTURE_TYPE_REVERSE } from '@/enum/agricultura'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { isoToBR, maskDate, parseDateBR } from '@/utils/formatters'
import { createEditCulturaSchema } from '@/schemas/agriculturaSchemas'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useForm, Controller } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { CULTURE_TYPES } from '@/constants/agricultura'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { InputField } from '../../../../components/inputField'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import PecCheckCircleIcon from '@icons/pec-check-circle.svg'
import GlobalDeleteIcon from '@icons/global-delete.svg'
import Toast from 'react-native-toast-message'

export function EditarCultura() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EditarCulturaRoute>();
  const { cultureId } = route.params;

  const { data: culture, isLoading } = useCultura(cultureId);
  const { mutate: updateCultura, isPending } = useUpdateCultura(cultureId);
  const { mutate: deleteCultura, isPending: deleting } = useDeleteCultura(cultureId);
  const [cultureType, setCultureType] = useState<CultureTypeLabel>('Grãos');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);

  const { control, handleSubmit, reset, formState: { errors } } = useForm<CreateEditCulturaFormData>({
    resolver: yupResolver(createEditCulturaSchema),
    defaultValues: { cultureName: '', plantingDate: '', area: undefined, harvestDays: undefined },
  });

  useEffect(() => {
    if (!culture) return;
    setCultureType(CULTURE_TYPE_REVERSE[culture.cultureType] ?? 'Grãos');
    reset({
      cultureName: culture.cultureName ?? '',
      plantingDate: isoToBR(culture.plantingDate),
      area: culture.area,
      harvestDays: culture.harvestDays ?? undefined,
    });
  }, [culture]);

  function onSubmit(data: CreateEditCulturaFormData) {
    updateCultura(
      {
        cultureName: data.cultureName,
        area: data.area,
        plantingDate: parseDateBR(data.plantingDate),
        harvestDays: data.harvestDays,
        cultureType: CULTURE_TYPE_MAP[cultureType],
      },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Cultura atualizada com sucesso!' });
          navigation.goBack();
        },
        onError: () => {
          Toast.show({ type: 'error', text1: 'Erro ao atualizar cultura.' });
        },
      }
    );
  }

  function handleConfirmDelete() {
    deleteCultura(undefined, {
      onSuccess: () => {
        setShowDeleteModal(false);
        setDeleteConfirmed(true);
      },
      onError: () => {
        Toast.show({ type: 'error', text1: 'Erro ao excluir cultura.' });
        setShowDeleteModal(false);
      },
    });
  }

  if (deleteConfirmed) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader />
        <View style={styles.centered}>
          <View style={styles.successCard}>
            <PecCheckCircleIcon width={48} height={48} color="#1E5631" />
            <Text style={styles.successTitle}>A cultura foi excluída.</Text>
            <Text style={styles.successDesc}>
              Clique na seta para voltar ao painel de gestão.
            </Text>
            <TouchableOpacity style={styles.backActionButton} onPress={() => navigation.goBack()} activeOpacity={0.8}>
              <GlobalArrowBackIcon width={20} height={20} color="#FFFFFF" />
              <Text style={styles.backActionText}>Voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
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
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <ScreenHeader />

          <PageHeader badge="AGRICULTURA" title={"Editar\nCultura"} subtitle="Atualize os dados do seu plantio para manter o registro preciso." />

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
                      onChangeText={(t) => onChange(maskDate(t))}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                    <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
                  </View>
                )}
              />
              {errors.plantingDate && <Text style={styles.errorText}>{errors.plantingDate.message}</Text>}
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
                      onChangeText={(t) => onChange(parseFloat(t.replace(',', '.')) || undefined)}
                      keyboardType="decimal-pad"
                    />
                    <Text style={{ fontFamily: 'WorkSans_600SemiBold', fontSize: 12, color: '#9E9E8D' }}>Hectares</Text>
                  </View>
                )}
              />
              {errors.area && <Text style={styles.errorText}>{errors.area.message}</Text>}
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
                      placeholder="Ex.: 120"
                      placeholderTextColor="#ABABAB"
                      value={value !== undefined ? String(value) : ''}
                      onChangeText={(t) => onChange(parseInt(t) || undefined)}
                      keyboardType="number-pad"
                    />
                    <Text style={{ fontFamily: 'WorkSans_600SemiBold', fontSize: 12, color: '#9E9E8D' }}>Dias</Text>
                  </View>
                )}
              />
              {errors.harvestDays && <Text style={styles.errorText}>{errors.harvestDays.message}</Text>}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Cultura</Text>
              <View style={styles.typeSelector}>
                {CULTURE_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[styles.typeOption, cultureType === type && styles.typeOptionSelected]}
                    onPress={() => setCultureType(type)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.typeOptionText, cultureType === type && styles.typeOptionTextSelected]}>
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
              <Text style={styles.submitButtonText}>Salvar Alterações</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => setShowDeleteModal(true)}
            activeOpacity={0.85}
          >
            <GlobalDeleteIcon width={18} height={18} color="#B91C1C" />
            <Text style={styles.deleteButtonText}>Excluir Cultura</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal transparent visible={showDeleteModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Excluir Cultura</Text>
            <Text style={styles.modalDesc}>
              Tem certeza que deseja excluir a cultura{culture ? ` "${culture.cultureName}"` : ''}? Esta ação não pode ser desfeita.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setShowDeleteModal(false)} activeOpacity={0.8}>
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirm} onPress={handleConfirmDelete} disabled={deleting} activeOpacity={0.8}>
                {deleting ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.modalConfirmText}>Confirmar</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}