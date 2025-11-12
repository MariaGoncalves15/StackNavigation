import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Quimica() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Química: Prof.Alan⚗️</Text>
      <Text style={styles.text}>
        A disciplina de Química estuda a composição, as transformações e as propriedades da matéria,
        relacionando os fenômenos químicos ao nosso cotidiano.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#F44336', marginBottom: 15 },
  text: { fontSize: 18, textAlign: 'center', color: '#333' },
});
