import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function AuthButton({
    title,
    onPress,
    style,
    textStyle
}) {
    return (
        <TouchableOpacity
            style={style}
            onPress={onPress}
            activeOpacity={0.85}
        >
            <Text style={textStyle}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}