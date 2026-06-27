/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { DollarSign, Users, Star, Smile, TrendingUp, Trophy, Calendar, BookOpen, RefreshCw, Award } from "lucide-react";
import { getLevelName } from "../data";

interface HeaderProps {
  money: number;
  clients: number;
  reputation: number;
  satisfaction: number;
  weeklySales: number;
  xp: number;
  week: number;
  onOpenDictionary: () => void;
  onRestartGame: () => void;
}

export default function Header({
  money,
  clients,
  reputation,
  satisfaction,
  weeklySales,
  xp,
  week,
  onOpenDictionary,
  onRestartGame
}: HeaderProps) {
  const { level, name: levelName } = getLevelName(xp);

  // Status colors based on limits
  const isLowMoney = money < 500;
  const isGreatRep = reputation >= 4.0;
  const isLowSat = satisfaction < 50;

  return (
    <header id="game-hud" className="w-full bg-slate-900 border-b border-slate-800 sticky top-0 z-50 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Top bar with Profile / Brand & Utility Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white font-bold text-lg">
              FM
            </div>
            <div>
              <h1 className="text-lg font-bold font-sans tracking-tight text-white flex items-center gap-2">
                FreshMix <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold uppercase">Juice Tycoon</span>
              </h1>
              <p className="text-xs text-slate-400 font-mono">Nível {level}: <span className="text-emerald-400 font-sans font-medium">{levelName}</span></p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              id="btn-glossario"
              onClick={onOpenDictionary}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition"
              title="Glossário de Conceitos de Marketing"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Dicionário de Marketing</span>
            </button>
            
            <button
              id="btn-reiniciar-partida"
              onClick={onRestartGame}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/40 text-xs font-semibold text-red-300 border border-red-500/20 transition"
              title="Reiniciar jogo atual"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Indicators HUD Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-3">
          {/* 1. Dinheiro */}
          <div 
            id="hud-money" 
            className={`p-2.5 rounded-xl border flex flex-col justify-between transition-colors ${
              isLowMoney 
                ? "bg-red-950/55 border-red-500/40 text-red-200 animate-pulse" 
                : "bg-slate-950/40 border-slate-800 text-emerald-400"
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Dinheiro</span>
              <DollarSign className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg font-bold font-mono tracking-tight mt-1 text-white">
              R$ {money.toLocaleString("pt-BR")}
            </div>
          </div>

          {/* 2. Clientes */}
          <div id="hud-clients" className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Clientes</span>
              <Users className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-lg font-bold font-mono tracking-tight mt-1 text-white">
              {clients} <span className="text-xs text-slate-400 font-sans font-normal">ativos</span>
            </div>
          </div>

          {/* 3. Reputação */}
          <div id="hud-reputation" className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Reputação</span>
              <Star className={`w-3.5 h-3.5 ${isGreatRep ? "text-amber-400 fill-amber-400" : "text-amber-500"}`} />
            </div>
            <div className="text-lg font-bold font-mono tracking-tight mt-1 text-white flex items-center gap-1">
              {reputation.toFixed(1)} <span className="text-xs text-slate-400 font-sans font-normal">/ 5.0</span>
            </div>
          </div>

          {/* 4. Satisfação */}
          <div 
            id="hud-satisfaction" 
            className={`p-2.5 rounded-xl border flex flex-col justify-between ${
              isLowSat 
                ? "bg-amber-950/45 border-amber-500/30 text-amber-200" 
                : "bg-slate-950/40 border-slate-800 text-sky-400"
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Satisfação</span>
              <Smile className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg font-bold font-mono tracking-tight mt-1 text-white">
              {satisfaction}%
            </div>
          </div>

          {/* 5. Vendas da Semana */}
          <div id="hud-weekly-sales" className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Vendas</span>
              <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-lg font-bold font-mono tracking-tight mt-1 text-white">
              R$ {weeklySales.toLocaleString("pt-BR")}
            </div>
          </div>

          {/* 6. Semana atual */}
          <div id="hud-week" className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Semana</span>
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <div className="text-lg font-bold font-mono tracking-tight mt-1 text-white">
              {week} <span className="text-xs text-slate-400 font-sans font-normal">/ 20</span>
            </div>
          </div>

          {/* 7. Nivel Badge */}
          <div id="hud-xp" className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 uppercase font-mono">
              <span>Prestígio XP</span>
              <Award className="w-3.5 h-3.5 text-pink-400" />
            </div>
            <div className="text-sm font-bold font-mono tracking-tight mt-1 text-emerald-400">
              {xp} <span className="text-[10px] text-slate-400 font-sans font-normal">XP total</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
