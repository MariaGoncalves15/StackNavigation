import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Portugues() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Português: Prof.Elaine📖</Text>
      <Text style={styles.text}>
        A disciplina de Português desenvolve a leitura, a escrita e a interpretação textual,
        aprimorando a comunicação e o domínio da língua portuguesa.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#9C27B0', marginBottom: 15 },
  text: { fontSize: 18, textAlign: 'center', color: '#333' },
});
