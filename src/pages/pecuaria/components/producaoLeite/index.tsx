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
import { useAllMilkProducoes, useCreateMilkProducao } from '../../hooks/useMilkProducoes'
import { maskDate, parseDateBR, parseProductionDate } from '@/utils/formatters'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useState, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { IndicadoresClima } from '../indicadoresClima'
import { HeroImageCard } from '@/components/heroImageCard'
import { SelectField } from '@/components/selectField'
import { SelectModal } from '../../../../components/selectModal'
import { useAnimais } from '../../hooks/useAnimais'
import { LeiteCard } from './components/leiteCard'
import { styles } from './styles'
import GlobalCalendarIcon from '@icons/global-calendar.svg'
import PecGoutIcon from '@icons/pec-gout.svg'
import Toast from 'react-native-toast-message'

const vacaLeiteiraImg = require('@assets/vaca-leiteira.jpg')

export function ProducaoLeite() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: allAnimals = [], isLoading: loadingAnimals } = useAnimais({ type: 'leite' });
  const [selectedAnimalId, setSelectedAnimalId] = useState<number | null>(null);
  const [animalModalOpen, setAnimalModalOpen] = useState(false);
  const [liters, setLiters] = useState('');
  const [date, setDate] = useState('');

  const selectedAnimal = allAnimals.find((a) => a.id === selectedAnimalId) ?? null;
  const { data: producoes = [], isLoading: loadingProducoes } = useAllMilkProducoes();
  const { mutate: createProducao, isPending } = useCreateMilkProducao(selectedAnimalId);

  const activeAnimals = allAnimals.filter((a) => a.status === 'ativo');

  const animalMap = useMemo(
    () => Object.fromEntries(allAnimals.map((a) => [a.id, `${a.identification} — ${a.breed}`])),
    [allAnimals]
  );

  const weeklyAvg = useMemo(() => {
    const limit = new Date();
    limit.setDate(limit.getDate() - 7);
    const recent = producoes.filter((p) => parseProductionDate(p.productionDate) >= limit);
    if (recent.length === 0) return null;
    const total = recent.reduce((sum, p) => sum + Number(p.litersQuantity), 0);
    return (total / 7).toFixed(1);
  }, [producoes]);


  function handleSubmit() {
    if (!selectedAnimalId) {
      Toast.show({ type: 'error', text1: 'Selecione um animal.' });
      return;
    }
    const qty = parseFloat(liters.replace(',', '.'));
    if (isNaN(qty) || qty < 0) {
      Toast.show({ type: 'error', text1: 'Informe a quantidade de litros.' });
      return;
    }
    if (!date || date.length < 10) {
      Toast.show({ type: 'error', text1: 'Informe a data da coleta.' });
      return;
    }
    const parsedDate = parseDateBR(date);

    createProducao(
      { litersQuantity: qty, productionDate: parsedDate },
      {
        onSuccess: () => {
          Toast.show({ type: 'success', text1: 'Produção de leite registrada!' });
          setLiters('');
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
          <Text style={styles.sectionLabel}>PECUÁRIA / LEITEIRO</Text>
          <Text style={styles.sectionTitle}>Produção de Leite do Dia</Text>
          <Text style={styles.sectionDesc}>
            Registre a produção diária de leite por animal e acompanhe a evolução.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Selecione o Animal</Text>

            {loadingAnimals ? (
              <ActivityIndicator color="#1E5631" style={{ marginVertical: 8 }} />
            ) : (
              <SelectField
                value={selectedAnimal ? `${selectedAnimal.identification} — ${selectedAnimal.breed}` : ''}
                placeholder="Selecione um gado de leite"
                onPress={() => setAnimalModalOpen(true)}
              />
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Litros produzidos</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.inputRowText}
                placeholder="0,0"
                placeholderTextColor="#ABABAB"
                value={liters}
                onChangeText={setLiters}
                keyboardType="decimal-pad"
              />
              <Text style={styles.inputSuffix}>L</Text>
            </View>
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
            <TouchableOpacity onPress={() => navigation.navigate('HistoricoProducaoLeite')}>
              <Text style={styles.verTodosLink}>Ver Todos →</Text>
            </TouchableOpacity>
          </View>
          {loadingProducoes ? (
            <ActivityIndicator color="#1E5631" style={{ marginTop: 12 }} />
          ) : producoes.length === 0 ? (
            <View style={styles.emptyState}>
              <PecGoutIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>Nenhum registro ainda.</Text>
            </View>
          ) : (
            producoes.slice(0, 3).map((item) => (
              <LeiteCard
                key={item.id}
                item={item}
                animalLabel={animalMap[item.animalId]}
              />
            ))
          )}
        </View>

        <View style={styles.avgCard}>
          <Text style={styles.avgLabel}>MÉDIA SEMANAL</Text>
          <View style={styles.avgRow}>
            <Text style={styles.avgNumber}>{weeklyAvg ?? '0'}</Text>
            <Text style={styles.avgUnit}>L/dia</Text>
          </View>
        </View>

        <IndicadoresClima />

        <HeroImageCard source={vacaLeiteiraImg} height={220} style={{ marginTop: 44 }}>
          <Text style={styles.imageCardText}>Qualidade Premium</Text>
        </HeroImageCard>
      </ScrollView>

      <SelectModal
        visible={animalModalOpen}
        title="Selecione o Animal"
        options={activeAnimals.map((a) => `${a.identification} — ${a.breed}`)}
        selected={selectedAnimal ? `${selectedAnimal.identification} — ${selectedAnimal.breed}` : ''}
        onSelect={(label) => {
          const animal = activeAnimals.find((a) => `${a.identification} — ${a.breed}` === label);
          if (animal) setSelectedAnimalId(animal.id);
          setAnimalModalOpen(false);
        }}
        onClose={() => setAnimalModalOpen(false)}
        emptyMessage="Nenhum gado de leite ativo cadastrado."
      />
    </KeyboardAvoidingView>
  );
}