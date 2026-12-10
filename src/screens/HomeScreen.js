import React from "react";

import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Alert,
} from "react-native";

export default function HomeScreen({ navigation }) {
  // Dados temporários do cooperado, aguardando integração com a API.
  const cooperado = "Vilany Freitas de Sousa Filha";
  const cooperativa = "R3 Cooperativa";
  // Exibe uma confirmação antes de retornar à tela anterior.
  const confirmarSaida = () => {
    Alert.alert(
      "Sair da tela?",
      "Tem certeza de que deseja sair?",
      [
        {
          text: "Não",
          style: "cancel",
        },
        {
          text: "Sim",
          onPress: () => navigation.goBack(),
        },
      ],
      { cancelable: false },
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#00552E" barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
      >
        {/* CABEÇALHO DA APLICAÇÃO */}
        <View style={styles.cabecalho}>
          <Pressable style={styles.botaoVoltar} onPress={confirmarSaida}>
            <Text style={styles.setaVoltar}>‹</Text>
          </Pressable>

          <Image
            source={require("../../assets/images/logo-si.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.identidade}>
            <Text style={styles.nomeEmpresa}>S.I.Soluções</Text>

            <Text style={styles.descricaoEmpresa}>Sistema de Reciclagem</Text>
          </View>
        </View>

        {/* IDENTIFICAÇÃO DO COOPERADO LOGADO */}
        <View style={styles.cartaoUsuario}>
          <View style={styles.avatar}>
            <View style={styles.cabecaAvatar} />
            <View style={styles.corpoAvatar} />
          </View>

          <View style={styles.dadosUsuario}>
            <Text style={styles.nomeCooperado}>Olá, {cooperado}</Text>

            <Text style={styles.nomeCooperativa}>{cooperativa}</Text>
          </View>
        </View>

        {/* BANNER INFORMATIVO DE CONSULTA */}
        <View style={styles.banner}>
          <View style={styles.bannerIcone}>
            <Image
              source={require("../../assets/images/logo sem fundo.png")}
              style={styles.imagemReciclagem}
              resizeMode="contain"
            />
          </View>

          <View style={styles.divisorBanner} />

          <View style={styles.bannerTexto}>
            <Text style={styles.tituloBanner}>Consulta de{"\n"}Produção</Text>

            <Text style={styles.subtituloBanner}>
              Acompanhe seus lançamentos, quantidades e valores.
            </Text>
          </View>

          <Text style={styles.folhas}>🌿</Text>
        </View>

        {/* ACESSO À CONSULTA DE PRODUÇÃO */}
        <Pressable
          style={({ pressed }) => [
            styles.botaoConsulta,
            pressed && styles.botaoPressionado,
          ]}
          // Direciona o cooperado para a tela de filtros do relatório.
          onPress={() => navigation.navigate("Filters")}
        >
          <Text style={styles.iconeConsulta}>▤⌕</Text>

          <Text style={styles.textoConsulta}>Consultar{"\n"}Produção</Text>
        </Pressable>

        {/* ESPAÇAMENTO INFERIOR DO CONTEÚDO */}
        <View style={styles.espacoInferior} />
      </ScrollView>

      {/* RODAPÉ DA APLICAÇÃO */}
      <View style={styles.rodape}>
        <Text style={styles.iconeRodape}>♻</Text>
      </View>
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
    paddingBottom: 75,
  },

  // Cabeçalho
  botaoVoltar: {
    width: 32,
    alignItems: "center",
    justifyContent: "center",
  },

  setaVoltar: {
    color: "#FFFFFF",
    fontSize: 45,
    lineHeight: 50,
  },

  cabecalho: {
    height: 170,
    backgroundColor: "#00552E",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  logo: {
    width: 68,
    height: 68,
    borderRadius: 40,
    backgroundColor: "#FFFFFF",
    marginLeft: 8,
    marginRight: 2,
  },

  identidade: {
    flex: 1,
    marginLeft: 20,
  },

  nomeEmpresa: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
  },

  descricaoEmpresa: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 3,
  },

  notificacao: {
    padding: 10,
  },

  // Identificação do cooperado
  cartaoUsuario: {
    marginHorizontal: 20,
    marginTop: 18,
    minHeight: 90,
    backgroundColor: "#EDF4EF",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#00613B",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  cabecaAvatar: {
    width: 20,
    height: 20,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    marginBottom: 3,
  },

  corpoAvatar: {
    width: 32,
    height: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: "#FFFFFF",
  },

  dadosUsuario: {
    flex: 1,
  },

  nomeCooperado: {
    color: "#00552E",
    fontSize: 15,
    fontWeight: "bold",
  },

  nomeCooperativa: {
    color: "#555555",
    fontSize: 13,
    marginTop: 4,
  },

  // Banner
  banner: {
    minHeight: 105,
    marginHorizontal: 16,
    marginTop: 22,
    borderRadius: 22,
    backgroundColor: "#006B35",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    overflow: "hidden",
  },

  bannerIcone: {
    width: "23%",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemReciclagem: {
    width: 85,
    height: 85,
    tintColor: "#FFFFFF",
  },

  divisorBanner: {
    width: 1,
    height: 90,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 8,
  },

  bannerTexto: {
    flex: 1,
    justifyContent: "center",
  },

  tituloBanner: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  subtituloBanner: {
    color: "#FFFFFF",
    fontSize: 11,
    marginTop: 7,
    lineHeight: 16,
  },

  folhas: {
    position: "absolute",
    right: -2,
    top: 6,
    bottom: 4,
    fontSize: 38,
    opacity: 0.65,
  },

  // Botão consultar
  botaoConsulta: {
    width: "70%",
    minHeight: 145,
    alignSelf: "center",
    marginTop: 35,
    borderWidth: 1,
    borderColor: "#65C69A",
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#00613B",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  botaoPressionado: {
    backgroundColor: "#EDF7F0",
    transform: [{ scale: 0.98 }],
  },

  iconeConsulta: {
    color: "#35A52C",
    fontSize: 43,
    fontWeight: "bold",
    marginTop: -10,
  },

  textoConsulta: {
    color: "#00552E",
    fontSize: 19,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 5,
  },

  espacoInferior: {
    flex: 1,
    minHeight: 80,
  },

  // Rodapé
  rodape: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 45,
    backgroundColor: "#087A31",
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 2,
  },

  iconeRodape: {
    color: "#8BE35A",
    fontSize: 30,
  },
});
