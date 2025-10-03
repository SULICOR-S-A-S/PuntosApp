import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Dimensions,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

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
    paddingTop: 24,
    paddingBottom: 16,
  },
  content: {
    paddingHorizontal: 20,
    flexDirection: 'column',
    gap: 20,
  },
  contentTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    gap: 20,
  },
  section: {
    flex: 1,
    minWidth: '100%',
    marginBottom: 12,
  },
  sectionTablet: {
    minWidth: '45%',
    maxWidth: '48%',
  },
  brandContainer: {
    width: 40,
    height: 40,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  brandLetter: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  brandName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  linkItem: {
    paddingVertical: 4,
  },
  linkText: {
    fontSize: 13,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  contactText: {
    fontSize: 13,
    flex: 1,
  },
  socialContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  socialButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 16,
  },
  bottomContent: {
    alignItems: 'center',
    gap: 8,
  },
  bottomContentDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyright: {
    fontSize: 11,
    textAlign: 'center',
  },
  legalLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  legalText: {
    fontSize: 11,
  },
  separator: {
    fontSize: 11,
  },
});

export default Footer;