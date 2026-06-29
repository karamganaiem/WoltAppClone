import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { validateRegisterForm } from '../utils/registerValidation';

import AuthHeader from '../components/auth/AuthHeader';
import AuthInput from '../components/auth/AuthInput';
import AuthButton from '../components/auth/AuthButton';

import styles from '../styles/login.styles';

export default function Register() {

    const router = useRouter();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState([]);

    const handleRegister = () => {
    const validationErrors = validateRegisterForm({
        username,
        email,
        phonenumber: phoneNumber,
        password,
        confirmPassword
    });

    if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
    }

    setErrors([]);

    console.log('Register Validation Passed');
};

    return (
        <View style={styles.container}>

            <View style={styles.card}>

                <AuthHeader
                    title="Create Account"
                    subtitle="Join KEMOLT today"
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
                        placeholder="Email"
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                    />

                    <AuthInput
                        placeholder="Phone Number"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                        style={styles.input}
                    />

                    <AuthInput
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        style={styles.input}
                    />

                    <AuthInput
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry
                        style={styles.input}
                    />

                    <AuthButton
                        title="Sign Up"
                        style={styles.loginButton}
                        textStyle={styles.loginButtonText}
                        onPress={handleRegister}
                    />

                    <TouchableOpacity
                        onPress={() => router.back()}
                    >
                        <Text style={styles.registerText}>
                            Already have an account? Sign In
                        </Text>
                    </TouchableOpacity>

                </View>

            </View>

        </View>
    );
}