import React from 'react';
import { View, Text } from 'react-native';

export default function CardTarefa({ tarefa }) {
  return (
    <View
      style={{
        borderWidth: 1,
        padding: 10,
        marginTop: 10,
        borderRadius: 8,
        backgroundColor: '#fff'
      }}
    >
      <Text style={{ fontWeight: 'bold' }}>{tarefa.titulo}</Text>
      <Text>Categoria: {tarefa.categoria || 'Não informada'}</Text>
      <Text>Prazo: {tarefa.prazo || 'Não definido'}</Text>
    </View>
  );
}
