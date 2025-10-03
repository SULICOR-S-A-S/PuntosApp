import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Footer from '@/components/footer';

const { width } = Dimensions.get('window');
const isDesktop = width >= 768;

export default function AboutScreen() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const messages = [
    {
      title: "¡Hola! Soy Ronaldo",
      content: "Soy la mascota oficial de Sulicor y estoy aquí para contarte todo sobre nuestra increíble plataforma de reconocimiento. ¡Toca mi globo para saber más!"
    },
    {
      title: "Nuestra Misión",
      content: "Reconoce, motiva y celebra el talento de tu equipo. Creemos que cada logro merece ser celebrado y cada esfuerzo reconocido. ¡Eso es lo que me encanta hacer!"
    },
    {
      title: "Nuestra Visión",
      content: "Ser la plataforma líder en reconocimiento empresarial, transformando la cultura laboral a través de la motivación y el reconocimiento continuo de nuestros equipos."
    },
    {
      title: "Nuestro Objetivo",
      content: "Fortalecer el trabajo en equipo, aumentar la productividad y crear un ambiente laboral positivo donde cada empleado se sienta valorado y motivado a dar lo mejor de sí."
    }
  ];

  const handleMessageChange = () => {
    setCurrentMessageIndex((prevIndex) => 
      prevIndex === messages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentMessage = messages[currentMessageIndex];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Sobre Nosotros</Text>
          <Text style={styles.subtitle}>Conoce más sobre Sulicor</Text>
        </View>

        {/* Sección de Mascota - Responsive */}
        <View style={isDesktop ? styles.mascotSectionDesktop : styles.mascotSectionMobile}>
          {/* Globo de texto interactivo */}
          <TouchableOpacity 
            style={isDesktop ? styles.speechBubbleDesktop : styles.speechBubbleMobile}
            onPress={handleMessageChange}
            activeOpacity={0.8}
          >
            <View style={isDesktop ? styles.bubbleTailDesktop : styles.bubbleTailMobile} />
            <Text style={styles.bubbleTitle}>{currentMessage.title}</Text>
            <Text style={styles.bubbleText}>{currentMessage.content}</Text>
            <View style={styles.tapIndicator}>
              <Text style={styles.tapText}>Toca para cambiar</Text>
            </View>
          </TouchableOpacity>

          {/* Mascota Ronaldo */}
          <TouchableOpacity 
            onPress={handleMessageChange}
            activeOpacity={0.8}
            style={isDesktop ? styles.mascotContainerDesktop : styles.mascotContainerMobile}
          >
            <Image 
              source={require('@/assets/images/Ronaldo.png')} 
              style={isDesktop ? styles.mascotImageDesktop : styles.mascotImageMobile}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Información adicional estática */}
        <View style={styles.staticContent}>
          <View style={styles.infoCard}>
            <Ionicons name="trophy" size={40} color="#4CAF50" style={styles.cardIcon} />
            <Text style={styles.cardTitle}>Distribuidora Oficial</Text>
            <Text style={styles.cardText}>
              Sulicor es la distribuidora oficial de Aguardiente Antioqueño, comprometida con el 
              reconocimiento y motivación de nuestros equipos de trabajo.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="people" size={40} color="#F59E0B" style={styles.cardIcon} />
            <Text style={styles.cardTitle}>Trabajo en Equipo</Text>
            <Text style={styles.cardText}>
              Fomentamos la colaboración y el reconocimiento mutuo entre todos los miembros 
              de la organización.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="gift" size={40} color="#EF4444" style={styles.cardIcon} />
            <Text style={styles.cardTitle}>Premios Únicos</Text>
            <Text style={styles.cardText}>
              Ofrecemos un catálogo variado de recompensas que van desde experiencias 
              hasta productos exclusivos.
            </Text>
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
  content: {
    padding: 20,
    minHeight: 400,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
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
  },

  // DISEÑO PARA DESKTOP (Horizontal)
  mascotSectionDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    paddingVertical: 20,
    gap: 30,
  },
  speechBubbleDesktop: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    padding: 24,
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    position: 'relative',
  },
  bubbleTailDesktop: {
    position: 'absolute',
    right: -15,
    top: '50%',
    marginTop: -15,
    width: 0,
    height: 0,
    borderTopWidth: 15,
    borderLeftWidth: 15,
    borderBottomWidth: 15,
    borderRightWidth: 0,
    borderTopColor: 'transparent',
    borderLeftColor: '#4CAF50',
    borderBottomColor: 'transparent',
    borderRightColor: 'transparent',
  },
  mascotContainerDesktop: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascotImageDesktop: {
    width: 280,
    height: 280,
  },

  // DISEÑO PARA MOBILE (Vertical)
  mascotSectionMobile: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 40,
    gap: 20,
  },
  speechBubbleMobile: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    padding: 18,
    width: '90%',
    maxWidth: 350,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    position: 'relative',
    alignSelf: 'center',
  },
  bubbleTailMobile: {
    position: 'absolute',
    bottom: -15,
    left: '50%',
    marginLeft: -15,
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderTopWidth: 15,
    borderBottomWidth: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#4CAF50',
    borderBottomColor: 'transparent',
  },
  mascotContainerMobile: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  mascotImageMobile: {
    width: 220,
    height: 220,
  },

  // Estilos compartidos del globo
  bubbleTitle: {
    fontSize: isDesktop ? 20 : 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: isDesktop ? 'left' : 'center',
  },
  bubbleText: {
    fontSize: isDesktop ? 15 : 14,
    lineHeight: isDesktop ? 24 : 22,
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: isDesktop ? 'left' : 'center',
  },
  tapIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: isDesktop ? 'flex-start' : 'center',
  },
  tapText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontStyle: 'italic',
  },

  // Contenido estático adicional
  staticContent: {
    marginTop: 20,
    gap: 20,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  cardIcon: {
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5563',
    textAlign: 'center',
  },
});