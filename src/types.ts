/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum DecisionPreco {
  MUITO_BARATO = "Muito barato",
  BARATO = "Barato",
  MEDIO = "Preço médio",
  CARO = "Caro",
  MUITO_CARO = "Muito caro"
}

export enum DecisionPropaganda {
  TIKTOK = "TikTok",
  INSTAGRAM = "Instagram",
  FACEBOOK = "Facebook",
  YOUTUBE = "YouTube",
  INFLUENCIADOR = "Influenciador Digital",
  OUTDOOR = "Outdoor",
  RADIO = "Rádio",
  PANFLETAGEM = "Panfletagem",
  TV = "TV",
  JORNAL = "Jornal"
}

export enum DecisionProduto {
  MELHORAR_QUALIDADE = "Melhorar qualidade",
  CRIAR_SABOR = "Criar novo sabor",
  MUDAR_EMBALAGEM = "Mudar embalagem",
  NAO_INVESTIR = "Não investir"
}

export enum DecisionPromoModel {
  DESCONTO_10 = "Desconto de 10%",
  LEVE_2_PAGUE_1 = "Leve 2 pague 1",
  BRINDE = "Brinde",
  FIDELIDADE = "Programa Fidelidade",
  FRETE_GRATIS = "Frete Grátis",
  CASHBACK = "Cashback",
  NENHUMA = "Nenhuma promoção"
}

export enum DecisionPublicoAlvo {
  CRIANCAS = "Crianças",
  JOVENS = "Jovens",
  ADULTOS = "Adultos",
  IDOSOS = "Idosos",
  FAMILIAS = "Famílias",
  ATLETAS = "Atletas",
  FITNESS = "Consumidores fitness"
}

export enum DecisionAtendimento {
  TREINAR_EQUIPE = "Treinar equipe",
  CONTRATAR_FUNC = "Contratar funcionário",
  AUTOMATIZAR = "Automatizar atendimento",
  NAO_FAZER_NADA = "Não fazer nada"
}

export interface PlayerDecisions {
  preco: DecisionPreco;
  propaganda: DecisionPropaganda;
  produto: DecisionProduto;
  promo: DecisionPromoModel;
  publicoAlvo: DecisionPublicoAlvo;
  atendimento: DecisionAtendimento;
  pesquisaMercado: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  type: "preco_sensivel" | "digital" | "concorrente" | "crise" | "fitness" | "calor" | "feriado" | "qualidade";
  tip: string; // Tip shown if user did "Pesquisa de mercado" last week
}

export interface RandomEvent {
  id: string;
  title: string;
  description: string;
  options: EventOption[];
}

export interface EventOption {
  text: string;
  feedback: string;
  impact: {
    money?: number;
    clients?: number;
    reputation?: number; // delta e.g. +0.5
    satisfaction?: number; // delta e.g. +10
    xp?: number;
  };
}

export interface WeekHistory {
  week: number;
  decisions: PlayerDecisions;
  campaign: Campaign;
  event: RandomEvent | null;
  selectedEventOption: number | null;
  
  // Results
  clientsBefore: number;
  clientsAfter: number;
  moneyBefore: number;
  moneyAfter: number;
  revenue: number;
  costs: number;
  profit: number;
  reputationBefore: number;
  reputationAfter: number;
  satisfactionBefore: number;
  satisfactionAfter: number;
  xpGained: number;
  
  // Feedback
  textFeedback: string;
  conceptsUsed: string[];
}

export interface PlayerProfile {
  name: string;
  className: string; // Turma
  schoolName: string; // Escola
}

export interface GameState {
  profile: PlayerProfile;
  money: number;
  clients: number;
  reputation: number; // 1 to 5 stars
  satisfaction: number; // 0 to 100
  weeklySales: number; // in R$
  xp: number;
  week: number; // 1 to 20
  consecutiveNoMoneyWeeks: number; // if >= 2, game over
  unlockedAchievements: string[];
  history: WeekHistory[];
  currentCampaign: Campaign;
  currentEvent: RandomEvent | null;
  activeStep: "decisions" | "event" | "week_feedback" | "game_over" | "game_victory" | "intro" | "concept_dictionary";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAtWeek?: number;
}

export interface RankingEntry {
  name: string;
  className: string;
  schoolName: string;
  xp: number;
  profit: number;
  clients: number;
  reputation: number;
  satisfaction: number;
  weeksSurvived: number;
  date: string;
  won: boolean;
}

export interface Concept {
  title: string;
  category: "4Ps" | "Estratégia" | "Métricas" | "Relacionamento";
  definition: string;
  example: string;
}
