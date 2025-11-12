import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DesenvolvimentoMobile() {
  return (
    <View style={styles.container}>
      <Ionicons name="phone-portrait-outline" size={70} color="#1B5E20" />
      <Text style={styles.title}>Desenvolvimento Mobile: Prof. Bruno</Text>
      <Text style={styles.text}>
        A disciplina de Desenvolvimento Mobile tem como objetivo ensinar os alunos a criar aplicativos
        para dispositivos móveis, utilizando o React Native e o JavaScript. 
        Nela, aprendemos sobre componentes, navegação, design responsivo e integração com APIs.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#2E7D32',
    textAlign: 'center',
  },
  text: {
    fontSize: 17,
    color: '#1B5E20',
    textAlign: 'center',
    lineHeight: 24,
  },
});
