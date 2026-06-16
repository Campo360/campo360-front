import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Image,
  RefreshControl,
} from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import { calcAge, formatFullDate, formatMonth, formatShortDate } from '@/utils/formatters'
import { pickImage, appendImageToFormData } from '../../../../utils/pickImage'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation, useRoute } from '@react-navigation/native'
import { DetalhesAnimalRoute } from '../../types/pecuariaTypes'
import { useSlaughterAnimal } from '../../hooks/useSlaughterAnimal'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { uploadFormData } from '../../../../services/api'
import { useQueryClient } from '@tanstack/react-query'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { useVaccines } from '../../hooks/useVaccines'
import { STATUS_INFO } from '@/constants/pecuaria'
import { useWeights } from '../../hooks/useWeights'
import { useAnimal } from '../../hooks/useAnimais'
import { useState } from 'react'
import { styles } from './styles'
import PecMedicalServicesIcon from '@icons/pec-medical-services.svg'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import PecCheckCircleIcon from '@icons/pec-check-circle.svg'
import PecPhotoCameraIcon from '@icons/pec-photo-camera.svg'
import PecMonitoringIcon from '@icons/pec-monitoring.svg'
import GlobalDeleteIcon from '@icons/global-delete.svg'
import PecVaccinesIcon from '@icons/pec-vaccines.svg'
import noImageFallback from '@assets/no-image.jpg'
import GlobalEditIcon from '@icons/global-edit.svg'
import PecScaleIcon from '@icons/pec-scale.svg'
import Toast from 'react-native-toast-message'

export function DetalhesAnimal() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<DetalhesAnimalRoute>();
  const { animalId } = route.params;

  const { data: animal, isLoading, isError } = useAnimal(animalId);
  const { data: weights = [] } = useWeights(animalId);
  const { data: vaccines = [] } = useVaccines(animalId);
  const { mutate: slaughterAnimal, isPending: deleting } = useSlaughterAnimal();

  const [showAbateModal, setShowAbateModal] = useState(false);
  const [abateConfirmed, setAbateConfirmed] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const queryClient = useQueryClient();
  const { refreshing, onRefresh } = useRefresh();

  async function handleChangeImage() {
    const uri = await pickImage();
    if (!uri) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      appendImageToFormData(formData, uri);
      await uploadFormData(`/animals/${animalId}/image`, formData);
      queryClient.invalidateQueries({ queryKey: ['animal', animalId] });
      Toast.show({ type: 'success', text1: 'Foto atualizada!' });
    } catch (err: any) {
      const msg = err?.message ?? 'Erro ao enviar foto.';
      Toast.show({ type: 'error', text1: msg });
    } finally {
      setUploadingImage(false);
    }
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

  if (isError || !animal) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <Text style={styles.errorText}>Animal não encontrado.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const status = STATUS_INFO[animal.status];
  const typeLabel = animal.type === 'corte' ? 'Gado de Corte' : animal.type === 'leite' ? 'Gado de Leite' : 'Aves';
  const lastWeight = weights.length > 0 ? weights[0] : null;

  function handleConfirmAbate() {
    slaughterAnimal(animalId, {
      onSuccess: () => {
        setShowAbateModal(false);
        setAbateConfirmed(true);
      },
      onError: () => {
        Toast.show({ type: 'error', text1: 'Erro ao registrar abate.' });
        setShowAbateModal(false);
      },
    });
  }

  if (abateConfirmed) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader />
        <View style={styles.centered}>
          <View style={styles.successCard}>
            <PecCheckCircleIcon width={48} height={48} color="#1E5631" />
            <Text style={styles.successTitle}>Abate registrado com sucesso.</Text>
            <Text style={styles.successDesc}>
              O animal foi movido para o histórico de abates.
            </Text>
            <TouchableOpacity
              style={styles.backActionButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <GlobalArrowBackIcon width={20} height={20} color="#FFFFFF" />
              <Text style={styles.backActionText}>Voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <ScreenHeader />

        <TouchableOpacity
          style={styles.imageHero}
          activeOpacity={0.85}
          onPress={handleChangeImage}
          disabled={uploadingImage}
        >
          <Image
            source={animal.image_url ? { uri: animal.image_url } : noImageFallback}
            style={styles.imageHeroImg}
            resizeMode="cover"
          />
          <View style={styles.imageHeroCameraBtn}>
            {uploadingImage
              ? <ActivityIndicator color="#FFFFFF" size="small" />
              : <PecPhotoCameraIcon width={18} height={18} color="#FFFFFF" />
            }
          </View>
        </TouchableOpacity>

        <View style={styles.heroSection}>
          <Text style={styles.heroLabel}>DETALHES DO ANIMAL</Text>
          <Text style={styles.heroId}>{animal.identification}</Text>
          <Text style={styles.heroBreed}>{animal.breed} — {typeLabel}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusBadgeText, { color: status.text }]}>
              {status.label.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>PESO ATUAL</Text>
            <Text style={styles.infoCardValue}>
              {lastWeight ? `${lastWeight.weight} kg` : '—'}
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>IDADE</Text>
            <Text style={styles.infoCardValue}>{calcAge(animal.birthDate)}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>ENTRADA</Text>
            <Text style={styles.infoCardValue}>
              {animal.entryDate ? formatShortDate(animal.entryDate) : '—'}
            </Text>
          </View>
        </View>

        {weights.length > 0 && (() => {
          const timelineWeights = [...weights].slice(0, 4).reverse();
          return (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Histórico de Peso</Text>
                <PecMonitoringIcon width={20} height={20} color="#9E9E8D" />
              </View>
              <View style={styles.weightTimelineCard}>
                <View style={styles.weightTimelineRow}>
                  {timelineWeights.map((w) => (
                    <View key={w.id} style={styles.weightTimelineCol}>
                      <Text style={styles.weightTimelineMonth}>{formatMonth(w.weighingDate)}</Text>
                    </View>
                  ))}
                </View>
                <View style={styles.weightTimelineDotsRow}>
                  <View style={styles.weightTimelineConnector} />
                  {timelineWeights.map((w, i) => (
                    <View key={w.id} style={styles.weightTimelineCol}>
                      <TouchableOpacity
                        onPress={() => navigation.navigate('EditarPeso', {
                          weight: w,
                          animalId: animal.id,
                          identification: animal.identification,
                        })}
                        activeOpacity={0.7}
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                      >
                        <View style={[
                          styles.weightTimelineDot,
                          i === timelineWeights.length - 1 && styles.weightTimelineDotActive,
                        ]} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
                <View style={styles.weightTimelineRow}>
                  {timelineWeights.map((w, i) => (
                    <View key={w.id} style={styles.weightTimelineCol}>
                      <Text style={[
                        styles.weightTimelineValue,
                        i === timelineWeights.length - 1 && styles.weightTimelineValueActive,
                      ]}>
                        {w.weight}kg
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          );
        })()}

        {vaccines.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Histórico de Vacinação</Text>
              <TouchableOpacity onPress={() => navigation.navigate('HistoricoVacinacao', { animalId: animal.id, identification: animal.identification })}>
                <Text style={styles.sectionLink}>Ver Todos →</Text>
              </TouchableOpacity>
            </View>
            {vaccines.slice(0, 3).map((v) => (
              <View key={v.id} style={styles.vaccineCard}>
                <View style={styles.vaccineIconBg}>
                  <PecVaccinesIcon width={20} height={20} color="#6F7A6B" />
                </View>
                <View style={styles.vaccineCardInfo}>
                  <Text style={styles.vaccineCardName}>{v.vaccineType}</Text>
                  {v.nextDoseDate && (
                    <Text style={styles.vaccineNext}>
                      Próxima: {formatFullDate(v.nextDoseDate)}
                    </Text>
                  )}
                </View>
                <Text style={styles.vaccineDate}>{formatFullDate(v.applicationDate)}</Text>
                <TouchableOpacity
                  style={styles.editCardButton}
                  onPress={() => navigation.navigate('EditarVacina', { vaccine: v, animalId: animal.id })}
                  activeOpacity={0.6}
                >
                  <GlobalEditIcon width={16} height={16} color="#9E9E8D" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {animal.status !== 'abatido' && <View style={styles.actionBar}>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonPrimary]}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('RegistrarPeso', {
                animalId: animal.id,
                identification: animal.identification,
                lastWeight: lastWeight?.weight,
                breed: animal.breed,
                type: animal.type,
                status: animal.status,
              })
            }
          >
            <PecScaleIcon width={18} height={18} color="#FFFFFF" />
            <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Registrar Peso</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('RegistrarVacina', {
                animalId: animal.id,
                identification: animal.identification,
                breed: animal.breed,
                type: animal.type,
                status: animal.status,
                lastVaccineType: vaccines[0]?.vaccineType,
                lastVaccineDate: vaccines[0]?.applicationDate,
              })
            }
          >
            <PecMedicalServicesIcon width={18} height={18} color="#003E1C" />
            <Text style={styles.actionButtonText}>Registrar Vacina</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonDanger]}
            activeOpacity={0.8}
            onPress={() => setShowAbateModal(true)}
          >
            <GlobalDeleteIcon width={18} height={18} color="#E53935" />
            <Text style={[styles.actionButtonText, styles.actionButtonTextDanger]}>Registrar Abate</Text>
          </TouchableOpacity>
        </View>}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('EditarAnimal', { animalId: animal.id })}
      >
        <GlobalEditIcon width={24} height={24} color="#FFFFFF" />
      </TouchableOpacity>

      <Modal transparent visible={showAbateModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Confirmar Abate</Text>
            <Text style={styles.modalDesc}>
              Tem certeza que deseja registrar o abate do animal {animal.identification}? Esta ação não pode ser desfeita.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setShowAbateModal(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirm}
                onPress={handleConfirmAbate}
                disabled={deleting}
                activeOpacity={0.8}
              >
                {deleting ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.modalConfirmText}>Confirmar Abate</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}