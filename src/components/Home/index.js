import { StatusBar } from 'expo-status-bar';
import {
    KeyboardAvoidingView,
    ScrollView,
    Platform,
    View,
    Text,
    Image,
    TouchableOpacity
} from 'react-native';
import { styles } from './styles'
import logo from '../../../assets/Logo.png';

import { useNavigation } from '@react-navigation/native';

export function Home() {
    const navigation = useNavigation();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            enabled={Platform.OS === 'ios'}
        >
            <View style={styles.contentContainer}>
                <ScrollView
                    contentContainerStyle={{ paddingBottom: 24 }}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.content}>
                        <StatusBar style="auto" />

                        <View style={styles.header}>
                            <TouchableOpacity onPress={() => navigation.navigate('Authentication')}>
                                <Text style={{ color: 'blue', textAlign: 'center', marginTop: 10 }}>
                                    Ir para Login
                                </Text>
                            </TouchableOpacity>
                            <Image
                                source={logo}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                            <Text style={styles.subTitle}>Bem vindo ao Campo360!</Text>
                            <Text style={styles.title}>Em Desenvolvimento</Text>
                        </View>
                    </View >
                </ScrollView>
                <View style={styles.footer}>
                    <Text style={styles.footerText}>© 2025 Campo360 - Pequenos produtores</Text>
                </View>
            </View>
        </KeyboardAvoidingView >
    );
}