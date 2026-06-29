import React from 'react';
import { View, Text } from 'react-native';

import styles from '../../styles/authHeader.styles';

export default function AuthHeader({ title, subtitle }) {
    return (
        <View style={styles.container}>

            <Text style={styles.logo}>
                KEMOLT
            </Text>

            <Text style={styles.title}>
                {title}
            </Text>

            <Text style={styles.subtitle}>
                {subtitle}
            </Text>

        </View>
    );
}