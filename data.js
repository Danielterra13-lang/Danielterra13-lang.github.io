/*
  CONTEÚDO DO SITE
  Pra adicionar um projeto novo: copie um bloco de PROJETOS, troque os campos e salve.
  Pra adicionar uma ferramenta: inclua um item na categoria certa de FERRAMENTAS.
  A versão em inglês fica no data.en.js, com os mesmos ids.
  Imagens ficam na pasta img/. Se "imagem" ficar vazio, o card usa uma capa automática.
*/

const PERFIL = {
  nome: "Daniel Terra",
  apelido: "Dani",
  cargo: "Planejamento Comercial · Dados · Automação",
  local: "Vespasiano, MG",
  linkedin: "https://www.linkedin.com/in/daniel-terra-0494711bb/",
  github: "https://github.com/Danielterra13-lang",
  email: "daniel_terra13@hotmail.com",
  // Coloque os arquivos na pasta img/ com esses nomes
  fotoIA: "img/foto-ia.jpg",
  fotoPessoal: "img/foto-pessoal.jpg",
  // Número no formato internacional, só dígitos (ex.: 5531999999999). Vazio = o botão não aparece.
  whatsapp: "",
  whatsappMensagem: "Oi, Dani! Vi seu portfólio e queria conversar.",
  resumo:
    "Atuo entre a área comercial, os dados e a automação. Defino indicadores e metas, construo dashboards executivos, modelo dados e automatizo processos. Na prática, pego processo complexo e transformo em fluxo simples, medido e fácil de escalar.",
};

// Áreas da aba Projetos, na ordem em que aparecem. Todo projeto tem uma "area".
// area: "app" manda o item para a aba Aplicativos.
const AREAS = [
  { id: "revops", nome: "RevOps e CRM", texto: "Funil, carteira e CRM de operações comerciais reais." },
  { id: "engenharia", nome: "Engenharia de dados", texto: "Pipelines que coletam, tratam e publicam dados." },
  { id: "bi", nome: "BI e dashboards", texto: "Painéis para acompanhar resultado e decidir." },
  { id: "automacao", nome: "Automação e IA", texto: "Fluxos que tiram trabalho manual do caminho." },
];

const PROJETOS = [
  {
    id: "canhoto",
    area: "app",
    titulo: "Canhoto",
    categoria: "App · Financeiro",
    ano: "2026",
    destaque: true,
    imagem: "img/canhoto.jpg",
    resumo:
      "Comprovante não é dinheiro na conta. O Canhoto lê prints, fotos e PDFs de pagamento com IA, cruza com as notas em aberto e com o extrato do banco, e deixa para a pessoa só o que precisa de decisão.",
    numero: { valor: "221 de 222", rotulo: "pagamentos lançados no teste, todos com data, valor e pagador certos" },
    stack: ["JavaScript", "IA (Claude e Gemini)", "Google Apps Script", "Google Sheets", "OFX e CSV", "SheetJS", "PDF.js", "HTML/CSS"],
    links: { demo: "canhoto/" },
    cta: {
      titulo: "Sua empresa confere pagamento na mão?",
      texto: "Eu adapto o Canhoto ao seu processo: banco, planilha de notas e regras. Me conta como é a sua rotina hoje.",
    },
    contexto:
      "Pequena empresa recebe comprovante por WhatsApp, em print, foto e PDF. Alguém abre um por um, digita numa planilha e dá a venda como paga, muitas vezes sem olhar o banco. É aí que passam o Pix agendado, o comprovante repetido e o falso. O app nasceu do projeto Aurora, uma distribuidora fictícia com 230 comprovantes, e a demonstração usa só dados inventados.",
    fluxo: [
      "Notas a receber (planilha, XML, PDF, foto ou digitada)",
      "Comprovantes em lote (print, foto ou PDF)",
      "IA extrai pagador, valor, data e código da transação",
      "Cruzamento com a nota e com o extrato (OFX ou CSV)",
      "Fila só com o que precisa de decisão",
      "Excel do período: o que bate e o que não bate",
    ],
    decisoes: [
      { t: "A IA lê, a regra decide", d: "O modelo só transforma imagem em dado. Quem diz se está pago é uma regra fixa, que mostra o motivo na tela. Dá para auditar, e o mesmo caso tem sempre a mesma resposta." },
      { t: "Arquivo do extrato em vez de integração bancária", d: "OFX e CSV todo banco costuma ter, não custam nada e não pedem senha. Integração direta traz contrato, custo e responsabilidade com dado, então só entra se um cliente precisar." },
      { t: "\"Não\" é diferente de \"não sei\"", d: "Se não há extrato do período, o pagamento fica como \"sem extrato\". E o que foi pago no fim do mês pode cair no seguinte, então o app procura até três dias depois." },
      { t: "O que não combina fica de fora", d: "O extrato tem resgate, estorno e transferência própria. Só entra o crédito que bate com um comprovante. O resto aparece numa lista separada para a pessoa escolher." },
      { t: "Na empresa, os dados ficam na planilha dela", d: "A versão instalada roda na conta Google da própria empresa: a planilha guarda as notas e as baixas, o Drive guarda os anexos e a chave da IA é dela. Sem servidor meu no meio. A demonstração funciona só no navegador." },
    ],
    bugs: [
      { t: "Nota ligada ao cliente errado", d: "Dois pagamentos de R$ 1.890,00 e o app sugeriu a nota de outro cliente. Agora o valor sozinho não basta: a data precisa ser próxima e a tela avisa que é palpite." },
      { t: "Dezenas de lançamentos estranhos no extrato real", d: "No primeiro teste com uma conta de verdade, todas as entradas viraram pagamento de cliente, com CPF mascarado e nome do banco junto. Separei o que é cliente do que não é e passei a extrair só o nome." },
      { t: "Caracteres invisíveis no código da transação", d: "36 códigos vieram com um espaço que não aparece na tela. Dois códigos iguais pareciam diferentes e a checagem de repetidos podia falhar. Hoje o código é limpo antes de comparar." },
      { t: "Falta de crédito parecia arquivo ruim", d: "Na primeira leitura no Google, todos os arquivos falharam com \"não consegui ler\". O motivo era outro: a conta da IA estava sem crédito. Agora a tela diz a causa e para a fila na hora." },
      { t: "Um comprovante ficou de fora sem aviso", d: "Só apareceu quando comparei com o gabarito, linha por linha. O app agora mantém na tela qualquer arquivo que não foi lido e avisa quantos faltam." },
    ],
    resultado: [
      "221 dos 222 pagamentos do gabarito lançados, a partir de uma pasta com 230 arquivos",
      "Nos 221, data, valor e pagador bateram com a planilha conferida",
      "Cinco clientes com nome escrito de outro jeito identificados e unificados",
      "Ciclo completo testado também com um Pix e um extrato reais",
      "Versão em Google Sheets testada numa conta real com o Gemini: 6 de 6 comprovantes fictícios lidos certos e baixas gravadas na planilha",
      "Custo medido da leitura: menos de um décimo de centavo de dólar por comprovante",
    ],
  },
  {
    id: "fregues",
    area: "app",
    titulo: "Freguês",
    categoria: "App · Vendas",
    ano: "2026",
    destaque: true,
    imagem: "img/fregues.jpg",
    imagemExtra: "img/fregues-whatsapp.jpg",
    resumo:
      "Muita empresa pequena controla cliente em planilha e perde venda porque esqueceu de retornar. O Freguês recebe essa planilha, organiza leads e clientes e mostra quem chamar hoje, com a mensagem pronta.",
    numero: { valor: "0 duplicados", rotulo: "ao subir a mesma planilha de exemplo duas vezes: o app atualiza em vez de repetir" },
    stack: ["JavaScript", "Google Apps Script", "Google Sheets", "Extensão de Chrome", "IA (Claude e Gemini)", "SheetJS", "HTML/CSS"],
    links: { demo: "fregues/" },
    cta: {
      titulo: "Seus clientes estão numa planilha?",
      texto: "Eu adapto o Freguês à sua empresa: nome, cores, etapas de venda, campos e mensagens. Me conta como você acompanha suas vendas hoje.",
    },
    contexto:
      "Trabalho com CRM há anos e vejo a mesma cena em empresa pequena: a ferramenta grande é cara ou complicada, então tudo volta para a planilha. Ela guarda os nomes, mas não avisa que um orçamento está parado há nove dias. O Freguês fica no meio do caminho: o que um CRM tem de essencial, sem meses de implantação. A demonstração usa uma marcenaria fictícia, e dá para mexer em tudo.",
    fluxo: [
      "Planilha antiga, conversa colada ou cadastro na mão",
      "Reconhecimento das colunas e junção dos repetidos",
      "Funil com etapas criadas pela própria empresa",
      "Lista do dia: quem chamar e o que falar",
      "Negócio ganho transforma o lead em cliente",
      "Conversão, ciclo, tempo por etapa e previsão",
    ],
    decisoes: [
      { t: "A porta de entrada é a planilha", d: "Ninguém quer digitar tudo de novo. O app lê a planilha como ela está, acha a linha de títulos, junta quem aparece duas vezes e mostra o resultado antes de salvar." },
      { t: "A primeira tela é uma lista, não um gráfico", d: "O dono não abre o app para ver painel. Abre para saber quem precisa de retorno. Por isso a lista vem ordenada pelo valor em jogo." },
      { t: "Etapa com característica", d: "Cada etapa é em andamento, ganho ou perdido. É isso que move o lead para clientes, pede o motivo da perda e faz a conversão sair certa, com qualquer nome de etapa." },
      { t: "Conversão por quem entrou", d: "O funil olha os leads que entraram no período e até onde chegaram. Dividir as vendas do mês pelos leads do mês mistura pessoas diferentes e engana." },
      { t: "Google Sheets como base", d: "Para empresa pequena, a planilha do Google resolve sem custo de banco de dados, e os dados ficam com ela. Se já houver uma base, a tela continua a mesma e só muda a conexão." },
      { t: "O WhatsApp entra por um painel ao lado", d: "Empresa pequena costuma usar o WhatsApp comum. Uma extensão de Chrome mostra o Freguês ao lado do WhatsApp Web: reconhece o lead pelo telefone, marca o próximo passo e salva as mensagens escolhidas. Ela só lê a conversa aberta, nunca envia nada." },
    ],
    bugs: [
      { t: "Subir a planilha de novo duplicava negócios", d: "O cliente era reconhecido, mas o negócio entrava outra vez. Agora o app procura um negócio parecido da mesma pessoa e atualiza." },
      { t: "O aviso na tela atrapalhava o funil", d: "A mensagem de confirmação cobria a área de soltar o cartão em Perdido. Ela passou a sumir enquanto a pessoa arrasta." },
      { t: "Barras que não dava para comparar", d: "O texto ao lado mudava o espaço de cada barra, e valores diferentes pareciam iguais. Todas passaram a usar a mesma escala." },
      { t: "Assunto pessoal ia junto para a planilha", d: "No número comum, trabalho e família dividem a conversa. O painel salvava tudo do período. Agora as mensagens começam desmarcadas e só vai o que a pessoa escolher." },
    ],
    resultado: [
      "Demonstração aberta, com 57 contatos e 63 negócios fictícios para mexer",
      "Leitura de planilha em Excel ou CSV, com colunas em qualquer ordem",
      "CNPJ validado, inclusive no formato novo, com letras",
      "Versão em Google Sheets testada numa conta real: e-mail para o cliente e aviso diário para o vendedor funcionando",
      "Painel no WhatsApp Web testado em conversa real: cria o lead, salva as mensagens marcadas e não repete ao salvar de novo",
    ],
  },
  {
    id: "ronda",
    area: "app",
    titulo: "Ronda",
    categoria: "App · Operação",
    ano: "2026",
    destaque: true,
    imagem: "img/ronda.jpg",
    imagemExtra: "img/ronda-equipe-2.jpg",
    resumo:
      "Abriram a cozinha direito? Limparam o banheiro da tarde? O Ronda troca o papel na parede por um QR code: a equipe faz a rotina pelo celular, com foto, e o responsável vê o que foi feito, o que atrasou e o que deu problema.",
    numero: { valor: "1 QR code", rotulo: "por rotina: a equipe aponta o celular e faz, sem criar conta nem senha" },
    stack: ["JavaScript", "QR code", "Câmera do celular", "HTML/CSS"],
    links: { demo: "ronda/" },
    cta: {
      titulo: "Sua equipe segue rotina no papel?",
      texto: "Eu adapto o Ronda à sua empresa: lugares, horários, itens, limites e cores. Me conta quais rotinas você precisa acompanhar.",
    },
    contexto:
      "Restaurante, clínica, academia, loja e condomínio têm rotinas que precisam acontecer todo dia, e o controle costuma ser um papel assinado de uma vez só ou uma pergunta no grupo do WhatsApp. O problema só aparece quando o cliente reclama ou a geladeira para. A demonstração usa um restaurante fictício, com sete rotinas e 14 dias de histórico, e dá para mexer em tudo.",
    fluxo: [
      "Responsável cria a rotina: itens, lugar, dias e hora limite",
      "QR code impresso e colado no lugar",
      "Equipe aponta o celular e escolhe o nome",
      "Cada item: feito, foto ou número",
      "Problema ou número fora do limite avisa o responsável no painel",
      "Histórico de 14 dias: no prazo, com atraso e não feita",
    ],
    decisoes: [
      { t: "Sem conta para quem faz", d: "Se a pessoa precisar lembrar senha no meio do serviço, ela volta para o papel. O QR code já abre a rotina certa. O custo dessa escolha: o nome vem de uma lista, então não prova quem fez. Para quem precisa de prova, o caminho é uma senha curta por pessoa." },
      { t: "A primeira frase diz o que está errado", d: "O painel abre com \"Banheiros da tarde: 20 minutos de atraso\", e não com um gráfico. Quem está na correria lê uma linha e já sabe para onde ir." },
      { t: "Número fora do limite vira problema sozinho", d: "Se o limite da geladeira é 5 °C e alguém anota 7,8 °C, o app não espera a pessoa perceber. Pede o que ela viu e registra. Os limites são definidos por cada empresa." },
      { t: "Problema só sai com solução", d: "Marcar como resolvido exige dizer o que foi feito. Com o tempo, isso vira o histórico de manutenção que ninguém tinha." },
    ],
    bugs: [
      { t: "O toque no botão podia se perder", d: "Depois de digitar a temperatura, a tela era redesenhada bem na hora do toque seguinte. Agora só o aviso daquele item muda, e o resto fica parado." },
      { t: "Abrir a câmera apagava o que já estava preenchido", d: "No celular, a foto abria outro aplicativo, a página podia ser descartada e voltava em branco. Agora a câmera abre dentro da própria página e cada resposta fica guardada como rascunho." },
      { t: "Abas espremidas no celular", d: "No teste em tela pequena, os nomes das abas grudavam uns nos outros. Passaram a rolar de lado." },
    ],
    resultado: [
      "Demonstração aberta, com 7 rotinas e 14 dias de histórico fictícios para mexer",
      "Criação de rotina com três tipos de item: feito, foto e número com limite",
      "Folha com QR code pronta para imprimir",
      "Próximo passo: versão em Google Sheets, para o que é feito no celular chegar ao painel da empresa. Na demonstração, cada aparelho guarda os próprios dados",
    ],
  },
  {
    id: "anac",
    area: "engenharia",
    titulo: "Malha aérea brasileira",
    categoria: "Engenharia de dados",
    ano: "2026",
    destaque: true,
    imagem: "img/anac.jpg",
    resumo:
      "Pipeline completo com 26 anos de dados da ANAC: do CSV bruto ao BigQuery, transformação em dbt, exportação automática pelo GitHub Actions e um dashboard com mapa de rotas.",
    numero: { valor: "1M+", rotulo: "linhas processadas" },
    stack: ["BigQuery", "dbt", "Python", "GitHub Actions", "Cloud Storage", "Leaflet", "Chart.js"],
    links: {
      dashboard: "https://danielterra13-lang.github.io/projeto-anac/",
      github: "https://github.com/Danielterra13-lang/projeto-anac",
    },
    contexto:
      "Dado público de aviação costuma virar planilha estática: alguém baixa o CSV, faz um gráfico e para ali. Aqui o mesmo dado foi tratado como pipeline de verdade, com ingestão, camadas de transformação, exportação versionada e um front-end que lê esses arquivos. O recorte longo permite contar a história inteira: a malha cresceu sem parar até 2019, perdeu mais da metade dos passageiros em 2020 e bateu recorde em 2025.",
    fluxo: [
      "CSV bruto da ANAC",
      "Cloud Storage",
      "BigQuery (raw, tudo STRING)",
      "dbt staging",
      "dbt marts",
      "Python exporta JSON",
      "Dashboard no GitHub Pages",
    ],
    decisoes: [
      { t: "Tabela raw toda em STRING", d: "A carga não quebra por causa de uma linha suja. A conversão de tipo fica no dbt, com safe_cast tratando erro linha a linha." },
      { t: "Sem camada intermediate no dbt", d: "Os marts só agregam o staging. Criar mais uma camada seria estrutura por estrutura." },
      { t: "Top 150 rotas por ano no mapa", d: "Reduziu o JSON de rotas de uns 400 MB para cerca de 3 MB sem perder a história principal." },
      { t: "Service account restrita no GitHub Actions", d: "Só leitura e execução de jobs no BigQuery. Se a chave vazar, o estrago possível é pequeno." },
    ],
    bugs: [
      { t: "Cabeçalho do CSV entrando como dado", d: "Apareceu uma região chamada AEROPORTO_DE_ORIGEM_UF no gráfico. O filtro olhava o texto antes da conversão, não o resultado. Passou a filtrar pelo resultado do safe_cast." },
      { t: "Um espaço em branco virando categoria", d: "String com um espaço é verdadeira em JavaScript e passava pelo filtro do front. Resolvido com nullif(trim(campo), '') ainda no staging." },
      { t: "NaN quebrando conversão para inteiro", d: "Rotas com métrica nula derrubavam a exportação. Entrou checagem explícita com pd.notna antes de converter." },
    ],
    resultado: [
      "37,4 milhões de passageiros em 2000, 119,2 milhões em 2019",
      "Queda de 57% em 2020, com 51,3 milhões",
      "Recorde histórico em 2025, com 130,7 milhões",
      "Atualização automática todo dia 20 pelo GitHub Actions",
    ],
  },
  {
    id: "hubspot",
    area: "revops",
    titulo: "Painel do funil B2G via API do HubSpot",
    categoria: "RevOps · Automação",
    ano: "2026",
    destaque: true,
    imagem: "img/hubspot.jpg",
    imagemExtra: "img/hubspot-comunicacao.jpg",
    resumo:
      "O relatório semanal do time comercial saía de cinco exports manuais e de um Looker que vivia caindo. Virou uma sync diária pela API do HubSpot, uma planilha como base e um painel web com cinco abas, tudo em Google Apps Script, sem servidor e sem BI pago.",
    numero: { valor: "5 → 0", rotulo: "exports manuais por semana" },
    stack: ["HubSpot API", "Google Apps Script", "Google Sheets", "JavaScript", "Chart.js", "Python"],
    links: {
      dashboard: "https://danielterra13-lang.github.io/hubspot-pipeline-dashboard/",
      github: "https://github.com/Danielterra13-lang/hubspot-pipeline-dashboard",
    },
    contexto:
      "Antes de cada reunião semanal, alguém exportava cinco relatórios do HubSpot, colava numa planilha e abria um Looker lento. O comparativo com o mês anterior era preenchido à mão e o funil não tinha histórico: o CRM mostra como o negócio está hoje, não como estava no fim do mês passado. A primeira versão foi feita para um time B2G de verdade. Esta é uma reescrita genérica, rodando com uma base 100% sintética gerada em Python.",
    fluxo: [
      "HubSpot (API v3/v4)",
      "Apps Script: sync diária",
      "Google Sheets (5 abas + histórico)",
      "Apps Script: Web App com cache",
      "Painel no navegador",
    ],
    decisoes: [
      { t: "Dois projetos de Apps Script separados", d: "Um Web App deixa o navegador chamar qualquer função pública. Se a sync morasse junto, quem tivesse o link poderia disparar a sincronização com as credenciais do dono. O painel só expõe a leitura." },
      { t: "O cabeçalho da planilha é o contrato", d: "A sync preenche exatamente as colunas da linha 1, achando cada propriedade pelo rótulo. Coluna nova no painel não exige mexer no código." },
      { t: "Histórico reconstruído pelo próprio CRM", d: "Com o histórico de propriedades, o script calcula como cada negócio estava no último dia de cada mês. Antes de confiar, reconstrói a base de hoje pelo mesmo método e compara com o dado real: de 98% a 100% de igualdade por coluna." },
      { t: "Regras de negócio versionadas em código", d: "Cinco regras para deduplicar reuniões, leitura do texto bruto do WhatsApp (quem iniciou, se o lead respondeu, tempo de resposta em mediana) e reunião \"programada\" no passado tratada como falta." },
      { t: "Cache em gzip no Drive", d: "O painel levava de 40 a 63 segundos para abrir. Agora o pacote de dados só é remontado quando a planilha muda, quando o painel pede outras colunas ou quando a versão do cache muda no código." },
    ],
    bugs: [
      { t: "Duração que virou data de 1901", d: "O Sheets converte \"tempo na etapa\" em data. Acima de um ano, caía em 1900 e 1901, e negócios parados viravam 0,3 dia, puxando a média para baixo. Agora qualquer data antes de 1970 é lida como duração pelo texto formatado." },
      { t: "Cache que não sabia que o código mudou", d: "A invalidação olhava só a planilha, então uma correção de cálculo ficava escondida até a sync do dia seguinte. Entrou uma chave de versão do código no cache." },
      { t: "Foto mensal que não ia rodar", d: "A função foi parar numa sync parcial, mas o gatilho chamava outra. O dia 1 passaria sem foto. Hoje a sync completa termina chamando a foto, com nova tentativa diária e alerta por e-mail." },
    ],
    resultado: [
      "Sync diária automática no lugar de cinco exports por semana",
      "Painel abrindo em segundos, antes levava até um minuto",
      "Comparativo com qualquer mês fechado, respeitando os filtros da tela",
      "Demo pública com dados sintéticos, sem nenhum dado real exposto",
    ],
  },
  {
    id: "score-prontidao",
    area: "revops",
    titulo: "Score de prontidão para contas perdidas",
    categoria: "RevOps · IA aplicada",
    ano: "2026",
    destaque: false,
    imagem: "",
    interno: true,
    resumo:
      "Contas perdidas voltavam para o funil no feeling. Criei uma quarentena em que cada conta ganha uma nota de 0 a 100, alimentada por email, site, WhatsApp e notícias públicas lidas por IA. Quando a nota passa do corte, a conta volta sozinha para o SDR, com o motivo escrito.",
    numero: { valor: "0 a 100", rotulo: "nota de prontidão por conta" },
    stack: ["HubSpot Lead Scoring", "HubSpot API", "Google Apps Script", "Gemini API", "Google Notícias (RSS)", "Google Sheets"],
    links: {},
    contexto:
      "Numa operação que vende para redes municipais de educação, conta perdida era reaberta sem nenhum sinal de que a rede estava pronta para conversar. O Marketing queria nutrir essas contas, mas não tinha como medir se estava funcionando. E parte dos sinais mais importantes nem existe no CRM: troca de secretário de educação, edital aberto, prioridade nova da rede. O WhatsApp comercial também não tem API oficial, então as conversas só ficam registradas como texto.",
    fluxo: [
      "Email marketing, site e respostas de email",
      "Apps Script lê WhatsApp, emails e notícias",
      "Gemini classifica interesse e o que mudou na rede",
      "Datas gravadas na empresa pela API",
      "Lead Scoring nativo soma 4 blocos (0 a 100)",
      "Workflow devolve a conta ao funil",
    ],
    decisoes: [
      { t: "Propriedade de data como contrato", d: "O score não lê WhatsApp nem notícia. Ele lê datas na ficha da empresa, e os scripts só preenchem essas datas. Se o WhatsApp ganhar API oficial amanhã, muda só quem grava a data. Score, workflows e relatórios ficam iguais." },
      { t: "IA rotula, regra decide", d: "A IA só classifica cada fala ou notícia. Quem devolve a conta é uma regra fixa e auditável no workflow, e toda decisão da IA fica registrada numa planilha com texto, classificação e motivo." },
      { t: "Janela de tempo em vez de decaimento", d: "Cada critério vale só nos últimos X dias. O decaimento nativo trabalha em degraus grossos e é difícil de explicar para o time. A janela é simples de configurar e de entender." },
      { t: "Repetição não infla a nota", d: "Cada critério tem teto próprio: dez aberturas de email valem o mesmo que uma. Email e site sozinhos chegam no máximo a 30 pontos, e o corte é 40, então a conta só volta com sinal em pelo menos dois blocos." },
      { t: "Negócio novo em vez de reabrir o perdido", d: "Preserva o histórico e o motivo da perda, não distorce a análise de perdas e permite medir a conversão da quarentena separado." },
    ],
    bugs: [
      { t: "IA generosa demais com as notícias", d: "Na primeira versão, seminário e homenagem viravam \"nova prioridade\". Iterei o prompt com amostras reais até chegar numa regra explícita: evento, concurso e obra pontual são sempre irrelevantes, e na dúvida também. Na amostra final, poucas notícias marcadas e todas corretas." },
      { t: "Cidades com nome parecido", d: "Buscar \"Rio Verde\" trazia \"Lucas do Rio Verde\". O script usa as próprias empresas do CRM (código IBGE, cidade e UF) para excluir esses casos da busca e avisa a IA dos homônimos de outros estados." },
      { t: "Mesma conversa gravada três vezes", d: "A mesma fala de WhatsApp aparecia em vários negócios da conta. Cada mensagem ganhou uma chave (empresa, falante, horário e hash do texto) e passou a entrar uma vez só." },
      { t: "Limite de 6 minutos do Apps Script", d: "O ciclo de notícias para toda a base não cabia numa execução. O script guarda um cursor e continua na rodada seguinte, com nova tentativa em 429 e 5xx e um parser que tolera JSON quebrado da IA." },
    ],
    resultado: [
      "Os quatro blocos pontuando sozinhos desde o primeiro dia, sem import manual",
      "Casos reais pegos na primeira rodada: troca de secretário, reforma administrativa, avanço no Ideb e resposta com interesse no WhatsApp",
      "A busca de notícias, antes manual e esporádica, passou a rodar toda semana para toda a base",
      "Corte e regras validados com o Marketing",
    ],
  },
  {
    id: "balanceamento",
    area: "revops",
    titulo: "Balanceamento de carteira comercial",
    categoria: "RevOps · CRM",
    ano: "2026",
    destaque: false,
    imagem: "",
    interno: true,
    resumo:
      "Cada negócio ganha uma nota de saúde de 0 a 30, calculada pelo próprio HubSpot a partir de cinco campos que o time já preenche. A nota define a cadência de contato e gera as tarefas sozinha. Um script conta as carteiras todo dia e avisa no Slack quando alguém passa do limite.",
    numero: { valor: "0 a 30", rotulo: "nota de saúde por negócio" },
    stack: ["HubSpot (workflows e propriedades)", "Objeto personalizado", "HubSpot API", "Google Apps Script", "Slack"],
    links: {},
    contexto:
      "Os vendedores tinham carteiras sem limite e sem critério de prioridade. Contas paradas recebiam a mesma atenção que contas quentes, e ninguém sabia quem estava sobrecarregado até o problema aparecer no resultado. A ideia era usar o que já estava no CRM para dizer, sozinho, com que frequência falar com cada conta e quando uma carteira passou do ponto.",
    fluxo: [
      "5 campos que o time já preenche",
      "Workflows convertem cada um em pontos",
      "Propriedade de cálculo soma a nota",
      "Nota define a cadência: 7, 14 ou 28 dias",
      "Tarefas criadas sozinhas",
      "Script diário conta carteiras e alerta no Slack",
    ],
    decisoes: [
      { t: "Duas engrenagens independentes", d: "A cadência roda 100% dentro do HubSpot e não precisa de manutenção. O limite de carteira usa script, porque o HubSpot não soma negócios por proprietário num registro. A única ligação entre as duas é o vendedor, que usa o ranking pela nota para decidir quais contas soltar." },
      { t: "Código só onde o CRM não alcança", d: "Pontos, nota, cadência e tarefas são tudo nativo. O único pedaço em código é a contagem por proprietário, o que mantém o sistema editável por qualquer admin." },
      { t: "Loop por data que avança", d: "O HubSpot não tem loop. Cada workflow de tarefa grava a próxima data, o gatilho compara com \"antes de amanhã\" e a reinscrição acontece pela própria data." },
      { t: "Um card por vendedor num objeto personalizado", d: "O alerta lendo direto dos negócios mandava uma mensagem por negócio. Com um registro por carteira, o Slack recebe uma mensagem por pessoa, toda segunda, só enquanto ela estiver acima do limite." },
      { t: "Régua rebalanceada com dado real", d: "Na primeira versão, o lead score pesava tanto que contas paradas há mais de um ano continuavam em cadência alta. A régua foi redistribuída com o mesmo teto, e os cortes saíram de uma simulação com a distribuição real e o volume de tarefas por pessoa." },
    ],
    bugs: [
      { t: "Alerta disparando uma vez por negócio", d: "O script gravava o total em todos os negócios do vendedor, e o workflow por negócio disparava dezenas de mensagens iguais. Foi o motivo de criar os cards por carteira." },
      { t: "Busca do objeto personalizado voltando vazia", d: "O índice de busca dos objetos personalizados atrasava. O script passou a listar os registros direto e filtrar no código." },
      { t: "Data que mudava a cada execução", d: "Propriedade de data no HubSpot só aceita meia-noite UTC em milissegundos. Qualquer outro horário era recusado ou virava uma \"alteração\" nova a cada rodada, disparando o alerta de novo." },
      { t: "Tarefa duplicada", d: "Marcar mais de uma propriedade na reinscrição fazia o negócio entrar de novo no meio do atraso. Ficou só a data da próxima tarefa." },
    ],
    resultado: [
      "Cadência e tarefas rodando sozinhas para todo o funil ativo",
      "Distribuição inicial equilibrada: cerca de 22% semanal, 68% quinzenal e 10% a cada 4 semanas",
      "Volume médio de 5 a 6 tarefas por dia útil por vendedor",
      "Alerta semanal de limite por pessoa, com link para o ranking de contas",
      "Manual técnico completo de passagem, com mapa de dependências, runbook e troubleshooting",
    ],
  },
  {
    id: "terracode",
    area: "bi",
    titulo: "Painel comercial em Power BI",
    categoria: "Business Intelligence",
    ano: "2026",
    destaque: false,
    imagem: "img/terracode.jpg",
    resumo:
      "Reconstrução de um painel comercial que fiz para uma edtech, refeito do zero com dados sintéticos. Diagnóstico de 11 problemas do original, modelo estrela redesenhado e relatório inteiro gerado por código em PBIP.",
    numero: { valor: "11", rotulo: "problemas do original corrigidos" },
    stack: ["Power BI", "DAX", "PBIP (TMDL/PBIR)", "Python", "Deneb"],
    links: {
      dashboard: "https://app.powerbi.com/view?r=eyJrIjoiMWEyOTAwODAtZDdlNS00NjkzLWE0OTAtMjg4NGQxMWNlZGFiIiwidCI6ImQ0Njc3NjUyLTNmZjItNDdkZC04MzdlLWU4NmU3MmE3ZTkzMSJ9",
      github: "https://github.com/Danielterra13-lang/terracode-comercial-powerbi",
    },
    contexto:
      "O painel original tinha sete planilhas que eram a mesma tabela, datas de corte desalinhadas inflando a conversão, pipeline definido pelo nome do vendedor, meta ligada ao calendário sem ano, CPF de cliente carregado sem necessidade e 17 páginas pesadas. A TerraCode Academy é uma escola fictícia com três frentes de venda (Online, Presencial e Pós-graduação) e todos os dados saem de um gerador em Python com seed fixa.",
    fluxo: [
      "Gerador em Python (dados sintéticos)",
      "CSVs: 3 fatos + 8 dimensões",
      "Modelo em TMDL gerado por script",
      "Relatório em PBIR gerado por script",
      "Validação automática",
      "Power BI publicado",
    ],
    decisoes: [
      { t: "Uma fato no lugar de cinco recortes", d: "Leads, ganhos, perdidos e fases são o mesmo negócio em estados diferentes. Com uma tabela só, todas as métricas usam a mesma base e o mesmo corte de data." },
      { t: "Duas visões de conversão", d: "Conversão da coorte (dos leads criados no período, quantos viraram venda) e conversão do período. O painel original só tinha a segunda, que mistura leads de anos diferentes." },
      { t: "Etapa atual e etapa máxima", d: "Uma diz onde o negócio está, a outra até onde ele chegou. É o que permite um funil real, inclusive para os perdidos." },
      { t: "Relatório como código", d: "Modelo, medidas e páginas são gerados por scripts e conferidos por um validador antes de abrir no Desktop. Tudo em texto, versionado no Git." },
      { t: "Um visual customizado em vez de seis", d: "Só o Deneb ficou. Meta vs realizado, velocímetro, comparativos e calendário são nativos, com tabelas auxiliares e SVG gerado por DAX." },
    ],
    bugs: [
      { t: "Referência cíclica na atualização", d: "Tabelas auxiliares em DAX relacionadas à calendário travavam a atualização inteira. Viraram tabelas fixas em Power Query." },
      { t: "Painel de filtros vazio", d: "No PBIR, a posição dos visuais dentro de um grupo é relativa ao grupo. Com posição absoluta, os segmentadores iam parar fora da tela." },
      { t: "\"(Em branco)\" nos filtros de ano", d: "Uma relação inativa pela data de fechamento, vazia nos negócios em aberto, criava a linha em branco. Trocada por TREATAS nas medidas." },
      { t: "Eixo auxiliar contaminando medidas", d: "O eixo do meta vs realizado filtrava a calendário e, por tabela, a data de criação. As medidas por fechamento passaram a remover esse filtro explicitamente." },
    ],
    resultado: [
      "De 17 páginas para 5 páginas principais",
      "Funil comparável entre os três pipelines",
      "Sem dado pessoal no modelo",
      "Cada bug virou uma regra no validador",
    ],
  },
  {
    id: "pipeline-municipal",
    area: "engenharia",
    titulo: "Enriquecimento de dados municipais",
    categoria: "ETL · Python",
    ano: "2026",
    destaque: true,
    imagem: "",
    resumo:
      "Scripts em Python que juntam INEP, Tesouro (SICONFI), FNDE e Google News para enriquecer uma base de municípios e alimentar o Lead Score de uma operação comercial B2G no HubSpot.",
    numero: { valor: "4", rotulo: "fontes públicas" },
    stack: ["Python", "pandas", "API SICONFI", "INEP", "FNDE", "Google News RSS", "HubSpot"],
    links: {
      github: "https://github.com/Danielterra13-lang/pipeline-enriquecimento-municipal",
      case: "https://hip-memory-a6b.notion.site/Case-Pipeline-de-Enriquecimento-de-Dados-P-blicos-Municipais-3aceb2f6a87880cc8177e45166edac88",
    },
    contexto:
      "Em venda para o setor público, saber quais municípios priorizar depende de dado que não está no CRM: número de matrículas, quanto a receita depende do FUNDEB, se o município recebe complementação VAAR, se a secretaria anda falando de tecnologia. Esses scripts nasceram como notebooks soltos e foram reescritos como pipeline reutilizável.",
    fluxo: [
      "Base de municípios (código IBGE)",
      "Matrículas INEP",
      "Dependência FUNDEB (SICONFI)",
      "VAAR (FNDE)",
      "Notícias categorizadas",
      "Planilha enriquecida",
      "Lead Score no HubSpot",
    ],
    decisoes: [
      { t: "Código IBGE de 7 dígitos como chave única", d: "Todos os scripts normalizam a chave do mesmo jeito, então os resultados se encaixam sem fuzzy matching no final." },
      { t: "Cache dos microdados do INEP", d: "O ZIP passa de 1 GB. Baixar uma vez e reaproveitar." },
      { t: "Cabeçalho detectado por palavra-chave", d: "A planilha do FNDE muda de formato entre publicações. Ler por posição fixa quebraria na próxima versão." },
      { t: "Zero credencial no código", d: "Os notebooks originais tinham uma chave de API exposta. Foi revogada e a versão pública não usa chave nenhuma." },
    ],
    bugs: [],
    resultado: [
      "Notebooks soltos viraram scripts com CLI, logging e funções isoladas",
      "Base de municípios pronta para priorização comercial",
      "Próximo passo mapeado: orquestração e validação de linhas perdidas em merges",
    ],
  },
  {
    id: "nba",
    area: "engenharia",
    titulo: "NBA Dashboard 2025-26",
    categoria: "Dados · Postgres",
    ano: "2026",
    destaque: false,
    imagem: "img/nba.jpg",
    resumo:
      "Estatísticas de todos os jogadores da temporada, filtráveis por time, com o painel inteiro mudando para as cores de cada franquia. Coleta em Python, banco em esquema estrela no Supabase e front consultando a API direto.",
    numero: { valor: "30", rotulo: "times" },
    stack: ["Python", "nba_api", "Supabase", "PostgreSQL", "Plotly.js"],
    links: {
      dashboard: "https://danielterra13-lang.github.io/nba-dashboard-supabase/",
      github: "https://github.com/Danielterra13-lang/nba-dashboard-supabase",
    },
    contexto:
      "Torço pro Celtics e queria um painel com a mesma qualidade dos dashboards que faço no trabalho, só que com outra stack: SQL de verdade em Postgres e consumo de API REST no front.",
    fluxo: ["nba_api (Python)", "CSV local", "Supabase (Postgres)", "API REST", "Dashboard HTML"],
    decisoes: [
      { t: "Esquema estrela com campo de temporada já na fato", d: "Adicionar outra temporada é rodar a coleta de novo, não redesenhar o banco." },
      { t: "Front direto no Supabase, sem backend", d: "Só funciona com segurança porque a chave do navegador é só leitura via Row Level Security." },
      { t: "Fundo de cada time gerado com color-mix", d: "Uma fórmula mistura a cor secundária da franquia com branco e serve para 29 times. O Nets, que tem branco como secundária, ganhou um tema escuro próprio." },
      { t: "Quadra mostra volume, não posição de arremesso", d: "A API não informa de onde saiu cada cesta, só o total por tipo. Em vez de inventar posição, o gráfico mostra garrafão e área do arco com intensidade pelo peso de 2PT, 3PT e lance livre." },
    ],
    bugs: [
      { t: "API da NBA bloqueia IP de nuvem", d: "No Colab dava timeout. É bloqueio de IP de datacenter. A coleta passou a rodar local." },
      { t: "Altura vindo como texto", d: "O campo chega como \"6-6\". Troquei pelo campo numérico em polegadas e converti para centímetros." },
      { t: "NaN não é JSON válido", d: "Jogador sem estatística quebrava o envio. Entrou uma limpeza explícita antes do upsert." },
      { t: "Coluna nova no meio de uma view", d: "Ao incluir pontos por tipo de cesta, o Postgres recusou o CREATE OR REPLACE VIEW, que só aceita coluna nova no final. Reordenei a view." },
    ],
    resultado: [
      "Painel inteiro troca de cor conforme o time escolhido",
      "Quebra de pontos por tipo de cesta numa quadra simplificada",
      "View no banco entrega tudo pronto, sem join no navegador",
    ],
  },
  {
    id: "feedback-cs",
    area: "automacao",
    titulo: "Painel de feedback de CS",
    categoria: "Dashboard · Automação",
    ano: "2026",
    destaque: false,
    imagem: "img/feedback-cs.jpg",
    resumo:
      "Template de dashboard em HTML puro que lê uma planilha do Google ao vivo. Um fluxo no Make usa IA para categorizar os feedbacks de clientes e o painel mostra fila por urgência, sentimento e risco de churn.",
    numero: { valor: "30 s", rotulo: "de atualização automática" },
    stack: ["Make", "Claude", "Google Sheets", "HTML/JS", "JSONP"],
    links: {
      dashboard: "https://danielterra13-lang.github.io/dashboard-feedback-cs/",
      github: "https://github.com/Danielterra13-lang/dashboard-feedback-cs",
      case: "https://hip-memory-a6b.notion.site/Case-Dashboard-Operacional-Standalone-com-Google-Sheets-como-Fonte-de-Dados-3aceb2f6a878802fb4aee0e56da3e204",
      extra: { rotulo: "Fluxo no Make", url: "https://us2.make.com/public/shared-scenario/tnGDXksyFPG/fluxo-de-categorizacao-feedback" },
    },
    contexto:
      "Times pequenos de CS precisam de um painel que funcione sem backend, sem licença de BI e sem ninguém exportando dado na mão. A arquitetura é genérica: qualquer planilha alimenta esse layout trocando duas variáveis.",
    fluxo: ["Google Forms", "Make + IA categoriza", "Google Sheets", "Dashboard (JSONP, 30 s)"],
    decisoes: [
      { t: "JSONP em vez de fetch", d: "Lê a planilha sem chave de API e sem servidor intermediário." },
      { t: "Configuração por parâmetro na URL", d: "O mesmo arquivo serve para outra planilha sem editar código." },
    ],
    bugs: [
      { t: "Coluna de data que nunca aparecia", d: "O código procurava o nome padrão do Forms em português, mas a planilha vinha com \"Timestamp\". Agora a coluna de data é detectada entre vários nomes possíveis." },
    ],
    resultado: [
      "Um único index.html, abre direto no navegador",
      "Virou o template dos meus outros dashboards em HTML",
    ],
  },
  {
    id: "rh-n8n",
    area: "automacao",
    titulo: "Pipeline de RH com n8n",
    categoria: "Automação · BI",
    ano: "2026",
    destaque: false,
    imagem: "img/rh-n8n.jpg",
    imagemExtra: "img/rh-powerbi.jpg",
    resumo:
      "Uma planilha de RH bagunçada vira pipeline: o n8n detecta a atualização no Drive, trata os dados e grava no Supabase, e o Power BI entrega o painel com um assistente para perguntas em linguagem natural.",
    numero: { valor: "107 → 90", rotulo: "linhas viraram registros limpos" },
    stack: ["n8n", "Docker", "Supabase", "PostgreSQL", "Power BI"],
    links: {
      github: "https://github.com/Danielterra13-lang/case-pipeline-rh-n8n-supabase-powerbi",
    },
    contexto:
      "A planilha de colaboradores tinha cabeçalho repetido a cada período de contratação, blocos separados por linha em branco e registro real misturado com linha de seção. Qualquer pergunta simples, como headcount por setor, exigia limpeza manual toda vez.",
    fluxo: [
      "Planilha no Google Drive",
      "n8n detecta a atualização",
      "Extração e tratamento (Code)",
      "Gravação no Supabase",
      "Tabelas dimensão",
      "Power BI + assistente de IA",
    ],
    decisoes: [
      { t: "Tratamento fora do Power BI", d: "O dado limpo fica num banco de verdade. Outro dashboard, uma API ou um script em Python consomem a mesma base sem repetir a limpeza." },
      { t: "n8n self-hosted em Docker", d: "Controle total de execução e credenciais, sem limite de execuções. Em troca, uptime e backup ficam por minha conta." },
      { t: "Erro desviado para log, sem travar o loop", d: "Se uma gravação falha, o registro do erro vai para um arquivo no Drive e o resto continua sendo processado." },
    ],
    bugs: [
      { t: "Chave duplicada no Postgres", d: "O gatilho reprocessa a planilha inteira a cada edição e o node fazia INSERT simples. O próprio log de erro do pipeline pegou. A correção é trocar por upsert usando o ID do colaborador." },
      { t: "RLS desligado no Supabase", d: "Aceitável para portfólio, mas registrado como ponto a corrigir antes de qualquer dado real de RH passar por ali." },
    ],
    resultado: [
      "Planilha que exigia limpeza manual agora atualiza sozinha",
      "Painel com headcount, contratações, desligamentos e folha",
      "Perguntas em linguagem natural direto no dashboard",
    ],
  },
  {
    id: "aurora",
    area: "bi",
    titulo: "Conciliação de recebimentos",
    categoria: "Dados · Finanças",
    ano: "2026",
    destaque: false,
    imagem: "img/aurora.jpg",
    resumo:
      "Uma pilha de 230 comprovantes soltos (PDF, foto e print) de uma distribuidora fictícia virou base estruturada, dashboard no Excel e painel interativo com filtros cruzados e leitura executiva do semestre.",
    numero: { valor: "230", rotulo: "comprovantes conciliados" },
    stack: ["Python", "openpyxl", "Excel", "D3.js", "HTML/JS"],
    links: {
      dashboard: "https://danielterra13-lang.github.io/aurora-pagamentos-dados/",
      github: "https://github.com/Danielterra13-lang/aurora-pagamentos-dados",
    },
    contexto:
      "A Distribuidora Aurora recebe por Pix, boleto e transferência, e cada pagamento chega como um comprovante solto. Antes de qualquer análise, era preciso transformar essa pilha em dado confiável. O projeto simula a rotina inteira, da conciliação até a leitura para a diretoria, com dados 100% sintéticos.",
    fluxo: [
      "Comprovantes (PDF, JPG, PNG)",
      "Conciliação: data, cliente, valor e forma",
      "Planilha de recebimentos",
      "Dashboard no Excel (Python)",
      "Painel interativo em D3.js",
    ],
    decisoes: [
      { t: "Duplicados e ilegíveis tratados antes da análise", d: "Cada comprovante foi conferido. Dos 230 arquivos saíram 222 lançamentos, com os casos de fora registrados." },
      { t: "Pagador sem cadastro não some", d: "Entra no total recebido, mas aparece como \"Não identificado\" nos recortes por região e categoria." },
      { t: "Filtro que nunca leva a tela vazia", d: "Ao escolher uma região, as categorias sem dado nela ficam desabilitadas, e vice-versa." },
      { t: "Dashboard do Excel gerado por script", d: "A aba de KPIs e gráficos é recriada em Python a partir dos lançamentos, então dá para refazer sem montar nada à mão." },
    ],
    bugs: [],
    resultado: [
      "222 lançamentos e R$ 4,2 milhões recebidos no semestre",
      "Mesmo painel em Excel e em HTML, com a mesma regra",
      "Aba de insights escrita em linguagem de diretoria",
    ],
  },
  {
    id: "powerbi-ia",
    area: "bi",
    titulo: "Vendas em Power BI com IA",
    categoria: "Business Intelligence",
    ano: "2026",
    destaque: false,
    imagem: "img/powerbi-ia.jpg",
    imagemExtra: "img/powerbi-ia-tooltip.jpg",
    resumo:
      "Dashboard comercial com faturamento, custo, lucro e crescimento mês a mês e ano a ano, tooltips analíticos e um campo de perguntas em linguagem natural ligado ao modelo.",
    numero: { valor: "17", rotulo: "medidas DAX" },
    stack: ["Power BI", "DAX", "Power Query", "Star schema"],
    links: {
      dashboard: "https://app.powerbi.com/view?r=eyJrIjoiZTg4MmU1YWEtNzNkNS00NDM1LTk0NGUtOGI1Mzk3Nzk1MjdlIiwidCI6ImQ0Njc3NjUyLTNmZjItNDdkZC04MzdlLWU4NmU3MmE3ZTkzMSJ9",
      github: "https://github.com/Danielterra13-lang/case-dashboard-vendas-powerbi-ia",
    },
    contexto:
      "Gestor comercial quer três coisas ao mesmo tempo: visão consolidada, comparação com o período anterior e resposta rápida para perguntas pontuais sem abrir chamado para o analista.",
    fluxo: ["Excel (vendas + países)", "Power Query", "Modelo estrela", "Medidas DAX", "Relatório + IA"],
    decisoes: [
      { t: "Calendário próprio em M", d: "Nada de auto date/time. Toda a inteligência de tempo (YoY, MoM) depende de uma tabela de datas controlada." },
      { t: "Medidas centralizadas numa tabela só", d: "Nenhuma medida solta dentro de fato ou dimensão. Fica fácil de achar e manter." },
      { t: "HASONEVALUE nos comparativos", d: "O YoY só aparece quando o filtro tem um ano só. Evita número sem sentido." },
    ],
    bugs: [],
    resultado: [
      "Modelo enxuto, 1 fato e 2 dimensões, cerca de 2,8 MB",
      "Tooltip que mostra o recorte do mês sem precisar clicar",
    ],
  },
];

const FERRAMENTAS = [
  {
    categoria: "CRM e operação comercial",
    itens: [
      { nomes: ["HubSpot", "RD Station", "Pipedrive", "Agendor", "Pipefy"], contexto: "Gestão do CRM de ponta a ponta: pipelines, fluxos e automações, propriedades, marketing, temperatura de conta, lead score e integração com WhatsApp." },
      { nomes: ["ZoomInfo", "Apollo"], contexto: "Prospecção e enriquecimento de contas." },
      { nomes: ["Salesbud"], contexto: "Prompts que avaliam calls comerciais por dimensão e mandam a nota para o CRM." },
    ],
  },
  {
    categoria: "BI e visualização",
    itens: [
      { nomes: ["Power BI"], contexto: "Mais de 20 dashboards construídos. DAX, modelagem estrela, parâmetros What-if e assistente de IA no relatório." },
      { nomes: ["Looker Studio"], contexto: "Relatórios rápidos ligados a Google Sheets e BigQuery." },
      { nomes: ["HTML", "Chart.js", "Leaflet", "Plotly"], contexto: "Dashboards leves, sem licença, publicados no GitHub Pages." },
    ],
  },
  {
    categoria: "Automação e integração",
    itens: [
      { nomes: ["Make"], contexto: "Integração entre CRM, planilhas e IA. Categorização de feedback e envio de notas de calls para o CRM." },
      { nomes: ["n8n"], contexto: "Self-hosted em Docker. Pipelines de dados com tratamento de erro dentro do fluxo." },
      { nomes: ["Google Apps Script"], contexto: "Coletas agendadas, cálculos em planilha e busca de municípios por distância rodoviária." },
      { nomes: ["Power Automate"], contexto: "Fluxos dentro do ecossistema Microsoft." },
    ],
  },
  {
    categoria: "Dados e engenharia",
    itens: [
      { nomes: ["SQL"], contexto: "Do staging no dbt às views e constraints no Postgres." },
      { nomes: ["Python"], contexto: "pandas, APIs e ETL. Mais de 14 automações com dados públicos de educação." },
      { nomes: ["BigQuery", "dbt"], contexto: "Warehouse e transformação em camadas." },
      { nomes: ["Supabase", "Firebase"], contexto: "Banco, autenticação e Row Level Security para apps pequenos." },
      { nomes: ["GitHub Actions"], contexto: "Agendamento de pipelines e builds." },
    ],
  },
  {
    categoria: "IA aplicada",
    itens: [
      { nomes: ["Claude", "ChatGPT", "Gemini"], contexto: "Processos com LLM no dia a dia: categorização de texto, curadoria com revisão humana, análise de dados e leitura de transcrições." },
      { nomes: ["Prompt engineering"], contexto: "Prompts calibrados para sair num formato que o CRM e as automações conseguem ler." },
    ],
  },
];

const SOBRE = {
  texto: [
    "Sou o Daniel, mas todo mundo me chama de Dani. Hoje trabalho com planejamento e estratégia comercial na Remessa Online. Analiso os dados comerciais que apoiam o planejamento, cuido de indicadores e metas, junto as fontes com SQL e automatizo relatórios, sempre perto das áreas de negócio e da liderança.",
    "Comecei como estagiário na B2Card e fui parar em Sales Ops. Depois passei por BI, analytics e automação e, mais recentemente, por Revenue Operations na Letrus, numa operação que vende para o setor público. Já trabalhei com B2B, B2C e B2G. Mudam os processos, mas o trabalho é parecido: organizar a operação, medir o que importa e automatizar o que dá.",
    "Estou na pós em Análise de Dados e IA, e o que mais gosto é de construir: pipeline, dashboard e, de uns tempos para cá, aplicativo que resolve um problema chato do dia a dia de uma empresa.",
  ],
  trajetoria: ["Remessa Online (atual)", "Letrus", "Comunica.In", "Rocketseat", "Grupo Livemed", "Aceleradora WebFit", "B2Card"],
  formacao: [
    "Pós em Análise de Dados e IA (cursando)",
    "Gestão Comercial, Senac Minas",
    "Certificações em Power BI, Python, n8n, Make, Microsoft Fabric e Estatística Aplicada",
  ],
  gostos: [
    { icone: "galo", cor: "galo", titulo: "Galo", texto: "Atleticano. Isso já diz bastante sobre paciência." },
    { icone: "trevo", cor: "celtics", titulo: "Boston Celtics", texto: "Meu time na NBA. O dashboard de NBA aqui do portfólio nasceu disso." },
    { icone: "urso", cor: "bears", titulo: "Chicago Bears", texto: "Meu time na NFL." },
    { icone: "tv", cor: "series", titulo: "Séries", texto: "Sopranos, Breaking Bad, Better Call Saul e Peaky Blinders." },
    { icone: "caneca", cor: "fora", titulo: "Fora da tela", texto: "Academia, cerveja artesanal, samba e jogo do Galo." },
  ],
};
