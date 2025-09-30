import { Tabs, useRouter, useSegments } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import BottomNavBar from '@/components/bottom-nav-bar';

export default function TabLayout() {
  const router = useRouter();
  const segments = useSegments();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Simular estado de autenticación (aquí puedes integrar con tu sistema de auth)
  useEffect(() => {
    // Por ahora, simulamos que el usuario no está autenticado
    // En una implementación real, esto vendría de tu contexto de autenticación
    setIsAuthenticated(false);
  }, []);

  const handleTabPress = (tabId: string) => {
    switch (tabId) {
      case 'login':
        router.push('/'); // Pantalla de login
        break;
      case 'home':
        router.push('/home-info'); // Pantalla de información
        break;
      case 'about':
        router.push('/about');
        break;
      case 'request':
        router.push('/request-user');
        break;
      case 'search':
        router.push('/explore');
        break;
      case 'favorites':
        router.push('/favorites');
        break;
      case 'profile':
        router.push('/profile');
        break;
      default:
        router.push('/');
    }
  };

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' }, // Ocultamos la tab bar por defecto
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Login',
          }}
        />
        <Tabs.Screen
          name="home-info"
          options={{
            title: 'Inicio',
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: 'Buscar',
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: 'Favoritos',
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Perfil',
          }}
        />
        <Tabs.Screen
          name="about"
          options={{
            title: 'Sobre Nosotros',
          }}
        />
        <Tabs.Screen
          name="request-user"
          options={{
            title: 'Solicita tu Usuario',
          }}
        />
      </Tabs>
      
      {/* Nuestra barra de navegación personalizada */}
      <BottomNavBar 
        brandColor="#4CAF50"
        backgroundColor="#FFFFFF"
        textColor="#1F2937"
        isAuthenticated={isAuthenticated}
        onTabPress={handleTabPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
