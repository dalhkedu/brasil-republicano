import { TimelineData, President } from "../types";

// Base de dados estática dos Presidentes do Brasil
const STATIC_PRESIDENTS: President[] = [
  {
    name: "Deodoro da Fonseca",
    period: "1889-1891",
    party: "Militar",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 20,
    inflationStats: "Alta (Encilhamento)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Elite Oligárquica (Barões do Café)",
      stance: "concentrating",
      analysis: "O Encilhamento criou fortunas especulativas artificiais para poucos amigos do poder, enquanto a inflação corroeu a renda dos pobres."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Estado focado em garantir a transição de regime, sem política industrial definida. Concessões de emissão de moeda a bancos privados geraram a crise."
    },
    governmentGoals: [
      { title: "Consolidar a República", status: "success", description: "Impediu o retorno da monarquia." },
      { title: "Estabilidade Política", status: "failure", description: "Conflito constante com o Congresso." }
    ],
    partyInfo: "Não havia partidos nacionais estruturados. O poder emanava da força militar e das oligarquias regionais em formação.",
    ascension: "Golpe Militar (Proclamação) / Eleição Indireta",
    vicePresident: "Floriano Peixoto",
    originState: "AL",
    electionData: {
      round: "Indireta",
      details: "Eleito pelo Congresso Constituinte (129 votos contra 97 de Prudente de Morais)."
    },
    positiveFeats: [
      { description: "Proclamação da República (Fim da Monarquia)", category: "progress" },
      { description: "Separação oficial entre Igreja e Estado", category: "progress" },
      { description: "Instituição do Casamento Civil", category: "population" },
      { description: "Criação do Código Penal de 1890", category: "progress" }
    ],
    negativeFeats: [
      { description: "Fechamento arbitrário do Congresso Nacional", category: "retrograde" },
      { description: "Crise do Encilhamento (Especulação financeira desenfreada)", category: "elite" },
      { description: "Autoritarismo e Estado de Sítio constante", category: "retrograde" }
    ],
    globalContext: "Neocolonialismo na África e Ásia; Segunda Revolução Industrial.",
    economicLegacy: "Início da crise do Encilhamento com emissão descontrolada de moeda."
  },
  {
    name: "Floriano Peixoto",
    period: "1891-1894",
    party: "Militar",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 45,
    inflationStats: "Alta",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Elite Militar/Urbana",
      stance: "neutral",
      analysis: "Embora autoritário, adotou medidas jacobinas de tabelamento de preços que feriram lucros da elite comercial, mas sem distribuição estrutural."
    },
    stateIndustryStats: {
      type: "statist",
      description: "Intervencionismo estatal forte na economia para controle de preços e defesa da indústria nascente contra importados."
    },
    governmentGoals: [
      { title: "Esmagar Revoltas", status: "success", description: "Venceu a Revolta da Armada e Federalista." },
      { title: "Controle de Preços", status: "partial", description: "Medidas populares pontuais, mas sem sustentação." },
      { title: "Industrialização", status: "partial", description: "Incentivos iniciais protecionistas." }
    ],
    partyInfo: "Representava a ala jacobina (radical) do exército. Sem filiação partidária moderna.",
    ascension: "Sucessão (Vice-Presidente)",
    vicePresident: "Cargo Vago",
    originState: "AL",
    electionData: {
      round: "Sucessão",
      details: "Assumiu após a renúncia de Deodoro da Fonseca."
    },
    positiveFeats: [
      { description: "Consolidação da República (Marechal de Ferro)", category: "progress" },
      { description: "Abaixamento forçado de preços de aluguéis e carne", category: "population" },
      { description: "Defesa da soberania nacional contra revoltas", category: "progress" }
    ],
    negativeFeats: [
      { description: "Repressão violenta à Revolta da Armada e Federalista", category: "retrograde" },
      { description: "Governo inconstitucional (não convocou novas eleições)", category: "retrograde" },
      { description: "Execuções sumárias de opositores (Desterro/Florianópolis)", category: "retrograde" }
    ],
    globalContext: "Corrida armamentista na Europa pré-Primeira Guerra.",
    economicLegacy: "Tentativas de controle de preços em meio à inflação herdada."
  },
  {
    name: "Prudente de Morais",
    period: "1894-1898",
    party: "PRP",
    spectrum: "direita",
    popularity: 30,
    inflationStats: "Moderada",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Cafeicultores Paulistas",
      stance: "concentrating",
      analysis: "Governo voltado exclusivamente para os interesses da oligarquia cafeeira, ignorando o sertão (Canudos)."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Estado Liberal Clássico: função restrita a garantir a ordem para que a elite agrária prosperasse."
    },
    governmentGoals: [
      { title: "Pacificação do País", status: "success", description: "Fim da Revolução Federalista." },
      { title: "Poder Civil", status: "success", description: "Afastamento dos militares da política direta." },
      { title: "Resolver Canudos", status: "success", description: "Massacre da comunidade após 4 expedições." }
    ],
    partyInfo: "O Partido Republicano Paulista (PRP) foi a força dominante da República Velha. Extinto em 1937, suas bases migraram para partidos como UDN e PSD.",
    ascension: "Eleição Direta",
    vicePresident: "Manuel Vitorino",
    originState: "SP",
    electionData: {
      round: "Turno Único",
      winnerPercent: 88.3,
      runnerUpPercent: 11.7,
      runnerUpName: "Afono Pena (Votos dispersos)"
    },
    positiveFeats: [
      { description: "Primeiro presidente civil (Fim da República da Espada)", category: "progress" },
      { description: "Pacificação da Revolução Federalista", category: "progress" },
      { description: "Retomada das relações diplomáticas com Portugal", category: "progress" }
    ],
    negativeFeats: [
      { description: "Guerra de Canudos (Massacre de população sertaneja)", category: "retrograde" },
      { description: "Atentado contra sua vida (vitimando seu Ministro)", category: "retrograde" },
      { description: "Prioridade absoluta aos interesses dos cafeicultores", category: "elite" }
    ],
    globalContext: "Guerra Hispano-Americana; Expansão dos EUA.",
    economicLegacy: "Funding Loan: renegociação da dívida externa com severa austeridade para o povo."
  },
  {
    name: "Campos Sales",
    period: "1898-1902",
    party: "PRP",
    spectrum: "direita",
    popularity: 15,
    inflationStats: "Deflação (Recessão)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Estável (Oligarquia)",
      stance: "concentrating",
      analysis: "Política deflacionária severa que quebrou pequenos negócios e concentrou renda nos grandes exportadores que tinham crédito."
    },
    stateIndustryStats: {
      type: "privatist",
      description: "Compromisso total com banqueiros internacionais (Rothschild). O Estado serviu como garantidor de dívidas privadas socializadas."
    },
    governmentGoals: [
      { title: "Saneamento Financeiro", status: "success", description: "Cumpriu o Funding Loan com rigor." },
      { title: "Política dos Governadores", status: "success", description: "Criou o mecanismo de perpetuação oligárquica." }
    ],
    partyInfo: "PRP: Partido das oligarquias cafeeiras. Defendia o federalismo descentralizado para manter o poder local.",
    ascension: "Eleição Direta",
    vicePresident: "Rosa e Silva",
    originState: "SP",
    electionData: {
      round: "Turno Único",
      winnerPercent: 90.9,
      runnerUpPercent: 9.1,
      runnerUpName: "Lauro Sodré"
    },
    positiveFeats: [
      { description: "Saneamento das finanças públicas", category: "progress" },
      { description: "Resolução pacífica da questão do Amapá", category: "progress" },
      { description: "Estabilização da moeda", category: "elite" }
    ],
    negativeFeats: [
      { description: "Socialização das perdas (Política dos Governadores)", category: "elite" },
      { description: "Aumento de impostos (imposto do selo)", category: "retrograde" },
      { description: "Oligarquização do poder (Política do Café com Leite)", category: "retrograde" }
    ],
    globalContext: "Guerra dos Bôeres; Morte da Rainha Vitória.",
    economicLegacy: "Deflação severa e recessão interna para pagar credores externos (Elites)."
  },
  {
    name: "Rodrigues Alves",
    period: "1902-1906",
    party: "PRP",
    spectrum: "direita",
    popularity: 60,
    inflationStats: "Estável",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Crescente (Urbana/Rural)",
      stance: "concentrating",
      analysis: "A modernização do Rio ('Bota-Abaixo') valorizou imensamente os imóveis da elite, expulsando pobres para as favelas."
    },
    stateIndustryStats: {
      type: "statist",
      description: "Estado investidor em infraestrutura urbana e sanitária, moldando o espaço público para o capital estrangeiro.",
      created: ["Obras Portuárias", "Reurbanização RJ"]
    },
    governmentGoals: [
      { title: "Modernizar o Rio de Janeiro", status: "success", description: "Reformas urbanas e sanitárias completas." },
      { title: "Erradicar Febre Amarela", status: "success", description: "Campanhas de Oswaldo Cruz." }
    ],
    partyInfo: "Hegemonia do PRP (SP) em aliança com o PRM (MG).",
    ascension: "Eleição Direta",
    vicePresident: "Afonso Pena",
    originState: "SP",
    electionData: {
      round: "Turno Único",
      winnerPercent: 91.7,
      runnerUpPercent: 8.3,
      runnerUpName: "Quintino Bocaiuva"
    },
    positiveFeats: [
      { description: "Reurbanização e modernização do Rio de Janeiro", category: "progress" },
      { description: "Saneamento básico e erradicação da Febre Amarela", category: "population" },
      { description: "Tratado de Petrópolis (Anexação pacífica do Acre)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Revolta da Vacina (Imposição sanitária autoritária)", category: "retrograde" },
      { description: "Bota-Abaixo: Expulsão de pobres do centro (favelização)", category: "elite" },
      { description: "Repressão violenta a movimentos operários iniciais", category: "retrograde" }
    ],
    globalContext: "Guerra Russo-Japonesa; Início do século da aviônica.",
    economicLegacy: "Crescimento impulsionado pelo café e altos investimentos em infraestrutura."
  },
  {
    name: "Afonso Pena",
    period: "1906-1909",
    party: "PRM",
    spectrum: "direita",
    popularity: 70,
    inflationStats: "Baixa",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Alta Concentração",
      stance: "concentrating",
      analysis: "O Convênio de Taubaté foi a maior transferência de renda pública para a elite privada (barões do café) da história até então."
    },
    stateIndustryStats: {
      type: "statist",
      description: "Estado comprador de café. Intervenção estatal direta para garantir o lucro privado dos fazendeiros (Socialização de perdas).",
      created: ["Rede Ferroviária (Expansão)"]
    },
    governmentGoals: [
      { title: "Expansão Ferroviária", status: "success", description: "Ligação do Sudeste ao Norte." },
      { title: "Proteção do Café", status: "success", description: "Convênio de Taubaté implementado." }
    ],
    partyInfo: "Partido Republicano Mineiro (PRM). Representava as elites agrárias de Minas Gerais. Extinto em 1937.",
    ascension: "Eleição Direta",
    vicePresident: "Nilo Peçanha",
    originState: "MG",
    electionData: {
      round: "Turno Único",
      winnerPercent: 97.9,
      runnerUpPercent: 2.1,
      runnerUpName: "Lauro Sodré"
    },
    positiveFeats: [
      { description: "Grande expansão das ferrovias (ligação ao Norte)", category: "progress" },
      { description: "Incentivo à imigração para mão de obra", category: "population" },
      { description: "Criação do Serviço de Defesa dos Índios", category: "progress" }
    ],
    negativeFeats: [
      { description: "Convênio de Taubaté (Estado comprava café excedente)", category: "elite" },
      { description: "Socialização das perdas dos barões do café", category: "elite" },
      { description: "Aumento da dívida pública para sustentar oligarquias", category: "retrograde" }
    ],
    globalContext: "Paz armada na Europa; Ascensão da Alemanha.",
    economicLegacy: "Estabilidade cambial artificial mantida pelo Estado para beneficiar o café."
  },
  {
    name: "Nilo Peçanha",
    period: "1909-1910",
    party: "PRF",
    spectrum: "centro-direita",
    popularity: 55,
    inflationStats: "Estável",
    economicLegacyType: "neutral",
    wealthStats: {
      millionaireCount: "Estável",
      stance: "neutral",
      analysis: "Focou em ensino técnico para pobres, uma medida de longo prazo para mobilidade, mas manteve a estrutura oligárquica."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Escolas de Aprendizes Artífices (Atual Rede Federal)"],
      description: "Criou a base do ensino técnico federal, essencial para a futura industrialização."
    },
    governmentGoals: [
      { title: "Pacificar Política", status: "partial", description: "Tensões com SP aumentaram." },
      { title: "Educação Técnica", status: "success", description: "Criou escolas de aprendizes artífices." }
    ],
    partyInfo: "Partido Republicano Fluminense (RJ). Tentou quebrar a hegemonia Café com Leite com a 'Política das Salvações'.",
    ascension: "Sucessão (Vice-Presidente)",
    vicePresident: "Cargo Vago",
    originState: "RJ",
    electionData: {
      round: "Sucessão",
      details: "Assumiu após a morte de Afonso Pena."
    },
    positiveFeats: [
      { description: "Criação do Serviço de Proteção aos Índios (SPI)", category: "progress" },
      { description: "Criação das Escolas de Aprendizes Artífices (Ensino Técnico)", category: "population" },
      { description: "Primeiro presidente afrodescendente (Símbolo)", category: "population" }
    ],
    negativeFeats: [
      { description: "Intensa disputa entre Civilistas e Militaristas", category: "retrograde" },
      { description: "Intervenções federais nos estados", category: "retrograde" },
      { description: "Continuidade da política de favores às oligarquias", category: "elite" }
    ],
    globalContext: "Revolução Mexicana; Crescimento do socialismo na Europa.",
    economicLegacy: "Continuidade da política de valorização do café."
  },
  {
    name: "Hermes da Fonseca",
    period: "1910-1914",
    party: "PRC",
    spectrum: "direita",
    popularity: 25,
    inflationStats: "Crescente",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Elite Regional (Disputa)",
      stance: "concentrating",
      analysis: "A 'Política das Salvações' redistribuiu poder entre oligarquias regionais, mas ignorou a população, culminando na Revolta da Chibata."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Foco no fortalecimento da estrutura militar do Estado, sem desenvolvimento industrial produtivo significativo."
    },
    governmentGoals: [
      { title: "Política das Salvações", status: "failure", description: "Gerou caos e revoltas estaduais." },
      { title: "Modernizar Exército", status: "success", description: "Reformas enviadas à Alemanha." }
    ],
    partyInfo: "Partido Republicano Conservador. Base de apoio militar e gaúcha, rompendo temporariamente com SP.",
    ascension: "Eleição Direta",
    vicePresident: "Venceslau Brás",
    originState: "RS",
    electionData: {
      round: "Turno Único",
      winnerPercent: 57.1,
      runnerUpPercent: 42.9,
      runnerUpName: "Ruy Barbosa (Campanha Civilista)"
    },
    positiveFeats: [
      { description: "Reforma e modernização do Exército", category: "progress" },
      { description: "Mapeamento detalhado do território nacional", category: "progress" },
      { description: "Início tímido de apoio à indústria nacional", category: "elite" }
    ],
    negativeFeats: [
      { description: "Política das Salvações (Intervenções militares estaduais)", category: "retrograde" },
      { description: "Bombardeio do Rio de Janeiro (Revolta da Chibata)", category: "retrograde" },
      { description: "Estado de Sítio constante durante o mandato", category: "retrograde" }
    ],
    globalContext: "Início da Primeira Guerra Mundial (1914); Queda da Dinastia Qing.",
    economicLegacy: "Crise econômica grave e novo Funding Loan (Endividamento)."
  },
  {
    name: "Venceslau Brás",
    period: "1914-1918",
    party: "PRM",
    spectrum: "direita",
    popularity: 50,
    inflationStats: "Alta (1ª Guerra)",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Surgimento da Elite Industrial",
      stance: "concentrating",
      analysis: "A Guerra enriqueceu a nascente burguesia industrial (substituição de importações) enquanto a inflação de alimentos penalizou os trabalhadores."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Industrialização ocorreu por necessidade de mercado (substituição de importações) e não por planejamento estatal direto."
    },
    governmentGoals: [
      { title: "Governar na Guerra", status: "success", description: "Impulso à substituição de importações." },
      { title: "Código Civil", status: "success", description: "Sancionado após anos de tramitação." }
    ],
    partyInfo: "Retorno da política Café com Leite (PRM no poder).",
    ascension: "Eleição Direta",
    vicePresident: "Urbano Santos",
    originState: "MG",
    electionData: {
      round: "Turno Único",
      winnerPercent: 91.6,
      runnerUpPercent: 8.4,
      runnerUpName: "Ruy Barbosa (Simbólico)"
    },
    positiveFeats: [
      { description: "Promulgação do primeiro Código Civil Brasileiro", category: "progress" },
      { description: "Surto industrial (Substituição de importações)", category: "progress" },
      { description: "Combate à epidemia de Gripe Espanhola", category: "population" }
    ],
    negativeFeats: [
      { description: "Guerra do Contestado (Massacre de camponeses)", category: "retrograde" },
      { description: "Repressão violenta à Greve Geral de 1917", category: "retrograde" },
      { description: "Ausência total de leis trabalhistas", category: "retrograde" }
    ],
    globalContext: "Primeira Guerra Mundial; Revolução Russa (1917).",
    economicLegacy: "Crescimento industrial forçado pela guerra, inflação de alimentos."
  },
  {
    name: "Epitácio Pessoa",
    period: "1919-1922",
    party: "PRP",
    spectrum: "direita",
    popularity: 40,
    inflationStats: "Alta",
    economicLegacyType: "neutral",
    wealthStats: {
      millionaireCount: "Elite Empreiteira (Início)",
      stance: "concentrating",
      analysis: "Favoreceu empreiteiras com obras contra a seca sem licitação, iniciando um modelo de transferência de riqueza via obras públicas."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Obras Contra as Secas (IFOCS)"],
      description: "Uso do Estado para obras públicas de grande porte no Nordeste, fomentando empreiteiras privadas."
    },
    governmentGoals: [
      { title: "Obras no Nordeste", status: "success", description: "Construção de açudes e ferrovias." },
      { title: "Controle Militar", status: "failure", description: "Início do movimento Tenentista contra ele." }
    ],
    partyInfo: "PRP, mas com forte base nordestina, algo raro na República Velha.",
    ascension: "Eleição Direta",
    vicePresident: "Delfim Moreira / Bueno de Paiva",
    originState: "PB",
    electionData: {
      round: "Turno Único",
      winnerPercent: 71.0,
      runnerUpPercent: 29.0,
      runnerUpName: "Ruy Barbosa"
    },
    positiveFeats: [
      { description: "Obras contra a seca no Nordeste (Açudes)", category: "population" },
      { description: "Investimento em ferrovias no Nordeste", category: "progress" },
      { description: "Revogação do banimento da Família Imperial", category: "progress" }
    ],
    negativeFeats: [
      { description: "Repressão ao movimento tenentista (Revolta dos 18 do Forte)", category: "retrograde" },
      { description: "Escândalo das Cartas Falsas", category: "retrograde" },
      { description: "Gastos excessivos com obras sem licitação", category: "elite" }
    ],
    globalContext: "Tratado de Versalhes; Criação da Liga das Nações.",
    economicLegacy: "Aumento da inflação e gastos públicos elevados."
  },
  {
    name: "Artur Bernardes",
    period: "1922-1926",
    party: "PRM",
    spectrum: "direita",
    popularity: 10,
    inflationStats: "Controlada (Deflação)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Elite Bancária",
      stance: "concentrating",
      analysis: "Políticas de austeridade e juros altos para defender a moeda beneficiaram o setor financeiro e prejudicaram a classe média emergente."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Estado repressor focado em segurança interna, sem expansão industrial."
    },
    governmentGoals: [
      { title: "Manter a Ordem", status: "success", description: "Governou sob Estado de Sítio." },
      { title: "Esmagar Tenentismo", status: "partial", description: "Coluna Prestes continuou marchando." }
    ],
    partyInfo: "PRM. Governo marcado pela defesa intransigente da ordem oligárquica contra os tenentes.",
    ascension: "Eleição Direta",
    vicePresident: "Estácio Coimbra",
    originState: "MG",
    electionData: {
      round: "Turno Único",
      winnerPercent: 56.0,
      runnerUpPercent: 44.0,
      runnerUpName: "Nilo Peçanha (Reação Republicana)"
    },
    positiveFeats: [
      { description: "Reforma Constitucional de 1926", category: "progress" },
      { description: "Defesa da autoridade civil contra militares", category: "progress" },
      { description: "Estímulo à siderurgia nacional", category: "elite" }
    ],
    negativeFeats: [
      { description: "Governou sob Estado de Sítio (Autoritarismo)", category: "retrograde" },
      { description: "Bombardeio de São Paulo (Revolução de 1924)", category: "retrograde" },
      { description: "Censura severa à imprensa", category: "retrograde" }
    ],
    globalContext: "Ascensão do Fascismo na Itália (Mussolini); Estabilização pós-guerra.",
    economicLegacy: "Política deflacionária impopular e retirada de apoio artificial ao café."
  },
  {
    name: "Washington Luís",
    period: "1926-1930",
    party: "PRP",
    spectrum: "direita",
    popularity: 5,
    inflationStats: "Baixa",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Quebra da Elite Cafeeira",
      stance: "neutral",
      analysis: "A recusa em desvalorizar a moeda após 1929 quebrou grande parte da elite cafeeira, mas sem benefício para a população (desemprego)."
    },
    stateIndustryStats: {
      type: "statist",
      description: "'Governar é abrir estradas'. Estado como construtor de infraestrutura rodoviária.",
      created: ["Polícia Rodoviária Federal (embrião)"]
    },
    governmentGoals: [
      { title: "Rodovias", status: "success", description: "Rio-Petrópolis e Rio-SP inauguradas." },
      { title: "Reforma Monetária", status: "success", description: "Estabilização do câmbio (até 1929)." },
      { title: "Sucessão Paulista", status: "failure", description: "Indicou Júlio Prestes, gerando a Revolução de 30." }
    ],
    partyInfo: "Último presidente da República Velha. O rompimento do acordo com Minas (PRM) causou a Revolução de 30.",
    ascension: "Eleição Direta",
    vicePresident: "Melo Viana",
    originState: "SP",
    electionData: {
      round: "Turno Único",
      winnerPercent: 98.0,
      runnerUpPercent: 2.0,
      runnerUpName: "Joaquim Duarte Murtinho"
    },
    positiveFeats: [
      { description: "Construção de Rodovias (Rio-Petrópolis/Rio-SP)", category: "progress" },
      { description: "Lema 'Governar é abrir estradas'", category: "progress" },
      { description: "Reforma monetária e fim dos déficits", category: "elite" }
    ],
    negativeFeats: [
      { description: "Lei Celerada (Repressão ao comunismo e oposição)", category: "retrograde" },
      { description: "Tratamento da questão social como 'caso de polícia'", category: "retrograde" },
      { description: "Negação da crise do café pós-1929", category: "elite" }
    ],
    globalContext: "Quebra da Bolsa de Nova York (1929); Início da Grande Depressão.",
    economicLegacy: "Crise do café devastadora e colapso da economia exportadora."
  },
  {
    name: "Getúlio Vargas (Era Vargas)",
    period: "1930-1945",
    party: "Aliança Liberal / Sem Partido",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 85,
    inflationStats: "~10-15% a.a.",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "Nova Elite Industrial",
      stance: "distributing",
      analysis: "Embora tenha criado uma nova elite industrial protegida, a CLT e o Salário Mínimo distribuíram renda aos trabalhadores urbanos pela primeira vez."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["CSN (Siderurgia)", "Vale do Rio Doce", "Fábrica Nacional de Motores", "Hidrelétrica de Paulo Afonso"],
      description: "O maior construtor do Estado Brasileiro. Criou a base industrial nacional estatal (Aço, Minério e Energia) para garantir soberania."
    },
    governmentGoals: [
      { title: "Industrialização", status: "success", description: "CSN e Vale do Rio Doce criadas." },
      { title: "Leis Trabalhistas", status: "success", description: "CLT implementada." },
      { title: "Centralização", status: "success", description: "Fim da autonomia estadual no Estado Novo." }
    ],
    partyInfo: "Aliança Liberal (1930) reuniu oligarquias dissidentes. No Estado Novo (1937), os partidos foram extintos.",
    ascension: "Revolução de 30 / Golpe (Estado Novo)",
    vicePresident: "Cargo Vago (Ditadura)",
    originState: "RS",
    electionData: {
      round: "Golpe",
      details: "Revolução de 1930 impediu posse de Júlio Prestes. Em 1934 eleito indiretamente. Em 1937, autogolpe."
    },
    positiveFeats: [
      { description: "Consolidação das Leis do Trabalho (CLT)", category: "population" },
      { description: "Voto Feminino e Justiça Eleitoral", category: "progress" },
      { description: "Industrialização de Base (CSN, Vale)", category: "progress" },
      { description: "Criação do Ministério da Educação e Saúde", category: "population" }
    ],
    negativeFeats: [
      { description: "Ditadura do Estado Novo (Tortura e Censura/DIP)", category: "retrograde" },
      { description: "Perseguição política (Deportação de Olga Benário)", category: "retrograde" },
      { description: "Centralização excessiva e fim da autonomia estadual", category: "retrograde" },
      { description: "Simpatia inicial com regimes fascistas", category: "retrograde" }
    ],
    globalContext: "Ascensão do Nazismo; Segunda Guerra Mundial.",
    economicLegacy: "Transformação do Brasil em nação industrial e urbana (Nacionalismo)."
  },
  {
    name: "Eurico Gaspar Dutra",
    period: "1946-1951",
    party: "PSD",
    spectrum: "centro-direita",
    popularity: 55,
    inflationStats: "~15% a.a.",
    economicLegacyType: "neutral",
    wealthStats: {
      millionaireCount: "Elite Importadora",
      stance: "concentrating",
      analysis: "A abertura às importações queimou reservas e favoreceu comerciantes, enquanto o congelamento do salário mínimo corroeu a renda do trabalhador."
    },
    stateIndustryStats: {
      type: "neutral",
      created: ["CHESF (Hidrelétrica)"],
      description: "Iniciou plano liberal de importações, mas manteve a estrutura industrial varguista. Criou a CHESF para energia no Nordeste."
    },
    governmentGoals: [
      { title: "Plano SALTE", status: "partial", description: "Avanços pontuais em rodovias e saúde, falhas no financiamento." },
      { title: "Combate ao Comunismo", status: "success", description: "PCB colocado na ilegalidade." }
    ],
    partyInfo: "PSD (Partido Social Democrático): Fundado por Vargas, era o partido das elites burocráticas e rurais (Centrão da época). Extinto em 65, renasceu em 2011 (Kassab).",
    ascension: "Eleição Direta",
    vicePresident: "Nereu Ramos",
    originState: "MT",
    electionData: {
      round: "Turno Único",
      winnerPercent: 55.4,
      runnerUpPercent: 35.1,
      runnerUpName: "Eduardo Gomes (UDN)"
    },
    positiveFeats: [
      { description: "Constituição de 1946 (Retorno da democracia)", category: "progress" },
      { description: "Plano SALTE (Saúde, Alimento, Transporte, Energia)", category: "progress" },
      { description: "Pavimentação da Rodovia Presidente Dutra", category: "progress" },
      { description: "Campanha de erradicação da malária", category: "population" }
    ],
    negativeFeats: [
      { description: "Fechamento do PCB e cassação de mandatos", category: "retrograde" },
      { description: "Alinhamento automático aos EUA (Guerra Fria)", category: "elite" },
      { description: "Proibição dos jogos de azar (Desemprego no setor)", category: "retrograde" },
      { description: "Queima de reservas cambiais com importações supérfluas", category: "elite" }
    ],
    globalContext: "Início da Guerra Fria; Plano Marshall.",
    economicLegacy: "Esgotamento das divisas acumuladas na guerra."
  },
  {
    name: "Getúlio Vargas (Eleito)",
    period: "1951-1954",
    party: "PTB",
    spectrum: "centro-esquerda",
    popularity: 65,
    inflationStats: "~18% a.a.",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "Revolta da Elite",
      stance: "distributing",
      analysis: "O aumento de 100% no salário mínimo foi a maior medida distributiva direta, gerando a ira da elite empresarial (Manifesto dos Coronéis)."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Petrobras", "BNDES"],
      description: "Aprofundamento do nacionalismo econômico. Criação da Petrobras (O petróleo é nosso) e do BNDES para financiar a indústria nacional."
    },
    governmentGoals: [
      { title: "Petrobras", status: "success", description: "Monopólio estatal do petróleo estabelecido." },
      { title: "Eletrobras", status: "partial", description: "Projeto enviado, mas aprovado anos depois." }
    ],
    partyInfo: "PTB (Partido Trabalhista Brasileiro): Partido de massas urbanas e sindicatos, criado por Vargas. Historicamente Trabalhista/Esquerda. O atual PTB mudou radicalmente para a direita.",
    ascension: "Eleição Direta",
    vicePresident: "Café Filho",
    originState: "RS",
    electionData: {
      round: "Turno Único",
      winnerPercent: 48.7,
      runnerUpPercent: 29.7,
      runnerUpName: "Eduardo Gomes (UDN)"
    },
    positiveFeats: [
      { description: "Criação da Petrobras (Monopólio estatal)", category: "progress" },
      { description: "Criação do BNDE (Fomento à indústria)", category: "elite" },
      { description: "Projeto da Eletrobras (Soberania energética)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Aumento de 100% do salário mínimo (Revolta patronal)", category: "population" },
      { description: "Crise política e instabilidade institucional", category: "retrograde" },
      { description: "Atentado da Rua Tonelero (Violência política)", category: "retrograde" }
    ],
    globalContext: "Guerra da Coreia; Morte de Stalin.",
    economicLegacy: "Nacionalismo econômico, pressão inflacionária e oposição empresarial."
  },
  {
    name: "Juscelino Kubitschek",
    period: "1956-1961",
    party: "PSD",
    spectrum: "centro",
    popularity: 80,
    inflationStats: "~25% a.a.",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Crescimento de Empreiteiras",
      stance: "concentrating",
      analysis: "O desenvolvimentismo criou fortunas na construção civil e indústria automobilística, mas a inflação penalizou os salários."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Furnas", "RFFSA (Ferrovias)", "Novacap"],
      description: "Estado indutor. Atraiu multinacionais (automóveis) mas criou estatais de infraestrutura (energia e ferrovias) para dar suporte ao capital privado."
    },
    governmentGoals: [
      { title: "50 Anos em 5", status: "success", description: "Crescimento industrial acelerado." },
      { title: "Construir Brasília", status: "success", description: "Capital inaugurada em 1960." },
      { title: "Indústria Automobilística", status: "success", description: "Instalação de montadoras no ABC." }
    ],
    partyInfo: "PSD em aliança com PTB. O PSD era o 'partido do governo', conciliador e desenvolvimentista.",
    ascension: "Eleição Direta",
    vicePresident: "João Goulart",
    originState: "DF",
    electionData: {
      round: "Turno Único",
      winnerPercent: 36.3,
      runnerUpPercent: 30.2,
      runnerUpName: "Juarez Távora (UDN)"
    },
    positiveFeats: [
      { description: "Construção de Brasília (Interiorização)", category: "progress" },
      { description: "Plano de Metas ('50 anos em 5')", category: "progress" },
      { description: "Implantação da Indústria Automobilística", category: "elite" },
      { description: "Criação da SUDENE (Desenvolvimento do NE)", category: "population" }
    ],
    negativeFeats: [
      { description: "Aumento explosivo da Dívida Externa", category: "retrograde" },
      { description: "Abandono das ferrovias em favor das rodovias", category: "retrograde" },
      { description: "Aceleração da inflação (Custo de vida)", category: "population" }
    ],
    globalContext: "Revolução Cubana; Corrida Espacial.",
    economicLegacy: "Crescimento acelerado com inflação alta e endividamento (Herança difícil)."
  },
  {
    name: "Jânio Quadros",
    period: "1961-1961",
    party: "PTN",
    spectrum: "direita",
    popularity: 35,
    inflationStats: "Alta (~30%)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Estável (Curto Período)",
      stance: "neutral",
      analysis: "Mandato curto demais para alterar estrutura, mas tentou medidas de austeridade que desagradaram a elite sem beneficiar o povo."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Governo errático e curto. Não criou nem privatizou grandes empresas, focado em moralismo e desvalorização cambial."
    },
    governmentGoals: [
      { title: "Combate à Corrupção", status: "failure", description: "Símbolo da vassoura, sem medidas estruturais." },
      { title: "Política Externa Independente", status: "success", description: "Reatou com URSS, condecorou Che Guevara." }
    ],
    partyInfo: "PTN (Partido Trabalhista Nacional): Pequeno partido usado como legenda. Jânio era um populista de direita/conservador moralista, apoiado pela UDN.",
    ascension: "Eleição Direta",
    vicePresident: "João Goulart",
    originState: "SP",
    electionData: {
      round: "Turno Único",
      winnerPercent: 48.3,
      runnerUpPercent: 32.9,
      runnerUpName: "Henrique Lott (PSD/PTB)"
    },
    positiveFeats: [
      { description: "Política externa independente (Aproximação global)", category: "progress" },
      { description: "Criação do Parque Nacional do Xingu", category: "progress" },
      { description: "Combate simbólico à corrupção administrativa", category: "progress" }
    ],
    negativeFeats: [
      { description: "Renúncia em 7 meses (Crise institucional)", category: "retrograde" },
      { description: "Moralismo conservador (Proibição de biquínis)", category: "retrograde" },
      { description: "Tentativa frustrada de autogolpe", category: "retrograde" }
    ],
    globalContext: "Construção do Muro de Berlim; Yuri Gagarin no espaço.",
    economicLegacy: "Tentativa ortodoxa de controle da inflação sem sucesso."
  },
  {
    name: "João Goulart (Jango)",
    period: "1961-1964",
    party: "PTB",
    spectrum: "esquerda",
    popularity: 50,
    inflationStats: "~70% a.a. (Crescente)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Fuga de Capitais",
      stance: "distributing",
      analysis: "Tentativa radical de redistribuição (Reforma Agrária na lei ou na marra), bloqueada pelo Congresso e elite, gerando fuga de capitais."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Eletrobras"],
      description: "Concretizou a criação da Eletrobras (planejada por Vargas). Nacionalizou refinarias de petróleo privadas, acirrando ânimos para o golpe."
    },
    governmentGoals: [
      { title: "Reformas de Base", status: "failure", description: "Agrária, Urbana, Fiscal. Barradas pelo Congresso." },
      { title: "Plano Trienal", status: "failure", description: "Tentativa de estabilização abandonada." }
    ],
    partyInfo: "PTB histórico. Defendia as Reformas de Base (agrária, urbana, fiscal). O partido foi extinto em 64 e refundado nos anos 80, mas perdeu a sigla para Ivete Vargas.",
    ascension: "Sucessão (Vice-Presidente)",
    vicePresident: "Cargo Vago",
    originState: "RS",
    electionData: {
      round: "Sucessão",
      details: "Vice de Jânio (eleito separadamente com 36% dos votos contra 34% de Milton Campos)."
    },
    positiveFeats: [
      { description: "Proposta das Reformas de Base (Agrária, Fiscal)", category: "population" },
      { description: "Estatuto do Trabalhador Rural (Direitos no campo)", category: "population" },
      { description: "Plano Trienal (Tentativa de planejamento)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Polarização política extrema e paralisia", category: "retrograde" },
      { description: "Hiperinflação e baixo crescimento", category: "retrograde" },
      { description: "Deposto pelo Golpe Militar (Fim da democracia)", category: "retrograde" }
    ],
    globalContext: "Crise dos Mísseis em Cuba; Assassinato de JFK.",
    economicLegacy: "Instabilidade econômica, fuga de capitais e boicote internacional."
  },
  {
    name: "Humberto Castelo Branco",
    period: "1964-1967",
    party: "ARENA",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 30,
    inflationStats: "~35% a.a. (Queda)",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Recuperação da Elite",
      stance: "concentrating",
      analysis: "O PAEG controlou a inflação através do arrocho salarial severo, transferindo renda do trabalho para o capital para incentivar investimentos."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Banco Central", "Embratel", "SERPRO"],
      description: "Paradoxal: discurso liberal, mas criou a estrutura burocrática estatal pesada (BC, SFH, SNI) e estatais de telecomunicações."
    },
    governmentGoals: [
      { title: "Reformas Institucionais", status: "success", description: "Banco Central, FGTS, Código Tributário." },
      { title: "Combate à Inflação (PAEG)", status: "success", description: "Redução da inflação via arrocho salarial." }
    ],
    partyInfo: "ARENA (Aliança Renovadora Nacional): Partido de sustentação da ditadura. Extinto em 79, virou PDS, depois PFL, DEM e hoje é parte do União Brasil e PP.",
    ascension: "Golpe Militar / Eleição Indireta",
    vicePresident: "José Maria Alkmin",
    originState: "CE",
    electionData: {
      round: "Indireta",
      details: "Eleito pelo Congresso Nacional após o Golpe de 1964."
    },
    positiveFeats: [
      { description: "Criação do Banco Central e do CMN (Institucional)", category: "progress" },
      { description: "Criação do FGTS (Fim da estabilidade decenal)", category: "elite" },
      { description: "Reforma Tributária e Administrativa", category: "progress" }
    ],
    negativeFeats: [
      { description: "Instalação da Ditadura Militar", category: "retrograde" },
      { description: "Ato Institucional nº 2 (Fim do pluripartidarismo)", category: "retrograde" },
      { description: "Cassação de direitos políticos e sindicatos", category: "retrograde" },
      { description: "Arrocho salarial para combater inflação", category: "elite" }
    ],
    globalContext: "Guerra do Vietnã; Revolução Cultural na China.",
    economicLegacy: "PAEG: Ajuste fiscal duro que preparou o terreno para o 'Milagre', às custas dos salários."
  },
  {
    name: "Artur da Costa e Silva",
    period: "1967-1969",
    party: "ARENA",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 20,
    inflationStats: "~25% a.a.",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Início do Boom",
      stance: "concentrating",
      analysis: "Início do 'Milagre Econômico' com forte concentração de renda e supressão de sindicatos (AI-5)."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Embraer"],
      description: "Forte investimento estatal em tecnologia e defesa. Criação da Embraer, marco da indústria aeronáutica estatal."
    },
    governmentGoals: [
      { title: "Institucionalizar o Regime", status: "success", description: "Constituição de 1967 e AI-5." },
      { title: "Retomada do Crescimento", status: "success", description: "Início do ciclo de expansão." }
    ],
    partyInfo: "ARENA. Representava a 'Linha Dura' do exército dentro do partido governista.",
    ascension: "Eleição Indireta",
    vicePresident: "Pedro Aleixo",
    originState: "RS",
    electionData: {
      round: "Indireta",
      details: "Eleito pelo Congresso Nacional (Candidato único da ARENA)."
    },
    positiveFeats: [
      { description: "Criação da FUNAI", category: "progress" },
      { description: "Início do 'Milagre Econômico'", category: "elite" },
      { description: "MOBRAL (Alfabetização de adultos)", category: "population" }
    ],
    negativeFeats: [
      { description: "Promulgação do AI-5 (Fim das liberdades civis)", category: "retrograde" },
      { description: "Fechamento do Congresso Nacional", category: "retrograde" },
      { description: "Institucionalização da tortura e repressão", category: "retrograde" }
    ],
    globalContext: "Maio de 68 na França; Primavera de Praga.",
    economicLegacy: "Crescimento acelerado com concentração de renda."
  },
  {
    name: "Emílio Garrastazu Médici",
    period: "1969-1974",
    party: "ARENA",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 60,
    inflationStats: "~20% a.a.",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Explosão de Riqueza (Topo)",
      giniIndex: 0.62,
      stance: "concentrating",
      analysis: "Teoria do 'Crescer o bolo para depois dividir'. Gini atingiu pico histórico. Classe média consumista expandiu, mas pobres ficaram para trás."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Telebras", "Infraero", "Embrapa"],
      description: "Auge do Capitalismo de Estado. Criação de gigantes estatais em telecomunicações (Telebras) e pesquisa (Embrapa) para sustentar o Milagre."
    },
    governmentGoals: [
      { title: "Brasil Potência", status: "success", description: "PIB cresceu 10% ao ano (Milagre)." },
      { title: "Segurança Nacional", status: "success", description: "Eliminação da guerrilha (repressão brutal)." }
    ],
    partyInfo: "ARENA. Auge do poder do partido militar e do autoritarismo.",
    ascension: "Eleição Indireta",
    vicePresident: "Augusto Rademaker",
    originState: "RS",
    electionData: {
      round: "Indireta",
      details: "Eleito pelo Congresso Nacional (Reaberto para legitimar a escolha da Junta)."
    },
    positiveFeats: [
      { description: "Auge do Milagre Econômico (PIB +10% a.a.)", category: "elite" },
      { description: "Grandes obras (Ponte Rio-Niterói, Itaipu)", category: "progress" },
      { description: "Integração nacional (Rodovia Transamazônica)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Anos de Chumbo (Auge da tortura e desaparecimentos)", category: "retrograde" },
      { description: "Censura total à imprensa e artes", category: "retrograde" },
      { description: "Aumento drástico da desigualdade social", category: "elite" },
      { description: "Dívida externa galopante", category: "retrograde" }
    ],
    globalContext: "Crise do Petróleo de 1973; Fim de Bretton Woods.",
    economicLegacy: "'O bolo cresceu', mas não foi dividido. Endividamento externo massivo."
  },
  {
    name: "Ernesto Geisel",
    period: "1974-1979",
    party: "ARENA",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 40,
    inflationStats: "~40% a.a.",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Elite Empreiteira Consolidada",
      giniIndex: 0.60,
      stance: "concentrating",
      analysis: "Grandes obras do II PND beneficiaram imensamente as grandes empreiteiras nacionais, mantendo a concentração de renda alta."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Nuclebras", "Cobra (Computadores)"],
      description: "Estatismo Geopolítico. II PND buscou autossuficiência total, criando estatais nucleares e reserva de mercado para computadores."
    },
    governmentGoals: [
      { title: "II PND", status: "success", description: "Investimento maciço em indústria de base e energia." },
      { title: "Abertura Política", status: "success", description: "Lenta, gradual e segura. Fim do AI-5." }
    ],
    partyInfo: "ARENA. Começou a sofrer derrotas eleitorais para o MDB, levando a manobras como o 'Pacote de Abril'.",
    ascension: "Eleição Indireta",
    vicePresident: "Adalberto Pereira dos Santos",
    originState: "RS",
    electionData: {
      round: "Indireta",
      details: "Eleito pelo Colégio Eleitoral (400 votos contra 76 de Ulysses Guimarães)."
    },
    positiveFeats: [
      { description: "Início da Abertura Política (Fim do AI-5)", category: "progress" },
      { description: "Programa Nuclear e Proálcool", category: "progress" },
      { description: "Reconhecimento da independência de Angola (Pragmatismo)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Assassinato de Vladimir Herzog (Repressão)", category: "retrograde" },
      { description: "Pacote de Abril (Senadores Biônicos/Manipulação)", category: "retrograde" },
      { description: "Lei Falcão (Restrição de propaganda eleitoral)", category: "retrograde" },
      { description: "Crise econômica e fim do Milagre", category: "retrograde" }
    ],
    globalContext: "Revolução dos Cravos; Fim da Guerra do Vietnã.",
    economicLegacy: "Tentativa de manter crescimento com dívida (II PND) gerou inflação futura."
  },
  {
    name: "João Figueiredo",
    period: "1979-1985",
    party: "PDS",
    spectrum: "direita",
    isDictatorship: true,
    popularity: 20,
    inflationStats: "~150% a.a.",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Estagnação",
      giniIndex: 0.58,
      stance: "neutral",
      analysis: "A crise econômica generalizada atingiu a todos, mas os mais ricos conseguiram proteger capital com indexação, enquanto pobres sofreram."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Estado falido. O modelo estatista militar colapsou sob dívidas, sem capacidade de criar novas empresas e sem força para privatizar."
    },
    governmentGoals: [
      { title: "Redemocratização", status: "success", description: "Anistia e entrega do poder a civis." },
      { title: "Controle da Inflação", status: "failure", description: "Inflação explodiu para 200%." }
    ],
    partyInfo: "PDS (Partido Democrático Social): Sucessor direto da ARENA após a reforma partidária de 79. Seus dissidentes formaram o PFL (hoje União Brasil).",
    ascension: "Eleição Indireta",
    vicePresident: "Aureliano Chaves",
    originState: "RJ",
    electionData: {
      round: "Indireta",
      details: "Eleito pelo Colégio Eleitoral (355 votos contra 226 de Monteiro da Silva)."
    },
    positiveFeats: [
      { description: "Lei da Anistia (Retorno de exilados)", category: "progress" },
      { description: "Reforma Partidária (Fim do bipartidarismo)", category: "progress" },
      { description: "Transição para governo civil", category: "progress" }
    ],
    negativeFeats: [
      { description: "Atentado do Riocentro (Terrorismo de Estado)", category: "retrograde" },
      { description: "Derrota da Emenda Dante de Oliveira (Diretas Já)", category: "retrograde" },
      { description: "Hiperinflação e recessão profunda", category: "population" },
      { description: "Desastre administrativo e falta de liderança", category: "retrograde" }
    ],
    globalContext: "Invasão soviética no Afeganistão; Crise da dívida latina.",
    economicLegacy: "Década perdida: estagnação, dívida impagável e inflação descontrolada."
  },
  {
    name: "José Sarney",
    period: "1985-1990",
    party: "PMDB",
    spectrum: "centro",
    popularity: 15,
    inflationStats: "Hiperinflação (~900% méd)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Ganhadores da Inflação",
      giniIndex: 0.60,
      stance: "neutral",
      analysis: "A hiperinflação funcionou como máquina de transferência de renda: quem tinha acesso ao 'overnight' (ricos) lucrava, quem vivia de salário perdia."
    },
    stateIndustryStats: {
      type: "neutral",
      description: "Estagnação. O Estado continuou inchado mas ineficiente. A Constituição de 88 garantiu monopólios (Petróleo/Telecom) dificultando privatizações imediatas."
    },
    governmentGoals: [
      { title: "Constituinte", status: "success", description: "Constituição de 1988 aprovada." },
      { title: "Acabar com Inflação", status: "failure", description: "Planos Cruzado, Bresser e Verão falharam." }
    ],
    partyInfo: "PMDB: Originário do MDB (oposição consentida à ditadura). Tornou-se o 'partido guarda-chuva' do centro político (Centrão). Hoje MDB.",
    ascension: "Sucessão (Vice de Tancredo Neves)",
    vicePresident: "Cargo Vago",
    originState: "MA",
    electionData: {
      round: "Indireta (Sucessão)",
      details: "Vice de Tancredo Neves (Eleito no Colégio Eleitoral com 480 votos contra 180 de Maluf)."
    },
    positiveFeats: [
      { description: "Consolidação da Democracia Civil", category: "progress" },
      { description: "Promulgação da Constituição Cidadã de 1988", category: "population" },
      { description: "Criação do SUS (Sistema Único de Saúde)", category: "population" },
      { description: "Criação do Mercosul", category: "progress" }
    ],
    negativeFeats: [
      { description: "Hiperinflação (1700% a.a.)", category: "retrograde" },
      { description: "Fracasso dos Planos Cruzado, Bresser e Verão", category: "retrograde" },
      { description: "Moratória da dívida externa (Calote)", category: "retrograde" },
      { description: "Corrupção endêmica (Anões do Orçamento)", category: "elite" }
    ],
    globalContext: "Queda do Muro de Berlim; Perestroika e Glasnost.",
    economicLegacy: "Caos monetário absoluto e desorganização da economia."
  },
  {
    name: "Fernando Collor",
    period: "1990-1992",
    party: "PRN",
    spectrum: "direita",
    popularity: 9,
    inflationStats: "Hiperinflação (~1000%)",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Queda Temporária (Confisco)",
      giniIndex: 0.59,
      stance: "neutral",
      analysis: "O confisco atingiu ricos e classe média indiscriminadamente, mas a recessão subsequente prejudicou mais os pobres (desemprego)."
    },
    stateIndustryStats: {
      type: "privatist",
      privatized: ["Usiminas", "Fosfértil"],
      description: "Início do Neoliberalismo. Privatizou a Usiminas (símbolo de Vargas), quebrando o tabu. Entregou estatais ineficientes ao mercado."
    },
    governmentGoals: [
      { title: "Matar a Inflação", status: "failure", description: "Confisco da poupança foi desastroso." },
      { title: "Caçar Marajás", status: "failure", description: "Envolvido em corrupção e impichado." },
      { title: "Modernização", status: "partial", description: "Abertura comercial iniciada." }
    ],
    partyInfo: "PRN (Partido da Reconstrução Nacional): Partido nanico criado apenas para a eleição. Rebatizado de PTC, hoje é o Agir.",
    ascension: "Eleição Direta",
    vicePresident: "Itamar Franco",
    originState: "AL",
    electionData: {
      round: "2º Turno",
      winnerPercent: 53.0,
      runnerUpPercent: 47.0,
      runnerUpName: "Luiz Inácio Lula da Silva",
      biggestDonor: "Bancos e Empreiteiras"
    },
    positiveFeats: [
      { description: "Abertura econômica (Fim da reserva de mercado)", category: "elite" },
      { description: "Código de Defesa do Consumidor", category: "population" },
      { description: "Demarcação da Terra Indígena Yanomami", category: "progress" },
      { description: "ECO-92 (Visibilidade ambiental)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Confisco da Poupança (Trauma nacional)", category: "population" },
      { description: "Impeachment por corrupção (Esquema PC Farias)", category: "retrograde" },
      { description: "Recessão profunda e desemprego", category: "population" },
      { description: "Desmonte desordenado do Estado", category: "retrograde" }
    ],
    globalContext: "Fim da União Soviética; Guerra do Golfo.",
    economicLegacy: "Modernização forçada da indústria às custas de falências e recessão."
  },
  {
    name: "Itamar Franco",
    period: "1992-1994",
    party: "PMDB",
    spectrum: "centro",
    popularity: 75,
    inflationStats: "Queda Brusca (Real)",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "Estabilização",
      giniIndex: 0.58,
      stance: "distributing",
      analysis: "O fim do imposto inflacionário foi a maior medida de distribuição de renda da década, beneficiando diretamente os mais pobres que não tinham conta bancária."
    },
    stateIndustryStats: {
      type: "privatist",
      privatized: ["CSN (Companhia Siderúrgica Nacional)"],
      description: "Privatização pragmática. Vendeu a CSN, ícone da Era Vargas, consolidando o caminho para a saída do Estado da siderurgia."
    },
    governmentGoals: [
      { title: "Estabilização", status: "success", description: "Plano Real derrubou inflação de 2000% para 50%." },
      { title: "Fusca", status: "success", description: "Relançamento simbólico do carro popular." }
    ],
    partyInfo: "Governo de coalizão nacional para estabilizar o país pós-impeachment.",
    ascension: "Sucessão (Vice-Presidente)",
    vicePresident: "Cargo Vago",
    originState: "MG",
    electionData: {
      round: "Sucessão",
      details: "Assumiu após o impeachment de Fernando Collor."
    },
    positiveFeats: [
      { description: "Lançamento e sucesso do Plano Real", category: "population" },
      { description: "Estabilização econômica (Fim da hiperinflação)", category: "progress" },
      { description: "Lei dos Genéricos (Acesso a remédios)", category: "population" },
      { description: "LOAS (Lei Orgânica da Assistência Social)", category: "population" }
    ],
    negativeFeats: [
      { description: "Instabilidade inicial de ministros", category: "retrograde" },
      { description: "Escândalos menores (Carnaval)", category: "retrograde" },
      { description: "Mandato curto (Tampão)", category: "retrograde" }
    ],
    globalContext: "Tratado de Maastricht (União Europeia); NAFTA.",
    economicLegacy: "O maior legado de estabilidade econômica da história recente (Real)."
  },
  {
    name: "Fernando Henrique Cardoso (FHC)",
    period: "1995-1998",
    party: "PSDB",
    spectrum: "centro-direita",
    popularity: 70,
    inflationStats: "~9% a.a.",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "Privatizações criaram novos grupos",
      giniIndex: 0.59,
      stance: "neutral",
      analysis: "Privatizações concentraram capital em grupos específicos, mas estabilidade da moeda reduziu pobreza absoluta. Desigualdade permaneceu alta."
    },
    stateIndustryStats: {
      type: "privatist",
      privatized: ["Vale do Rio Doce", "Sistema Telebras", "Eletropaulo", "Usiminas (Final)"],
      created: ["Agências Reguladoras (ANATEL, ANEEL)"],
      description: "O maior privatizador. Vendeu a Vale e a Telebras. Argumento de modernização e abatimento da dívida. Criticado por entregar 'joias da coroa' a preços questionáveis."
    },
    governmentGoals: [
      { title: "Consolidar o Real", status: "success", description: "Fim definitivo da hiperinflação." },
      { title: "Reformas de Estado", status: "success", description: "Quebra de monopólios e privatizações." }
    ],
    partyInfo: "PSDB (Partido da Social Democracia Brasileira): Nascido de uma dissidência de centro-esquerda do PMDB, moveu-se para o centro-direita ao governar aliado ao PFL (liberais).",
    ascension: "Eleição Direta",
    vicePresident: "Marco Maciel",
    originState: "SP",
    termDescription: "1º Mandato",
    electionData: {
      round: "1º Turno",
      winnerPercent: 54.3,
      runnerUpPercent: 27.0,
      runnerUpName: "Luiz Inácio Lula da Silva",
      biggestDonor: "Bancos (Bamerindus/Bradesco) e Empreiteiras"
    },
    positiveFeats: [
      { description: "Consolidação da estabilidade econômica (Plano Real)", category: "progress" },
      { description: "PROER (Saneamento do sistema bancário)", category: "elite" },
      { description: "Privatização do sistema de telecomunicações", category: "population" },
      { description: "Criação da Comunidade Solidária", category: "population" }
    ],
    negativeFeats: [
      { description: "Emenda da Reeleição (Polêmica da compra de votos)", category: "retrograde" },
      { description: "Desemprego crescente devido ao ajuste", category: "population" },
      { description: "Crise do México e Ásia afetando juros", category: "elite" }
    ],
    globalContext: "Consenso de Washington; Crise Asiática (1997).",
    economicLegacy: "Controle da inflação como prioridade absoluta, juros elevados para atrair capital."
  },
  {
    name: "Fernando Henrique Cardoso (FHC)",
    period: "1999-2002",
    party: "PSDB",
    spectrum: "centro-direita",
    popularity: 26,
    inflationStats: "~8% a.a.",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Estável (Juros Altos)",
      giniIndex: 0.58,
      stance: "neutral",
      analysis: "Juros altos garantiram lucros do setor financeiro. Programas sociais focados (Bolsa Escola) começaram timidamente a atacar a desigualdade na base."
    },
    stateIndustryStats: {
      type: "privatist",
      privatized: ["Banespa", "Participações minoritárias"],
      description: "Continuidade das privatizações (Bancos estaduais como Banespa). Estado focado em regulação e não em produção."
    },
    governmentGoals: [
      { title: "Ajuste Fiscal", status: "success", description: "Lei de Responsabilidade Fiscal aprovada." },
      { title: "Crescimento Sustentado", status: "failure", description: "Baixo crescimento e crise energética (Apagão)." }
    ],
    partyInfo: "PSDB. Consolidação como principal força de oposição ao PT nas décadas seguintes.",
    ascension: "Reeleição",
    vicePresident: "Marco Maciel",
    originState: "SP",
    isReelected: true,
    termDescription: "2º Mandato",
    electionData: {
      round: "1º Turno",
      winnerPercent: 53.1,
      runnerUpPercent: 31.7,
      runnerUpName: "Luiz Inácio Lula da Silva",
      biggestDonor: "Bancos e Setor Financeiro"
    },
    positiveFeats: [
      { description: "Lei de Responsabilidade Fiscal (LRF)", category: "progress" },
      { description: "Criação do Bolsa Escola e Vale Gás", category: "population" },
      { description: "Tripé Macroeconômico (Câmbio flutuante, metas, superávit)", category: "elite" }
    ],
    negativeFeats: [
      { description: "Apagão Elétrico de 2001 (Racionamento)", category: "retrograde" },
      { description: "Desvalorização cambial abrupta (1999)", category: "elite" },
      { description: "Baixo crescimento econômico médio", category: "population" }
    ],
    globalContext: "Estouro da Bolha da Internet; Atentados de 11 de Setembro.",
    economicLegacy: "Legado institucional sólido (LRF), mas com dívida pública alta e economia estagnada."
  },
  {
    name: "Luiz Inácio Lula da Silva",
    period: "2003-2006",
    party: "PT",
    spectrum: "centro-esquerda",
    popularity: 50,
    inflationStats: "~6% a.a.",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "Crescimento (~100 mil novos)",
      giniIndex: 0.56,
      stance: "distributing",
      analysis: "Fenômeno duplo: Elite ganhou muito (bancos/commodities) mas a base ganhou mais rápido (Bolsa Família/Salário Mínimo), reduzindo o Gini."
    },
    stateIndustryStats: {
      type: "statist",
      description: "Interrompeu privatizações federais. Fortaleceu BNDES e fundos de pensão estatais para criar 'Campeões Nacionais' (Odebrecht, JBS) via crédito estatal.",
      created: ["Fortalecimento do BNDES"]
    },
    governmentGoals: [
      { title: "Fome Zero", status: "success", description: "Evoluiu para o bem-sucedido Bolsa Família." },
      { title: "Estabilidade", status: "success", description: "Manteve o tripé macroeconômico." }
    ],
    partyInfo: "PT (Partido dos Trabalhadores): Nascido no sindicalismo do ABC nos anos 80. Principal partido de esquerda da Nova República.",
    ascension: "Eleição Direta",
    vicePresident: "José Alencar",
    originState: "SP",
    termDescription: "1º Mandato",
    electionData: {
      round: "2º Turno",
      winnerPercent: 61.3,
      runnerUpPercent: 38.7,
      runnerUpName: "José Serra",
      biggestDonor: "Empreiteiras e Setor Industrial"
    },
    positiveFeats: [
      { description: "Criação do Bolsa Família (Unificação de programas)", category: "population" },
      { description: "Pagamento antecipado da dívida com o FMI", category: "progress" },
      { description: "Criação do PROUNI (Acesso à universidade)", category: "population" },
      { description: "Valorização real do Salário Mínimo", category: "population" }
    ],
    negativeFeats: [
      { description: "Escândalo do Mensalão (Crise política grave)", category: "retrograde" },
      { description: "Reforma da Previdência (2003) - Crítica de servidores", category: "elite" },
      { description: "Assassinato de Dorothy Stang (Conflitos agrários)", category: "retrograde" }
    ],
    globalContext: "Guerra do Iraque; Início do boom das commodities.",
    economicLegacy: "Ortodoxia econômica inicial (Carta aos Brasileiros) gerando confiança e queda do risco-país."
  },
  {
    name: "Luiz Inácio Lula da Silva",
    period: "2007-2010",
    party: "PT",
    spectrum: "centro-esquerda",
    popularity: 87,
    inflationStats: "~5% a.a.",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "155 mil (Relatório Wealth)",
      giniIndex: 0.53,
      stance: "distributing",
      analysis: "Ascensão da Classe C. Crédito farto aumentou consumo e lucro de bancos. Distribuição de renda via emprego e programas sociais no auge."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["PPSA (Pré-Sal Petróleo)", "EBC (Brasil Comunicação)"],
      description: "Estado indutor forte. Marco do Pré-Sal garantiu controle estatal sobre reservas gigantes de petróleo. BNDES financiou internacionalização de empresas brasileiras."
    },
    governmentGoals: [
      { title: "Acelerar Crescimento", status: "success", description: "PAC e Pré-Sal impulsionaram PIB." },
      { title: "Reduzir Desigualdade", status: "success", description: "Classe C ascendeu com crédito e renda." }
    ],
    partyInfo: "PT. Auge da popularidade e alianças pragmáticas com o PMDB.",
    ascension: "Reeleição",
    vicePresident: "José Alencar",
    originState: "SP",
    isReelected: true,
    termDescription: "2º Mandato",
    electionData: {
      round: "2º Turno",
      winnerPercent: 60.8,
      runnerUpPercent: 39.2,
      runnerUpName: "Geraldo Alckmin",
      biggestDonor: "Empreiteiras (Camargo Corrêa) e Bancos"
    },
    positiveFeats: [
      { description: "Descoberta e regulação do Pré-Sal", category: "progress" },
      { description: "PAC (Programa de Aceleração do Crescimento)", category: "progress" },
      { description: "Brasil atinge o 'Investment Grade' (Grau de Investimento)", category: "elite" },
      { description: "Minha Casa, Minha Vida", category: "population" }
    ],
    negativeFeats: [
      { description: "Impactos da Crise de 2008 (Queda temporária do PIB)", category: "elite" },
      { description: "Escândalos envolvendo a Casa Civil", category: "retrograde" },
      { description: "Politização excessiva de estatais", category: "retrograde" }
    ],
    globalContext: "Crise Financeira Global de 2008 (Subprime).",
    economicLegacy: "Crescimento robusto (7,5% em 2010), expansão do crédito e consumo, mas com aumento de gastos."
  },
  {
    name: "Dilma Rousseff",
    period: "2011-2014",
    party: "PT",
    spectrum: "centro-esquerda",
    popularity: 45,
    inflationStats: "~6% a.a.",
    economicLegacyType: "neutral",
    wealthStats: {
      millionaireCount: "Estagnação",
      giniIndex: 0.52,
      stance: "neutral",
      analysis: "Tentativa de favorecer 'Campeãs Nacionais' (grandes empresas com juros subsidiados) gerou concentração corporativa, mas desonerações falharam em manter crescimento."
    },
    stateIndustryStats: {
      type: "statist",
      description: "Nova Matriz Econômica: intervencionismo estatal direto em setores (Energia/Combustíveis) para controlar preços, prejudicando caixas das estatais."
    },
    governmentGoals: [
      { title: "Erradicar Miséria", status: "partial", description: "Programa Brasil Carinhoso, mas economia freou." },
      { title: "Baixar Juros", status: "failure", description: "Redução forçada da Selic gerou inflação depois." }
    ],
    partyInfo: "PT. Continuidade do projeto lulista, mas com perfil mais tecnocrático.",
    ascension: "Eleição Direta",
    vicePresident: "Michel Temer",
    originState: "RS",
    termDescription: "1º Mandato",
    electionData: {
      round: "2º Turno",
      winnerPercent: 56.1,
      runnerUpPercent: 43.9,
      runnerUpName: "José Serra",
      biggestDonor: "JBS e Empreiteiras"
    },
    positiveFeats: [
      { description: "Comissão Nacional da Verdade", category: "progress" },
      { description: "Menor taxa de desemprego da série histórica", category: "population" },
      { description: "Programa Mais Médicos", category: "population" },
      { description: "Lei de Cotas nas Universidades Federais", category: "population" }
    ],
    negativeFeats: [
      { description: "Jornadas de Junho de 2013 (Protestos massivos)", category: "population" },
      { description: "Início da Operação Lava Jato (2014)", category: "retrograde" },
      { description: "Contabilidade Criativa e intervenção no setor elétrico", category: "elite" }
    ],
    globalContext: "Primavera Árabe; Espionagem da NSA revelada.",
    economicLegacy: "Início da desaceleração econômica (Nova Matriz Econômica) e inflação pressionada."
  },
  {
    name: "Dilma Rousseff",
    period: "2015-2016",
    party: "PT",
    spectrum: "centro-esquerda",
    popularity: 9,
    inflationStats: "~9% a.a.",
    economicLegacyType: "negative",
    wealthStats: {
      millionaireCount: "Queda (172 mil para 160 mil)",
      giniIndex: 0.52,
      stance: "neutral",
      analysis: "A recessão profunda destruiu riqueza de forma generalizada. Aumento do desemprego impactou severamente a base da pirâmide."
    },
    stateIndustryStats: {
      type: "neutral",
      privatized: ["Concessões de Aeroportos (Início)"],
      description: "Tentou concessões de infraestrutura para aliviar o caixa, mas o modelo intervencionista afastou investidores. Paralisia de obras estatais pós-Lava Jato."
    },
    governmentGoals: [
      { title: "Ajuste Fiscal", status: "failure", description: "Impedido pela crise política e Pauta Bomba." },
      { title: "Governar", status: "failure", description: "Paralisia total até o Impeachment." }
    ],
    partyInfo: "PT. O isolamento político e crise econômica levaram ao fim da hegemonia de 13 anos.",
    ascension: "Reeleição",
    vicePresident: "Michel Temer",
    originState: "RS",
    isReelected: true,
    termDescription: "2º Mandato",
    electionData: {
      round: "2º Turno",
      winnerPercent: 51.6,
      runnerUpPercent: 48.4,
      runnerUpName: "Aécio Neves",
      biggestDonor: "JBS (R$ 60 mi), Odebrecht, OAS"
    },
    positiveFeats: [
      { description: "Lei do Feminicídio", category: "progress" },
      { description: "Tentativa de ajuste fiscal (Levy)", category: "elite" },
      { description: "Acordo de Paris sobre o clima (Assinatura)", category: "progress" }
    ],
    negativeFeats: [
      { description: "Processo de Impeachment (Pedaladas Fiscais)", category: "retrograde" },
      { description: "Recessão econômica profunda (-3.8% PIB)", category: "population" },
      { description: "Perda do Grau de Investimento", category: "elite" },
      { description: "Paralisia política total (Pauta Bomba)", category: "retrograde" }
    ],
    globalContext: "Acordo Nuclear com Irã; Crise de refugiados na Europa.",
    economicLegacy: "Colapso do PIB, desemprego em disparada e crise fiscal aguda."
  },
  {
    name: "Michel Temer",
    period: "2016-2018",
    party: "PMDB",
    spectrum: "centro-direita",
    popularity: 5,
    inflationStats: "~3.5% a.a.",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "Recuperação Lenta",
      giniIndex: 0.53,
      stance: "concentrating",
      analysis: "Teto de Gastos e Reforma Trabalhista foram vistos como favoráveis ao mercado e capital, estagnando ganhos sociais e aumento real do salário mínimo."
    },
    stateIndustryStats: {
      type: "privatist",
      privatized: ["Campos do Pré-Sal (Mudança de regime)", "Distribuidoras Eletrobras (Início)"],
      description: "Retomada da agenda liberal. Fim da obrigatoriedade da Petrobras no Pré-Sal. Preparação para privatização da Eletrobras."
    },
    governmentGoals: [
      { title: "Ponte para o Futuro", status: "partial", description: "Reformas trabalhista e Teto aprovados, previdência não." },
      { title: "Estancar a Crise", status: "success", description: "Inflação caiu e PIB parou de cair." }
    ],
    partyInfo: "PMDB (retornou a ser MDB em 2017). Assumiu agenda de reformas liberais clássicas, movendo-se para a centro-direita.",
    ascension: "Sucessão (Vice-Presidente)",
    vicePresident: "Cargo Vago",
    originState: "SP",
    electionData: {
      round: "Sucessão",
      details: "Assumiu após o impeachment de Dilma Rousseff."
    },
    positiveFeats: [
      { description: "Teto de Gastos Públicos (Controle fiscal)", category: "elite" },
      { description: "Queda da inflação e juros (Recuperação macro)", category: "progress" },
      { description: "Reforma do Ensino Médio", category: "progress" }
    ],
    negativeFeats: [
      { description: "Reforma Trabalhista (Precarização para uns, flexibilidade para outros)", category: "elite" },
      { description: "Escândalo JBS (Gravação no Jaburu)", category: "retrograde" },
      { description: "Paralisação de investimentos sociais", category: "population" },
      { description: "Intervenção militar na segurança do RJ (Ineficaz)", category: "retrograde" }
    ],
    globalContext: "Eleição de Trump; Brexit.",
    economicLegacy: "Reformas liberais impopulares, estancamento da queda do PIB, mas sem crescimento real."
  },
  {
    name: "Jair Bolsonaro",
    period: "2019-2022",
    party: "PSL / PL",
    spectrum: "direita",
    popularity: 35,
    inflationStats: "~6% a.a.",
    economicLegacyType: "positive_elite",
    wealthStats: {
      millionaireCount: "413 mil (2022 - Global Wealth)",
      giniIndex: 0.52,
      stance: "concentrating",
      analysis: "Durante a pandemia, o número de super-ricos cresceu enquanto a renda média caiu. Auxílio Emergencial mitigou miséria temporariamente, mas não a desigualdade estrutural."
    },
    stateIndustryStats: {
      type: "privatist",
      privatized: ["Eletrobras", "BR Distribuidora", "TAG (Gasodutos)", "Refinaria RLAM"],
      description: "Agenda Guedes: Reduzir o tamanho do Estado. Privatização histórica da Eletrobras e fatiamento da Petrobras (venda de refinarias e distribuição). Entregou ativos estratégicos ao mercado."
    },
    governmentGoals: [
      { title: "Agenda Liberal", status: "partial", description: "Previdência e BC independente aprovados, privatizações tímidas." },
      { title: "Pauta de Costumes", status: "partial", description: "Flexibilização de armas avançou, outras pautas travadas." }
    ],
    partyInfo: "Eleito pelo PSL (que fundiu com DEM para criar o União Brasil). Migrou para o PL (Partido Liberal), consolidando a direita conservadora.",
    ascension: "Eleição Direta",
    vicePresident: "Hamilton Mourão",
    originState: "RJ",
    electionData: {
      round: "2º Turno",
      winnerPercent: 55.1,
      runnerUpPercent: 44.9,
      runnerUpName: "Fernando Haddad",
      biggestDonor: "Fundo Partidário e Doações Individuais (Sem empresas)"
    },
    positiveFeats: [
      { description: "Auxílio Emergencial na Pandemia (Apoio financeiro)", category: "population" },
      { description: "Marco do Saneamento Básico", category: "progress" },
      { description: "PIX (Modernização bancária do BC)", category: "population" },
      { description: "Reforma da Previdência (Sustentabilidade fiscal)", category: "elite" }
    ],
    negativeFeats: [
      { description: "Gestão da Pandemia (Negacionismo/Atraso vacinal)", category: "retrograde" },
      { description: "Recordes de desmatamento na Amazônia", category: "retrograde" },
      { description: "Ataques constantes às instituições democráticas", category: "retrograde" },
      { description: "Isolamento diplomático internacional", category: "retrograde" }
    ],
    globalContext: "Pandemia de COVID-19; Guerra na Ucrânia.",
    economicLegacy: "Inflação global importada, gastos emergenciais furando o teto, desemprego em queda lenta."
  },
  {
    name: "Luiz Inácio Lula da Silva",
    period: "2023-Presente",
    party: "PT",
    spectrum: "centro-esquerda",
    popularity: 52,
    inflationStats: "~4% a.a. (Atual)",
    economicLegacyType: "positive_pop",
    wealthStats: {
      millionaireCount: "Tendência de Alta Global",
      stance: "distributing",
      analysis: "Foco em taxação de 'super-ricos' (offshores/fundos exclusivos) e aumento real do salário mínimo. Tentativa de desconcentração via reforma tributária sobre consumo."
    },
    stateIndustryStats: {
      type: "statist",
      created: ["Paralisação de Vendas (Correios/Petrobras)"],
      description: "Retomada do Estatismo. Retirou Correios e Petrobras da lista de privatizações. Foco em usar estatais e bancos públicos como indutores do crescimento novamente."
    },
    governmentGoals: [
      { title: "Reconstrução Social", status: "partial", description: "Programas retomados, mas orçamento apertado." },
      { title: "Déficit Zero", status: "partial", description: "Meta fiscal difícil de atingir." },
      { title: "Reforma Tributária", status: "success", description: "Aprovada após décadas." }
    ],
    partyInfo: "PT. Retorno ao poder em frente ampla com o antigo rival PSDB (Alckmin), indicando moderação.",
    ascension: "Eleição Direta",
    vicePresident: "Geraldo Alckmin",
    originState: "SP",
    termDescription: "3º Mandato",
    electionData: {
      round: "2º Turno",
      winnerPercent: 50.9,
      runnerUpPercent: 49.1,
      runnerUpName: "Jair Bolsonaro",
      biggestDonor: "Fundo Eleitoral (Público) e Doações Individuais"
    },
    positiveFeats: [
      { description: "Retomada de programas sociais (Minha Casa, Farmácia Popular)", category: "population" },
      { description: "Aprovação da Reforma Tributária (Histórico)", category: "progress" },
      { description: "Queda do desmatamento na Amazônia", category: "progress" },
      { description: "Isenção de IR para salários mais baixos", category: "population" }
    ],
    negativeFeats: [
      { description: "Déficit fiscal e aumento da dívida pública", category: "retrograde" },
      { description: "Polarização política persistente no país", category: "retrograde" },
      { description: "Atritos com o Congresso (Emendas Pix)", category: "elite" },
      { description: "Impostos sobre compras internacionais (Shopee/Shein)", category: "population" }
    ],
    globalContext: "Guerra Israel-Hamas; Tensões comerciais globais.",
    economicLegacy: "Tentativa de equilíbrio fiscal via aumento de arrecadação, crescimento acima do esperado."
  }
];

export const fetchPresidentsData = async (): Promise<TimelineData> => {
  // Simula um delay de rede muito curto para manter a compatibilidade com a interface async
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ presidents: STATIC_PRESIDENTS });
    }, 500);
  });
};