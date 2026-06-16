import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { View, Text, TouchableOpacity, ScrollView, RefreshControl } from 'react-native'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { ProducaoLeite } from './components/producaoLeite'
import { useNavigation } from '@react-navigation/native'
import { PECUARIA_TABS } from '@/constants/pecuaria'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ProducaoOvos } from './components/producaoOvos'
import { BrandHeader } from '../../components/brandHeader'
import { PageHeader } from '@/components/pageHeader'
import { StatusBar } from 'expo-status-bar'
import { useRefresh } from '@/hooks/useRefresh'
import { useState } from 'react'
import { Rebanho } from './components/rebanho'
import { styles } from './styles'
import { Tab } from './types/pecuariaTypes'
import GlobalAddIcon from '@icons/global-add.svg'

export function Pecuaria() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeTab, setActiveTab] = useState<Tab>('rebanho');
  const { refreshing, onRefresh } = useRefresh();

  function handleAddAnimal() {
    navigation.navigate('CadastrarAnimal');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}
      >
        <BrandHeader />

        <PageHeader title="Pecuária" subtitle="Gestão de Rebanho e Engorda" />

        <Text style={styles.tabSectionLabel}>GESTÃO DE REBANHO</Text>

        <View style={styles.tabBar}>
          {PECUARIA_TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'rebanho' && <Rebanho />}
        {activeTab === 'ovos' && <ProducaoOvos />}
        {activeTab === 'leite' && <ProducaoLeite />}
      </ScrollView>

      <TouchableOpacity style={styles.fab} activeOpacity={0.85} onPress={handleAddAnimal}>
        <GlobalAddIcon width={28} height={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}