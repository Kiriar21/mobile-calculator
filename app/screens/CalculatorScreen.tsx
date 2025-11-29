import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import ButtonGrid from '../components/ButtonGrid';
import Display from '../components/Display';
import HistoryList from '../components/HistoryList';
import { darkTheme } from '../theme/darkTheme';
import { evaluateExpression } from '../utils/evaluateExpression';

const CalculatorScreen = () => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<Array<{ expr: string; res: string }>>([]);

  const handlePress = (value: string) => {
    if (value === '=') {
      try {
        const evalResult = evaluateExpression(expression);
        setResult(evalResult.toString());
        const newEntry = { expr: expression, res: evalResult.toString() };
        const updatedHistory = [newEntry, ...history];
        setHistory(updatedHistory);
        AsyncStorage.setItem('calc_history', JSON.stringify(updatedHistory));
        setExpression('');
      } catch (e) {
        setResult('Error');
      }
    } else if (value === 'C') {
      setExpression('');
      setResult('');
    } else if (value === '⌫') {
      setExpression(prev => prev.slice(0, -1));
    } else {
      setExpression(prev => prev + value);
    }
  };

  useEffect(() => {
    const loadHistory = async () => {
      const stored = await AsyncStorage.getItem('calc_history');
      if (stored) setHistory(JSON.parse(stored));
    };
    loadHistory();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>mobile calculator Artur M</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Display expression={expression} result={result} />
        <ButtonGrid onPress={handlePress} />
        <HistoryList history={history} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.background,
  },
  header: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    marginBottom: 10,
  },
  headerTitle: {
    color: darkTheme.textPrimary,
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
});

export default CalculatorScreen;
