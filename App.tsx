import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import DesenvolvimentoMobile from './src/app/home/DesenvolvimentoMobile';
import Portugues from './src/app/home/Portugues';
import Quimica from './src/app/home/Quimica';
import RedesDeComputadores from './src/app/home/RedesDeComputadores';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="DesenvolvimentoMobile"
        screenOptions={{
          headerStyle: { backgroundColor: '#2E7D32' },
          headerTintColor: '#fff',
          drawerActiveTintColor: '#2E7D32',
          drawerLabelStyle: { fontSize: 16, fontWeight: 'bold' },
        }}
      >
        <Drawer.Screen
          name="Desenvolvimento Mobile"
          component={DesenvolvimentoMobile}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="phone-portrait-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="Português"
          component={Portugues}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="book-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="Química"
          component={Quimica}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="flask-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="Redes de Computadores"
          component={RedesDeComputadores}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="wifi-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
