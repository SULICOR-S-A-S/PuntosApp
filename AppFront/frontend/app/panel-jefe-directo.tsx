import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function PanelJefeDirectoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel Jefe Directo</Text>
      <Text style={styles.subtitle}>Gestión de empleados y asignación de puntos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});
