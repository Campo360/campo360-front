import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation, CommonActions } from '@react-navigation/native'
import { View, Text, TouchableOpacity } from 'react-native'
import { RootStackParamList } from '../tabBar/types/tabBarTypes'
import { AuthContext } from '../../context/AuthContext/AuthContext'
import { useContext } from 'react'
import { styles } from './styles'
import NavMaquinariosIcon from '@icons/nav-maquinarios.svg'
import GlobalLogoutIcon from '@icons/global-logout.svg'

export function BrandHeader() {
  const { logout } = useContext(AuthContext);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  async function handleLogout() {
    await logout();
    navigation.getParent()?.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] })
    );
  }

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <NavMaquinariosIcon width={22} height={22} color="#003E1C" />
        <Text style={styles.title}>Campo360</Text>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
        <GlobalLogoutIcon width={24} height={24} color="#003E1C" />
      </TouchableOpacity>
    </View>
  );
}