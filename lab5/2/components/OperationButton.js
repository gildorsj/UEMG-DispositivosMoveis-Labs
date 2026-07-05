import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function OperationButton({ label, symbol, onPress, isActive }) {
  return (
    <TouchableOpacity
      style={[styles.button, isActive && styles.buttonActive]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Text style={[styles.symbol, isActive && styles.symbolActive]}>{symbol}</Text>
      <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d0d0d0',
    backgroundColor: '#fff',
  },
  buttonActive: {
    backgroundColor: '#4f6ef7',
    borderColor: '#4f6ef7',
  },
  symbol: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#444',
  },
  symbolActive: {
    color: '#fff',
  },
  label: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  labelActive: {
    color: '#dce3ff',
  },
});
