
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Image,
  Pressable,
  Modal,
  StatusBar,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function LoginScreen() {

  // Estados dos campos
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  // Estado da cooperativa selecionada
  const [cooperativa, setCooperativa] = useState('');

  // Controle da lista de cooperativas
  const [modalVisivel, setModalVisivel] = useState(false);

  // Controle de visualização da senha
  const [mostrarSenha, setMostrarSenha] = useState(false);

  // Opções demonstrativas
  const cooperativas = [
    'R3 Cooperativa',
    'R3 Empresa',
    'Rede Alternativa',
  ];

  // Selecionar cooperativa
  function selecionarCooperativa(nome) {
    setCooperativa(nome);
    setModalVisivel(false);
  }

  // Login demonstrativo
  function realizarLogin() {

    if (!usuario.trim() || !senha || !cooperativa) {
      Alert.alert(
        'Atenção',
        'Preencha todos os campos para continuar.'
      );
      return;
    }

    Alert.alert(
      'Interface de demonstração',
      'A autenticação real será implementada posteriormente.'
    );
  }

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor="#12652F"
        barStyle="light-content"
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >

        <ScrollView
          contentContainerStyle={styles.conteudo}
          keyboardShouldPersistTaps="handled"
        >

          {/* Cabeçalho */}
          <View style={styles.cabecalho}>

            <Image
              source={require('../../assets/images/logo-si.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <Text style={styles.titulo}>
              BEM-VINDO!
            </Text>

            <Text style={styles.subtitulo}>
              Consulta de Produção do Cooperado
            </Text>

          </View>

          {/* Formulário */}
          <View style={styles.formulario}>

            {/* Usuário */}
            <Text style={styles.label}>
              Usuário
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu usuário"
              placeholderTextColor="#999999"
              value={usuario}
              onChangeText={setUsuario}
              autoCapitalize="none"
            />

            {/* Senha */}
            <Text style={styles.label}>
              Senha
            </Text>

            <View style={styles.campoSenha}>

              <TextInput
                style={styles.inputSenha}
                placeholder="Digite sua senha"
                placeholderTextColor="#999999"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
              />

              <Pressable
                onPress={() => setMostrarSenha(!mostrarSenha)}
                style={styles.botaoOlho}
              >
                <Text style={styles.textoOlho}>
                  {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                </Text>
              </Pressable>

            </View>

            {/* Cooperativa */}
            <Text style={styles.label}>
              Cooperativa / Empresa
            </Text>

            <Pressable
              style={styles.seletor}
              onPress={() => setModalVisivel(true)}
            >

              <Text
                style={[
                  styles.textoSeletor,
                  !cooperativa && styles.placeholder
                ]}
              >
                {cooperativa || 'Selecione sua cooperativa'}
              </Text>

              <Text style={styles.seta}>
                ▼
              </Text>

            </Pressable>

            {/* Botão entrar */}
            <Pressable
              style={styles.botaoEntrar}
              onPress={realizarLogin}
            >
              <Text style={styles.textoBotao}>
                ENTRAR
              </Text>
            </Pressable>

          </View>

          {/* Rodapé */}
          <View style={styles.rodape}>

            <Text style={styles.textoRodape}>
              Sistema de Consulta de Produção
            </Text>

            <Text style={styles.textoRodapePequeno}>
              S.I.App
            </Text>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>

      {/* Modal de seleção da cooperativa */}
      <Modal
        visible={modalVisivel}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisivel(false)}
      >

        <View style={styles.fundoModal}>

          <View style={styles.conteudoModal}>

            <Text style={styles.tituloModal}>
              Selecione a cooperativa
            </Text>

            {cooperativas.map((item, index) => (

              <Pressable
                key={index}
                style={styles.opcaoModal}
                onPress={() => selecionarCooperativa(item)}
              >
                <Text style={styles.textoOpcao}>
                  {item}
                </Text>
              </Pressable>

            ))}

            <Pressable
              onPress={() => setModalVisivel(false)}
              style={styles.cancelarModal}
            >
              <Text style={styles.textoCancelar}>
                Cancelar
              </Text>
            </Pressable>

          </View>

        </View>

      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  conteudo: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  cabecalho: {
    backgroundColor: '#12652F',
    alignItems: 'center',
    paddingTop: 45,
    paddingBottom: 45,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  logo: {
    width: 125,
    height: 125,
    backgroundColor: '#FFFFFF',
    borderRadius: 65,
    marginBottom: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },

  subtitulo: {
    fontSize: 14,
    color: '#E5F4E9',
    marginTop: 10,
    textAlign: 'center',
  },

  formulario: {
    paddingHorizontal: 28,
    paddingTop: 35,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#245B35',
    marginBottom: 9,
    marginTop: 18,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: '#D8E5DA',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#333333',
    backgroundColor: '#FFFFFF',
  },

  campoSenha: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D8E5DA',
    borderRadius: 12,
    height: 54,
    paddingHorizontal: 14,
  },

  inputSenha: {
    flex: 1,
    fontSize: 15,
    color: '#333333',
  },

  botaoOlho: {
    padding: 8,
  },

  textoOlho: {
    color: '#267D40',
    fontSize: 12,
    fontWeight: '600',
  },

  seletor: {
    height: 54,
    borderWidth: 1,
    borderColor: '#D8E5DA',
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  textoSeletor: {
    fontSize: 15,
    color: '#333333',
  },

  placeholder: {
    color: '#999999',
  },

  seta: {
    color: '#267D40',
    fontSize: 13,
  },

  botaoEntrar: {
    height: 55,
    backgroundColor: '#12652F',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
    elevation: 3,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  rodape: {
    alignItems: 'center',
    marginTop: 45,
  },

  textoRodape: {
    color: '#477A55',
    fontSize: 13,
  },

  textoRodapePequeno: {
    color: '#999999',
    fontSize: 11,
    marginTop: 8,
  },

  fundoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 25,
  },

  conteudoModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
  },

  tituloModal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#12652F',
    marginBottom: 15,
  },

  opcaoModal: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  textoOpcao: {
    fontSize: 16,
    color: '#333333',
  },

  cancelarModal: {
    alignItems: 'center',
    marginTop: 18,
    padding: 10,
  },

  textoCancelar: {
    color: '#12652F',
    fontWeight: 'bold',
  },

});

