import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider } from '@/modules/auth';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          <Stack.Screen name="panel-admin" options={{ title: 'Panel Administrador', headerShown: true }} />
          <Stack.Screen name="panel-sub-admin" options={{ title: 'Panel Sub-Administrador', headerShown: true }} />
          <Stack.Screen name="panel-jefe-directo" options={{ title: 'Panel Jefe Directo', headerShown: true }} />
          <Stack.Screen name="gestionar-registros-empleado" options={{ title: 'Gestión de Registros', headerShown: true }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}
