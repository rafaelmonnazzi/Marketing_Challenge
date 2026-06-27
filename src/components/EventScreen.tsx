/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AlertTriangle, Check, ArrowRight, ShieldCheck, HelpCircle, Flame, Calendar, DollarSign, Users, Award } from "lucide-react";
import { RandomEvent, EventOption } from "../types";

interface EventScreenProps {
  event: RandomEvent;
  currentWeek: number;
  onConfirmOption: (optionIndex: number) => void;
}

export default function EventScreen({ event, currentWeek, onConfirmOption }: EventScreenProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleSelect = (idx: number) => {
    if (confirmed) return;
    setSelectedOption(idx);
  };

  const handleConfirm = () => {
    if (selectedOption === null) return;
    setConfirmed(true);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    onConfirmOption(selectedOption);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" id="event-view">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Top tag */}
        <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 px-5 py-1 text-[10px] font-black uppercase rounded-bl-2xl tracking-wider flex items-center gap-1">
          <AlertTriangle className="w-3.5 h-3.5 fill-slate-950 text-slate-950" /> Evento Inesperado
        </div>

        {/* Header */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-amber-500 font-mono tracking-widest uppercase block">Semana {currentWeek} • Incidente de Negócios</span>
          <h2 className="text-2.5xl font-black text-white font-sans tracking-tight">{event.title}</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed bg-slate-950/35 p-5 rounded-2xl border border-slate-850">
            {event.description}
          </p>
        </div>

        {/* Options list */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Como você vai reagir?</h3>
          
          <div className="grid grid-cols-1 gap-3">
            {event.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  id={`event-option-${idx}`}
                  type="button"
                  disabled={confirmed}
                  onClick={() => handleSelect(idx)}
                  className={`p-4.5 rounded-2xl border text-left transition flex items-start gap-4 relative ${
                    confirmed 
                      ? isSelected 
                        ? "bg-slate-850 border-amber-500" 
                        : "bg-slate-900/30 border-slate-900 text-slate-500"
                      : isSelected
                        ? "bg-slate-800 border-amber-500 ring-1 ring-amber-500/10 cursor-pointer"
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40 cursor-pointer"
                  }`}
                >
                  {/* Option number indicator */}
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold font-mono text-xs border shrink-0 ${
                    isSelected 
                      ? "bg-amber-500 text-slate-950 border-amber-500" 
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>

                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm font-bold text-white block">{option.text}</span>
                    
                    {/* Render exact consequences after confirmation only */}
                    {confirmed && isSelected && (
                      <div className="pt-2 mt-2 border-t border-slate-700/50 space-y-2.5">
                        <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium italic">
                          "{option.feedback}"
                        </p>
                        
                        {/* Render exact indicator deltas */}
                        <div className="flex gap-2 flex-wrap items-center">
                          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider mr-1">Impactos:</span>
                          {option.impact.money && (
                            <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${option.impact.money > 0 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                              Dinheiro: {option.impact.money > 0 ? "+" : ""}R$ {option.impact.money}
                            </span>
                          )}
                          {option.impact.clients && (
                            <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${option.impact.clients > 0 ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                              Clientes: {option.impact.clients > 0 ? "+" : ""}{option.impact.clients}
                            </span>
                          )}
                          {option.impact.reputation && (
                            <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${option.impact.reputation > 0 ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                              Reputação: {option.impact.reputation > 0 ? "+" : ""}{option.impact.reputation} ⭐
                            </span>
                          )}
                          {option.impact.satisfaction && (
                            <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${option.impact.satisfaction > 0 ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                              Satisfação: {option.impact.satisfaction > 0 ? "+" : ""}{option.impact.satisfaction}% 😊
                            </span>
                          )}
                          {option.impact.xp && (
                            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-pink-500/10 text-pink-400 border border-pink-500/20">
                              + {option.impact.xp} XP
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          {!confirmed ? (
            <button
              id="btn-confirmar-evento"
              type="button"
              disabled={selectedOption === null}
              onClick={handleConfirm}
              className={`px-6 py-3.5 rounded-xl text-slate-950 font-bold text-sm tracking-tight flex items-center justify-center gap-2 cursor-pointer transition ${
                selectedOption === null
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/30"
                  : "bg-amber-500 hover:bg-amber-400 active:scale-98 shadow-md shadow-amber-500/15"
              }`}
            >
              <span>Confirmar Escolha</span>
              <Check className="w-5 h-5 stroke-[2.5]" />
            </button>
          ) : (
            <button
              id="btn-continuar-para-feedback"
              type="button"
              onClick={handleNext}
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm tracking-tight flex items-center justify-center gap-2 cursor-pointer transition shadow-md shadow-emerald-500/15 active:scale-98"
            >
              <span>Ver Balanço da Semana</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
