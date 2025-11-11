import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LembreteScreen() {
  const [lembrete, setLembrete] = useState('');
  const [lista, setLista] = useState([]);

  function adicionarLembrete() {
    if (lembrete.trim() === '') {
      alert('Digite um lembrete válido!');
      return;
    }

    setLista([...lista, lembrete]);
    setLembrete('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="add-circle" size={70} color="#FFFFFF" />
        <Text style={styles.title}>Adicionar Lembrete</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu lembrete..."
          placeholderTextColor="#A5D6A7"
          value={lembrete}
          onChangeText={setLembrete}
        />

        <TouchableOpacity style={styles.button} onPress={adicionarLembrete}>
          <Ionicons name="save-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>

        <Text style={styles.subtitle}>Meus Lembretes:</Text>
        <FlatList
          data={lista}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <Text style={styles.item}>• {item}</Text>}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2E7D32',
    justifyContent: 'center', // centraliza tudo verticalmente
    alignItems: 'center', // centraliza horizontalmente
    paddingHorizontal: 20,
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#A5D6A7',
    borderRadius: 8,
    padding: 10,
    color: '#fff',
    marginVertical: 5,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B5E20',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    gap: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    marginTop: 20,
    fontWeight: '500',
    color: '#C8E6C9',
  },
  item: {
    fontSize: 16,
    marginTop: 5,
    color: '#E8F5E9',
  },
});
