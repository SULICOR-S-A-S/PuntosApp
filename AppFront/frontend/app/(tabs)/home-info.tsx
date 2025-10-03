import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Footer from '@/components/footer';

export default function HomeInfoScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header con logo */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="trophy" size={40} color="#FFFFFF" />
          </View>
          <Text style={styles.brandTitle}>Sulicor</Text>
          <Text style={styles.tagline}>Reconoce, motiva y celebra el talento de tu equipo</Text>
        </View>

        {/* Sección de bienvenida */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>¡Bienvenido a Sulicor!</Text>
          <Text style={styles.welcomeText}>
            La plataforma innovadora donde los jefes pueden premiar a sus empleados 
            con puntos canjeables por increíbles premios.
          </Text>
        </View>

        {/* Características principales */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>¿Qué puedes hacer?</Text>
          
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="gift" size={32} color="#4CAF50" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Premios Únicos</Text>
              <Text style={styles.featureDescription}>
                Canjea tus puntos por premios exclusivos y experiencias únicas
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="star" size={32} color="#F59E0B" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Reconocimiento</Text>
              <Text style={styles.featureDescription}>
                Recibe puntos por tu buen desempeño y logros en el trabajo
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="people" size={32} color="#EF4444" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Trabajo en Equipo</Text>
              <Text style={styles.featureDescription}>
                Colabora con tus compañeros y alcanza objetivos juntos
              </Text>
            </View>
          </View>
        </View>

        {/* Cita inspiracional */}
        <View style={styles.quoteSection}>
          <Text style={styles.quoteText}>
            "Cada logro merece ser celebrado, cada esfuerzo reconocido"
          </Text>
        </View>

        {/* Call to action */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>¿Listo para comenzar?</Text>
          <Text style={styles.ctaText}>
            Inicia sesión con tus credenciales o solicita tu usuario si eres nuevo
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
  header: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: '#4CAF50',
    textAlign: 'center',
    fontWeight: '600',
  },
  welcomeSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4B5563',
  },
  featuresSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 20,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIcon: {
    width: 60,
    height: 60,
    borderRadius: 15,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  quoteSection: {
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  quoteText: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 26,
  },
  ctaSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  ctaText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});
