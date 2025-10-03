import { ErrorMessage } from '@/components/auth/ErrorMessage';
import { useAuthContext, useRoleNavigation, UserRole } from '@/modules/auth';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import Footer from '@/components/footer';

export default function HomeScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const router = useRouter();
  const { login, isAuthenticated, user, error, clearError } = useAuthContext();
  const { navigateToUserDashboard } = useRoleNavigation();

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (isAuthenticated && user) {
      navigateToUserDashboard();
    }
  }, [isAuthenticated, user, navigateToUserDashboard]);

  // Limpiar error cuando el usuario empiece a escribir
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  const getRoleRoute = (roleName: string): string => {
    switch (roleName) {
      case UserRole.JEFE:
        return '/panel-jefe-directo';
      case UserRole.EMPLEADO:
        return 'Panel Sub-Administrador';
      case UserRole.ADMINISTRADOR:
        return '/panel-admin';
      case UserRole.SUB_ADMINISTRADOR:
        return '/panel-sub-admin';
      default:
        return '/';
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    setIsLoading(true);
    clearError();

    try {
      await login({ email, password });
      Alert.alert('Éxito', '¡Inicio de sesión exitoso! Redirigiendo...');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Sección de Login */}
      <View style={styles.loginSection}>
        <View style={styles.loginContainer}>
          {/* Logo y Título */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="trophy" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.brandTitle}>Sulicor</Text>
            <Text style={styles.subtitle}>Inicia sesión para continuar</Text>
          </View>

          {/* Formulario de Login */}
          <View style={styles.form}>
            {error && (
              <ErrorMessage
                message={error}
                onDismiss={clearError}
                type="error"
              />
            )}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Correo electrónico</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="tu.email@sulicor.com"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Contraseña</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons 
                    name={showPassword ? "eye-off-outline" : "eye-outline"} 
                    size={20} 
                    color="#9CA3AF" 
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator color="#FFFFFF" size="small" />
                  <Text style={styles.loginButtonText}>Iniciando...</Text>
                </View>
              ) : (
                <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Sección de Información */}
      <View style={styles.infoSection}>
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Reconoce, motiva y celebra el talento de tu equipo</Text>
          <Text style={styles.infoDescription}>
            Sulicor, distribuidora oficial de Aguardiente Antioqueño, te presenta una 
            plataforma innovadora donde los jefes pueden premiar a sus empleados con 
            puntos canjeables por increíbles premios.
          </Text>

          {/* Cita */}
          <View style={styles.quoteContainer}>
            <Text style={styles.quoteText}>
              "Cada logro merece ser celebrado, cada esfuerzo reconocido"
            </Text>
          </View>

          {/* Características */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="gift" size={24} color="#4CAF50" />
              </View>
              <Text style={styles.featureTitle}>Premios Únicos</Text>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="star" size={24} color="#F59E0B" />
              </View>
              <Text style={styles.featureTitle}>Reconocimiento</Text>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="people" size={24} color="#EF4444" />
              </View>
              <Text style={styles.featureTitle}>Trabajo en Equipo</Text>
            </View>
          </View>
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
  loginSection: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  loginContainer: {
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: 14,
    height: 48,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },
  eyeButton: {
    padding: 4,
  },
  loginButton: {
    backgroundColor: '#4CAF50',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 16,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  infoSection: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  infoContainer: {
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  infoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  infoDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4B5563',
    marginBottom: 24,
    textAlign: 'center',
  },
  quoteContainer: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 20,
    marginBottom: 32,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 20,
  },
  featureItem: {
    alignItems: 'center',
    minWidth: 100,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
});
