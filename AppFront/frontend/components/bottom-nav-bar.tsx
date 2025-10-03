import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Animated,
  Dimensions,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

interface TabItem {
  id: string;
  label: string;
  icon: string;
}

// Tabs para usuarios no autenticados
const unauthenticatedTabs: TabItem[] = [
  { id: 'login', label: 'Iniciar Sesión', icon: 'log-in' },
  { id: 'home', label: 'Inicio', icon: 'home' },
  { id: 'about', label: 'Sobre Nosotros', icon: 'information-circle' },
  { id: 'request', label: 'Solicita tu Usuario', icon: 'person-add' },
];

// Tabs para usuarios autenticados
const authenticatedTabs: TabItem[] = [
  { id: 'home', label: 'Inicio', icon: 'home' },
  { id: 'search', label: 'Buscar', icon: 'search' },
  { id: 'favorites', label: 'Favoritos', icon: 'heart' },
  { id: 'profile', label: 'Perfil', icon: 'person' },
];

interface BottomNavBarProps {
  brandColor?: string;
  backgroundColor?: string;
  textColor?: string;
  isAuthenticated?: boolean;
  onTabPress?: (tabId: string) => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({
  brandColor = '#4CAF50',
  backgroundColor = '#FFFFFF',
  textColor = '#1F2937',
  isAuthenticated = false,
  onTabPress,
}) => {
  // Seleccionar tabs según el estado de autenticación
  const tabs = isAuthenticated ? authenticatedTabs : unauthenticatedTabs;
  const defaultTab = isAuthenticated ? 'home' : 'login';
  
  const [activeTab, setActiveTab] = useState<string>(defaultTab);
  const [animations] = useState(
    tabs.reduce((acc, tab) => {
      acc[tab.id] = new Animated.Value(tab.id === defaultTab ? 1 : 0);
      return acc;
    }, {} as Record<string, Animated.Value>)
  );

  const handleTabPress = (tabId: string) => {
    setActiveTab(tabId);

    // Animar el tab seleccionado
    tabs.forEach((tab) => {
      Animated.spring(animations[tab.id], {
        toValue: tab.id === tabId ? 1 : 0,
        useNativeDriver: true,
        friction: 5,
        tension: 100,
      }).start();
    });

    // Llamar callback si está definido
    if (onTabPress) {
      onTabPress(tabId);
    }
  };

  // Calcular el ancho dinámicamente según el número de tabs
  const tabWidth = (width - 16) / tabs.length; // 16 = paddingHorizontal total

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.contentContainer}>
        {/* Indicador deslizante de fondo */}
        <Animated.View
          style={[
            styles.activeIndicator,
            {
              backgroundColor: `${brandColor}20`,
              width: tabWidth - 8,
              transform: [
                {
                  translateX: tabs.findIndex((t) => t.id === activeTab) * tabWidth,
                },
              ],
            },
          ]}
        />

        {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        const scale = animations[tab.id].interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.15],
        });

        const translateY = animations[tab.id].interpolate({
          inputRange: [0, 1],
          outputRange: [0, -3],
        });

        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabButton}
            onPress={() => handleTabPress(tab.id)}
            activeOpacity={0.7}
          >
            <Animated.View
              style={[
                styles.iconContainer,
                {
                  transform: [{ scale }, { translateY }],
                },
              ]}
            >
              <Ionicons
                name={tab.icon as any}
                size={24}
                color={isActive ? brandColor : '#9CA3AF'}
              />
              
              {/* Punto indicador activo */}
              {isActive && (
                <Animated.View
                  style={[
                    styles.activeDot,
                    {
                      backgroundColor: brandColor,
                      opacity: animations[tab.id],
                    },
                  ]}
                />
              )}
            </Animated.View>

            <Animated.Text
              style={[
                styles.label,
                {
                  color: isActive ? brandColor : '#9CA3AF',
                  fontWeight: isActive ? '600' : '400',
                  opacity: animations[tab.id].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.7, 1],
                  }),
                },
              ]}
            >
              {tab.label}
            </Animated.Text>
          </TouchableOpacity>
        );
      })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  contentContainer: {
    flexDirection: 'row',
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
    paddingTop: 12,
    paddingHorizontal: 8,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: 8,
    left: 8,
    height: 56,
    borderRadius: 16,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    zIndex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    position: 'relative',
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
  label: {
    fontSize: 11,
    marginTop: 2,
    textAlign: 'center',
  },
});

export default BottomNavBar;