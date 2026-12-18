// Conteúdo da home. Regras (PRD, seção 9): nada de valor financeiro, percentual de custo,
// nome de cliente ou da empresa nos cases; nos cases da empresa, sempre "o time".

export type ImpactStat = { value: string; label: string }

export const impactStats: ImpactStat[] = [
  { value: '+150', label: 'motos numa plataforma de rastreamento própria' },
  { value: '4', label: 'agentes de IA em produção, monitorados todo dia' },
  { value: '106', label: 'testes automatizados no Assina+' },
  { value: '10 anos', label: 'à frente de um negócio próprio' },
]

export type CaseScreen = { label: string; file: string; alt: string }

export type CaseStudy = {
  title: string
  context: string
  problem: string
  role: string
  result: string
  links?: { label: string; href: string }[]
  // Telas reais (só em projetos autorais, com dados de demonstração)
  gallery?: { address: string; screens: CaseScreen[] }
  // Nos cases sem tela, uma frase que resume a decisão mais importante
  note?: string
  // Imagem do card na esteira: tela real ou ilustração própria (cases da empresa)
  art: CaseArt
  // Resumo de uma linha para o card
  summary: string
  // Um artefato real de PO (história, critério, decisão). **texto** vira negrito.
  artifact: CaseArtifact
  // Decisões de arquitetura, resumidas dos ADRs do projeto (sem código)
  decisions?: CaseDecision[]
}

export type CaseDecision = { adr: string; title: string; why: string; cost: string }

export type CaseArtifact = {
  label: string
  lines: string[]
  list?: string[]
}

export type CaseArt =
  | { kind: 'shot'; file: string; tone: 'lav' | 'olive' | 'terra' }
  | { kind: 'map' }
  | { kind: 'chat' }
  | { kind: 'monitor' }
  | { kind: 'erp' }

export const caseStudies: CaseStudy[] = [
  {
    title: 'CRM Pro',
    context: 'Projeto autoral · no ar',
    problem:
      'Pequenas empresas perdem leads entre planilhas e WhatsApp e não enxergam o próprio funil de vendas.',
    role: 'Fiz o discovery, o roadmap em 7 fases e as histórias com critérios de aceite, e desenvolvi o sistema do banco ao deploy.',
    result:
      'Os leads de um quiz de diagnóstico entram sozinhos no funil, por webhook, sem ninguém copiar de planilha ou WhatsApp. O dono passa a ver em que etapa as vendas param.',
    gallery: {
      address: 'crm-pro-jessica.vercel.app',
      screens: [
        { label: 'Funil', file: 'crm-pro-funil', alt: 'Funil de vendas em Kanban do CRM Pro' },
        { label: 'Painel', file: 'crm-pro-painel', alt: 'Painel de resultados do CRM Pro' },
        { label: 'Ficha do cliente', file: 'crm-pro-ficha', alt: 'Ficha do cliente com linha do tempo no CRM Pro' },
      ],
    },
    links: [
      { label: 'Ver demo', href: 'https://crm-pro-jessica.vercel.app' },
      { label: 'Ver código', href: 'https://github.com/jessicaccl/crm-frontend' },
    ],
    art: { kind: 'shot', file: 'crm-pro-funil', tone: 'lav' },
    summary: 'Funil de vendas recebendo leads reais por webhook.',
    artifact: {
      label: 'História com critérios de aceite',
      lines: [
        '**Como** dona de um pequeno negócio, **quero** que as respostas do quiz do meu site virem negócios no funil automaticamente, **para** não perder nenhum lead nem digitar dados.',
      ],
      list: [
        'A resposta do quiz aparece em “Prospecto” sem nenhuma ação manual.',
        'Se a pessoa já é cliente (mesmo e-mail ou telefone), o negócio é ligado ao cadastro existente.',
        'O mesmo envio recebido duas vezes não gera duplicata.',
      ],
    },
  },
  {
    title: 'Plataforma de rastreamento',
    context: 'Locadora de motos · com o time',
    problem:
      'A plataforma terceirizada era cara e instável, e a operação não podia confiar na localização da frota.',
    role: 'Auxiliei na descoberta da conexão dos rastreadores com a rede e fiz a migração da frota, veículo a veículo.',
    result:
      'Construímos uma plataforma própria para mais de 150 motos, e a operação voltou a confiar na localização da frota, com custo de rastreamento menor. O bloqueio do inadimplente passou a ser automático, e nunca com a moto em movimento.',
    note: '“Bloquear o inadimplente, nunca com a moto em movimento.” A regra de negócio mais importante virou critério de aceite.',
    art: { kind: 'map' },
    summary: 'Bloqueio do inadimplente, nunca com a moto em movimento.',
    artifact: {
      label: 'Critério de aceite',
      lines: [
        '**Dado** um cliente inadimplente, **quando** a moto estiver parada, **então** o bloqueio é feito automaticamente.',
        '**Dado** que a moto está em movimento, **então** o bloqueio não acontece e só é feito quando ela parar.',
      ],
    },
  },
  {
    title: 'Assina+',
    context: 'Projeto autoral · código aberto',
    problem:
      'Negócios por assinatura precisam saber quanto vão receber e quem está atrasando, antes que o atraso vire prejuízo.',
    role: 'Defini as regras de cobrança e de provisão, escrevi os critérios de aceite e desenvolvi a API e a interface com testes automatizados.',
    result:
      'Quem gerencia vê antes o que vai receber e quem está atrasando: a provisão por faixa de atraso mostra o risco antes de virar prejuízo, e os lembretes de cobrança saem sozinhos. As regras de cobrança são cobertas por 106 testes.',
    gallery: {
      address: 'assina+ · demonstração',
      screens: [
        { label: 'Provisões', file: 'assina-mais-provisoes', alt: 'Painel de provisões de pagamento do Assina+' },
        { label: 'Cobranças', file: 'assina-mais-cobrancas', alt: 'Lista de cobranças com status no Assina+' },
        { label: 'Clientes', file: 'assina-mais-clientes', alt: 'Clientes e histórico de cobranças no Assina+' },
      ],
    },
    links: [
      {
        label: 'Ver código',
        href: 'https://github.com/jessicaccl/gerenciamento-de-assinaturas-frontend',
      },
    ],
    art: { kind: 'shot', file: 'assina-mais-provisoes', tone: 'olive' },
    summary: 'Cobrança e provisão de assinaturas, com 106 testes.',
    artifact: {
      label: 'Regra de negócio',
      lines: [
        '**Dado** uma cobrança pendente, **quando** faltarem 3 dias para o vencimento, **então** o cliente recebe um lembrete, e outro no dia do vencimento.',
        'O mesmo lembrete nunca sai duas vezes para a mesma cobrança.',
      ],
    },
  },
  {
    title: 'Agentes de IA no atendimento',
    context: 'Locadora de motos · com o time',
    problem:
      'Cobrança, atendimento financeiro e pós-venda precisavam de resposta rápida, sem sobrecarregar a equipe.',
    role: 'Desenvolvo e monitoro os agentes todos os dias, definindo até onde a IA vai e em que momento a equipe assume.',
    result:
      'Com os agentes que colocamos em produção, clientes em atraso negociam com o agente de cobrança a qualquer hora, e a equipe só entra quando já existe acordo para fechar. Venda, locação, financeiro e pós-venda ganharam primeiro atendimento sem fila.',
    note: 'A IA atende, cobra e agenda. Quando o cliente propõe um acordo, quem assume é uma pessoa.',
    art: { kind: 'chat' },
    summary: 'Quatro agentes em produção; no acordo, quem assume é uma pessoa.',
    artifact: {
      label: 'Decisão: até onde a IA vai',
      lines: [
        'O agente de cobrança negocia, mas não fecha o acordo sozinho: quando o cliente aceita uma proposta, a equipe é acionada no Slack para confirmar.',
        '**Por quê:** acordo financeiro precisa de uma pessoa responsável por ele.',
      ],
    },
  },
  {
    title: 'Monitoramento dos atendimentos',
    context: 'Locadora de motos · com o time',
    problem:
      'Com agentes de IA e a equipe atendendo juntos, faltava ver num só lugar se cada atendimento resolvia o problema do cliente.',
    role: 'Defini os indicadores com a gestão e desenvolvi o painel que acompanha a qualidade dos atendimentos dos agentes e da equipe.',
    result:
      'O time e a gestão deixaram de avaliar o atendimento por impressão: resolução, recorrência, tempo e satisfação dos agentes de IA e da equipe aparecem lado a lado, e fica claro onde ajustar cada agente.',
    note: 'Medir a qualidade do atendimento é o que mostra se a IA está ajudando o cliente ou só respondendo rápido.',
    art: { kind: 'monitor' },
    summary: 'Qualidade, resolução, recorrência e satisfação dos agentes e da equipe num só lugar.',
    artifact: {
      label: 'Decisão de discovery',
      lines: [
        '**Resolução vem antes de tempo médio.** Atendimento rápido que não resolve volta como recorrência, então o painel olha primeiro se o problema foi resolvido e só depois quanto tempo levou.',
      ],
    },
  },
  {
    title: 'Clínica Online',
    context: 'Projeto autoral · no ar',
    problem:
      'Quem procura terapia pela primeira vez costuma travar na escolha do psicólogo, numa lista enorme só com foto e preço.',
    role: 'Fui PO e desenvolvedora: escrevi o backlog e os critérios de aceite, defini a regra do matching e desenvolvi do banco às telas, tratando a anamnese como dado sensível de saúde (LGPD).',
    result:
      'A pessoa sai da anamnese com até 3 psicólogos compatíveis e o motivo de cada indicação, em vez de uma lista para filtrar sozinha. Havendo psicólogo ativo, ninguém sai sem indicação. Dá para testar como paciente, psicóloga ou administração com um clique, e são mais de 700 testes automatizados.',
    gallery: {
      address: 'clinicaonlineportfolio.netlify.app',
      screens: [
        { label: 'Indicações', file: 'clinica-indicacoes', alt: 'Três psicólogos indicados por compatibilidade na Clínica Online' },
        { label: 'Anamnese', file: 'clinica-anamnese', alt: 'Anamnese só de marcar da Clínica Online' },
        { label: 'Painel da psicóloga', file: 'clinica-painel', alt: 'Painel da psicóloga com as próximas sessões na Clínica Online' },
      ],
    },
    links: [{ label: 'Ver demo', href: 'https://clinicaonlineportfolio.netlify.app' }],
    art: { kind: 'shot', file: 'clinica-indicacoes', tone: 'olive' },
    summary: 'Anamnese e matching que indicam até 3 psicólogos compatíveis.',
    decisions: [
      {
        adr: 'ADR 001',
        title: 'O matching é uma regra pura, separada do banco e das telas',
        why: 'A parte mais sensível do produto pode ser testada caso a caso, sem banco nem internet: três indicações, só uma, empate e encaixe aproximado.',
        cost: 'Mais camadas no código do que um projeto pequeno costuma ter.',
      },
      {
        adr: 'ADR 003',
        title: 'A anamnese começa sem cadastro, com uma sessão anônima',
        why: 'Pedir conta antes da primeira pergunta afasta quem está procurando ajuda. Mesmo anônima, a sessão já fica protegida pelas regras de acesso do banco, e cada leitura da anamnese é registrada.',
        cost: 'Quem troca de aparelho no meio da anamnese perde o que respondeu.',
      },
      {
        adr: 'ADR 006',
        title: 'O pagamento fica fora da plataforma',
        why: 'Cobrar dentro dela exigiria conta em meio de pagamento, repasse ao psicólogo e estornos, com custo e risco sem acrescentar ao que o produto precisa provar.',
        cost: 'O valor é combinado direto com o profissional. Se a cobrança voltar, ela entra como uma etapa entre escolher o horário e confirmar.',
      },
    ],
    artifact: {
      label: 'Critério de aceite',
      lines: [
        '**Dado** que existe psicólogo ativo, mas ninguém atinge a nota mínima, **quando** a paciente termina a anamnese, **então** ela vê os mais próximos com o aviso “Encaixe aproximado”, e nunca uma tela vazia.',
      ],
    },
  },
  {
    title: 'ERP de locação',
    context: 'Locadora de motos · com o time',
    problem:
      'Gestão e operação trazem demandas todos os dias para o sistema que sustenta contratos, manutenção, estoque e financeiro.',
    role: 'Levanto e especifico as demandas, desenvolvo melhorias e novas funcionalidades com IA e valido cada entrega contra os critérios de aceite.',
    result:
      'Com a baixa automática dos pagamentos que o time integrou, o financeiro deixou de conferir cobrança por cobrança. Os contratos passaram a ser assinados digitalmente e as infrações são consultadas direto no sistema.',
    note: 'Nenhuma melhoria vai ao ar sem passar pelos critérios de aceite e pelo teste de regressão.',
    art: { kind: 'erp' },
    summary: 'Do cadastro ao pós-venda; nada vai ao ar sem critérios e regressão.',
    artifact: {
      label: 'História com critérios de aceite',
      lines: [
        '**Como** financeiro, **quero** que o pagamento confirmado dê baixa sozinho na cobrança, **para** não conferir uma a uma.',
      ],
      list: [
        'Pix, boleto ou cartão confirmado pelo provedor deixa a cobrança como paga, sem ação manual.',
        'O mesmo aviso de pagamento recebido duas vezes não dá baixa duas vezes.',
      ],
    },
  },
  {
    title: 'Loja Irmãs Amare',
    context: 'Negócio próprio · no ar',
    problem:
      'Depois de 10 anos de loja física, a marca precisava vender online sem depender de plataforma pronta e sem perder o atendimento próximo.',
    role: 'Sou PO, QA e desenvolvedora: cortei o escopo para lançar em 15 dias, desenhei o checkout e testei a compra de ponta a ponta.',
    result:
      'A marca passou a vender online em 15 dias sem perder o atendimento próximo: a cliente monta o look, paga com Pix, cartão ou boleto e acompanha o pedido, e o estoque fica num só painel.',
    note: 'Lançar em 15 dias foi, antes de tudo, decidir o que ficava de fora.',
    art: { kind: 'shot', file: 'amare-home', tone: 'terra' },
    summary: 'Do zero ao checkout com Pix, cartão e boleto em 15 dias.',
    artifact: {
      label: 'Priorização',
      lines: [
        '**Ficou para depois do lançamento:** recuperação de carrinho abandonado, avaliações com foto, cupons e programa de fidelidade.',
        '**Regra do sprint:** escopo congelado. Toda ideia nova vai para a Fase 2.',
      ],
    },
    links: [{ label: 'Ver a loja', href: 'https://amare-omega.vercel.app' }],
  },
]

export type WorkStep = { title: string; description: string; output: string; by: 'IA' | 'pessoas' }

// O registro do método: a mesma sequência para toda demanda.
// A IA acelera as cinco primeiras etapas; nas três últimas, quem decide são as pessoas.
export const workLog: WorkStep[] = [
  {
    title: 'Demanda',
    description: 'Escuto gestão e operação para entender o problema antes da solução.',
    output: 'O problema escrito em uma frase, com quem sofre com ele e por quê.',
    by: 'IA',
  },
  {
    title: 'História',
    description: 'Transformo a necessidade em história de usuário, com o valor para quem usa.',
    output: 'A história de usuário no backlog do ClickUp, com o valor para quem usa.',
    by: 'IA',
  },
  {
    title: 'Critérios de aceite',
    description: 'Defino como saberemos que está pronto, incluindo os cenários de erro.',
    output: 'Os cenários em Gherkin, incluindo os de erro, combinados antes de desenvolver.',
    by: 'IA',
  },
  {
    title: 'Desenvolvimento',
    description: 'Prototipo e desenvolvo com o time, sem perder o controle do que entra.',
    output: 'O código revisado por mim antes de seguir, mesmo quando a IA escreveu a primeira versão.',
    by: 'IA',
  },
  {
    title: 'Teste',
    description: 'Valido contra os critérios e faço testes de regressão no que já funcionava.',
    output: 'Cada critério verificado e a regressão do que já funcionava, com os bugs registrados.',
    by: 'IA',
  },
  {
    title: 'Homologação',
    description: 'Quem vai usar testa antes de ir ao ar. O “funciona” é deles, não só meu.',
    output: 'O aceite de quem vai usar, no fluxo real do dia a dia.',
    by: 'pessoas',
  },
  {
    title: 'Produção',
    description: 'Publico com cuidado e comunico o que mudou para quem usa.',
    output: 'A entrega no ar e um aviso curto do que mudou para quem usa.',
    by: 'pessoas',
  },
  {
    title: 'Monitoramento',
    description: 'Acompanho depois da entrega e trato bugs até a resolução.',
    output: 'Os primeiros dias acompanhados de perto e cada bug levado até a resolução.',
    by: 'pessoas',
  },
]

export type CareerStep = {
  period: string
  company: string
  role: string
  takeaway: string
  current?: boolean
}

// Ordem cronológica: a história da transição do varejo para produto (US09).
export const career: CareerStep[] = [
  {
    period: '2012 – 2014',
    company: 'Mayfair Multimarcas',
    role: 'Gerente Comercial',
    takeaway: 'Aprendi a liderar uma equipe de vendas com metas e decisões baseadas em dados.',
  },
  {
    period: '2015 – 2025',
    company: 'Amare Fashion',
    role: 'Fundadora e CEO',
    takeaway:
      'Dez anos à frente de uma loja de moda: cliente, equipe, operação e números. Daqui vem a minha mentalidade de dono.',
  },
  {
    period: '2025 – 2026',
    company: 'Serratec',
    role: 'Residência Full Stack (790 h)',
    takeaway: 'A base técnica para conversar de igual para igual com o time de desenvolvimento.',
  },
  {
    period: 'Mar – Mai 2026',
    company: 'FEST, Fábrica Escola de Software e Teste',
    role: 'Product Owner e Scrum Master · formação prática',
    takeaway: 'Prática de backlog, refinamento e cerimônias ágeis com equipes reais.',
  },
  {
    period: 'Mai 2026 – atual',
    company: 'Fast Motos, Grupo Maturano',
    role: 'Product Owner, Desenvolvedora de Software e Analista de Qualidade',
    takeaway: 'Onde junto produto, desenvolvimento com IA e qualidade no mesmo dia a dia.',
    current: true,
  },
  {
    period: 'Ago – Set 2026',
    company: 'FullStore',
    role: 'Analista de Implantação',
    takeaway: 'Vi o produto pelo lado do cliente: implantação, treinamento e o que trava a adoção.',
  },
]

// A primeira frase abre a seção em destaque; o resto corre em colunas.
export const aboutOpening = 'No dia a dia, transito entre produto, desenvolvimento e qualidade.'

export const about: string[] = [
  'Levanto as demandas com gestão e operação, transformo em histórias com critérios de aceite claros, desenvolvo com IA junto com o time e só considero pronto o que foi testado e homologado por quem vai usar.',
  'Antes da tecnologia, passei dez anos à frente da minha própria loja de moda. Foi ali que aprendi a ouvir o cliente, cuidar dos números e decidir com mentalidade de dono, e é isso que levo para cada produto.',
  'Hoje sigo investindo no próximo passo: pós-graduações em Gestão de Projetos em TI e em Inteligência Artificial Generativa, e mentoria com foco na certificação PSPO.',
]

export type SkillGroup = { title: string; skills: string[]; evidence: string }

// Competências comprovadas no trabalho e nos repositórios públicos (github.com/jessicaccl).
export const skillGroups: SkillGroup[] = [
  {
    title: 'Produto e requisitos',
    skills: [
      'Discovery',
      'Requisitos funcionais e não funcionais',
      'Backlog e priorização',
      'Histórias de usuário',
      'Critérios de aceite em Gherkin',
      'PRD e documentação',
    ],
    evidence: 'ERP da locadora de motos e o PRD deste portfólio',
  },
  {
    title: 'Qualidade e testes',
    skills: [
      'Testes funcionais e de regressão',
      'Homologação com o usuário',
      'Vitest e Testing Library',
      'Playwright',
      'xUnit e JUnit',
      'Acessibilidade (WCAG, axe)',
      'CI com GitHub Actions',
    ],
    evidence: 'Portfólio, Assina+ e CRM Pro',
  },
  {
    title: 'Front-end',
    skills: [
      'React',
      'TypeScript',
      'Vite',
      'React Native com Expo',
      'React Query',
      'React Hook Form e Zod',
      'Tailwind CSS',
    ],
    evidence: 'CRM Pro, Assina+ e sites para clientes',
  },
  {
    title: 'Back-end e APIs',
    skills: [
      'Java e Spring Boot',
      'C# e .NET',
      'APIs REST e OpenAPI',
      'PostgreSQL',
      'JWT e Spring Security',
      'RabbitMQ',
      'Docker',
    ],
    evidence: 'CRM Pro e Assina+',
  },
  {
    title: 'IA e automação',
    skills: [
      'Claude Code',
      'Lovable',
      'Supabase',
      'Agentes de IA no WhatsApp',
      'Python',
      'Automação com GitHub Actions',
      'VPS',
    ],
    evidence: 'Agentes da locadora e um agente que monitora vagas e avisa no Telegram',
  },
  {
    title: 'Agilidade e negócio',
    skills: ['Scrum', 'Kanban', 'ClickUp', 'Azure DevOps', 'Jira', 'KPIs e ROI'],
    evidence: 'Locadora de motos, formação na FEST e 10 anos de negócio próprio',
  },
]
