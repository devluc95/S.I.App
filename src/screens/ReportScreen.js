import React, { useState } from "react";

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
import {
  gerarRelatorioPDF,
  salvarRelatorioPDF,
  compartilharRelatorioPDF,
} from "../services/pdfService";
import { File, Paths } from "expo-file-system";

export default function ReportScreen({ navigation, route }) {
  // RECEBIMENTO DOS DADOS ENVIADOS PELA TELA DE FILTROS
  const [processandoPDF, setProcessandoPDF] = useState(false);
  const {
    dataInicial = "",
    dataFinal = "",
    cooperado = "Cooperado",
    cooperativa = "R3 Cooperativa",
    agrupado = "Sim",
  } = route.params || {};

  // DADOS DEMONSTRATIVOS DOS LANÇAMENTOS, AGUARDANDO INTEGRAÇÃO COM A API.
  const lancamentos = [
    {
      material: "300010 - Alumínio Latinha",
      peso: 14.0,
      valorUnitario: 5.5,
      valorTotal: 77.0,
    },
    {
      material: "200006 - Longa Vida (Tetrapak)",
      peso: 30.6,
      valorUnitario: 0.15,
      valorTotal: 4.59,
    },
    {
      material: "200006 - Longa Vida (Tetrapak)",
      peso: 20.2,
      valorUnitario: 0.15,
      valorTotal: 3.03,
    },
  ];

  // CÁLCULO DOS TOTAIS DO RELATÓRIO
  const totalPeso = lancamentos.reduce((total, item) => total + item.peso, 0);

  const totalProducao = lancamentos.reduce(
    (total, item) => total + item.valorTotal,
    0,
  );

  // FORMATAÇÃO DOS VALORES MONETÁRIOS E QUANTIDADES
  function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  // GERAÇÃO DO ARQUIVO PDF COM OS DADOS DO RELATÓRIO
  async function obterPDF() {
    const uri = await gerarRelatorioPDF({
      dataInicial,
      dataFinal,
      cooperado,
      cooperativa,
      lancamentos,
      totalPeso,
      totalProducao,
    });

    console.log("PDF GERADO:", uri);

    return uri;
  }

  // PROCESSAMENTO E SALVAMENTO DO RELATÓRIO EM PDF
  async function salvarPDF() {
    try {
      setProcessandoPDF(true);

      const uri = await obterPDF();
      const salvo = await salvarRelatorioPDF(uri);

      if (salvo) {
        Alert.alert("PDF salvo!", "O relatório foi salvo com sucesso.");
      } else {
        Alert.alert("Operação cancelada", "O relatório não foi salvo.");
      }
    } catch (erro) {
      console.error("Erro ao salvar PDF:", erro);

      Alert.alert("Erro ao salvar", erro?.message || String(erro));
    } finally {
      setProcessandoPDF(false);
    }
  }

  // PROCESSAMENTO E COMPARTILHAMENTO DO RELATÓRIO EM PDF
  async function compartilharPDF() {
    try {
      setProcessandoPDF(true);

      const uri = await obterPDF();

      await compartilharRelatorioPDF(uri);
    } catch (erro) {
      console.error("Erro ao compartilhar PDF:", erro);

      Alert.alert(
        "Erro ao compartilhar",
        "Não foi possível compartilhar o relatório. Tente novamente.",
      );
    } finally {
      setProcessandoPDF(false);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#00552E" barStyle="light-content" />

      {/* CABEÇALHO DA TELA DE RELATÓRIO */}
      <View style={styles.cabecalho}>
        <Pressable
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.setaVoltar}>‹</Text>
        </Pressable>

        <Image
          source={require("../../assets/images/logo-r3.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.tituloCabecalho}>
          <Text style={styles.tituloEmpresa}>Relatório de Produção</Text>

          <Text style={styles.subtituloEmpresa}>{cooperativa}</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
      >
        {/* IDENTIFICAÇÃO DO COOPERADO */}
        <View style={styles.cartaoInformacao}>
          <View style={styles.iconeCircular}>
            <View style={styles.cabecaAvatar} />
            <View style={styles.corpoAvatar} />
          </View>

          <View style={styles.textosInformacao}>
            <Text style={styles.tituloInformacao}>Cooperado(a):</Text>

            <Text style={styles.valorInformacao}>{cooperado}</Text>
          </View>
        </View>

        {/* PERÍODO CONSULTADO */}
        <View style={styles.cartaoInformacao}>
          <View style={styles.iconeCircular}>
            <Text style={styles.iconeCalendario}>▦</Text>
          </View>

          <View style={styles.textosInformacao}>
            <Text style={styles.tituloInformacao}>Período:</Text>

            <Text style={styles.valorInformacao}>
              {dataInicial} a {dataFinal}
            </Text>
          </View>
        </View>

        {/* TABELA DE LANÇAMENTOS DA PRODUÇÃO */}
        <View style={styles.tabela}>
          {/* CABEÇALHO DAS COLUNAS DA TABELA */}
          <View style={styles.cabecalhoTabela}>
            <Text style={[styles.tituloColuna, styles.colunaData]}>Data</Text>

            <Text style={[styles.tituloColuna, styles.colunaMaterial]}>
              Material
            </Text>

            <Text style={[styles.tituloColuna, styles.colunaPeso]}>
              Peso{"\n"}(kg)
            </Text>

            <Text style={[styles.tituloColuna, styles.colunaValor]}>
              Valor{"\n"}Un.
            </Text>

            <Text style={[styles.tituloColuna, styles.colunaTotal]}>
              Valor{"\n"}Total
            </Text>
          </View>

          {/* LISTAGEM DOS LANÇAMENTOS */}
          {lancamentos.map((item, index) => (
            <View key={index} style={styles.linhaTabela}>
              <Text style={[styles.celula, styles.colunaData]}>
                {dataInicial}
              </Text>

              <Text style={[styles.celulaMaterial, styles.colunaMaterial]}>
                {item.material}
              </Text>

              <Text style={[styles.celula, styles.colunaPeso]}>
                {formatarMoeda(item.peso)}
              </Text>

              <Text style={[styles.celula, styles.colunaValor]}>
                R$ {formatarMoeda(item.valorUnitario)}
              </Text>

              <Text style={[styles.celulaTotal, styles.colunaTotal]}>
                R$ {formatarMoeda(item.valorTotal)}
              </Text>
            </View>
          ))}
        </View>

        {/* RESUMO DOS TOTAIS DA PRODUÇÃO */}
        <View style={styles.resumoTotais}>
          <View style={styles.cartaoTotal}>
            <Text style={styles.iconeTotal}>⚖</Text>

            <View style={styles.divisorTotal} />

            <View style={styles.textosTotal}>
              <Text style={styles.descricaoTotal}>Total de peso:</Text>

              <Text style={styles.valorTotal}>
                {formatarMoeda(totalPeso)} kg
              </Text>
            </View>
          </View>

          <View style={styles.cartaoTotal}>
            <Text style={styles.iconeTotal}>◉</Text>

            <View style={styles.divisorTotal} />

            <View style={styles.textosTotal}>
              <Text style={styles.descricaoTotal}>Total de produção:</Text>

              <Text style={styles.valorTotal}>
                R$ {formatarMoeda(totalProducao)}
              </Text>
            </View>
          </View>
        </View>

        {/* BOTÕES DE NAVEGAÇÃO E EXPORTAÇÃO */}
        <View style={styles.botoesRodape}>
          <Pressable
            style={styles.botaoFiltros}
            onPress={() => navigation.goBack()}
            disabled={processandoPDF}
          >
            <Text style={styles.iconeBotaoVoltar}>‹</Text>
            <Text style={styles.textoBotaoFiltros}>Voltar aos filtros</Text>
          </Pressable>

          <Pressable
            style={[
              styles.botaoCompartilhar,
              { opacity: processandoPDF ? 0.5 : 1 },
            ]}
            onPress={salvarPDF}
            disabled={processandoPDF}
          >
            <Text style={styles.iconeCompartilhar}>↓</Text>
            <Text style={styles.textoCompartilhar}>
              {processandoPDF ? "Aguarde..." : "Salvar PDF"}
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.botaoCompartilhar,
              { opacity: processandoPDF ? 0.5 : 1 },
            ]}
            onPress={compartilharPDF}
            disabled={processandoPDF}
          >
            <Text style={styles.iconeCompartilhar}>⇧</Text>
            <Text style={styles.textoCompartilhar}>
              {processandoPDF ? "Aguarde..." : "Compartilhar PDF"}
            </Text>
          </Pressable>
        </View>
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

  // Cabeçalho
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

  logo: {
    width: 88,
    height: 88,
    marginLeft: 1,
    marginRight: 8,
  },

  tituloCabecalho: {
    flex: 1,
    justifyContent: "center",
  },

  tituloEmpresa: {
    color: "#FFFFFF",
    fontSize: 20,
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
    paddingTop: 25,
    paddingBottom: 125,
  },

  // Cartões de informação
  cartaoInformacao: {
    minHeight: 70,
    backgroundColor: "#EDF4EF",
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },

  iconeCircular: {
    width: 48,
    height: 48,
    borderRadius: 30,
    backgroundColor: "#00613B",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  cabecaAvatar: {
    width: 12,
    height: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    marginBottom: 2,
  },

  corpoAvatar: {
    width: 24,
    height: 14,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: "#FFFFFF",
  },

  iconeCalendario: {
    color: "#FFFFFF",
    fontSize: 32,
  },

  textosInformacao: {
    flex: 1,
  },

  tituloInformacao: {
    color: "#00552E",
    fontSize: 16,
    fontWeight: "bold",
  },

  valorInformacao: {
    color: "#222222",
    fontSize: 14,
    marginTop: 4,
  },

  // Tabela
  tabela: {
    marginTop: 0,
  },

  cabecalhoTabela: {
    minHeight: 62,
    backgroundColor: "#00552E",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
  },

  tituloColuna: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
  },

  colunaData: {
    width: "22%",
  },

  colunaMaterial: {
    width: "28%",
  },

  colunaPeso: {
    width: "15%",
  },

  colunaValor: {
    width: "17%",
  },

  colunaTotal: {
    width: "18%",
  },

  linhaTabela: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E1E5E8",
    paddingVertical: 10,
    paddingHorizontal: 2,
  },

  celula: {
    color: "#222222",
    fontSize: 12,
    textAlign: "center",
  },

  celulaMaterial: {
    color: "#222222",
    fontSize: 12,
    paddingHorizontal: 3,
  },

  celulaTotal: {
    color: "#00552E",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
  },

  // Resumo dos totais
  resumoTotais: {
    flexDirection: "row",
    gap: 10,
    marginTop: 30,
  },

  cartaoTotal: {
    flex: 1,
    minHeight: 85,
    backgroundColor: "#EDF4EF",
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 10,
  },

  iconeTotal: {
    color: "#00613B",
    fontSize: 35,
  },

  divisorTotal: {
    width: 1.5,
    height: 55,
    backgroundColor: "#00552E",
    marginHorizontal: 8,
  },

  textosTotal: {
    flex: 1,
  },

  descricaoTotal: {
    color: "#222222",
    fontSize: 12,
  },

  valorTotal: {
    color: "#00552E",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
  },

  // Botões inferiores
  botoesRodape: {
    flexDirection: "column",
    gap: 10,
    marginTop: 30,
    marginBottom: 20,
  },

  botaoFiltros: {
    width: "100%",
    minHeight: 55,
    borderWidth: 1.3,
    borderColor: "#00552E",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  iconeBotaoVoltar: {
    color: "#00552E",
    fontSize: 32,
    marginRight: 7,
  },

  textoBotaoFiltros: {
    color: "#00552E",
    fontSize: 14,
    fontWeight: "bold",
  },

  botaoCompartilhar: {
    width: "100%",
    minHeight: 55,
    backgroundColor: "#15952E",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  iconeCompartilhar: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "bold",
    marginRight: 9,
  },

  textoCompartilhar: {
    color: "#FFFFFF",
    fontSize: 14,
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
