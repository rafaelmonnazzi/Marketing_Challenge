/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Play, BookOpen, Trophy, Award, Sparkles, BookMarked, HelpCircle, ArrowRight, ShieldCheck, TrendingUp } from "lucide-react";
import { PlayerProfile, RankingEntry } from "../types";

interface IntroScreenProps {
  onStartGame: (profile: PlayerProfile) => void;
  onOpenDictionary: () => void;
  onOpenRanking: () => void;
  onOpenAchievements: () => void;
  unlockedCount: number;
}

export default function IntroScreen({
  onStartGame,
  onOpenDictionary,
  onOpenRanking,
  onOpenAchievements,
  unlockedCount
}: IntroScreenProps) {
  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Por favor, digite seu nome.");
      return;
    }
    if (!className.trim()) {
      setError("Por favor, informe sua turma (ex: 3º Ano A).");
      return;
    }
    if (!schoolName.trim()) {
      setError("Por favor, informe o nome da sua escola.");
      return;
    }

    setError("");
    onStartGame({
      name: name.trim(),
      className: className.trim(),
      schoolName: schoolName.trim()
    });
  };

  return (
    <div id="intro-screen" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center py-10 px-4 relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-4xl bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative z-10 space-y-8">
        
        {/* Game Title & Story Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Jogo Educativo de Negócios
          </div>
          <h1 className="text-3.5xl sm:text-5xl font-black font-sans tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
            Marketing Challenge
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-sans font-medium max-w-xl mx-auto">
            Aprenda Marketing Jogando! Transforme uma pequena barraquinha de sucos numa marca nacional de sucesso.
          </p>
        </div>

        {/* Story Intro Box */}
        <div className="p-4.5 rounded-2xl bg-slate-950/40 border border-slate-850 text-slate-300 text-xs sm:text-sm leading-relaxed space-y-3.5">
          <p>
            🍊 <strong>A História da FreshMix:</strong> Você acaba de abrir uma pequena loja de sucos naturais no bairro. No momento, você tem apenas <strong>R$ 5.000</strong> em caixa, <strong>20 clientes recorrentes</strong>, reputação de <strong>1 estrela</strong> e quase nenhum prestígio.
          </p>
          <p>
            📈 Seu desafio é <strong>sobreviver a 20 semanas comerciais</strong> e fazer sua empresa decolar! Marketing não é apenas publicidade. Você precisará alinhar Produto, Preço, Público-alvo, Propaganda, Promoção e Atendimento. Cuidado para não ficar sem dinheiro por 2 semanas seguidas, ou a FreshMix fechará as portas!
          </p>
        </div>

        {/* Dynamic Buttons Rail */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            id="btn-ver-ranking"
            onClick={onOpenRanking}
            className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-200 border border-slate-750 font-semibold text-xs transition"
          >
            <Trophy className="w-4.5 h-4.5 text-indigo-400" />
            <span>Ranking de Alunos</span>
          </button>

          <button
            id="btn-ver-conquistas"
            onClick={onOpenAchievements}
            className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-200 border border-slate-750 font-semibold text-xs transition"
          >
            <Award className="w-4.5 h-4.5 text-amber-400" />
            <span>Ver Conquistas ({unlockedCount})</span>
          </button>

          <button
            id="btn-ver-dicionario"
            onClick={onOpenDictionary}
            className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-200 border border-slate-750 font-semibold text-xs transition"
          >
            <BookMarked className="w-4.5 h-4.5 text-emerald-400" />
            <span>Aprender Conceitos</span>
          </button>
        </div>

        {/* Lower layout split: Form on Left, Instructions on Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-850">
          
          {/* Registration Form */}
          <div className="space-y-4">
            <h3 className="font-bold text-white text-base sm:text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Identificação do Aluno
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4" id="form-cadastro-player">
              <div className="space-y-1.5">
                <label htmlFor="input-name" className="text-xs font-semibold text-slate-400 font-mono">Nome Completo</label>
                <input
                  id="input-name"
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-xs sm:text-sm outline-none transition text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="input-class" className="text-xs font-semibold text-slate-400 font-mono">Turma / Ano</label>
                  <input
                    id="input-class"
                    type="text"
                    placeholder="Ex: 3º Ano B"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-xs sm:text-sm outline-none transition text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="input-school" className="text-xs font-semibold text-slate-400 font-mono">Nome da Escola</label>
                  <input
                    id="input-school"
                    type="text"
                    placeholder="Ex: Dom Bosco"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-xs sm:text-sm outline-none transition text-white"
                  />
                </div>
              </div>

              {error && (
                <div id="registration-error" className="text-xs text-red-400 font-semibold bg-red-950/20 p-3 rounded-lg border border-red-500/20">
                  {error}
                </div>
              )}

              <button
                id="btn-play-now"
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base tracking-tight shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition active:scale-98 cursor-pointer"
              >
                <span>Entrar e Jogar Agora</span>
                <Play className="w-5 h-5 fill-slate-950 text-slate-950" />
              </button>
            </form>
          </div>

          {/* Quick How to Play Guide */}
          <div className="space-y-4 bg-slate-950/30 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-400" />
                Como Jogar & Vencer?
              </h3>
              <ul className="text-xs text-slate-400 space-y-2.5 list-disc pl-4 leading-relaxed">
                <li><strong>Estude a Campanha:</strong> Cada semana tem uma tendência de mercado específica descrita no topo da rodada.</li>
                <li><strong>Os 4Ps Alinhados:</strong> Seu preço, produto, promoção e público-alvo devem combinar com a campanha da semana.</li>
                <li><strong>Pesquisa é Ouro:</strong> Se contratar pesquisa de mercado, receberá uma dica exata de bônus de vendas na semana seguinte!</li>
                <li><strong>Eventos Surpresa:</strong> Tome decisões estratégicas sobre os incidentes semanais e gerencie o impacto de caixa.</li>
                <li><strong>Suba de Nível:</strong> Ganhe XP a cada decisão acertada e acumule dinheiro para virar a <strong>Lenda do Marketing</strong>.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-850 flex items-center gap-2 text-xs text-slate-400 font-mono">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Meta: Sobreviver 20 semanas com saldo positivo!
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
