/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  CheckCircle, ArrowUpRight, ArrowDownRight, Award, DollarSign, 
  TrendingUp, Wallet, ArrowRight, HelpCircle, Info, ChevronRight, RefreshCw, X 
} from "lucide-react";
import { WeekHistory, Concept } from "../types";
import { CONCEPTS } from "../data";

interface FeedbackScreenProps {
  history: WeekHistory;
  playerMoney: number;
  onAdvance: () => void;
}

export default function FeedbackScreen({ history, playerMoney, onAdvance }: FeedbackScreenProps) {
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);

  const handleConceptClick = (conceptTitle: string) => {
    const found = CONCEPTS.find(c => c.title.toLowerCase().includes(conceptTitle.toLowerCase()) || conceptTitle.toLowerCase().includes(c.title.toLowerCase()));
    if (found) {
      setSelectedConcept(found);
    } else {
      // Default fallback
      setSelectedConcept({
        title: conceptTitle,
        category: "Estratégia",
        definition: "Conceito essencial de marketing utilizado para alinhar as decisões com as necessidades e expectativas do público-alvo.",
        example: "Sua tomada de decisão na FreshMix utilizou este princípio com sucesso nesta rodada."
      });
    }
  };

  const isProfitable = history.profit > 0;
  
  // Format numbers
  const formatMoney = (val: number) => {
    return `R$ ${val.toLocaleString("pt-BR")}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 font-sans space-y-6 animate-in fade-in duration-200" id="feedback-view">
      
      {/* Week Title & Gained XP Medal */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden">
        <div>
          <span className="text-xs font-bold text-emerald-400 font-mono tracking-widest uppercase block mb-1">Semana {history.week} • Concluída</span>
          <h2 className="text-2xl font-black text-white">Análise da Rodada</h2>
        </div>
        <div 
          id="gained-xp-badge" 
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500/25 to-purple-500/25 border border-pink-500/35 text-pink-400 font-mono font-bold animate-bounce"
        >
          <Award className="w-5 h-5 text-pink-400 fill-pink-500/10" />
          <span>+ {history.xpGained} XP PRESTÍGIO</span>
        </div>
      </div>

      {/* Main Grid: Left is feedback / Right is stats delta */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Written evaluation */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h3 className="font-bold text-white text-base">Avaliação do Consultor FreshMix</h3>
          </div>
          
          <div id="evaluation-text-body" className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-slate-950/45 p-4.5 rounded-xl border border-slate-850 italic">
            "{history.textFeedback}"
          </div>

          {/* Concepts Applied List */}
          <div className="space-y-2.5 pt-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Conceitos de Marketing Utilizados:</h4>
            <div className="flex flex-wrap gap-2" id="applied-concepts-tags">
              {history.conceptsUsed.map((concept, idx) => (
                <button
                  key={idx}
                  onClick={() => handleConceptClick(concept)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-850 hover:border-slate-700 text-xs text-slate-200 transition font-medium cursor-pointer"
                  title="Clique para ler a definição acadêmica"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{concept}</span>
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 font-mono italic">
              * Dica: Clique nos conceitos acima para abrir as definições teóricas e aprender o conteúdo junto com a prática!
            </p>
          </div>
        </div>

        {/* Indicators delta updates panel */}
        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
          <h3 className="font-bold text-white text-sm pb-3 border-b border-slate-850">Mudanças nos Indicadores</h3>
          
          <div className="space-y-4 py-4" id="stats-delta-grid">
            {/* Clientes */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">👥 Clientes</span>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-slate-400 text-xs">{history.clientsBefore}</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-white text-sm font-bold">{history.clientsAfter}</span>
                <span className={`text-xs font-bold flex items-center ${
                  history.clientsAfter >= history.clientsBefore ? "text-emerald-400" : "text-red-400"
                }`}>
                  {history.clientsAfter >= history.clientsBefore ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {Math.abs(history.clientsAfter - history.clientsBefore)}
                </span>
              </div>
            </div>

            {/* Reputação */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">⭐ Reputação</span>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-slate-400 text-xs">{history.reputationBefore.toFixed(1)}</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-white text-sm font-bold">{history.reputationAfter.toFixed(1)}</span>
                {history.reputationAfter !== history.reputationBefore && (
                  <span className={`text-xs font-bold flex items-center ${
                    history.reputationAfter > history.reputationBefore ? "text-emerald-400" : "text-red-400"
                  }`}>
                    {history.reputationAfter > history.reputationBefore ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(parseFloat((history.reputationAfter - history.reputationBefore).toFixed(2)))}
                  </span>
                )}
              </div>
            </div>

            {/* Satisfação */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">😊 Satisfação</span>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-slate-400 text-xs">{history.satisfactionBefore}%</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-white text-sm font-bold">{history.satisfactionAfter}%</span>
                {history.satisfactionAfter !== history.satisfactionBefore && (
                  <span className={`text-xs font-bold flex items-center ${
                    history.satisfactionAfter > history.satisfactionBefore ? "text-emerald-400" : "text-red-400"
                  }`}>
                    {history.satisfactionAfter > history.satisfactionBefore ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(history.satisfactionAfter - history.satisfactionBefore)}%
                  </span>
                )}
              </div>
            </div>

            {/* Caixa Dinheiro */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">💰 Saldo em Caixa</span>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-slate-400 text-xs">{formatMoney(history.moneyBefore)}</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-white text-sm font-bold">{formatMoney(history.moneyAfter)}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-850 text-center">
            {playerMoney < 1000 && (
              <div id="financial-warning" className="text-xs font-bold text-red-400 animate-pulse bg-red-950/20 p-2 rounded-xl border border-red-500/20">
                ⚠️ Caixa Crítico! Evite investir pesado na próxima semana ou enfrentará falência!
              </div>
            )}
            {playerMoney >= 1000 && (
              <div className="text-[11px] text-slate-500 font-mono">
                Fluxo financeiro está estável.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Financial Statement Bento Grid */}
      <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          Demonstrativo Financeiro da Semana
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="financial-bento-grid">
          {/* 1. Receita */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold font-mono text-emerald-400 uppercase tracking-wider">Faturamento bruto</span>
              <h4 className="text-xs text-slate-400 font-semibold">Receitas de Sucos</h4>
            </div>
            <div className="text-2xl font-black font-mono text-white mt-3">
              {formatMoney(history.revenue)}
            </div>
          </div>

          {/* 2. Custos */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold font-mono text-red-400 uppercase tracking-wider">Despesas & Investimentos</span>
              <h4 className="text-xs text-slate-400 font-semibold">Custo Operacional Total</h4>
            </div>
            <div className="text-2xl font-black font-mono text-white mt-3">
              {formatMoney(history.costs)}
            </div>
          </div>

          {/* 3. Lucro Liquido */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between ${
            isProfitable ? "bg-emerald-950/20 border-emerald-500/25" : "bg-red-950/20 border-red-500/25"
          }`}>
            <div className="space-y-1">
              <span className={`text-[10px] font-bold font-mono uppercase tracking-wider ${
                isProfitable ? "text-emerald-400" : "text-red-400"
              }`}>
                Resultado Líquido
              </span>
              <h4 className="text-xs text-slate-400 font-semibold">Lucro Limpo da Semana</h4>
            </div>
            <div className={`text-2xl font-black font-mono mt-3 ${isProfitable ? "text-emerald-400" : "text-red-400"}`}>
              {isProfitable ? "+" : ""}{formatMoney(history.profit)}
            </div>
          </div>
        </div>

        {/* Custom graphic comparative bar for costs vs revenue */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-semibold text-slate-400">
            <span>Custos Operacionais ({Math.round(history.costs / Math.max(1, history.revenue + history.costs) * 100)}%)</span>
            <span>Lucro Líquido ({isProfitable ? Math.round(history.profit / Math.max(1, history.revenue) * 100) : 0}%)</span>
          </div>
          <div className="w-full bg-red-950/60 h-4.5 rounded-lg overflow-hidden flex border border-slate-850">
            <div 
              className="bg-red-500/70 h-full text-[9px] font-bold font-mono flex items-center justify-center text-white"
              style={{ width: `${Math.min(100, Math.max(5, (history.costs / Math.max(1, history.revenue + history.costs)) * 100))}%` }}
              title="Despesas totais"
            >
              CUSTOS
            </div>
            {isProfitable && (
              <div 
                className="bg-emerald-500/80 h-full text-[9px] font-bold font-mono flex items-center justify-center text-slate-950"
                style={{ width: `${(history.profit / Math.max(1, history.revenue + history.costs)) * 100}%` }}
                title="Superávit líquido"
              >
                LUCRO
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Proceed Navigation CTA Button */}
      <div className="flex justify-end pt-2">
        <button
          id="btn-proxima-semana"
          onClick={onAdvance}
          className="px-8 py-4.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base tracking-tight shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer transition active:scale-98"
        >
          <span>Avançar para a Próxima Semana</span>
          <ArrowRight className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>

      {/* Interactive Concept Tooltip Popup */}
      {selectedConcept && (
        <div id="feedback-concept-modal" className="fixed inset-0 z-55 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl w-full max-w-lg shadow-2xl text-slate-100 space-y-4">
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-800">
              <h4 className="font-bold text-white text-base">{selectedConcept.title}</h4>
              <button 
                id="close-concept-popup-btn"
                onClick={() => setSelectedConcept(null)}
                className="text-slate-400 hover:text-white transition p-1 rounded bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3 text-xs sm:text-sm">
              <p className="text-slate-300 leading-relaxed">{selectedConcept.definition}</p>
              
              <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/25 flex gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-semibold text-emerald-400">Na prática (FreshMix):</span>{" "}
                  <span className="text-slate-300 italic">{selectedConcept.example}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                id="btn-close-concept"
                onClick={() => setSelectedConcept(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Fechar Definição
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
