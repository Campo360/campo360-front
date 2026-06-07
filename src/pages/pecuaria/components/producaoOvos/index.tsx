import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { maskDate, parseDateBR, parseProductionDate } from '@/utils/formatters'
import { useAllEggProducoes, useCreateEggProducao } from '../../hooks/useEggProducoes'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useMemo, useState } from 'react'
import { ProducaoOvosCard } from './components/producaoOvosCard'
import { useNavigation } from '@react-navigation/native'
import { IndicadoresClima } from '../indicadoresClima'
import { HeroImageCard } from '@/components/heroImageCard'
import { useAnimais } from '../../hooks/useAnimais'
import { SelectField } from '@/components/selectField'
import { SelectModal } from '../../../../components/selectModal'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import PecEggIcon from '@icons/pec-egg.svg'
import Toast from 'react-native-toast-message'

const producaoOvosImg = require('@assets/producao-ovos.jpg')

export function ProducaoOvos() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: allAnimals = [], isLoading: loadingAnimals } = useAnimais({ type: 'galinha' });
  const [selectedLot, setSelectedLot] = useState<string | null>(null);
  const [lotModalOpen, setLotModalOpen] = useState(false);
  const [eggsQty, setEggsQty] = useState('');
  const [date, setDate] = useState('');

  const { data: producoes = [], isLoading: loadingProducoes } = useAllEggProducoes();
  const { mutate: createProducao, isPending } = useCreateEggProducao(selectedLot);

  const activeLots = useMemo(() => {
    const lots = allAnimals
      .filter((a) => a.status === 'ativo' && a.lot)
      .map((a) => a.lot as string);
    return [...new Set(lots)].sort();
  }, [allAnimals]);

  const lotBirdsCount = useMemo(() => {
    if (!selectedLot) return 0;
    return allAnimals.filter((a) => a.lot === selectedLot && a.status === 'ativo').length;
  }, [allAnimals, selectedLot]);

  const weeklyAvg = useMemo(() => {
    const limit = new Date();
    limit.setDate(limit.getDate() - 7);
    const recent = producoes.filter((p) => parseProductionDate(p.productionDate) >= limit);
    if (recent.length === 0) return null;
    const total = recent.reduce((sum, p) => sum + p.eggsQuantity, 0);
    return Math.round(total / 7);
  }, [producoes]);


  function handleSubmit() {
    if (!selectedLot) {
      Toast.show({ type: 'error', text1: 'Selecione um lote.' });
      return;
    }
    const qty = parseInt(eggsQty);
    if (!qty || qty < 0) {
      Toast.show({ type: 'error', text1: 'Informe a quantidade de ovos.' });
      return;
    }
    if (!date || date.length < 10) {
      Toast.show({ type: 'error', text1: 'Informe a data da coleta.' });
      return;
    }
    const parsedDate = parseDateBR(date);

    createProducao(
      { eggsQuantity: qty, productionDate: parsedDate },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Produção registrada!' });
          setEggsQty('');
          setDate('');
        },
        onError: (err: any) => {
          const msg = err?.response?.data?.message ?? 'Erro ao registrar produção.';
          Toast.show({ type: 'error', text1: msg });
        },
      }
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PECUÁRIA / AVICULTURA</Text>
          <Text style={styles.sectionTitle}>Produção de Ovos do Dia</Text>
          <Text style={styles.sectionDesc}>
            Gerencie a coleta diária e acompanhe a produtividade das suas aves.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Selecione o Lote</Text>

            {loadingAnimals ? (
              <ActivityIndicator color="#1E5631" style={{ marginVertical: 8 }} />
            ) : (
              <SelectField
                value={selectedLot ?? ''}
                placeholder="Selecione um lote de aves"
                onPress={() => setLotModalOpen(true)}
              />
            )}

            {selectedLot && lotBirdsCount > 0 && (
              <View style={styles.coopInfo}>
                <Text style={styles.coopInfoText}>
                  {lotBirdsCount} ave{lotBirdsCount !== 1 ? 's' : ''} neste lote
                </Text>
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Quantidade Coletada (unidades)</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#ABABAB"
              value={eggsQty}
              onChangeText={setEggsQty}
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Data da Coleta</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.inputRowText}
                placeholder="dd/mm/aaaa"
                placeholderTextColor="#ABABAB"
                value={date}
                onChangeText={(t) => setDate(maskDate(t))}
                keyboardType="numeric"
                maxLength={10}
              />
              <GlobalCalendarIcon width={20} height={20} color="#9E9E8D" />
            </View>
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            activeOpacity={0.85}
            onPress={handleSubmit}
            disabled={isPending}
          >
            {isPending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitButtonText}>Registrar Produção</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.historySection}>
          <View style={styles.listSectionHeader}>
            <Text style={styles.historySectionTitle}>Histórico Recente</Text>
            <TouchableOpacity onPress={() => navigation.navigate('HistoricoProducaoOvos')}>
              <Text style={styles.verTodosLink}>Ver Todos →</Text>
            </TouchableOpacity>
          </View>
          {loadingProducoes ? (
            <ActivityIndicator color="#1E5631" style={{ marginTop: 12 }} />
          ) : producoes.length === 0 ? (
            <View style={styles.emptyState}>
              <PecEggIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>Nenhum registro ainda.</Text>
            </View>
          ) : (
            producoes.slice(0, 3).map((item) => <ProducaoOvosCard key={item.id} item={item} />)
          )}
        </View>

        <View style={styles.avgCard}>
          <Text style={styles.avgLabel}>MÉDIA SEMANAL</Text>
          <View style={styles.avgRow}>
            <Text style={styles.avgNumber}>{weeklyAvg ?? 0}</Text>
            <Text style={styles.avgUnit}>ovos/dia</Text>
          </View>
        </View>

        <IndicadoresClima />

        <HeroImageCard source={producaoOvosImg} height={220} style={{ marginTop: 44 }}>
          <Text style={styles.imageCardText}>Qualidade Premium</Text>
        </HeroImageCard>
      </ScrollView>

      <SelectModal
        visible={lotModalOpen}
        title="Selecione o Lote"
        options={activeLots}
        selected={selectedLot ?? ''}
        onSelect={(lot) => {
          setSelectedLot(lot);
          setLotModalOpen(false);
        }}
        onClose={() => setLotModalOpen(false)}
        emptyMessage="Nenhum lote de aves ativo cadastrado."
      />
    </KeyboardAvoidingView>
  );
}
