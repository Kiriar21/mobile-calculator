import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { darkTheme } from '../theme/darkTheme';

type DisplayProps = {
    expression: string;
    result: string;
};

const Display: React.FC<DisplayProps> = ({ expression, result }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.expression} numberOfLines={1} adjustsFontSizeToFit>
                {expression || '0'}
            </Text>
            <Text style={styles.result} numberOfLines={1} adjustsFontSizeToFit>
                {result}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: darkTheme.cardBackground,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 4,
    },
    expression: {
        fontSize: 28,
        color: darkTheme.textPrimary,
        textAlign: 'right',
    },
    result: {
        fontSize: 36,
        color: darkTheme.accent,
        textAlign: 'right',
        marginTop: 4,
    },
});

export default Display;
