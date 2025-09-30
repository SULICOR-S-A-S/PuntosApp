import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Footer from '@/components/footer';

const { width } = Dimensions.get('window');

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

        {/* Mascota Ronaldo en esquina superior - Sin contenedor */}
        <View style={styles.mascotCorner}>
          {/* Globo de texto interactivo */}
          <TouchableOpacity 
            style={styles.speechBubble}
            onPress={handleMessageChange}
            activeOpacity={0.8}
          >
            <View style={styles.bubbleTail} />
            <Text style={styles.bubbleTitle}>{currentMessage.title}</Text>
            <Text style={styles.bubbleText}>{currentMessage.content}</Text>
            <View style={styles.tapIndicator}>
              <Text style={styles.tapText}>Toca para cambiar</Text>
            </View>
          </TouchableOpacity>

          {/* Mascota Ronaldo como imagen recortada */}
          <TouchableOpacity 
            onPress={handleMessageChange}
            activeOpacity={0.8}
          >
            <Image 
              source={require('@/assets/images/Ronaldo.png')} 
              style={styles.mascotImage}
              resizeMode="cover"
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
  // Contenedor de la mascota en esquina superior
  mascotCorner: {
    position: 'relative',
    marginBottom: 40,
    height: width < 768 ? 160 : 200,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  // Mascota Ronaldo como imagen recortada (sin contenedor)
  mascotImage: {
    width: width < 768 ? 120 : 180,
    height: width < 768 ? 160 : 200,
    position: 'absolute',
    top: 100,
    right: 0,
    zIndex: 2,
  },
  // Globo de texto interactivo
  speechBubble: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    padding: width < 768 ? 16 : 20,
    maxWidth: width < 768 ? width * 0.65 : width * 0.45,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1,
    marginRight: width < 768 ? 10 : 20,
  },
  bubbleTail: {
    position: 'absolute',
    right: -15,
    top: 30,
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
  bubbleTitle: {
    fontSize: width < 768 ? 16 : 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  bubbleText: {
    fontSize: width < 768 ? 13 : 15,
    lineHeight: width < 768 ? 20 : 22,
    color: '#E0E0E0',
    marginBottom: 12,
  },
  tapIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
  },
  tapText: {
    fontSize: width < 768 ? 10 : 12,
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