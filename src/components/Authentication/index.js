import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
    KeyboardAvoidingView,
    ScrollView,
    Platform,
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Button } from '../Button';
import { styles } from './styles';
import logo from '../../../assets/Logo.png';

export function Authentication() {
    const navigation = useNavigation();
    const [isRegistering, setIsRegistering] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    async function handleAuth() {
        if (isRegistering) {
            Alert.alert("Sucesso", "Cadastro realizado (Simulação)");
            setIsRegistering(false);
        } else {
            navigation.replace('Home');
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >

            <View style={styles.contentContainer}>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.content}>
                        <StatusBar style="auto" />

                        <View style={styles.header}>
                            <Image source={logo} style={styles.logo} resizeMode="contain" />

                            <Text style={styles.subTitle}>
                                {isRegistering ? "Crie sua conta" : "Bem vindo ao Campo360!"}
                            </Text>

                            <Text style={styles.subTitle}>
                                Seu sistema completo de gestão rural.
                            </Text>
                        </View>

                        <View style={{ width: '100%', marginTop: 20, marginBottom: 20 }}>
                            {isRegistering && (
                                <TextInput
                                    placeholder="Nome completo"
                                    style={styles.input}
                                    value={name}
                                    onChangeText={setName}
                                />
                            )}

                            <TextInput
                                placeholder="Seu e-mail"
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <TextInput
                                placeholder="Sua senha"
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={true}
                            />

                            {isRegistering && (
                                <TextInput
                                    placeholder="Confirme sua senha"
                                    style={styles.input}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={true}
                                />
                            )}
                        </View>

                        <Button
                            variant='primary'
                            text={isRegistering ? "Cadastrar" : "Entrar"}
                            onPress={handleAuth}
                        />

                        <TouchableOpacity
                            onPress={() => setIsRegistering(!isRegistering)}
                            style={{ marginTop: 20, padding: 10 }}
                        >
                            <Text style={{ color: '#2E8B57', textAlign: 'center', fontWeight: 'bold' }}>
                                {isRegistering
                                    ? "Já possui conta? Voltar para Login"
                                    : "Não tem conta? Clique para Registrar"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>© 2025 Campo360 - Pequenos produtores</Text>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}
