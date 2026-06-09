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
import { useUpdateUser, useUpdateLocation } from '../../hooks/useUpdatePerfil'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useContext, useRef, useState } from 'react'
import { GeoResult, SelectedLocation } from '@/components/types/globalTypes'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { ProfileSelector } from '@/components/profileSelector'
import { PasswordInput } from '@/components/passwordInput'
import { PasswordRules } from '@/components/passwordRules'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { AuthContext } from '@/context/AuthContext/AuthContext'
import { InputField } from '@/components/inputField'
import { PageHeader } from '@/components/pageHeader'
import { StatusBar } from 'expo-status-bar'
import { STATE_MAP } from '@/enum/login'
import { styles } from './styles'
import GlobalLocationOnIcon from '@icons/global-location-on.svg'
import Toast from 'react-native-toast-message'

export function EditarPerfil() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const { auth, updateUser } = useContext(AuthContext)
  const user = auth?.user

  const { mutateAsync: mutateUser, isPending: isUserPending } = useUpdateUser(user?.id ?? 0)
  const { mutateAsync: mutateLocation, isPending: isLocationPending } = useUpdateLocation()

  const [fullName, setFullName] = useState(user?.fullName ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [profileType, setProfileType] = useState<number>(user?.profileType ?? 0)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [query, setQuery] = useState(() =>
    user?.city && user?.state ? `${user.city} — ${user.state}` : ''
  )
  const [results, setResults] = useState<GeoResult[]>([])
  const [selected, setSelected] = useState<SelectedLocation | null>(() =>
    user?.city
      ? { city: user.city, state: user.state ?? '', latitude: user.latitude ?? 0, longitude: user.longitude ?? 0 }
      : null
  )
  const [locationChanged, setLocationChanged] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [locationError, setLocationError] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const isPending = isUserPending || isLocationPending

  function handleQueryChange(text: string) {
    setQuery(text)
    setSelected(null)
    setLocationChanged(true)
    setLocationError('')
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (text.trim().length < 3) {
      setResults([])
      setShowDropdown(false)
      return
    }
    debounceRef.current = setTimeout(() => searchCities(text.trim()), 500)
  }

  async function searchCities(name: string) {
    setIsSearching(true)
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=10&language=pt&format=json`
      )
      const data = await res.json()
      const brazilResults: GeoResult[] = (data.results ?? []).filter(
        (r: GeoResult) => r.country_code === 'BR'
      )
      setResults(brazilResults)
      setShowDropdown(brazilResults.length > 0)
    } catch {
      setResults([])
      setShowDropdown(false)
    } finally {
      setIsSearching(false)
    }
  }

  function handleSelect(result: GeoResult) {
    const stateUF = STATE_MAP[result.admin1] ?? result.admin1?.substring(0, 2).toUpperCase() ?? ''
    setSelected({ city: result.name, state: stateUF, latitude: result.latitude, longitude: result.longitude })
    setQuery(`${result.name} — ${result.admin1}`)
    setShowDropdown(false)
    setResults([])
    setLocationError('')
    setLocationChanged(true)
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {}

    if (!fullName.trim() || !/^\s*\S+(?:\s+\S+)+\s*$/.test(fullName.trim())) {
      newErrors.fullName = 'Informe nome e sobrenome'
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Informe um e-mail válido'
    }

    if (password) {
      if (password.length < 12) {
        newErrors.password = 'Senha deve ter pelo menos 12 caracteres'
      } else if (!/[A-Z]/.test(password)) {
        newErrors.password = 'Senha deve conter pelo menos uma letra maiúscula'
      } else if (!/\d/.test(password)) {
        newErrors.password = 'Senha deve conter pelo menos um número'
      }
      if (!newErrors.password && password !== confirmPassword) {
        newErrors.confirmPassword = 'As senhas não coincidem'
      }
    }

    let locationOk = true
    if (locationChanged && !selected) {
      setLocationError('Selecione uma cidade da lista de sugestões.')
      locationOk = false
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0 && locationOk
  }

  async function onSubmit() {
    if (!validate()) return

    try {
      const userPayload: { full_name: string; email: string; profile_type: number; password?: string } = {
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        profile_type: profileType,
      }
      if (password) userPayload.password = password

      await mutateUser(userPayload)

      if (locationChanged && selected) {
        await mutateLocation(selected)
      }

      const updatedFields: Parameters<typeof updateUser>[0] = {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        profileType,
      }
      if (locationChanged && selected) {
        Object.assign(updatedFields, {
          city: selected.city,
          state: selected.state,
          latitude: selected.latitude,
          longitude: selected.longitude,
        })
      }

      await updateUser(updatedFields)
      Toast.show({ type: 'success', text1: 'Perfil atualizado com sucesso!' })
      navigation.goBack()
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Erro ao atualizar perfil.'
      Toast.show({ type: 'error', text1: msg })
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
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
          <ScreenHeader />

          <PageHeader
            badge="PERFIL"
            title={"Editar\nPerfil"}
            subtitle="Atualize seus dados de acesso e preferências."
          />

          <View style={styles.form}>
            <InputField
              label="Nome completo"
              placeholder="Nome e sobrenome"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
              inputBackground="#FFFFFF"
              error={errors.fullName}
            />

            <InputField
              label="E-mail"
              placeholder="exemplo@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              inputBackground="#FFFFFF"
              error={errors.email}
            />

            <View style={styles.sectionDivider}>
              <Text style={styles.sectionDividerText}>Alterar Senha</Text>
            </View>

            {!!password && <PasswordRules password={password} />}

            <PasswordInput
              label="NOVA SENHA"
              placeholder="Deixe em branco para manter a atual"
              value={password}
              onChangeText={setPassword}
              inputBackground="#FFFFFF"
              error={errors.password}
            />

            {!!password && (
              <PasswordInput
                label="CONFIRMAR NOVA SENHA"
                placeholder="Repita a nova senha"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                inputBackground="#FFFFFF"
                error={errors.confirmPassword}
              />
            )}

            <ProfileSelector
              value={profileType}
              onChange={setProfileType}
            />

            <View style={styles.sectionDivider}>
              <Text style={styles.sectionDividerText}>Localização da Fazenda</Text>
            </View>

            <View style={styles.searchContainer}>
              <Text style={styles.searchLabel}>CIDADE DA FAZENDA</Text>
              <View style={[styles.searchInputRow, !!locationError && styles.searchInputError]}>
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
              {!!locationError && <Text style={styles.errorText}>{locationError}</Text>}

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
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={onSubmit}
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
    </SafeAreaView>
  )
}