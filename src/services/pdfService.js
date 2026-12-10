import * as Print from "expo-print";
import * as FileSystem from "expo-file-system/legacy";
import { Asset } from "expo-asset";
import * as Sharing from "expo-sharing";
import { File, Paths } from "expo-file-system";

// TRATAMENTO DE CARACTERES ESPECIAIS PARA GERAÇÃO DO HTML
function escaparHTML(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// FORMATAÇÃO DE VALORES MONETÁRIOS
function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// FORMATAÇÃO DE VALORES DE PESO
function formatarPeso(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// CARREGAMENTO E CONVERSÃO DA LOGOMARCA PARA BASE64
async function carregarLogo() {
  const logo = Asset.fromModule(require("../../assets/images/logo-r3.png"));

  await logo.downloadAsync();

  const caminhoLogo = logo.localUri || logo.uri;

  const imagemBase64 = await FileSystem.readAsStringAsync(caminhoLogo, {
    encoding: FileSystem.EncodingType.Base64,
  });

  return `data:image/png;base64,${imagemBase64}`;
}

// GERAÇÃO DO RELATÓRIO EM PDF
export async function gerarRelatorioPDF({
  dataInicial,
  dataFinal,
  cooperado,
  cooperativa,
  lancamentos,
  totalPeso,
  totalProducao,
}) {
  const logoBase64 = await carregarLogo();

  const linhasTabela = lancamentos
    .map(
      (item) => `
    <tr>
      <td>${escaparHTML(dataInicial || "-")}</td>
      <td>${escaparHTML(item.material)}</td>
      <td class="numero">${formatarPeso(item.peso)} kg</td>
      <td class="numero">R$ ${formatarMoeda(item.valorUnitario)}</td>
      <td class="numero">R$ ${formatarMoeda(item.valorTotal)}</td>
    </tr>
  `,
    )
    .join("");

  const periodo =
    dataInicial === dataFinal
      ? escaparHTML(dataInicial || "-")
      : `${escaparHTML(dataInicial || "-")} até ${escaparHTML(dataFinal || "-")}`;

  const html = `
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />

        <style>
          @page {
            size: A4;
            margin: 35px;
          }

          * {
            box-sizing: border-box;
          }

          body {
            font-family: Arial, Helvetica, sans-serif;
            color: #26332b;
            font-size: 11px;
            margin: 0;
          }

          .cabecalho {
            display: flex;
            align-items: center;
            border-bottom: 3px solid #17633c;
            padding-bottom: 18px;
            margin-bottom: 24px;
          }

          .logo {
            width: 75px;
            height: 75px;
            object-fit: contain;
            margin-right: 18px;
          }

          .empresa {
            color: #17633c;
            font-size: 17px;
            font-weight: bold;
            margin-bottom: 7px;
          }

          .titulo {
            font-size: 19px;
            font-weight: bold;
            color: #26332b;
            margin-bottom: 5px;
          }

          .subtitulo {
            color: #68756d;
            font-size: 10px;
          }

          .secao-titulo {
            color: #17633c;
            font-size: 12px;
            font-weight: bold;
            border-bottom: 1px solid #dce5df;
            padding-bottom: 8px;
            margin: 22px 0 12px;
          }

          .identificacao {
            background: #f4f7f5;
            border: 1px solid #e0e8e2;
            border-radius: 5px;
            padding: 14px;
            line-height: 1.8;
          }

          .identificacao strong {
            color: #17633c;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
            font-size: 9px;
          }

          th {
            background: #17633c;
            color: white;
            padding: 11px 7px;
            text-align: left;
          }

          td {
            padding: 11px 7px;
            border-bottom: 1px solid #e5ebe7;
            vertical-align: middle;
          }

          tbody tr:nth-child(even) {
            background: #f6f8f6;
          }

          .numero {
            text-align: right;
            white-space: nowrap;
          }

          .totais {
            display: flex;
            gap: 12px;
            margin-top: 22px;
          }

          .total-card {
            flex: 1;
            background: #f1f6f2;
            border: 1px solid #dce8df;
            border-left: 4px solid #17633c;
            padding: 14px;
          }

          .total-label {
            color: #65746a;
            font-size: 9px;
            margin-bottom: 7px;
          }

          .total-valor {
            color: #17633c;
            font-size: 17px;
            font-weight: bold;
          }

          .rodape {
            margin-top: 35px;
            padding-top: 12px;
            border-top: 1px solid #dce5df;
            color: #7b877f;
            font-size: 9px;
            text-align: center;
          }
        </style>
      </head>

      <body>
        <header class="cabecalho">
          <img class="logo" src="${logoBase64}" />

          <div>
            <div class="empresa">
              ${escaparHTML(cooperativa || "R3 Cooperativa")}
            </div>

            <div class="titulo">
              RELATÓRIO DE PRODUÇÃO
            </div>

            <div class="subtitulo">
              Demonstrativo individual de produção
            </div>
          </div>
        </header>

        <section>
          <div class="secao-titulo">IDENTIFICAÇÃO</div>

          <div class="identificacao">
            <div>
              <strong>Cooperado:</strong>
              ${escaparHTML(cooperado || "Não informado")}
            </div>

            <div>
              <strong>Cooperativa:</strong>
              ${escaparHTML(cooperativa || "R3 Cooperativa")}
            </div>

            <div>
              <strong>Período:</strong>
              ${periodo}
            </div>
          </div>
        </section>

        <section>
          <div class="secao-titulo">DETALHAMENTO DA PRODUÇÃO</div>

          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Material</th>
                <th class="numero">Peso</th>
                <th class="numero">Valor unit.</th>
                <th class="numero">Valor total</th>
              </tr>
            </thead>

            <tbody>
              ${
                linhasTabela ||
                `
                <tr>
                  <td colspan="5">Nenhum lançamento encontrado.</td>
                </tr>
              `
              }
            </tbody>
          </table>
        </section>

        <section>
          <div class="secao-titulo">RESUMO DA PRODUÇÃO</div>

          <div class="totais">
            <div class="total-card">
              <div class="total-label">PESO TOTAL</div>
              <div class="total-valor">
                ${formatarPeso(totalPeso)} kg
              </div>
            </div>

            <div class="total-card">
              <div class="total-label">VALOR TOTAL</div>
              <div class="total-valor">
                R$ ${formatarMoeda(totalProducao)}
              </div>
            </div>
          </div>
        </section>

        <footer class="rodape">
          Documento gerado pelo aplicativo S.I.App
        </footer>
      </body>
    </html>
  `;

  const resultado = await Print.printToFileAsync({
    html,
    width: 595,
    height: 842,
    base64: true,
  });

  if (!resultado.base64) {
    throw new Error("Não foi possível obter o conteúdo do PDF.");
  }

  const nomeArquivo = `Relatorio_Producao_${Date.now()}.pdf`;

  const novoArquivo = new File(Paths.cache, nomeArquivo);

  novoArquivo.create();

  await novoArquivo.write(resultado.base64, {
    encoding: "base64",
  });

  console.log("PDF ORIGINAL:", resultado.uri);
  console.log("NOVO PDF:", novoArquivo.uri);
  console.log("NOVO PDF EXISTE:", novoArquivo.exists);
  console.log("TAMANHO DO NOVO PDF:", novoArquivo.size);

  return novoArquivo.uri;
}

// SALVAMENTO DO PDF NO DIRETÓRIO ESCOLHIDO PELO USUÁRIO
export async function salvarRelatorioPDF(uri) {
  // Solicita que o usuário escolha uma pasta
  const permissao =
    await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

  if (!permissao.granted) {
    return false;
  }

  // Lê o PDF gerado e convertido para Base64
  const conteudo = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  // Cria o arquivo na pasta escolhida
  const nomeArquivo = `Relatorio_Producao_${Date.now()}`;

  const arquivoDestino =
    await FileSystem.StorageAccessFramework.createFileAsync(
      permissao.directoryUri,
      nomeArquivo,
      "application/pdf",
    );

  // Grava o conteúdo do PDF no arquivo criado
  await FileSystem.writeAsStringAsync(arquivoDestino, conteudo, {
    encoding: FileSystem.EncodingType.Base64,
  });

  return true;
}

// COMPARTILHAMENTO DO PDF POR MEIO DOS APLICATIVOS DISPONÍVEIS
export async function compartilharRelatorioPDF(uri) {
  const disponivel = await Sharing.isAvailableAsync();

  if (!disponivel) {
    throw new Error(
      "O compartilhamento não está disponível neste dispositivo.",
    );
  }

  await Sharing.shareAsync(uri, {
    mimeType: "application/pdf",
    dialogTitle: "Compartilhar relatório de produção",
    UTI: "com.adobe.pdf",
  });
}
