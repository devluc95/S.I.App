
import React, { useState } from "react";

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
} from "react-native";

// USUÁRIOS E COOPERATIVAS PARA TESTES LOCAIS
const usuariosTeste = [
  {
    usuario: "lucas.andrade",
    senha: "123",
    cooperativas: [
      "R3 Cooperativa",
      "Rede Alternativa",
    ],
  },
  {
    usuario: "vilany.filha",
    senha: "123",
    cooperativas: [
      "R3 Cooperativa",
      "R3 Empresa",
      "Rede Alternativa",
    ],
  },
];

export default function LoginScreen({ navigation }) {
  // GERENCIAMENTO DOS CAMPOS DE ACESSO
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  // GERENCIAMENTO DOS DADOS DO USUÁRIO AUTENTICADO
  const [dadosUsuario, setDadosUsuario] = useState(null);

  // GERENCIAMENTO DA COOPERATIVA SELECIONADA
  const [cooperativa, setCooperativa] = useState("");

  // CONTROLE DE EXIBIÇÃO DO MODAL DE COOPERATIVAS
  const [modalVisivel, setModalVisivel] = useState(false);

  // CONTROLE DE VISUALIZAÇÃO DA SENHA
  const [mostrarSenha, setMostrarSenha] = useState(false);

  // VALIDAÇÃO SIMULADA DO LOGIN
  function realizarLogin() {
    if (!usuario.trim() || !senha) {
      Alert.alert(
        "Atenção",
        "Preencha o usuário e a senha para continuar."
      );
      return;
    }

    const usuarioEncontrado = usuariosTeste.find(
      (item) =>
        item.usuario === usuario.trim() &&
        item.senha === senha
    );

    if (!usuarioEncontrado) {
      Alert.alert(
        "Acesso negado",
        "Usuário ou senha inválidos."
      );
      return;
    }

    // ARMAZENA OS DADOS DO USUÁRIO AUTENTICADO
    setDadosUsuario(usuarioEncontrado);

    // LIMPA A COOPERATIVA ANTERIORMENTE SELECIONADA
    setCooperativa("");

    // EXIBE AS COOPERATIVAS VINCULADAS AO USUÁRIO
    setModalVisivel(true);
  }

  // SELEÇÃO DA COOPERATIVA
  function selecionarCooperativa(nome) {
    setCooperativa(nome);
    setModalVisivel(false);

    // DIRECIONA PARA A TELA PRINCIPAL
    navigation.navigate("Home", {
      usuario: dadosUsuario.usuario,
      cooperativa: nome,
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#12652F" barStyle="light-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.conteudo}
          keyboardShouldPersistTaps="handled"
        >
          {/* CABEÇALHO DA TELA DE LOGIN */}
          <View style={styles.cabecalho}>
            <Image
              source={require("../../assets/images/logo-si.png")}
              style={styles.logo}
              resizeMode="contain"
            />

            <Text style={styles.titulo}>BEM-VINDO!</Text>

            <Text style={styles.subtitulo}>
              Consulta de Produção do Cooperado
            </Text>
          </View>

          {/* FORMULÁRIO DE AUTENTICAÇÃO */}
          <View style={styles.formulario}>
            {/* CAMPO DE USUÁRIO */}
            <Text style={styles.label}>Usuário</Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu usuário"
              placeholderTextColor="#999999"
              value={usuario}
              onChangeText={setUsuario}
              autoCapitalize="none"
              autoCorrect={false}
            />

            {/* CAMPO DE SENHA */}
            <Text style={styles.label}>Senha</Text>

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
                  {mostrarSenha ? "Ocultar" : "Mostrar"}
                </Text>
              </Pressable>
            </View>

            {/* BOTÃO DE ACESSO */}
            <Pressable
              style={styles.botaoEntrar}
              onPress={realizarLogin}
            >
              <Text style={styles.textoBotao}>ENTRAR</Text>
            </Pressable>
          </View>

          {/* RODAPÉ DA APLICAÇÃO */}
          <View style={styles.rodape}>
            <Text style={styles.textoRodape}>
              Sistema de Consulta de Produção
            </Text>

            <Text style={styles.textoRodapePequeno}>S.I.App</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* MODAL DE SELEÇÃO DE COOPERATIVA */}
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

            {dadosUsuario?.cooperativas.map((item) => (
              <Pressable
                key={item}
                style={styles.opcaoModal}
                onPress={() => selecionarCooperativa(item)}
              >
                <Text style={styles.textoOpcao}>{item}</Text>
              </Pressable>
            ))}

            <Pressable
              onPress={() => setModalVisivel(false)}
              style={styles.cancelarModal}
            >
              <Text style={styles.textoCancelar}>Cancelar</Text>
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
    backgroundColor: "#FFFFFF",
  },

  conteudo: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  cabecalho: {
    backgroundColor: "#12652F",
    alignItems: "center",
    paddingTop: 45,
    paddingBottom: 45,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  logo: {
    width: 125,
    height: 125,
    backgroundColor: "#FFFFFF",
    borderRadius: 65,
    marginBottom: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },

  subtitulo: {
    fontSize: 14,
    color: "#E5F4E9",
    marginTop: 10,
    textAlign: "center",
  },

  formulario: {
    paddingHorizontal: 28,
    paddingTop: 35,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#245B35",
    marginBottom: 9,
    marginTop: 18,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: "#D8E5DA",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#333333",
    backgroundColor: "#FFFFFF",
  },

  campoSenha: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D8E5DA",
    borderRadius: 12,
    height: 54,
    paddingHorizontal: 14,
  },

  inputSenha: {
    flex: 1,
    fontSize: 15,
    color: "#333333",
  },

  botaoOlho: {
    padding: 8,
  },

  textoOlho: {
    color: "#267D40",
    fontSize: 12,
    fontWeight: "600",
  },

  botaoEntrar: {
    height: 55,
    backgroundColor: "#12652F",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,
    elevation: 3,
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  rodape: {
    alignItems: "center",
    marginTop: 45,
  },

  textoRodape: {
    color: "#477A55",
    fontSize: 13,
  },

  textoRodapePequeno: {
    color: "#999999",
    fontSize: 11,
    marginTop: 8,
  },

  fundoModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 25,
  },

  conteudoModal: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 22,
  },

  tituloModal: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#12652F",
    marginBottom: 15,
  },

  opcaoModal: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  textoOpcao: {
    fontSize: 16,
    color: "#333333",
  },

  cancelarModal: {
    alignItems: "center",
    marginTop: 18,
    padding: 10,
  },

  textoCancelar: {
    color: "#12652F",
    fontWeight: "bold",
  },
});


