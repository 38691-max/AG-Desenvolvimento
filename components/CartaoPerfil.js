// Aluno(os): Seu Nome e Nome do Colega

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function CartaoPerfil({ nome, profissao, cidade, email }) {

  const enviarEmail = () => {
    Alert.alert("E-mail enviado para: " + email);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.profissao}>{profissao}</Text>
      <Text style={styles.cidade}>{cidade}</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity style={styles.botao} onPress={enviarEmail}>
        <Text style={styles.textoBotao}>ENVIAR E-MAIL</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    elevation: 5, // sombra Android
    shadowColor: '#000', // sombra iOS
    shadowOpacity: 0.2,
    shadowRadius: 4,
    alignItems: 'center',
    width: 300,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  profissao: {
    fontSize: 16,
    color: '#555',
  },

  cidade: {
    fontSize: 14,
    color: '#777',
  },

  email: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
  },

  botao: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
