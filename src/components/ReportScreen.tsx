/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trophy, AlertTriangle, RefreshCw, Star, Users, DollarSign, Award, BookOpen, ThumbsUp, ThumbsDown, CheckCircle } from "lucide-react";
import { GameState, RankingEntry } from "../types";
import { getLevelName } from "../data";

interface ReportScreenProps {
  state: GameState;
  onRestart: () => void;
  onOpenRanking: () => void;
}

export default function ReportScreen({ state, onRestart, onOpenRanking }: ReportScreenProps) {
  const isVictory = state.week >= 20 && state.money >= 0;
  
  const totalProfit = state.history.reduce((acc, h) => acc + h.profit, 0);
  const totalClients = state.clients;
  const { level, name: levelName } = getLevelName(state.xp);
  
  // Calculate Final Score out of 100
  // Formula:
  // - Surviving 20 weeks: 40 points (or proportional if failed)
  // - Profit: 1 point for every R$ 400 profit, up to 25 points
  // - Clients: 1 point for every 10 clients, up to 15 points
  // - Reputation: 4 points per star, up to 20 points
  const survivalPoints = Math.round((state.week / 20) * 40);
  const profitPoints = Math.min(25, Math.round(Math.max(0, totalProfit) / 400));
  const clientPoints = Math.min(15, Math.round(totalClients / 10));
  const reputationPoints = Math.round(state.reputation * 4);
  const finalScore = Math.min(100, Math.max(10, survivalPoints + profitPoints + clientPoints + reputationPoints));

  // Analyze decisions, errors, and accomplishments
  const totalWeeks = state.history.length;
  
  // High prices in crises/sensivel or low prices in premium
  const errors: string[] = [];
  const acertos: string[] = [];
  
  state.history.forEach((h) => {
    // Audit pricing vs campaigns
    if (h.campaign.type === "preco_sensivel" || h.campaign.type === "crise") {
      if (h.decisions.preco === "Caro" || h.decisions.preco === "Muito caro") {
        errors.push(`Semana ${h.week}: Cobrou caro (${h.decisions.preco}) durante um cenário de sensibilidade a preço ou crise.`);
      } else if (h.decisions.preco === "Muito barato" || h.decisions.preco === "Barato") {
        acertos.push(`Semana ${h.week}: Praticou preços baixos inteligentes alinhados com o cenário de crise/sensibilidade.`);
      }
    }
    
    if (h.campaign.type === "qualidade") {
      if (h.decisions.preco === "Muito barato") {
        errors.push(`Semana ${h.week}: Vendeu muito barato em um momento onde os clientes buscavam alto padrão de qualidade.`);
      } else if (h.decisions.preco === "Caro" || h.decisions.preco === "Muito caro") {
        acertos.push(`Semana ${h.week}: Praticou preço premium condizente com o foco em qualidade da semana.`);
      }
    }

    // Audit marketing target alignment
    if (h.decisions.propaganda === "TikTok" && h.decisions.publicoAlvo !== "Jovens") {
      errors.push(`Semana ${h.week}: Anunciou no TikTok mas mirou no público ${h.decisions.publicoAlvo}.`);
    }
    if (h.decisions.propaganda === "TikTok" && h.decisions.publicoAlvo === "Jovens") {
      acertos.push(`Semana ${h.week}: Excelente casamento entre mídia TikTok e público jovem.`);
    }
    if (h.decisions.propaganda === "Rádio" && h.decisions.publicoAlvo === "Jovens") {
      errors.push(`Semana ${h.week}: Gastou verba de marketing anunciando em Rádio para o público Jovem.`);
    }
    if (h.decisions.propaganda === "Rádio" && h.decisions.publicoAlvo === "Idosos") {
      acertos.push(`Semana ${h.week}: Escolha de rádio muito sintonizada com o público idoso.`);
    }
  });

  // Deduplicate and select top 3 of each
  const uniqueErrors = Array.from(new Set(errors)).slice(0, 3);
  const uniqueAcertos = Array.from(new Set(acertos)).slice(0, 3);

  if (uniqueErrors.length === 0) {
    uniqueErrors.push("Nenhum erro grave detectado! Suas decisões foram muito prudentes.");
  }
  if (uniqueAcertos.length === 0) {
    uniqueAcertos.push("Nenhuma estratégia perfeitamente casada foi realizada, mas você manteve a FreshMix estável.");
  }

  // Aggregate all concepts learned
  const allConcepts = Array.from(new Set(state.history.flatMap(h => h.conceptsUsed)));

  // Custom analysis paragraphs from virtual marketing coach
  let coachRecommendation = "";
  if (isVictory) {
    if (finalScore >= 90) {
      coachRecommendation = "Desempenho lendário! Você demonstrou domínio brilhante sobre o Mix de Marketing (4Ps), segmentou perfeitamente seu público-alvo, defendeu as margens quando necessário e soube interpretar as flutuações do mercado. Seus conhecimentos de ROI, Elasticidade-Preço e Posicionamento estão prontos para o mercado real!";
    } else if (finalScore >= 70) {
      coachRecommendation = "Excelente resultado! Você administrou a FreshMix com muita maturidade, obteve lucro expressivo e soube contornar a concorrência. Para a próxima rodada, tente afinar ainda mais as escolhas de propaganda com a faixa etária do público-alvo para reduzir desperdício de caixa!";
    } else {
      coachRecommendation = "Você venceu o desafio e sobreviveu às 20 semanas comerciais! Entretanto, suas margens de lucro ficaram apertadas e você passou por alguns apertos. Recomendo experimentar mais pesquisas de mercado nas primeiras rodadas para embasar decisões mais lucrativas.";
    }
  } else {
    coachRecommendation = "Infelizmente a FreshMix teve de declarar falência. Ficar sem caixa por duas semanas seguidas é um risco real no varejo. Provavelmente seus gastos com investimentos (Propaganda caras como TV, ou reformas de Atendimento) excederam o retorno de vendas, ou você cobrou caro demais na crise. Lembre-se: o caixa é o oxigênio da empresa. Tente jogar novamente com foco em preços competitivos e pesquisas de mercado!";
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-100" id="report-view">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
        
        {/* Victory/Bankruptcy Header banner */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center mx-auto">
            {isVictory ? (
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
                <Trophy className="w-10 h-10 fill-emerald-500/10" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/35 flex items-center justify-center text-red-400 shadow-lg shadow-red-500/20">
                <AlertTriangle className="w-10 h-10 fill-red-500/10" />
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <h2 className="text-sm font-bold font-mono tracking-widest text-slate-400 uppercase">
              Simulação de Negócios Concluída
            </h2>
            <h1 className="text-3xl sm:text-4.5xl font-black font-sans tracking-tight">
              {isVictory ? (
                <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Vitória Comercial!</span>
              ) : (
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Falência da FreshMix</span>
              )}
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-medium">
              Relatório escolar detalhado da gestão da FreshMix por <strong>{state.profile.name}</strong> ({state.profile.className}).
            </p>
          </div>
        </div>

        {/* Big Performance Grade Meter */}
        <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-850 flex flex-col sm:flex-row justify-around items-center gap-6" id="score-meter">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">Nota Acadêmica Final</span>
            <h3 className="text-lg font-bold text-white">Avaliação Geral de Marketing</h3>
            <p className="text-xs text-slate-400 font-sans">Calculada com base em sobrevivência, caixa acumulado, clientes e prestígio.</p>
          </div>
          
          <div className="relative flex items-center justify-center shrink-0">
            {/* Grade Badge circles */}
            <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-slate-900 to-indigo-950/60 border border-indigo-500/30 flex flex-col items-center justify-center shadow-lg">
              <span className="text-3.5xl font-black font-mono tracking-tighter text-white">{finalScore}</span>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">de 100</span>
            </div>
          </div>
        </div>

        {/* Business Metrics Stats Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3" id="report-stats-grid">
          {/* Caixa final */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
            <div className="text-slate-400 text-xs font-semibold flex items-center justify-between">
              <span>Saldo em Caixa</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-lg font-bold font-mono text-white mt-2">
              R$ {state.money.toLocaleString("pt-BR")}
            </div>
          </div>

          {/* Clientes Ativos */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
            <div className="text-slate-400 text-xs font-semibold flex items-center justify-between">
              <span>Clientes Ativos</span>
              <Users className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-lg font-bold font-mono text-white mt-2">
              {state.clients}
            </div>
          </div>

          {/* Reputação final */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
            <div className="text-slate-400 text-xs font-semibold flex items-center justify-between">
              <span>Reputação Final</span>
              <Star className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-lg font-bold font-mono text-white mt-2 flex items-center gap-1">
              {state.reputation.toFixed(1)} <span className="text-xs text-slate-500 font-sans font-normal">/ 5.0</span>
            </div>
          </div>

          {/* XP Nivel */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex flex-col justify-between col-span-2 md:col-span-1">
            <div className="text-slate-400 text-xs font-semibold flex items-center justify-between">
              <span>Nível Alcançado</span>
              <Award className="w-4 h-4 text-pink-400" />
            </div>
            <div className="text-sm font-bold text-emerald-400 mt-2 line-clamp-1">
              {levelName}
            </div>
          </div>
        </div>

        {/* Strategic Analysis - Strengths vs Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="analysis-strengths-weaknesses">
          {/* Acertos */}
          <div className="p-5 bg-emerald-950/10 border border-emerald-500/20 rounded-2xl space-y-3">
            <h4 className="font-bold text-emerald-400 text-sm flex items-center gap-2">
              <ThumbsUp className="w-4 h-4" /> Principais Acertos Comerciais
            </h4>
            <ul className="text-xs text-slate-300 space-y-2.5 list-disc pl-4 leading-relaxed">
              {uniqueAcertos.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Erros */}
          <div className="p-5 bg-red-950/10 border border-red-500/20 rounded-2xl space-y-3">
            <h4 className="font-bold text-red-400 text-sm flex items-center gap-2">
              <ThumbsDown className="w-4 h-4" /> Gargalos / Erros Operacionais
            </h4>
            <ul className="text-xs text-slate-300 space-y-2.5 list-disc pl-4 leading-relaxed">
              {uniqueErrors.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Personalized Coach Assessment Block */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-950/30 to-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <BookOpen className="w-5 h-5" />
            <h4 className="font-bold text-white text-base">Diagnóstico do Professor de Marketing</h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-medium italic">
            "{coachRecommendation}"
          </p>
        </div>

        {/* Conceptual summary list */}
        <div className="space-y-3 p-5 bg-slate-950/40 rounded-2xl border border-slate-850">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Conceitos Acadêmicos Que Você Experimentou:</h4>
          <div className="flex flex-wrap gap-2.5">
            {allConcepts.map((concept, idx) => (
              <span 
                key={idx}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium"
              >
                <CheckCircle className="w-3 h-3 text-emerald-400" />
                {concept}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons to restart / submit to leaderboard */}
        <div className="pt-6 border-t border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-4">
          <button
            id="btn-ver-ranking-final"
            onClick={onOpenRanking}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 font-semibold text-xs transition border border-slate-700"
          >
            Ver Quadro de Líderes Escolar
          </button>

          <button
            id="btn-jogar-novamente"
            onClick={onRestart}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm tracking-tight flex items-center justify-center gap-2 cursor-pointer transition shadow-lg shadow-emerald-500/15 active:scale-98"
          >
            <RefreshCw className="w-4.5 h-4.5 stroke-[2.5]" />
            <span>Tentar Nova Estratégia</span>
          </button>
        </div>

      </div>
    </div>
  );
}
