import React, { useState, useContext } from 'react';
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
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

import { Button } from '../Button';
import { styles } from './styles';
import logo from '../../../assets/Logo.png';

import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext/AuthContext';

export function Authentication() {
    const navigation = useNavigation();
    const { login, register } = useContext(AuthContext);

    const [isRegistering, setIsRegistering] = useState(false);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [profileType, setProfileType] = useState(null);

    async function handleAuth() {
        if (isRegistering) {
            try {

                if (!fullName.trim()) {
                    Alert.alert("Atenção", "Digite seu nome completo.");
                    return;
                }

                if (!email.trim()) {
                    Alert.alert("Atenção", "Digite um e-mail válido.");
                    return;
                }

                if (profileType === null) {
                    Alert.alert("Atenção", "Selecione o seu tipo de perfil.");
                    return;
                }

                if (!password.trim()) {
                    Alert.alert("Atenção", "Digite uma senha.");
                    return;
                }

                if (password !== confirmPassword) {
                    Alert.alert("Atenção", "As senhas devem ser iguais.");
                    return;
                }

                await register({
                    full_name: fullName,
                    email,
                    password,
                    profile_type: profileType,
                });

                Alert.alert("Sucesso", "Usuário criado com sucesso! Faça login para continuar.");
            } catch (error) {
                Alert.alert(
                    "Erro ao criar usuário",
                    error.response?.data?.message || "Falha no registro."
                );
            }

            setIsRegistering(false);
            return;
        }

        try {
            if (!email.trim() || !password.trim()) {
                Alert.alert("Atenção", "Preencha e-mail e senha.");
                return;
            }

            const response = await api.post("/login", {
                email,
                password
            });

            const token = response.data.token;
            const user = response.data.user

            await login(token, user);

            navigation.replace("Home");
        } catch (error) {
            Alert.alert(
                "Erro ao entrar",
                error.response?.data?.message || "Falha no login."
            );
        }
    }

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
                            <Image source={logo} style={styles.logo} resizeMode="contain" />
                            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                                <Text style={{ color: 'blue', textAlign: 'center', marginTop: 10 }}>
                                    Ir para Login
                                </Text>
                            </TouchableOpacity>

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
                                    value={fullName}
                                    onChangeText={setFullName}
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

                            {isRegistering && (
                                <View style={styles.pickerContainer}>
                                    <Picker
                                        selectedValue={profileType}
                                        onValueChange={(value) => setProfileType(value)}
                                        style={styles.picker}
                                    >
                                        <Picker.Item label="Você é..." value={null} />
                                        <Picker.Item label="Agricultor" value={0} />
                                        <Picker.Item label="Pecuário" value={1} />
                                        <Picker.Item label="Sou os dois" value={2} />
                                    </Picker>
                                </View>
                            )}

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
