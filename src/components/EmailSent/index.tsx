import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenHeader } from '../global/ScreenHeader';
import { GradientButton } from '../global/GradientButton';
import { colors } from '../../styles/colors';
import { styles } from './styles';
import type { RootStackParamList } from '../Tab/types';

type EmailSentNav = NativeStackNavigationProp<RootStackParamList>;

export function EmailSent() {
  const navigation = useNavigation<EmailSentNav>();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.successCluster}>
          <View style={styles.iconCircle}>
            <Ionicons name="mail-outline" size={40} color="#00731E" />
          </View>
          <View style={styles.successText}>
            <Text style={styles.title}>E-mail enviado!</Text>
            <Text style={styles.subtitle}>
              Verifique sua caixa de entrada e{'\n'}siga as instruções para redefinir{'\n'}sua senha
            </Text>
          </View>
        </View>

        <View style={styles.illustration}>
          <Ionicons name="mail-open-outline" size={72} color={colors.text.placeholder} />
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="mail-outline" size={16} color="#003E1C" />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Não encontrou o e-mail?</Text>
            <Text style={styles.infoBody}>
              Verifique sua caixa de spam{'\n'}ou lixo eletrônico.
            </Text>
          </View>
        </View>

        <GradientButton
          text="Voltar para o login"
          onPress={() => navigation.navigate('Authentication')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
