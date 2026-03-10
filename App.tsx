import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button} from 'react-native';

export default function App() {
  
  const [mensagem, setMensagem] = useState ("Bem-vindo ao React Native");

  function mudarMensagem(){
    setMensagem("Escute Hit Me Hard and Soft!!");
  }

  function primeiraMensagem(){
    setMensagem("Bem-vindo ao React Native")
  }
  
  return (
    <View style={styles.container}>
      
      <Text style={styles.titulo}>
        Primeiro App React Native - Maria Vitoria Ap. Silva
      </Text>

      <Text style={styles.texto}>
        {mensagem}
      </Text>

      <Button
        title="Clique aqui"
        onPress={mudarMensagem}
      />

      <Button
        title='Voltar'
        onPress={primeiraMensagem}
      />

 
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor: '#dab9ff'
  },

  titulo:{
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20
  },

  texto:{
    fontSize: 30,
    marginBottom: 5,
  }


})
