import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { View, Text, TouchableOpacity } from 'react-native'
import type { ScreenHeaderProps } from '../types/globalTypes'
import { RootStackParamList } from '../tabBar/types/tabBarTypes'
import { useNavigation } from '@react-navigation/native'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'

export function ScreenHeader({
  onBack
}: ScreenHeaderProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.side} onPress={onBack ?? (() => navigation.goBack())}>
        <GlobalArrowBackIcon width={24} height={24} color="#003E1C" />
      </TouchableOpacity>
      <Text style={styles.title}>Campo360</Text>
      <View style={styles.side} />
    </View>
  );
}