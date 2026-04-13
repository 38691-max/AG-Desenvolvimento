import React from 'react';
import { View, Button, FlatList, Text } from 'react-native';
import CardTarefa from './CardTarefa';

export default function HomeScreen({ navigation, tarefas }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Button
        title="ADICIONAR TAREFA"
        onPress={() => navigation.navigate('Cadastro')}
      />

      {tarefas.length === 0 && (
        <Text style={{ marginTop: 20 }}>
          Nenhuma tarefa cadastrada
        </Text>
      )}

      <FlatList
        data={tarefas}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <CardTarefa tarefa={item} />
        )}
      />

    </View>
  );
}
