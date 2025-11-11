// scr/app/App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


import Home from './src/app/home/HomeScreen';
import Lembretes from './src/app/home/LembreteScreen';
import Sobre from './src/app/home/SobreScreen';
import Contato from './src/app/home/ContatoScreen';

const Tabs = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tabs.Navigator initialRouteName="Home">
        <Tabs.Screen name="Home" component={Home} />
        <Tabs.Screen name="Lembretes" component={Lembretes} />
        <Tabs.Screen name="Sobre" component={Sobre} />
        <Tabs.Screen name="Contato" component={Contato} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
