import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { darkTheme } from '../theme/darkTheme';

type ButtonGridProps = {
    onPress: (value: string) => void;
};

const buttons = [
    ['C', '(', ')', '⌫'],
    ['√', '^', '/', '*'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '='],
    ['0', '.']
];

const ButtonGrid: React.FC<ButtonGridProps> = ({ onPress }) => {
    const getButtonStyle = (label: string) => {
        if (label === 'C' || label === '(' || label === ')' || label === '⌫') {
            return { backgroundColor: darkTheme.secondaryBackground };
        }
        if (['/', '*', '-', '+', '^', '√', '='].includes(label)) {
            if (label === '=') return { backgroundColor: darkTheme.equalsBackground };
            return { backgroundColor: darkTheme.operatorBackground };
        }
        return { backgroundColor: darkTheme.buttonBackground };
    };

    const getTextStyle = (label: string) => {
        if (label === 'C' || label === '(' || label === ')' || label === '⌫') {
            return { color: darkTheme.secondaryText };
        }
        if (['/', '*', '-', '+', '^', '√', '='].includes(label)) {
            return { color: darkTheme.operatorText };
        }
        return { color: darkTheme.buttonText };
    };

    return (
        <View style={styles.container}>
            {buttons.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((label) => {
                        const isEquals = label === '=';
                        let buttonStyle: any = styles.button;


                        if (label === '0') buttonStyle = { ...styles.button, flex: 2 };
                        if (label === '.') buttonStyle = { ...styles.button, flex: 2 };

                        return (
                            <TouchableOpacity
                                key={label}
                                style={[
                                    buttonStyle,
                                    getButtonStyle(label),
                                    isEquals && styles.equalsButton
                                ]}
                                onPress={() => onPress(label)}
                            >
                                <Text style={[styles.buttonText, getTextStyle(label)]}>{label}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 12,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    button: {
        flex: 1,
        height: 70,
        marginHorizontal: 5,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    equalsButton: {

    },
    buttonText: {
        fontSize: 28,
        fontWeight: '500',
    },
});

export default ButtonGrid;
