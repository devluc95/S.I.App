
import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Alert,
} from 'react-native';

export default function ReportScreen({ navigation, route }) {
  // Recebe os dados enviados pela tela FiltersScreen
  const {
    dataInicial = '',
    dataFinal = '',
    cooperado = 'Cooperado',
    cooperativa = 'R3 Cooperativa',
    agrupado = 'Sim',
  } = route.params || {};

  // Lançamentos demonstrativos.
  // Posteriormente serão substituídos pelos dados da API.
  const lancamentos = [
    {
      material: '300010 - Alumínio Latinha',
      peso: 14.00,
      valorUnitario: 5.50,
      valorTotal: 77.00,
    },
    {
      material: '200006 - Longa Vida (Tetrapak)',
      peso: 30.60,
      valorUnitario: 0.15,
      valorTotal: 4.59,
    },
    {
      material: '200006 - Longa Vida (Tetrapak)',
      peso: 20.20,
      valorUnitario: 0.15,
      valorTotal: 3.03,
    },
  ];

  const totalPeso = lancamentos.reduce(
    (total, item) => total + item.peso,
    0
  );

  const totalProducao = lancamentos.reduce(
    (total, item) => total + item.valorTotal,
    0
  );

  function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function compartilharRelatorio() {
    Alert.alert(
      'Compartilhar relatório',
      'A geração do PDF e o compartilhamento serão implementados na próxima etapa.'
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#00552E"
        barStyle="light-content"
      />

      {/* CABEÇALHO */}
      <View style={styles.cabecalho}>
        <Pressable
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.setaVoltar}>‹</Text>
        </Pressable>

        <Image
          source={require('../../assets/images/logo-r3.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.tituloCabecalho}>
          <Text style={styles.tituloEmpresa}>
            Relatório de Produção
          </Text>

          <Text style={styles.subtituloEmpresa}>
            {cooperativa}
          </Text>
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
            <Text style={styles.tituloInformacao}>
              Cooperado(a):
            </Text>

            <Text style={styles.valorInformacao}>
              {cooperado}
            </Text>
          </View>
        </View>

        {/* PERÍODO */}
        <View style={styles.cartaoInformacao}>
          <View style={styles.iconeCircular}>
            <Text style={styles.iconeCalendario}>▦</Text>
          </View>

          <View style={styles.textosInformacao}>
            <Text style={styles.tituloInformacao}>
              Período:
            </Text>

            <Text style={styles.valorInformacao}>
              {dataInicial} a {dataFinal}
            </Text>
          </View>
        </View>

        {/* TABELA DE LANÇAMENTOS */}
        <View style={styles.tabela}>

          {/* CABEÇALHO DA TABELA */}
          <View style={styles.cabecalhoTabela}>
            <Text style={[styles.tituloColuna, styles.colunaData]}>
              Data
            </Text>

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

          {/* LANÇAMENTOS */}
          {lancamentos.map((item, index) => (
            <View
              key={index}
              style={styles.linhaTabela}
            >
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

        {/* TOTAIS */}
        <View style={styles.resumoTotais}>

          <View style={styles.cartaoTotal}>
            <Text style={styles.iconeTotal}>⚖</Text>

            <View style={styles.divisorTotal} />

            <View style={styles.textosTotal}>
              <Text style={styles.descricaoTotal}>
                Total de peso:
              </Text>

              <Text style={styles.valorTotal}>
                {formatarMoeda(totalPeso)} kg
              </Text>
            </View>
          </View>

          <View style={styles.cartaoTotal}>
            <Text style={styles.iconeTotal}>◉</Text>

            <View style={styles.divisorTotal} />

            <View style={styles.textosTotal}>
              <Text style={styles.descricaoTotal}>
                Total de produção:
              </Text>

              <Text style={styles.valorTotal}>
                R$ {formatarMoeda(totalProducao)}
              </Text>
            </View>
          </View>

        </View>

        {/* BOTÕES */}
        <View style={styles.botoesRodape}>

          <Pressable
            style={styles.botaoFiltros}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.iconeBotaoVoltar}>‹</Text>

            <Text style={styles.textoBotaoFiltros}>
              Voltar aos filtros
            </Text>
          </Pressable>

          <Pressable
            style={styles.botaoCompartilhar}
            onPress={compartilharRelatorio}
          >
            <Text style={styles.iconeCompartilhar}>⇧</Text>

            <Text style={styles.textoCompartilhar}>
              Compartilhar relatório
            </Text>
          </Pressable>

        </View>

      </ScrollView>

      {/* RODAPÉ DECORATIVO */}
      <View style={styles.rodape}>
        <Text style={styles.iconeRodape}>♻</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // Cabeçalho
  cabecalho: {
    height: 170,
    backgroundColor: '#00552E',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  botaoVoltar: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  setaVoltar: {
    color: '#FFFFFF',
    fontSize: 45,
    lineHeight: 50,
  },

  logo: {
    width: 78,
    height: 78,
    marginLeft: 8,
    marginRight: 18,
  },

  tituloCabecalho: {
    flex: 1,
    justifyContent: 'center',
  },

  tituloEmpresa: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  subtituloEmpresa: {
    color: '#FFFFFF',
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
    backgroundColor: '#EDF4EF',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },

  iconeCircular: {
    width: 48,
    height: 48,
    borderRadius: 30,
    backgroundColor: '#00613B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  cabecaAvatar: {
    width: 12,
    height: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginBottom: 2,
  },

  corpoAvatar: {
    width: 24,
    height: 14,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#FFFFFF',
  },

  iconeCalendario: {
    color: '#FFFFFF',
    fontSize: 32,
  },

  textosInformacao: {
    flex: 1,
  },

  tituloInformacao: {
    color: '#00552E',
    fontSize: 16,
    fontWeight: 'bold',
  },

  valorInformacao: {
    color: '#222222',
    fontSize: 14,
    marginTop: 4,
  },

  // Tabela
  tabela: {
    marginTop: 0,
  },

  cabecalhoTabela: {
    minHeight: 62,
    backgroundColor: '#00552E',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },

  tituloColuna: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  colunaData: {
    width: '22%',
  },

  colunaMaterial: {
    width: '28%',
  },

  colunaPeso: {
    width: '15%',
  },

  colunaValor: {
    width: '17%',
  },

  colunaTotal: {
    width: '18%',
  },

  linhaTabela: {
    minHeight: 78,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E5E8',
    paddingVertical: 10,
    paddingHorizontal: 2,
  },

  celula: {
    color: '#222222',
    fontSize: 12,
    textAlign: 'center',
  },

  celulaMaterial: {
    color: '#222222',
    fontSize: 12,
    paddingHorizontal: 3,
  },

  celulaTotal: {
    color: '#00552E',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // Resumo dos totais
  resumoTotais: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },

  cartaoTotal: {
    flex: 1,
    minHeight: 85,
    backgroundColor: '#EDF4EF',
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 10,
  },

  iconeTotal: {
    color: '#00613B',
    fontSize: 35,
  },

  divisorTotal: {
    width: 1.5,
    height: 55,
    backgroundColor: '#00552E',
    marginHorizontal: 8,
  },

  textosTotal: {
    flex: 1,
  },

  descricaoTotal: {
    color: '#222222',
    fontSize: 12,
  },

  valorTotal: {
    color: '#00552E',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },

  // Botões inferiores
  botoesRodape: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },

  botaoFiltros: {
    flex: 0.95,
    minHeight: 65,
    borderWidth: 1.3,
    borderColor: '#00552E',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  iconeBotaoVoltar: {
    color: '#00552E',
    fontSize: 37,
    marginRight: 5,
  },

  textoBotaoFiltros: {
    color: '#00552E',
    fontSize: 13,
    fontWeight: 'bold',
  },

  botaoCompartilhar: {
    flex: 1.15,
    minHeight: 65,
    backgroundColor: '#15952E',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  iconeCompartilhar: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: 'bold',
    marginRight: 7,
  },

  textoCompartilhar: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  // Rodapé
  rodape: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 45,
    backgroundColor: '#087A31',
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 2,
  },

  iconeRodape: {
    color: '#8BE35A',
    fontSize: 30,
  },

});
