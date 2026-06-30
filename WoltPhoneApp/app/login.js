import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { validateLoginForm } from '../utils/registerValidation';
import { loginUser } from '../services/authService';    


import AuthHeader from '../components/auth/AuthHeader';
import AuthInput from '../components/auth/AuthInput';
import AuthButton from '../components/auth/AuthButton';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from '../styles/login.styles';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const [errors, setErrors] = useState([]);

    const handleLogin = async () => {
    const validationErrors = validateLoginForm({
        username,
        password
    });

    if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
    }

    setErrors([]);

    try {
    const response = await loginUser(username, password);

    const data = await response.json();
    if (response.status === 200 && data.token) {
        await AsyncStorage.setItem('token', data.token);

        await AsyncStorage.setItem(
            'user_session',
            JSON.stringify(data.user)
        );

        console.log('Token and user session saved');

        router.replace('/(tabs)');
    }

    console.log('Status:', response.status);
    console.log(data);

} catch (error) {
    console.log(error);
}
};

    return (
    <View style={styles.container}>

        <View style={styles.card}>

            <AuthHeader
                title="Welcome Back"
                subtitle="Sign in to continue"
            />
            {errors.length > 0 && (
                <View style={styles.errorContainer}>
                {errors.map((error, index) => (
            <Text
                key={index}
                style={styles.errorText}
            >
                {error}
            </Text>
        ))}
    </View>
)}

            <View style={styles.form}>

                <AuthInput
                    placeholder="Username"
                    value={username}
                    onChangeText={setUsername}
                    style={styles.input}
                />

                <AuthInput
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                />

                <AuthButton
                    title="Sign In"
                    style={styles.loginButton}
                    textStyle={styles.loginButtonText}
                    onPress={handleLogin}
                />

                <TouchableOpacity
                    onPress={() => router.push('/register')}
                >
                    <Text style={styles.registerText}>
                        Don't have an account? Sign Up
                    </Text>
                </TouchableOpacity>

            </View>

        </View>

    </View>
);
}