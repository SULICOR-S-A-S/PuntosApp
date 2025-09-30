import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Footer from '@/components/footer';

export default function FavoritesScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={styles.title}>Favoritos</Text>
        <Text style={styles.subtitle}>Tus premios favoritos</Text>
        
        {/* Aquí puedes agregar el contenido de favoritos */}
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            Próximamente: Lista de premios favoritos
          </Text>
        </View>
      </View>
      
      {/* Footer */}
      <Footer 
        brandColor="#4CAF50"
        backgroundColor="#1a1f2e"
        textColor="#a0a0a0"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 20,
    minHeight: 400,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 32,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  placeholderText: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
