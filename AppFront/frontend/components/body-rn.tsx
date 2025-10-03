import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

interface BodyProps {
  brandColor?: string;
  backgroundColor?: string;
  textColor?: string;
}

const Body: React.FC<BodyProps> = ({
  brandColor = '#4CAF50',
  backgroundColor = '#FFFFFF',
  textColor = '#1F2937',
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    console.log('Login:', { email, password });
    Alert.alert('Éxito', 'Inicio de sesión exitoso');
  };

  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={[styles.content, isTablet && styles.contentTablet]}>
        {/* Lado Izquierdo - Información de Sulicor */}
        <View style={[styles.leftSection, isTablet && styles.leftSectionTablet]}>
          {/* Logo y Título */}
          <View style={styles.headerContainer}>
            <View style={[styles.logoContainer, { backgroundColor: brandColor }]}>
              <Ionicons name="trophy" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.brandTitle}>Sulicor</Text>
          </View>

          {/* Línea decorativa */}
          <View style={[styles.decorativeLine, { backgroundColor: brandColor }]} />

          {/* Título Principal */}
          <View style={styles.titleContainer}>
            <Text style={[styles.mainTitle, { color: textColor }]}>
              Reconoce, motiva y celebra
            </Text>
            <Text style={[styles.mainTitle, { color: brandColor }]}>
              el talento de tu equipo
            </Text>
          </View>

          {/* Descripción */}
          <Text style={[styles.description, { color: textColor }]}>
            Sulicor, distribuidora oficial de Aguardiente Antioqueño, te presenta una 
            plataforma innovadora donde los jefes pueden premiar a sus empleados con 
            puntos canjeables por increíbles premios.
          </Text>

          {/* Cita */}
          <View style={[styles.quoteContainer, { backgroundColor: `${brandColor}15` }]}>
            <View style={[styles.quoteBorder, { backgroundColor: brandColor }]} />
            <Text style={[styles.quoteText, { color: textColor }]}>
              "Cada logro merece ser celebrado, cada esfuerzo reconocido"
            </Text>
          </View>

          {/* Características */}
          <View style={[styles.featuresContainer, isTablet && styles.featuresTablet]}>
            {/* Premios Únicos */}
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, { backgroundColor: `${brandColor}20` }]}>
                <Ionicons name="gift" size={32} color={brandColor} />
              </View>
              <Text style={[styles.featureTitle, { color: textColor }]}>Premios Únicos</Text>
            </View>

            {/* Reconocimiento */}
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, { backgroundColor: '#FEF3C720' }]}>
                <Ionicons name="star" size={32} color="#F59E0B" />
              </View>
              <Text style={[styles.featureTitle, { color: textColor }]}>Reconocimiento</Text>
            </View>

            {/* Trabajo en Equipo */}
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, { backgroundColor: '#FEE2E220' }]}>
                <Ionicons name="people" size={32} color="#EF4444" />
              </View>
              <Text style={[styles.featureTitle, { color: textColor }]}>Trabajo en Equipo</Text>
            </View>
          </View>
        </View>

        {/* Lado Derecho - Formulario de Login */}
        <View style={[styles.rightSection, isTablet && styles.rightSectionTablet]}>
          <View style={styles.formContainer}>
            {/* Título del formulario */}
            <View style={styles.formHeader}>
              <Text style={[styles.formTitle, { color: textColor }]}>
                Bienvenido de vuelta
              </Text>
              <Text style={[styles.formSubtitle, { color: textColor }]}>
                Ingresa tus credenciales para continuar
              </Text>
            </View>

            {/* Formulario */}
            <View style={styles.form}>
              {/* Campo de Correo Electrónico */}
              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: textColor }]}>
                  Correo electrónico
                </Text>
                <View style={styles.inputWrapper}>
                  <View style={styles.iconContainer}>
                    <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                  </View>
                  <TextInput
                    style={[styles.input, { color: textColor }]}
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

              {/* Campo de Contraseña */}
              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: textColor }]}>
                  Contraseña
                </Text>
                <View style={styles.inputWrapper}>
                  <View style={styles.iconContainer}>
                    <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
                  </View>
                  <TextInput
                    style={[styles.input, { color: textColor }]}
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

              {/* Botón de Iniciar Sesión */}
              <TouchableOpacity
                style={[styles.loginButton, { backgroundColor: brandColor }]}
                onPress={handleLogin}
              >
                <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
              </TouchableOpacity>

              {/* ¿Olvidaste tu contraseña? */}
              <TouchableOpacity style={styles.forgotPassword}>
                <Text style={[styles.forgotPasswordText, { color: brandColor }]}>
                  ¿Olvidaste tu contraseña?
                </Text>
              </TouchableOpacity>

              {/* Separador */}
              <View style={styles.separator}>
                <View style={styles.separatorLine} />
                <Text style={[styles.separatorText, { color: textColor }]}>o</Text>
                <View style={styles.separatorLine} />
              </View>

              {/* ¿No tienes cuenta? */}
              <View style={styles.registerContainer}>
                <Text style={[styles.registerText, { color: textColor }]}>
                  ¿No tienes cuenta?{' '}
                </Text>
                <TouchableOpacity>
                  <Text style={[styles.registerLink, { color: brandColor }]}>
                    Crear cuenta
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 500,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flexDirection: 'column',
    minHeight: 500,
  },
  contentTablet: {
    flexDirection: 'row',
    minHeight: 600,
  },
  leftSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 32,
    justifyContent: 'center',
  },
  leftSectionTablet: {
    paddingHorizontal: 40,
    paddingVertical: 48,
  },
  rightSection: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
    paddingVertical: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightSectionTablet: {
    paddingHorizontal: 40,
    paddingVertical: 48,
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  decorativeLine: {
    width: 48,
    height: 3,
    borderRadius: 2,
    marginBottom: 24,
  },
  titleContainer: {
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
    marginBottom: 6,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  quoteContainer: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 8,
    marginBottom: 32,
    position: 'relative',
  },
  quoteBorder: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    lineHeight: 24,
    flex: 1,
    marginLeft: 12,
  },
  featuresContainer: {
    flexDirection: 'column',
    gap: 20,
  },
  featuresTablet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  // Estilos del formulario
  formHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: 14,
    height: 44,
  },
  iconContainer: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  eyeButton: {
    padding: 4,
  },
  loginButton: {
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 15,
    fontWeight: '600',
  },
  forgotPassword: {
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: 13,
    fontWeight: '500',
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#D1D5DB',
  },
  separatorText: {
    paddingHorizontal: 12,
    fontSize: 13,
    backgroundColor: '#FFFFFF',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    fontSize: 13,
  },
  registerLink: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default Body;
