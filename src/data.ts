/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Campaign, RandomEvent, Achievement, Concept, RankingEntry } from "./types";

export const CAMPAIGNS: Campaign[] = [
  {
    id: "preco_sensivel",
    title: "Consumidores Sensíveis a Preço",
    description: "Uma grande onda de inflação e recessão moderada fez as famílias buscarem economia. Produtos baratos e promoções de desconto serão imbatíveis!",
    type: "preco_sensivel",
    tip: "Dica da Pesquisa: Clientes estão monitorando cada centavo. Preços 'Muito barato' e 'Barato' com Promoção de 'Desconto' trarão vendas recordes, enquanto itens de luxo serão ignorados."
  },
  {
    id: "digital",
    title: "Febre do TikTok na Região",
    description: "Um novo desafio viral focado em sucos naturais dominou a cidade. A atenção do público jovem está totalmente focada no TikTok e Instagram!",
    type: "digital",
    tip: "Dica da Pesquisa: Marketing Digital (TikTok, Instagram, Influenciadores) está dando bônus duplo de atração. Foque no público Jovem ou Fitness para capitalizar nessa onda."
  },
  {
    id: "qualidade",
    title: "Foco em Qualidade e Saúde",
    description: "Surgiu uma grande reportagem na TV alertando sobre conservantes em refrigerantes. Os clientes agora buscam opções 100% naturais e de alta qualidade!",
    type: "qualidade",
    tip: "Dica da Pesquisa: O público está disposto a pagar mais caro por qualidade real. Investir em 'Melhorar qualidade' e praticar preço 'Caro' ou 'Médio' impulsionará sua reputação."
  },
  {
    id: "crise",
    title: "Crise Econômica Local",
    description: "Uma grande fábrica da cidade demitiu funcionários, reduzindo o poder de compra da vizinhança. O comércio local está sentindo a queda de movimento.",
    type: "crise",
    tip: "Dica da Pesquisa: Sobrevivência é a palavra-chave. Evite preços 'Caro' ou 'Muito caro', pois afastarão todos os clientes. Use promoções agressivas como 'Leve 2 pague 1'."
  },
  {
    id: "fitness",
    title: "Estilo de Vida Fitness e Saúde",
    description: "Uma famosa maratona municipal foi anunciada e três novas academias abriram na região. A busca por bebidas energéticas e saudáveis explodiu!",
    type: "fitness",
    tip: "Dica da Pesquisa: Atletas e Consumidores Fitness são os maiores compradores da semana. Direcione suas campanhas para eles e invista em criar novos sabores saudáveis."
  },
  {
    id: "calor",
    title: "Onda de Calor Intenso",
    description: "Os termômetros registraram 38°C! O calor sufocante está fazendo com que todos busquem se refrescar a qualquer hora do dia. Demanda de suco nas alturas!",
    type: "calor",
    tip: "Dica da Pesquisa: A demanda geral disparou. Qualquer propaganda terá boa conversão, mas preços equilibrados e bom estoque de frutas garantirão lucros excelentes."
  },
  {
    id: "feriado",
    title: "Feriado de Primavera Prolongado",
    description: "Um feriadão de 4 dias encheu as praças, parques e ruas comerciais. Famílias inteiras e grupos de jovens estão passeando e consumindo bastante.",
    type: "feriado",
    tip: "Dica da Pesquisa: Famílias e Jovens são os principais alvos nesta semana. Promoções com 'Brindes' ou 'Leve 2 pague 1' chamam muita atenção de quem passeia em grupo."
  },
  {
    id: "concorrente",
    title: "Ataque da Concorrência",
    description: "O concorrente direto 'SucoGelado' iniciou panfletagem pesada e descontos de 20% na esquina. Você precisa defender seu território!",
    type: "concorrente",
    tip: "Dica da Pesquisa: Clientes estão tentados a migrar. Ativar o 'Programa de Fidelidade' ou oferecer 'Cashback' reterá seu público. Melhorar o atendimento também fará a diferença."
  }
];

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: "evento_1",
    title: "Concorrente Lançou Promoção Agressiva!",
    description: "A loja rival 'SucoGelado' reduziu os preços em 30% e está atraindo parte dos seus clientes diários. Qual sua reação?",
    options: [
      {
        text: "Reagir baixando os preços temporariamente",
        feedback: "Você protegeu seus clientes, mas sacrificou sua margem de lucro. Clientes adoraram a 'Guerra de Preços'!",
        impact: { money: -250, clients: 8, satisfaction: 10, xp: 40 }
      },
      {
        text: "Lançar campanha focada em ingredientes 100% orgânicos",
        feedback: "Excelente! Você utilizou Posicionamento de Marca. Em vez de disputar preço baixo, convenceu o público de que seu suco é mais saudável e premium.",
        impact: { money: -350, reputation: 0.4, clients: 12, xp: 80 }
      },
      {
        text: "Não fazer nada e economizar verba",
        feedback: "Alguns clientes sensíveis a preço migraram para o rival. Sua reputação balançou um pouco.",
        impact: { clients: -8, satisfaction: -10, xp: 10 }
      }
    ]
  },
  {
    id: "evento_2",
    title: "Alta Sazonal no Custo de Frutas",
    description: "Uma forte seca nas regiões produtoras elevou o preço de laranjas e morangos em 40%. Seus custos de matéria-prima subiram nesta semana.",
    options: [
      {
        text: "Repassar o aumento para os clientes na FreshMix",
        feedback: "Os clientes acharam o reajuste repentino e a satisfação caiu. O volume de clientes ativos também diminuiu.",
        impact: { clients: -5, satisfaction: -15, xp: 20 }
      },
      {
        text: "Absorver o custo para manter o preço e a fidelidade",
        feedback: "Você sacrificou o caixa imediato, mas os clientes valorizaram sua consistência. Sua reputação e satisfação subiram!",
        impact: { money: -400, satisfaction: 12, reputation: 0.3, xp: 60 }
      },
      {
        text: "Lançar suco de melancia e limão (frutas mais baratas)",
        feedback: "Brilhante! Substituição inteligente de produto. Você contornou a crise de custos oferecendo uma alternativa refrescante e econômica.",
        impact: { money: -150, clients: 10, satisfaction: 8, xp: 90 }
      }
    ]
  },
  {
    id: "evento_3",
    title: "O Suco FreshMix Viralizou!",
    description: "Uma influenciadora com 50 mil seguidores postou de graça nos stories elogiando o visual e o sabor do seu suco de uva verde com hortelã.",
    options: [
      {
        text: "Impulsionar o post nas redes com R$ 300 de anúncios pagos",
        feedback: "Marketing Digital em ação! O impulsionamento gerou um Funil de Vendas de alta conversão. Centenas de pessoas conheceram a marca.",
        impact: { money: -300, clients: 25, reputation: 0.5, xp: 100 }
      },
      {
        text: "Oferecer 10% de desconto para quem seguir o perfil da loja",
        feedback: "Ótima promoção! Você converteu tráfego orgânico em seguidores engajados. Suas redes sociais cresceram bastante.",
        impact: { clients: 15, satisfaction: 10, money: -100, xp: 70 }
      },
      {
        text: "Apenas agradecer e repostar o elogio",
        feedback: "Teve um leve aumento de clientes que viram o story orgânico, mas perdeu a chance de maximizar o alcance.",
        impact: { clients: 6, xp: 30 }
      }
    ]
  },
  {
    id: "evento_4",
    title: "Visita Inesperada da Vigilância Sanitária",
    description: "Um fiscal sanitário apareceu de surpresa para uma inspeção detalhada de higiene, conservação dos alimentos e alvarás.",
    options: [
      {
        text: "Mostrar que a equipe é treinada e as instalações estão limpas",
        feedback: "Higiene é parte da qualidade do Produto! O fiscal elogiou a organização e concedeu nota máxima. Selo de qualidade obtido!",
        impact: { reputation: 0.6, satisfaction: 15, xp: 80 }
      },
      {
        text: "Pagar multa devido a etiquetas de validade vencidas",
        feedback: "Negligência operacional. A multa pesou no caixa e a notícia de pequenos problemas vazou no bairro, prejudicando a reputação.",
        impact: { money: -500, reputation: -0.4, satisfaction: -10, xp: 10 }
      },
      {
        text: "Contratar consultoria express de adequação (Custo R$ 200)",
        feedback: "Você corrigiu os desvios a tempo. Sem multas, mas com um gasto extra para reorganizar o estoque.",
        impact: { money: -200, reputation: 0.2, xp: 40 }
      }
    ]
  },
  {
    id: "evento_5",
    title: "Proposta de Patrocínio Esportivo",
    description: "A equipe de corrida de rua do bairro pediu apoio financeiro para confeccionar suas camisetas em troca de estampar a marca FreshMix.",
    options: [
      {
        text: "Patrocinar com R$ 500 (Camiseta oficial)",
        feedback: "Marketing de Apoio e Branding Local! Sua marca agora está associada a saúde e esporte, conquistando clientes atletas fiéis.",
        impact: { money: -500, clients: 20, reputation: 0.5, xp: 90 }
      },
      {
        text: "Fornecer sucos grátis no dia do evento (Custo R$ 200)",
        feedback: "Excelente ação de Experimentação! Centenas de corredores provaram seu suco geladinho após cruzarem a linha de chegada. Ótimo recall de marca.",
        impact: { money: -200, clients: 12, satisfaction: 15, xp: 70 }
      },
      {
        text: "Recusar a proposta por motivos de orçamento",
        feedback: "Você manteve o caixa intacto, mas deixou de se posicionar na comunidade esportiva local.",
        impact: { xp: 10 }
      }
    ]
  },
  {
    id: "evento_6",
    title: "O Grande Festival Gastronômico do Bairro",
    description: "A prefeitura organizará uma feira gastronômica na praça central no final de semana. Eles estão vendendo espaços para barracas de bebidas.",
    options: [
      {
        text: "Alugar a barraca premium por R$ 600",
        feedback: "Praça em ação! Estar presente onde o público está gerou vendas maciças e tornou a FreshMix muito conhecida na região.",
        impact: { money: -600, clients: 35, reputation: 0.6, xp: 110 }
      },
      {
        text: "Fazer apenas panfletagem no entorno do festival",
        feedback: "Baixo custo, mas retorno moderado. Algumas pessoas saíram da praça para visitar sua loja próxima.",
        impact: { money: -100, clients: 10, satisfaction: 5, xp: 50 }
      },
      {
        text: "Ignorar o festival e focar apenas na loja física",
        feedback: "O bairro todo foi para a praça e sua loja ficou vazia no sábado. Perda de oportunidade comercial.",
        impact: { clients: -4, xp: 10 }
      }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "primeira_venda",
    title: "Primeira Venda",
    description: "Consiga fechar a primeira semana comercial com saldo positivo.",
    icon: "ShoppingBag"
  },
  {
    id: "100_clientes",
    title: "Sucesso do Bairro",
    description: "Atinja uma base ativa de pelo menos 100 clientes recorrentes.",
    icon: "Users"
  },
  {
    id: "500_clientes",
    title: "Marca Famosa",
    description: "Conquiste uma base de 500 clientes ativos na FreshMix.",
    icon: "Sparkles"
  },
  {
    id: "primeiro_lucro",
    title: "Lucro de Verdade",
    description: "Fature mais de R$ 2.000 em receita líquida em uma única semana.",
    icon: "TrendingUp"
  },
  {
    id: "10_semanas",
    title: "Empresa Resiliente",
    description: "Sobreviva até a metade do caminho (Semana 10) com saldo positivo.",
    icon: "Calendar"
  },
  {
    id: "20_semanas",
    title: "Vencedor do Mercado",
    description: "Complete todas as 20 semanas comerciais com boa saúde financeira.",
    icon: "Trophy"
  },
  {
    id: "empresa_sustentavel",
    title: "Império de Sucos",
    description: "Termine as 20 semanas com mais de R$ 12.000 em conta corrente.",
    icon: "Briefcase"
  },
  {
    id: "atendimento_excelente",
    title: "Atendimento Nota 10",
    description: "Atinja um nível de satisfação do cliente igual ou superior a 95%.",
    icon: "Smile"
  },
  {
    id: "marketing_perfeito",
    title: "Estrategista Perfeito",
    description: "Combine perfeitamente Preço, Produto, Público-Alvo e Propaganda obtendo excelente resultado.",
    icon: "Award"
  },
  {
    id: "marca_nacional",
    title: "Lenda do Marketing",
    description: "Alcance o nível máximo de experiência de um profissional de marketing (Nível 7).",
    icon: "Crown"
  }
];

export const CONCEPTS: Concept[] = [
  {
    title: "Marketing",
    category: "Estratégia",
    definition: "Processo de criar, comunicar, entregar e trocar ofertas que tenham valor para consumidores, parceiros e a sociedade. Envolve entender as necessidades dos clientes e supri-las com lucro.",
    example: "Na FreshMix, fazer marketing significa garantir que o suco atenda aos desejos de refresco do cliente, tenha o preço certo, esteja no local ideal e seja divulgado nas mídias corretas."
  },
  {
    title: "Os 4 Ps (Mix de Marketing)",
    category: "4Ps",
    definition: "Os quatro pilares fundamentais de qualquer estratégia de marketing: Produto (o que se vende), Preço (quanto se cobra), Praça (onde se distribui/ponto de venda) e Promoção (como se divulga).",
    example: "Sua loja física é a Praça. Suco é o Produto. R$ 8 é o Preço. A postagem patrocinada no Instagram é a Promoção."
  },
  {
    title: "Segmentação de Mercado",
    category: "Estratégia",
    definition: "Dividir o mercado total de consumidores em grupos menores que compartilham características, necessidades ou comportamentos parecidos, facilitando a comunicação focada.",
    example: "Em vez de vender para 'todo mundo', a FreshMix segmenta o público em 'Atletas' (focados em energia e proteínas) ou 'Jovens' (focados em tendências e visual instagramável)."
  },
  {
    title: "Público-Alvo",
    category: "Estratégia",
    definition: "Grupo específico de consumidores dentro de um mercado segmentado para o qual uma empresa direciona suas campanhas e produtos. É definido por dados demográficos e hábitos.",
    example: "Definir que o público-alvo prioritário do suco verde detox são 'mulheres e homens de 25 a 45 anos interessados em vida saudável e praticantes de academia'."
  },
  {
    title: "Posicionamento de Marca",
    category: "Estratégia",
    definition: "O espaço único que a marca ocupa na mente do consumidor em relação aos concorrentes. Pode ser focado em preço baixo, qualidade máxima, inovação ou status.",
    example: "Se a FreshMix foca em 'sucos premium 100% polpa natural sem açúcar', ela se posiciona como marca saudável e de alta qualidade, distante dos xaropes artificiais do rival."
  },
  {
    title: "Branding",
    category: "Estratégia",
    definition: "Conjunto de ações e estratégias destinadas a construir, gerir e fortalecer a identidade de uma marca. Envolve logotipo, cores, embalagem, atendimento e reputação.",
    example: "Ao mudar para garrafas biodegradáveis elegantes com o logo minimalista da FreshMix, você está praticando Branding para valorizar o produto aos olhos do público ecológico."
  },
  {
    title: "Marketing Digital",
    category: "Estratégia",
    definition: "Ações de comunicação e marketing realizadas por meio da internet, redes sociais, email, motores de busca e dispositivos móveis para atrair, engajar e converter clientes.",
    example: "Utilizar anúncios pagos direcionados no TikTok para convidar adolescentes a visitarem a FreshMix no horário de saída das escolas locais."
  },
  {
    title: "Marketing Tradicional",
    category: "Estratégia",
    definition: "Métodos clássicos de divulgação offline que alcançam o público em massa, como anúncios em TV, rádio, jornais impressos, outdoors e distribuição física de panfletos.",
    example: "Colocar um outdoor chamativo na avenida de entrada do bairro com fotos de sucos gelados escorrendo suor para despertar o desejo nos motoristas sob o calor."
  },
  {
    title: "ROI (Retorno sobre Investimento)",
    category: "Métricas",
    definition: "Métrica financeira usada para medir o rendimento obtido com base em uma quantia de dinheiro aplicada em uma campanha ou recurso. Fórmula: (Ganho - Custo) / Custo.",
    example: "Se você investiu R$ 200 em panfletos e isso gerou R$ 600 em vendas adicionais, seu lucro bruto foi R$ 400. Seu ROI foi de 200% ((600-200)/200)."
  },
  {
    title: "Pesquisa de Mercado",
    category: "Estratégia",
    definition: "Coleta e análise sistemática de dados sobre consumidores, concorrentes e o ambiente de mercado para embasar tomadas de decisão estratégicas mais seguras.",
    example: "Pagar uma taxa para entrevistar moradores do bairro e descobrir qual sabor de suco eles sentem falta no comércio local antes de investir em novas receitas."
  },
  {
    title: "CRM (Relacionamento com Cliente)",
    category: "Relacionamento",
    definition: "Estratégia de gestão focada em entender, antecipar e atender às necessidades dos clientes, visando maximizar a retenção e a satisfação ao longo do tempo.",
    example: "Implementar um sistema que lembra do aniversário do cliente e envia automaticamente uma mensagem oferecendo um suco grátis para comemorar na FreshMix."
  },
  {
    title: "Satisfação e Fidelização",
    category: "Relacionamento",
    definition: "Satisfação mede o quão feliz o cliente ficou com o produto/serviço entregue. Fidelização é a capacidade da marca de fazer o cliente comprar repetidas vezes, gerando valor contínuo.",
    example: "Criar um Cartão Fidelidade onde a cada 9 sucos comprados o 10º é grátis. Isso evita que o cliente compre no concorrente, mesmo que ele esteja mais perto."
  },
  {
    title: "Vantagem Competitiva",
    category: "Estratégia",
    definition: "Diferencial exclusivo que torna o produto ou serviço de uma empresa superior aos de seus concorrentes diretos, impedindo que eles copiem ou superem seu valor facilmente.",
    example: "A FreshMix ter uma máquina exclusiva que prensa as frutas a frio na hora, mantendo mais vitaminas e sabor que as polpas congeladas usadas pelo concorrente."
  },
  {
    title: "Valor Percebido",
    category: "Métricas",
    definition: "A avaliação subjetiva que o cliente faz dos benefícios de um produto em relação ao seu preço. Se o benefício emocional ou funcional é alto, o cliente acha o preço 'barato', mesmo que seja caro.",
    example: "Um suco FreshMix servido em um copo estiloso com canudo ecológico e frutas frescas decorando a borda gera muito mais valor percebido do que o mesmo suco em um copo plástico genérico."
  }
];

export const INITIAL_RANKINGS: RankingEntry[] = [
  {
    name: "Mariana Costa",
    className: "3º Ano A",
    schoolName: "Colégio Dom Bosco",
    xp: 2850,
    profit: 22300,
    clients: 520,
    reputation: 4.9,
    satisfaction: 98,
    weeksSurvived: 20,
    date: "2026-06-25",
    won: true
  },
  {
    name: "Ana Clara",
    className: "3º Ano B",
    schoolName: "Colégio Santo Agostinho",
    xp: 2500,
    profit: 18450,
    clients: 480,
    reputation: 4.8,
    satisfaction: 92,
    weeksSurvived: 20,
    date: "2026-06-26",
    won: true
  },
  {
    name: "Pedro Henrique",
    className: "2º Ano A",
    schoolName: "E.E. Maria José",
    xp: 2150,
    profit: 14200,
    clients: 310,
    reputation: 4.5,
    satisfaction: 85,
    weeksSurvived: 20,
    date: "2026-06-27",
    won: true
  },
  {
    name: "Gustavo Lima",
    className: "1º Ano C",
    schoolName: "Instituto Federal",
    xp: 1800,
    profit: 9800,
    clients: 240,
    reputation: 4.0,
    satisfaction: 78,
    weeksSurvived: 20,
    date: "2026-06-24",
    won: true
  },
  {
    name: "Beatriz Souza",
    className: "2º Ano B",
    schoolName: "E.E. Castro Alves",
    xp: 1100,
    profit: 4200,
    clients: 110,
    reputation: 3.2,
    satisfaction: 65,
    weeksSurvived: 14,
    date: "2026-06-23",
    won: false
  }
];

export const XP_PER_LEVEL = 500;

export const LEVEL_NAMES = [
  "Empreendedor Iniciante", // Level 1
  "Pequeno Comerciante",    // Level 2
  "Especialista em Marketing", // Level 3
  "Gerente Comercial",      // Level 4
  "Diretor de Marketing",   // Level 5
  "CEO",                    // Level 6
  "Lenda do Marketing"      // Level 7
];

export function getLevelName(xp: number): { level: number; name: string } {
  const lvl = Math.min(Math.floor(xp / XP_PER_LEVEL) + 1, 7);
  return {
    level: lvl,
    name: LEVEL_NAMES[lvl - 1]
  };
}
