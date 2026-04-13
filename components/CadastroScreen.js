import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';

export default function CadastroScreen({ navigation, setTarefas }) {
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [prazo, setPrazo] = useState('');

  function salvarTarefa() {
    if (!titulo.trim()) {
      Alert.alert('Erro', 'O título é obrigatório!');
      return;
    }

    const novaTarefa = { titulo, categoria, prazo };

    setTarefas((prev) => [...prev, novaTarefa]);
    navigation.goBack();
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      
      <Text>Título *</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        value={titulo}
        onChangeText={setTitulo}
      />

      <Text>Categoria</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        value={categoria}
        onChangeText={setCategoria}
      />

      <Text>Prazo</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        value={prazo}
        onChangeText={setPrazo}
      />

      <Button title="SALVAR" onPress={salvarTarefa} />
    </View>
  );
}
