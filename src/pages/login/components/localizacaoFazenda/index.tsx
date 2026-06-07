import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import type { FarmLocationFormData, FarmNav } from '../../types/loginTypes'
import { useContext, useRef, useState } from 'react'
import { useFarmLocation } from '../../hooks/useFarmLocation'
import { GradientButton } from '../../../../components/gradientButton'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AuthContext } from '../../../../context/AuthContext/AuthContext'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import GlobalLocationOnIcon from '@icons/global-location-on.svg'
import Toast from 'react-native-toast-message'

interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1: string;
  country_code: string;
}

interface SelectedLocation {
  city: string;
  state: string;
  latitude: number;
  longitude: number;
}

const STATE_MAP: Record<string, string> = {
  'Acre': 'AC', 'Alagoas': 'AL', 'Amapá': 'AP', 'Amazonas': 'AM',
  'Bahia': 'BA', 'Ceará': 'CE', 'Distrito Federal': 'DF', 'Espírito Santo': 'ES',
  'Goiás': 'GO', 'Maranhão': 'MA', 'Mato Grosso': 'MT', 'Mato Grosso do Sul': 'MS',
  'Minas Gerais': 'MG', 'Pará': 'PA', 'Paraíba': 'PB', 'Paraná': 'PR',
  'Pernambuco': 'PE', 'Piauí': 'PI', 'Rio de Janeiro': 'RJ', 'Rio Grande do Norte': 'RN',
  'Rio Grande do Sul': 'RS', 'Rondônia': 'RO', 'Roraima': 'RR', 'Santa Catarina': 'SC',
  'São Paulo': 'SP', 'Sergipe': 'SE', 'Tocantins': 'TO',
};

export function FarmLocation() {
  const navigation = useNavigation<FarmNav>();
  const { updateUser } = useContext(AuthContext);
  const { mutate, isPending } = useFarmLocation();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [selected, setSelected] = useState<SelectedLocation | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState('');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleQueryChange(text: string) {
    setQuery(text);
    setSelected(null);
    setError('');
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (text.trim().length < 3) {
      setResults([]);
      setShowDropdown(false);
      return;
    }
    debounceRef.current = setTimeout(() => searchCities(text.trim()), 500);
  }

  async function searchCities(name: string) {
    setIsSearching(true);
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=10&language=pt&format=json`
      );
      const data = await res.json();
      const brazilResults: GeoResult[] = (data.results ?? []).filter(
        (r: GeoResult) => r.country_code === 'BR'
      );
      setResults(brazilResults);
      setShowDropdown(brazilResults.length > 0);
    } catch {
      setResults([]);
      setShowDropdown(false);
    } finally {
      setIsSearching(false);
    }
  }

  function handleSelect(result: GeoResult) {
    const stateUF = STATE_MAP[result.admin1] ?? result.admin1?.substring(0, 2).toUpperCase() ?? '';
    setSelected({ city: result.name, state: stateUF, latitude: result.latitude, longitude: result.longitude });
    setQuery(`${result.name} — ${result.admin1}`);
    setShowDropdown(false);
    setResults([]);
    setError('');
  }

  function handleSubmit() {
    if (!selected) {
      setError('Selecione uma cidade da lista de sugestões.');
      return;
    }
    mutate(selected as FarmLocationFormData, {
      onSuccess: async (response) => {
        await updateUser(response.data);
        navigation.replace('Home');
      },
      onError: (err: any) => {
        Toast.show({
          type: 'error',
          text1: 'Erro',
          text2: err.response?.data?.message || 'Falha ao salvar localização.',
        });
      },
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.iconArea}>
            <View style={styles.iconCircle}>
              <GlobalLocationOnIcon width={36} height={36} color="#00731E" />
            </View>
          </View>

          <View style={styles.headerText}>
            <Text style={styles.title}>Onde fica sua fazenda?</Text>
            <Text style={styles.subtitle}>
              Busque a cidade para personalizar dados climáticos e regionais.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.searchContainer}>
              <Text style={styles.searchLabel}>CIDADE DA FAZENDA</Text>
              <View style={[styles.searchInputRow, !!error && styles.searchInputError]}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Ex: Ribeirão Preto"
                  placeholderTextColor="#ABABAB"
                  value={query}
                  onChangeText={handleQueryChange}
                  autoCapitalize="words"
                />
                {isSearching ? (
                  <ActivityIndicator size="small" color="#1E5631" />
                ) : (
                  <GlobalLocationOnIcon width={20} height={20} color="#9E9E8D" />
                )}
              </View>
              {!!error && <Text style={styles.errorText}>{error}</Text>}

              {showDropdown && results.length > 0 && (
                <View style={styles.dropdown}>
                  {results.map((r, index) => (
                    <TouchableOpacity
                      key={r.id}
                      style={[styles.dropdownItem, index === results.length - 1 && styles.dropdownItemLast]}
                      onPress={() => handleSelect(r)}
                      activeOpacity={0.7}
                    >
                      <GlobalLocationOnIcon width={16} height={16} color="#1E5631" />
                      <View style={styles.dropdownTexts}>
                        <Text style={styles.dropdownCity}>{r.name}</Text>
                        <Text style={styles.dropdownState}>{r.admin1}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <GradientButton
              text={isPending ? 'Salvando...' : 'Continuar'}
              onPress={handleSubmit}
              disabled={isPending}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
