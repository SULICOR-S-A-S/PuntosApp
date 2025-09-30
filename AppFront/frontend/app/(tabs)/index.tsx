import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import Body from '@/components/body-rn';
import Footer from '@/components/footer';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Body Section - Pantalla principal de Sulicor */}
      <Body 
        brandColor="#4CAF50"
        backgroundColor="#FFFFFF"
        textColor="#1F2937"
      />
      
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
});
