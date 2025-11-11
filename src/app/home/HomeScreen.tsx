import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="home" size={80} color="#FFFFFF" />
      <Text style={styles.title}>Bem-vindo ao app de Lembretes Diários!💚</Text>
      <Text style={styles.text}>
        Organize seu dia adicionando lembretes importantes.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2f6c35ff', // verde escuro bonito
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 10,
    textAlign: 'center'
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    color: '#E8F5E9',
  },
});
