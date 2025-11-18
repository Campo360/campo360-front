import { StatusBar } from 'expo-status-bar';
import { Text, View, Image } from 'react-native';
import { Button } from '../Button'
import { styles } from './styles'
import logo from '../../../assets/Logo.png';

export function Login() {
    return (
        <View style={styles.content}>
            <StatusBar style="auto" />

            <View style={styles.header}>
                <Image
                    source={logo}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.subTitle}>Bem vindo ao Campo360!</Text>
                <Text style={styles.subTitle}>Seu sitema completo de gestão rural.</Text>
                
                <Button variant='primary' text="Login"></Button>
                <Button variant='primary' text="Registrar"></Button>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>© 2025 Campo360 - Desenvolvido para pequenos produtores</Text>
            </View>
        </View >
    );
}