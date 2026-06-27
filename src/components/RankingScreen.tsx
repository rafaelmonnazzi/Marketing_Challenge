/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Trophy, X, Search, School, Calendar, DollarSign, Users, Award } from "lucide-react";
import { RankingEntry } from "../types";

interface RankingScreenProps {
  rankings: RankingEntry[];
  playerClass: string;
  onClose: () => void;
}

type SortCategory = "xp" | "profit" | "clients";

export default function RankingScreen({ rankings, playerClass, onClose }: RankingScreenProps) {
  const [filterClass, setFilterClass] = useState<"todos" | "minha_turma">("todos");
  const [sortBy, setSortBy] = useState<SortCategory>("xp");
  const [searchQuery, setSearchQuery] = useState("");

  // Process and sort rankings
  const processedRankings = rankings
    .filter((entry) => {
      const matchesSearch = 
        entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.className.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesClass = filterClass === "todos" || entry.className === playerClass;

      return matchesSearch && matchesClass;
    })
    .sort((a, b) => {
      if (sortBy === "xp") return b.xp - a.xp;
      if (sortBy === "profit") return b.profit - a.profit;
      if (sortBy === "clients") return b.clients - a.clients;
      return 0;
    });

  return (
    <div id="ranking-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="ranking-container" 
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl text-slate-100 overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Ranking Escolar</h2>
              <p className="text-xs text-slate-400">Acompanhe quem são os maiores lendas do marketing da região</p>
            </div>
          </div>
          <button 
            id="close-ranking-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-5 border-b border-slate-800 bg-slate-900/40 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 justify-between">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="search-ranking-input"
                type="text"
                placeholder="Pesquisar por estudante, turma ou escola..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-950 border border-slate-850 text-xs focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition text-white"
              />
            </div>

            {/* Scope filter buttons */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-850">
              <button
                id="scope-btn-todos"
                onClick={() => setFilterClass("todos")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  filterClass === "todos"
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Todas as Turmas
              </button>
              {playerClass && (
                <button
                  id="scope-btn-minha-turma"
                  onClick={() => setFilterClass("minha_turma")}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                    filterClass === "minha_turma"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Minha Turma ({playerClass})
                </button>
              )}
            </div>
          </div>

          {/* Metric Sort Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium mr-2">Ordenar por:</span>
            <button
              id="sort-btn-xp"
              onClick={() => setSortBy("xp")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1.5 border ${
                sortBy === "xp"
                  ? "bg-slate-800 border-indigo-500 text-white"
                  : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
              }`}
            >
              <Award className="w-3.5 h-3.5 text-pink-400" />
              XP Prestígio
            </button>
            <button
              id="sort-btn-profit"
              onClick={() => setSortBy("profit")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1.5 border ${
                sortBy === "profit"
                  ? "bg-slate-800 border-indigo-500 text-white"
                  : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
              }`}
            >
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              Maior Lucro
            </button>
            <button
              id="sort-btn-clients"
              onClick={() => setSortBy("clients")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1.5 border ${
                sortBy === "clients"
                  ? "bg-slate-800 border-indigo-500 text-white"
                  : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
              }`}
            >
              <Users className="w-3.5 h-3.5 text-blue-400" />
              Mais Clientes
            </button>
          </div>
        </div>

        {/* Ranking List Table */}
        <div className="overflow-y-auto flex-1 bg-slate-950/20 max-h-[50vh]">
          {processedRankings.length > 0 ? (
            <div className="divide-y divide-slate-850">
              {processedRankings.map((entry, index) => {
                const isCurrentUser = entry.className === playerClass && entry.name === entry.name; // Simpler highlight for matching class
                const rank = index + 1;
                
                // Rank color style
                let rankBadge = "bg-slate-800 text-slate-400";
                if (rank === 1) rankBadge = "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10 font-black";
                if (rank === 2) rankBadge = "bg-slate-300 text-slate-950 font-black";
                if (rank === 3) rankBadge = "bg-amber-700 text-slate-100 font-black";

                return (
                  <div 
                    key={index} 
                    id={`ranking-entry-row-${rank}`}
                    className={`flex items-center justify-between p-4 transition ${
                      isCurrentUser ? "bg-indigo-950/15 border-l-2 border-indigo-500" : "hover:bg-slate-800/20"
                    }`}
                  >
                    {/* Left: Position, Name, School */}
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${rankBadge}`}>
                        {rank}
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-bold text-white text-sm truncate flex items-center gap-2">
                          {entry.name}
                          {isCurrentUser && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">Você</span>
                          )}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 truncate mt-0.5 font-mono">
                          <span className="text-slate-300">{entry.className}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-slate-400 truncate">
                            <School className="w-3 h-3 text-slate-500" />
                            {entry.schoolName}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Metrics */}
                    <div className="flex items-center gap-5 sm:gap-8 shrink-0 text-right">
                      {/* Sub-Metrics hidden on small mobile */}
                      <div className="hidden sm:block font-mono text-[11px] text-slate-400 space-y-0.5">
                        <div className="text-emerald-400 font-semibold">
                          R$ {entry.profit.toLocaleString("pt-BR")} <span className="text-[10px] text-slate-500">lucro</span>
                        </div>
                        <div>
                          {entry.clients} <span className="text-[10px] text-slate-500">clientes</span>
                        </div>
                      </div>

                      {/* Main Metric sorted by */}
                      <div className="w-24 text-right">
                        {sortBy === "xp" && (
                          <div id={`entry-xp-${rank}`}>
                            <div className="text-sm font-bold text-pink-400 font-mono">{entry.xp}</div>
                            <div className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider">XP total</div>
                          </div>
                        )}
                        {sortBy === "profit" && (
                          <div id={`entry-profit-${rank}`}>
                            <div className="text-sm font-bold text-emerald-400 font-mono">R$ {entry.profit.toLocaleString("pt-BR")}</div>
                            <div className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider">LUCRO</div>
                          </div>
                        )}
                        {sortBy === "clients" && (
                          <div id={`entry-clients-${rank}`}>
                            <div className="text-sm font-bold text-blue-400 font-mono">{entry.clients}</div>
                            <div className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider">CLIENTES</div>
                          </div>
                        )}
                      </div>
                      
                      {/* Survived weeks banner */}
                      <div className="w-16 hidden md:block">
                        <div className="text-xs text-slate-300 font-mono">{entry.weeksSurvived} sem</div>
                        <div className={`text-[10px] font-bold ${entry.won ? "text-emerald-500" : "text-red-400"}`}>
                          {entry.won ? "Venceu" : "Faliu"}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Trophy className="w-12 h-12 text-slate-600 mx-auto" />
              <h4 className="text-slate-300 font-bold">Nenhum resultado</h4>
              <p className="text-xs text-slate-500">Nenhum registro de pontuação coincide com os filtros atuais.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-950/40 border-t border-slate-800 text-center text-xs text-slate-400 font-mono">
          🏆 Os rankings são atualizados em tempo real ao fim de cada partida bem-sucedida!
        </div>
      </div>
    </div>
  );
}
