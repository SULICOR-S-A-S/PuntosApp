import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface FooterProps {
  brandColor?: string;
  backgroundColor?: string;
  textColor?: string;
}

const Footer: React.FC<FooterProps> = ({
  brandColor = '#4CAF50',
  backgroundColor = '#1a1f2e',
  textColor = '#a0a0a0',
}) => {
  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  const openEmail = () => {
    Linking.openURL('mailto:info@sulicor.com');
  };

  const openPhone = () => {
    Linking.openURL('tel:+573123456789');
  };

  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Main Content */}
      <View style={[styles.content, isTablet && styles.contentTablet]}>
        {/* Brand Section */}
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <View style={[styles.brandContainer, { backgroundColor: brandColor }]}>
            <Text style={styles.brandLetter}>S</Text>
          </View>
          <Text style={styles.brandName}>Sulicor</Text>
          <Text style={[styles.description, { color: textColor }]}>
            Distribuidora oficial de Aguardiente Antioqueño, comprometida con el
            reconocimiento y motivación de nuestros equipos de trabajo.
          </Text>
        </View>

        {/* Quick Links Section */}
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <Text style={styles.sectionTitle}>Enlaces Rápidos</Text>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={[styles.linkText, { color: textColor }]}>
              Acerca de Nosotros
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={[styles.linkText, { color: textColor }]}>
              Cómo Funciona
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={[styles.linkText, { color: textColor }]}>
              Catálogo de Premios
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkItem}>
            <Text style={[styles.linkText, { color: textColor }]}>
              Preguntas Frecuentes
            </Text>
          </TouchableOpacity>
        </View>

        {/* Contact Section */}
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <Text style={styles.sectionTitle}>Contacto</Text>
          <TouchableOpacity style={styles.contactItem} onPress={openEmail}>
            <Ionicons name="mail-outline" size={20} color={textColor} />
            <Text style={[styles.contactText, { color: textColor }]}>
              info@sulicor.com
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contactItem} onPress={openPhone}>
            <Ionicons name="call-outline" size={20} color={textColor} />
            <Text style={[styles.contactText, { color: textColor }]}>
              +57 (4) 123-4567
            </Text>
          </TouchableOpacity>
          <View style={styles.contactItem}>
            <Ionicons name="location-outline" size={20} color={textColor} />
            <Text style={[styles.contactText, { color: textColor }]}>
              Medellín, Antioquia{'\n'}Colombia
            </Text>
          </View>
        </View>

        {/* Social Media Section */}
        <View style={[styles.section, isTablet && styles.sectionTablet]}>
          <Text style={styles.sectionTitle}>Síguenos</Text>
          <View style={styles.socialContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openLink('https://www.linkedin.com')}
            >
              <Ionicons name="logo-linkedin" size={24} color={textColor} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openLink('https://www.instagram.com')}
            >
              <Ionicons name="logo-instagram" size={24} color={textColor} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openLink('https://www.facebook.com')}
            >
              <Ionicons name="logo-facebook" size={24} color={textColor} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <View style={styles.divider} />
        <View style={[styles.bottomContent, isDesktop && styles.bottomContentDesktop]}>
          <Text style={[styles.copyright, { color: textColor }]}>
            © 2025 Sulicor. Todos los derechos reservados.
          </Text>
          <View style={styles.legalLinks}>
            <TouchableOpacity>
              <Text style={[styles.legalText, { color: textColor }]}>
                Política de Privacidad
              </Text>
            </TouchableOpacity>
            <Text style={[styles.separator, { color: textColor }]}>|</Text>
            <TouchableOpacity>
              <Text style={[styles.legalText, { color: textColor }]}>
                Términos y Condiciones
              </Text>
            </TouchableOpacity>
            <Text style={[styles.separator, { color: textColor }]}>|</Text>
            <TouchableOpacity>
              <Text style={[styles.legalText, { color: textColor }]}>
                Política de Cookies
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 40,
    paddingBottom: 20,
  },
  content: {
    paddingHorizontal: 20,
    flexDirection: 'column',
    gap: 30,
  },
  contentTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
  },
  section: {
    flex: 1,
    minWidth: '100%',
    marginBottom: 20,
  },
  sectionTablet: {
    minWidth: '45%',
    maxWidth: '48%',
  },
  brandContainer: {
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  brandLetter: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  brandName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  linkItem: {
    paddingVertical: 8,
  },
  linkText: {
    fontSize: 14,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },
  contactText: {
    fontSize: 14,
    flex: 1,
  },
  socialContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  socialButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSection: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 20,
  },
  bottomContent: {
    alignItems: 'center',
    gap: 12,
  },
  bottomContentDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyright: {
    fontSize: 12,
    textAlign: 'center',
  },
  legalLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  legalText: {
    fontSize: 12,
  },
  separator: {
    fontSize: 12,
  },
});

export default Footer;