import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// João Victor, Leandro Volpe, Victor Gabriel e Ana Clara Cajita

import HomeScreen from './components/HomeScreen';
import CadastroScreen from './components/CadastroScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [tarefas, setTarefas] = React.useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen {...props} tarefas={tarefas} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Cadastro">
          {(props) => (
            <CadastroScreen {...props} setTarefas={setTarefas} />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
