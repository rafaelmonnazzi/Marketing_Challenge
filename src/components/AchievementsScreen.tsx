/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, CheckCircle2, Lock, ShoppingBag, Users, Sparkles, TrendingUp, Calendar, Trophy, Briefcase, Smile, Crown, X } from "lucide-react";
import { ACHIEVEMENTS } from "../data";

interface AchievementsScreenProps {
  unlockedList: string[]; // ids of unlocked achievements
  onClose: () => void;
}

export default function AchievementsScreen({ unlockedList, onClose }: AchievementsScreenProps) {
  
  const getIconComponent = (iconName: string, isUnlocked: boolean) => {
    const iconClass = `w-7 h-7 ${isUnlocked ? "text-amber-400" : "text-slate-500"}`;
    switch (iconName) {
      case "ShoppingBag": return <ShoppingBag className={iconClass} />;
      case "Users": return <Users className={iconClass} />;
      case "Sparkles": return <Sparkles className={iconClass} />;
      case "TrendingUp": return <TrendingUp className={iconClass} />;
      case "Calendar": return <Calendar className={iconClass} />;
      case "Trophy": return <Trophy className={iconClass} />;
      case "Briefcase": return <Briefcase className={iconClass} />;
      case "Smile": return <Smile className={iconClass} />;
      case "Award": return <Award className={iconClass} />;
      case "Crown": return <Crown className={iconClass} />;
      default: return <Award className={iconClass} />;
    }
  };

  const unlockedCount = unlockedList.length;
  const totalCount = ACHIEVEMENTS.length;
  const percentCompleted = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div id="achievements-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="achievements-container" 
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl text-slate-100 overflow-hidden animate-in fade-in duration-200"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Suas Conquistas</h2>
              <p className="text-xs text-slate-400">Desbloqueie troféus aplicando estratégias de marketing vencedoras</p>
            </div>
          </div>
          <button 
            id="close-achievements-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar Header */}
        <div className="p-5 bg-slate-950/25 border-b border-slate-850">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-slate-300 font-mono">Progresso da FreshMix</span>
            <span className="text-sm font-bold text-amber-400 font-mono">{unlockedCount} / {totalCount} ({percentCompleted}%)</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full transition-all duration-500" 
              style={{ width: `${percentCompleted}%` }}
            />
          </div>
        </div>

        {/* List of achievements */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3.5 bg-slate-950/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((achievement) => {
              const isUnlocked = unlockedList.includes(achievement.id);

              return (
                <div 
                  key={achievement.id}
                  id={`achievement-card-${achievement.id}`}
                  className={`p-4 rounded-xl border flex gap-3.5 items-start transition ${
                    isUnlocked 
                      ? "bg-gradient-to-br from-slate-800/80 to-slate-850/80 border-amber-500/20 text-white shadow-md shadow-amber-500/5" 
                      : "bg-slate-900/40 border-slate-800/80 text-slate-400"
                  }`}
                >
                  {/* Icon Frame */}
                  <div className={`p-2.5 rounded-xl border shrink-0 ${
                    isUnlocked 
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-400" 
                      : "bg-slate-950/50 border-slate-800 text-slate-600"
                  }`}>
                    {getIconComponent(achievement.icon, isUnlocked)}
                  </div>

                  {/* Text Details */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className={`text-sm font-bold leading-tight ${isUnlocked ? "text-white" : "text-slate-400"}`}>
                        {achievement.title}
                      </h4>
                      {isUnlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info banner */}
        <div className="p-4 bg-slate-950/40 border-t border-slate-800 text-center text-xs text-slate-500">
          Troféus de Nível 7 desbloqueiam o título supremo de "Lenda do Marketing"!
        </div>
      </div>
    </div>
  );
}
