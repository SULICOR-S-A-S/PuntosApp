import { AdminDashboard } from '@/modules/admin';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function GestionarRegistrosEmpleadoScreen() {
  return (
    <View style={styles.container}>
      <AdminDashboard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
