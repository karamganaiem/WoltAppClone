import React from 'react';
import { TextInput } from 'react-native';

export default function AuthInput({
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    style
}) {
    return (
        <TextInput
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            style={style}
            autoCapitalize="none"
        />
    );
}