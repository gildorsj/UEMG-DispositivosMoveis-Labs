import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import NumberInput from './components/NumberInput';
import OperationButton from './components/OperationButton';
import ResultDisplay from './components/ResultDisplay';
import CalculateButton from './components/CalculateButton';

const OPERATIONS = [
  { id: 'add', label: 'Soma', symbol: '+' },
  { id: 'sub', label: 'Subtração', symbol: '−' },
  { id: 'mul', label: 'Multiplicação', symbol: '×' },
  { id: 'div', label: 'Divisão', symbol: '÷' },
];

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState(null);
  const [result, setResult] = useState(null);
  const [expression, setExpression] = useState('');

  function calculate() {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      Alert.alert('Atenção', 'Por favor, insira dois números válidos.');
      return;
    }
    if (!operation) {
      Alert.alert('Atenção', 'Selecione uma operação.');
      return;
    }

    const op = OPERATIONS.find((o) => o.id === operation);
    let value;

    switch (operation) {
      case 'add':
        value = a + b;
        break;
      case 'sub':
        value = a - b;
        break;
      case 'mul':
        value = a * b;
        break;
      case 'div':
        if (b === 0) {
          Alert.alert('Erro', 'Divisão por zero não é permitida.');
          return;
        }
        value = a / b;
        break;
    }

    const formatted =
      Number.isInteger(value) ? String(value) : value.toFixed(4).replace(/\.?0+$/, '');

    setExpression(`${a} ${op.symbol} ${b} =`);
    setResult(formatted);
  }

  function handleSelectOperation(id) {
    setOperation(id);
    setResult(null);
    setExpression('');
  }

  const canCalculate = num1 !== '' && num2 !== '' && operation !== null;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Calculadora</Text>
        <Text style={styles.subtitle}>Informe os números e escolha a operação</Text>

        <View style={styles.card}>
          <NumberInput
            label="Primeiro número"
            value={num1}
            onChangeText={(v) => { setNum1(v); setResult(null); }}
          />
          <NumberInput
            label="Segundo número"
            value={num2}
            onChangeText={(v) => { setNum2(v); setResult(null); }}
          />

          <Text style={styles.sectionLabel}>Operação</Text>
          <View style={styles.operationsRow}>
            {OPERATIONS.map((op) => (
              <OperationButton
                key={op.id}
                label={op.label}
                symbol={op.symbol}
                isActive={operation === op.id}
                onPress={() => handleSelectOperation(op.id)}
              />
            ))}
          </View>

          <CalculateButton onPress={calculate} disabled={!canCalculate} />
        </View>

        <View style={styles.resultSection}>
          <Text style={styles.sectionLabel}>Resultado</Text>
          <ResultDisplay result={result} expression={expression} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#eef0fb',
  },
  scroll: {
    padding: 24,
    paddingTop: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a2460',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#7a82ae',
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 8,
  },
  operationsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  resultSection: {
    marginTop: 24,
  },
});
