import React, { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";

import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Alert,
} from "react-native";

export default function FiltersScreen({ navigation }) {
  // DADOS TEMPORÁRIOS DA TELA
  const hoje = new Date();

  function formatarData(data) {
    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const ano = data.getFullYear();

    return `${dia}/${mes}/${ano}`;
  }

  function atualizarData(texto, campo) {
    const numeros = texto.replace(/\D/g, "").slice(0, 8);

    let dataFormatada = numeros;

    if (numeros.length > 2) {
      dataFormatada = numeros.substring(0, 2) + "/" + numeros.substring(2);
    }

    if (numeros.length > 4) {
      dataFormatada =
        numeros.substring(0, 2) +
        "/" +
        numeros.substring(2, 4) +
        "/" +
        numeros.substring(4);
    }

    if (campo === "inicial") {
      setDataInicial(dataFormatada);
    } else {
      setDataFinal(dataFormatada);
    }
  }

  function converterData(data) {
    const [dia, mes, ano] = data.split("/");
    return new Date(Number(ano), Number(mes) - 1, Number(dia));
  }

  const [dataInicial, setDataInicial] = useState(formatarData(hoje));
  const [dataFinal, setDataFinal] = useState(formatarData(hoje));

  const [calendarioVisivel, setCalendarioVisivel] = useState(false);
  const [campoDataSelecionado, setCampoDataSelecionado] = useState("inicial");

  const [agrupado, setAgrupado] = useState("Sim");

  // DADOS DEMONSTRATIVOS, AGUARDANDO INTEGRAÇÃO COM A API.
  const cooperado = "Vilany Freitas de Sousa Filha";
  const cooperativa = "R3 Cooperativa";

  function abrirCalendario(campo) {
    setCampoDataSelecionado(campo);
    setCalendarioVisivel(true);
  }

  function selecionarData(event, dataSelecionada) {
    setCalendarioVisivel(false);

    if (event.type === "set" && dataSelecionada) {
      const dataFormatada = formatarData(dataSelecionada);

      if (campoDataSelecionado === "inicial") {
        setDataInicial(dataFormatada);
      } else {
        setDataFinal(dataFormatada);
      }
    }
  }

  function imprimirRelatorio() {
    if (!dataInicial.trim() || !dataFinal.trim()) {
      Alert.alert("Atenção", "Informe o período do relatório.");
      return;
    }

    const formatoData = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!formatoData.test(dataInicial) || !formatoData.test(dataFinal)) {
      Alert.alert("Data inválida", "Informe as datas no formato DD/MM/AAAA.");
      return;
    }

    const inicio = converterData(dataInicial);
    const fim = converterData(dataFinal);

    if (
      inicio.getDate() !== Number(dataInicial.substring(0, 2)) ||
      fim.getDate() !== Number(dataFinal.substring(0, 2))
    ) {
      Alert.alert("Data inválida", "Confira as datas informadas.");
      return;
    }

    if (fim < inicio) {
      Alert.alert(
        "Período inválido",
        "A data final não pode ser anterior à data inicial.",
      );
      return;
    }

    navigation.navigate("Report", {
      dataInicial,
      dataFinal,
      cooperado,
      cooperativa,
      agrupado,
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#00552E" barStyle="light-content" />

      {/* CABEÇALHO DA TELA DE FILTROS */}
      <View style={styles.cabecalho}>
        <Pressable
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.setaVoltar}>‹</Text>
        </Pressable>

        <Image
          source={require("../../assets/images/logo-si.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.tituloCabecalho}>
          <Text style={styles.tituloEmpresa}>Relatório de Compras</Text>

          <Text style={styles.subtituloEmpresa}>{cooperativa}</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* FILTRO DE PERÍODO */}
        <View style={styles.secaoPeriodo}>
          <Text style={styles.labelSecao}>Período:</Text>

          <View style={styles.linhaDatas}>
            <View style={styles.campoData}>
              <Pressable onPress={() => abrirCalendario("inicial")}>
                <Image
                  source={{
                    uri: "https://img.icons8.com/ios/50/calendar--v1.png",
                  }}
                  style={styles.iconeCalendario}
                  resizeMode="contain"
                />
              </Pressable>

              <TextInput
                style={styles.inputData}
                value={dataInicial}
                onChangeText={(texto) => atualizarData(texto, "inicial")}
                placeholder="DD/MM/AAAA"
                keyboardType="numeric"
                maxLength={10}
                editable={true}
              />
            </View>

            <Text style={styles.textoAte}>à</Text>

            <View style={styles.campoData}>
              <Pressable onPress={() => abrirCalendario("final")}>
                <Image
                  source={{
                    uri: "https://img.icons8.com/ios/50/calendar--v1.png",
                  }}
                  style={styles.iconeCalendario}
                  resizeMode="contain"
                />
              </Pressable>

              <TextInput
                style={styles.inputData}
                value={dataFinal}
                onChangeText={(texto) => atualizarData(texto, "final")}
                placeholder="DD/MM/AAAA"
                keyboardType="numeric"
                maxLength={10}
                editable={true}
              />
            </View>
          </View>
        </View>

        {/* IDENTIFICAÇÃO DO COOPERADO */}
        <View style={styles.secaoCooperado}>
          <Text style={styles.labelSecao}>Cooperado(a):</Text>

          <View style={styles.campoCooperado}>
            <Text style={styles.nomeCooperado}>{cooperado}</Text>
          </View>
        </View>

        {/* OPÇÃO DE AGRUPAMENTO DOS LANÇAMENTOS */}
        <View style={styles.secaoAgrupamento}>
          <Text style={styles.labelSecao}>Agrupado:</Text>

          <View style={styles.opcoesAgrupamento}>
            <Pressable
              style={styles.opcaoRadio}
              onPress={() => setAgrupado("Sim")}
            >
              <View style={styles.radio}>
                {agrupado === "Sim" && <View style={styles.radioSelecionado} />}
              </View>

              <Text style={styles.textoRadio}>Sim</Text>
            </Pressable>

            <Pressable
              style={styles.opcaoRadio}
              onPress={() => setAgrupado("Não")}
            >
              <View style={styles.radio}>
                {agrupado === "Não" && <View style={styles.radioSelecionado} />}
              </View>

              <Text style={styles.textoRadio}>Não</Text>
            </Pressable>
          </View>
        </View>

        {/* ESPAÇAMENTO ENTRE OS FILTROS E O BOTÃO */}
        <View style={styles.espaco} />

        {/* BOTÃO DE GERAÇÃO DO RELATÓRIO */}
        <Pressable
          style={({ pressed }) => [
            styles.botaoImprimir,
            pressed && styles.botaoPressionado,
          ]}
          onPress={imprimirRelatorio}
        >
          <Image
            source={{
              uri: "https://img.icons8.com/ios/50/test-results.png",
            }}
            style={styles.iconeImpressora}
            resizeMode="contain"
          />

          <Text style={styles.textoBotao}>Imprimir Relatório</Text>
        </Pressable>
      </ScrollView>

      {calendarioVisivel && (
        <DateTimePicker
          value={converterData(
            campoDataSelecionado === "inicial" ? dataInicial : dataFinal,
          )}
          mode="date"
          display="calendar"
          onChange={selecionarData}
        />
      )}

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
    marginRight: 22,
  },

  tituloCabecalho: {
    flex: 1,
    justifyContent: "center",
  },

  tituloEmpresa: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
  },

  subtituloEmpresa: {
    color: "#FFFFFF",
    fontSize: 15,
    marginTop: 5,
  },

  // Conteúdo
  conteudo: {
    flexGrow: 1,
    paddingHorizontal: 17,
    paddingTop: 35,
    paddingBottom: 110,
  },

  labelSecao: {
    color: "#00552E",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 12,
  },

  // Período
  secaoPeriodo: {
    marginBottom: 35,
  },

  linhaDatas: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  campoData: {
    flex: 1,
    height: 54,
    borderWidth: 1.3,
    borderColor: "#999999",
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },

  iconeCalendario: {
    width: 27,
    height: 27,
    marginRight: 8,
  },

  inputData: {
    flex: 1,
    fontSize: 15,
    color: "#222222",
    padding: 0,
  },

  textoAte: {
    color: "#00552E",
    fontSize: 21,
    fontWeight: "bold",
    marginHorizontal: 9,
  },

  // Cooperado
  secaoCooperado: {
    marginBottom: 45,
  },

  campoCooperado: {
    height: 50,
    backgroundColor: "#EEEEEE",
    borderWidth: 1.3,
    borderColor: "#999999",
    borderRadius: 9,
    justifyContent: "center",
    paddingHorizontal: 13,
  },

  nomeCooperado: {
    color: "#222222",
    fontSize: 15,
  },

  // Agrupamento
  secaoAgrupamento: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },

  opcoesAgrupamento: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginLeft: 8,
  },

  opcaoRadio: {
    flexDirection: "row",
    alignItems: "center",
  },

  radio: {
    width: 27,
    height: 27,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "#222222",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },

  radioSelecionado: {
    width: 16,
    height: 16,
    borderRadius: 10,
    backgroundColor: "#15943A",
  },

  textoRadio: {
    color: "#222222",
    fontSize: 16,
  },

  espaco: {
    flex: 1,
    minHeight: 180,
  },

  // Botão
  botaoImprimir: {
    height: 58,
    backgroundColor: "#15952E",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: "10%",
    marginBottom: 20,
  },

  botaoPressionado: {
    opacity: 0.8,
  },

  iconeImpressora: {
    width: 30,
    height: 30,
    marginRight: 12,
    tintColor: "#FFFFFF",
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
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
