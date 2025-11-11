import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SobreScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="information-circle" size={80} color="#FFFFFF" />
      <Text style={styles.title}>Sobre o aplicativo</Text>
      <Text style={styles.text}>
        Este app foi criado para ajudar você a se organizar e lembrar de tarefas
        importantes do dia a dia. Simples, leve e eficiente!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2E7D32',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    color: '#E8F5E9',
  },
});
