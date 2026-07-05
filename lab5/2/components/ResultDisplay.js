import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultDisplay({ result, expression }) {
  const hasResult = result !== null && result !== undefined;

  return (
    <View style={styles.container}>
      {hasResult ? (
        <>
          <Text style={styles.expression}>{expression}</Text>
          <Text style={styles.result}>{result}</Text>
        </>
      ) : (
        <Text style={styles.placeholder}>Selecione uma operação</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 100,
    borderRadius: 16,
    backgroundColor: '#f0f3ff',
    borderWidth: 2,
    borderColor: '#c5ceff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  expression: {
    fontSize: 15,
    color: '#7a8ac9',
    marginBottom: 8,
  },
  result: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2c3e8c',
  },
  placeholder: {
    fontSize: 15,
    color: '#aab2d8',
    fontStyle: 'italic',
  },
});
