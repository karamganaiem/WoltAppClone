import React, { useState } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    ActivityIndicator 
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants'; // 1. Import Expo Constants
import { validateLoginForm } from '../utils/registerValidation';
import { readProfileFromAuthToken } from '../utils/decode';
import { loginStyles as styles } from '../styles/login.styles';

// 2. Dynamically determine the host machine's IP address
const getBackendUrl = () => {
    const ip = process.env.EXPO_PUBLIC_BACKEND_IP;
    return `http://${ip}:3000/api/tokens`;
};
export default function LoginScreen({ setUser, setIsAuthenticated }) {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        const validationErrors = validateLoginForm({ username, password });

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);
        setLoading(true);

        try {
            // 3. Use the dynamic backend target link
            const targetUrl = getBackendUrl();
            console.log("Attempting login connection to:", targetUrl);

            const response = await fetch(targetUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.status === 200) {
                await AsyncStorage.setItem('token', data.token);

                const userSessionPayload = readProfileFromAuthToken(data.token);

                if (!userSessionPayload?.id) {
                    setErrors(['Login succeeded but user profile could not be parsed. Please try again.']);
                    setLoading(false);
                    return;
                }

                await AsyncStorage.setItem('user_session', JSON.stringify(userSessionPayload));

                if (setUser) setUser(userSessionPayload);
                if (setIsAuthenticated) setIsAuthenticated(true);

                router.replace('/(tabs)');
                return;
            }

            if (data.error) {
                setErrors(Array.isArray(data.error) ? data.error : [data.error]);
            } else {
                setErrors(['Login failed']);
            }
        } catch (error) {
            console.error("Login mobile connection error:", error);
            setErrors(['Server is not available. Please check network loop links.']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Login</Text>

                {errors.length > 0 && (
                    <View style={styles.errorContainer}>
                        {errors.map((error, index) => (
                            <Text style={styles.errorText} key={index}>
                                • {error}
                            </Text>
                        ))}
                    </View>
                )}

                <TextInput
                    style={styles.input}
                    placeholder="Username"
                    placeholderTextColor="#888"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#888"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                />

                <TouchableOpacity 
                    style={styles.button} 
                    onPress={handleLogin} 
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#ffffff" />
                    ) : (
                        <Text style={styles.buttonText}>Login</Text>
                    )}
                </TouchableOpacity>
                
                <TouchableOpacity onPress={() => router.push('/register')} style={styles.redirectLink}>
                    <Text style={styles.redirectText}>Don't have an account? Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}