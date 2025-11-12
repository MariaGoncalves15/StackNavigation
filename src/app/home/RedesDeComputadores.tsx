import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function RedesDeComputadores() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Redes de Computadores: Prof. Lucas🌐</Text>
      <Text style={styles.text}>
        Aqui aprendemos como os computadores se comunicam entre si,
        estudando protocolos, topologias, segurança e infraestrutura de rede.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#009688', marginBottom: 15, textAlign: 'center'},
  text: { fontSize: 18, textAlign: 'center', color: '#333' },
});
