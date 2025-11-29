import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { darkTheme } from '../theme/darkTheme';

type HistoryItem = {
    expr: string;
    res: string;
};

type HistoryListProps = {
    history: HistoryItem[];
};

const HistoryList: React.FC<HistoryListProps> = ({ history }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>History</Text>
            {history.map((item, index) => (
                <View key={index} style={styles.item}>
                    <Text style={styles.expr}>{item.expr}</Text>
                    <Text style={styles.res}>= {item.res}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        backgroundColor: darkTheme.cardBackground,
        borderRadius: 12,
        padding: 12,
        width: '100%',
    },
    title: {
        color: darkTheme.textSecondary,
        fontSize: 14,
        marginBottom: 8,
        fontWeight: '600',
    },
    item: {
        borderBottomWidth: 1,
        borderBottomColor: '#333',
        paddingVertical: 8,
    },
    expr: {
        color: darkTheme.textSecondary,
        fontSize: 16,
        textAlign: 'right',
    },
    res: {
        color: darkTheme.accent,
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'right',
    },
});

export default HistoryList;
