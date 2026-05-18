import React, { useContext } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  View,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Toast from 'react-native-toast-message';

import { InputField } from '../global/InputField';
import { GradientButton } from '../global/GradientButton';
import { AuthContext } from '../../context/AuthContext/AuthContext';
import { farmLocationSchema } from '../../schemas/authSchemas';

import { useFarmLocation } from './hooks/useFarmLocation';
import { styles } from './styles';
import type { FarmLocationFormData } from './types';
import type { RootStackParamList } from '../Tab/types';

type FarmNav = NativeStackNavigationProp<RootStackParamList>;

export function FarmLocation() {
  const navigation = useNavigation<FarmNav>();
  const { updateUser } = useContext(AuthContext);
  const { mutate, isPending } = useFarmLocation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FarmLocationFormData>({
    resolver: yupResolver(farmLocationSchema),
    defaultValues: { city: '', state: '' },
  });

  function onSubmit({ city, state }: FarmLocationFormData) {
    mutate({ city, state: state.toUpperCase() }, {
      onSuccess: async (response) => {
        await updateUser(response.data);
        navigation.replace('Home');
      },
      onError: (error: any) => {
        Toast.show({
          type: 'error',
          text1: 'Erro',
          text2: error.response?.data?.message || 'Falha ao salvar localização.',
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
              <Ionicons name="location-outline" size={36} color="#00731E" />
            </View>
          </View>

          <View style={styles.headerText}>
            <Text style={styles.title}>Onde fica sua fazenda?</Text>
            <Text style={styles.subtitle}>
              Informe a cidade e o estado para personalizar dados climáticos e regionais.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.row}>
              <View style={styles.cityField}>
                <Controller
                  control={control}
                  name="city"
                  render={({ field: { onChange, value } }) => (
                    <InputField
                      label="Cidade"
                      placeholder="Ex: Ribeirão Preto"
                      value={value}
                      onChangeText={onChange}
                      autoCapitalize="words"
                      error={errors.city?.message}
                      inputBackground='#fff'
                    />
                  )}
                />
              </View>
              <View style={styles.stateField}>
                <Controller
                  control={control}
                  name="state"
                  render={({ field: { onChange, value } }) => (
                    <InputField
                      label="UF"
                      placeholder="SP"
                      value={value}
                      onChangeText={(v) => onChange(v.toUpperCase())}
                      autoCapitalize="characters"
                      error={errors.state?.message}
                      inputBackground='#fff'
                    />
                  )}
                />
              </View>
            </View>

            <GradientButton
              text={isPending ? 'Salvando...' : 'Continuar'}
              onPress={handleSubmit(onSubmit)}
              disabled={isPending}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
