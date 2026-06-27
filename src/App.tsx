/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, Award, BookOpen, RefreshCw, AlertTriangle, Play, HelpCircle, 
  ChevronRight, Sparkles, Check, CheckCircle2, DollarSign, Users, Star, Smile, TrendingUp, Calendar
} from "lucide-react";

import { 
  GameState, PlayerDecisions, Campaign, RandomEvent, WeekHistory, 
  PlayerProfile, RankingEntry, DecisionPreco, DecisionPropaganda, 
  DecisionProduto, DecisionPromoModel, DecisionPublicoAlvo, DecisionAtendimento 
} from "./types";

import { 
  CAMPAIGNS, RANDOM_EVENTS, INITIAL_RANKINGS, ACHIEVEMENTS, getLevelName 
} from "./data";

import { calculateWeekResult } from "./utils/engine";

// Components
import Header from "./components/Header";
import IntroScreen from "./components/IntroScreen";
import DecisionForm from "./components/DecisionForm";
import EventScreen from "./components/EventScreen";
import FeedbackScreen from "./components/FeedbackScreen";
import ReportScreen from "./components/ReportScreen";
import ConceptDictionary from "./components/ConceptDictionary";
import RankingScreen from "./components/RankingScreen";
import AchievementsScreen from "./components/AchievementsScreen";

export default function App() {
  // Main Game State
  const [gameState, setGameState] = useState<GameState>(() => {
    // Attempt local storage load of active match
    const saved = localStorage.getItem("marketing_challenge_match_state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed;
      } catch (e) {
        console.error("Erro ao carregar partida salva: ", e);
      }
    }

    // Default initial empty state
    return {
      profile: { name: "", className: "", schoolName: "" },
      money: 5000,
      clients: 20,
      reputation: 1.0,
      satisfaction: 70,
      weeklySales: 0,
      xp: 0,
      week: 1,
      consecutiveNoMoneyWeeks: 0,
      unlockedAchievements: [],
      history: [],
      currentCampaign: CAMPAIGNS[0],
      currentEvent: null,
      activeStep: "intro",
    };
  });

  // Global overlay panels
  const [showDictionary, setShowDictionary] = useState(false);
  const [showRanking, setShowRanking] = useState(false);
  const [showAchievementsPanel, setShowAchievementsPanel] = useState(false);

  // Leaderboard lists in local storage
  const [leaderboard, setLeaderboard] = useState<RankingEntry[]>(() => {
    const saved = localStorage.getItem("marketing_challenge_leaderboard_v2");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Erro ao carregar ranking: ", e);
      }
    }
    // Return preloaded list initially
    return INITIAL_RANKINGS;
  });

  // Temporary decisions holding state between decision and random event
  const [tempDecisions, setTempDecisions] = useState<PlayerDecisions | null>(null);

  // Save game state automatically
  useEffect(() => {
    if (gameState.activeStep !== "intro") {
      localStorage.setItem("marketing_challenge_match_state", JSON.stringify(gameState));
    }
  }, [gameState]);

  // Save leaderboard whenever it changes
  useEffect(() => {
    localStorage.setItem("marketing_challenge_leaderboard_v2", JSON.stringify(leaderboard));
  }, [leaderboard]);

  // Start a brand-new game
  const handleStartGame = (profile: PlayerProfile) => {
    // Generate initial game state
    const firstCampaign = CAMPAIGNS[Math.floor(Math.random() * CAMPAIGNS.length)];
    
    const newState: GameState = {
      profile,
      money: 5000,
      clients: 20,
      reputation: 1.0,
      satisfaction: 70,
      weeklySales: 0,
      xp: 0,
      week: 1,
      consecutiveNoMoneyWeeks: 0,
      unlockedAchievements: [],
      history: [],
      currentCampaign: firstCampaign,
      currentEvent: null,
      activeStep: "decisions"
    };

    setGameState(newState);
    setTempDecisions(null);
  };

  // Submit decisions step
  const handleSubmitDecisions = (decisions: PlayerDecisions) => {
    setTempDecisions(decisions);

    // Pick a random event for this week
    const chosenEvent = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
    
    setGameState(prev => ({
      ...prev,
      currentEvent: chosenEvent,
      activeStep: "event"
    }));
  };

  // Process the randomized event option selection and run the full week's calculus
  const handleResolveEventOption = (optionIndex: number) => {
    if (!tempDecisions || !gameState.currentEvent) return;

    // Run the weekly calculation logic combining decisions and event
    const weekResult = calculateWeekResult(
      gameState,
      tempDecisions,
      gameState.currentCampaign,
      gameState.currentEvent,
      optionIndex
    );

    // Formulate updated parameters
    const newHistory = [...gameState.history, weekResult];
    const newXP = gameState.xp + weekResult.xpGained;
    
    // Check consecutive weeks with empty wallet
    let newConsecutiveNoMoney = 0;
    if (weekResult.moneyAfter < 0) {
      newConsecutiveNoMoney = gameState.consecutiveNoMoneyWeeks + 1;
    }

    // Evaluate Achievements
    const unlocked = [...gameState.unlockedAchievements];
    
    // Achievement triggers
    if (weekResult.profit > 0 && !unlocked.includes("primeira_venda")) {
      unlocked.push("primeira_venda");
    }
    if (weekResult.clientsAfter >= 100 && !unlocked.includes("100_clientes")) {
      unlocked.push("100_clientes");
    }
    if (weekResult.clientsAfter >= 500 && !unlocked.includes("500_clientes")) {
      unlocked.push("500_clientes");
    }
    if (weekResult.profit >= 2000 && !unlocked.includes("primeiro_lucro")) {
      unlocked.push("primeiro_lucro");
    }
    if (weekResult.week >= 10 && !unlocked.includes("10_semanas")) {
      unlocked.push("10_semanas");
    }
    if (weekResult.week >= 20 && !unlocked.includes("20_semanas")) {
      unlocked.push("20_semanas");
    }
    if (weekResult.week >= 20 && weekResult.moneyAfter >= 12000 && !unlocked.includes("empresa_sustentavel")) {
      unlocked.push("empresa_sustentavel");
    }
    if (weekResult.satisfactionAfter >= 95 && !unlocked.includes("atendimento_excelente")) {
      unlocked.push("atendimento_excelente");
    }
    // Marketing perfeito (excellent score total)
    if (weekResult.xpGained >= 200 && !unlocked.includes("marketing_perfeito")) {
      unlocked.push("marketing_perfeito");
    }
    // Level 7 achievement
    const { level } = getLevelName(newXP);
    if (level >= 7 && !unlocked.includes("marca_nacional")) {
      unlocked.push("marca_nacional");
    }

    // Determine next state
    let step: "week_feedback" | "game_over" | "game_victory" = "week_feedback";
    
    if (newConsecutiveNoMoney >= 2) {
      step = "game_over";
      // Record failed run on leaderboard
      saveResultToLeaderboard(newXP, weekResult.moneyAfter, weekResult.clientsAfter, weekResult.reputationAfter, weekResult.satisfactionAfter, weekResult.week, false);
    }

    setGameState(prev => ({
      ...prev,
      money: weekResult.moneyAfter,
      clients: weekResult.clientsAfter,
      reputation: weekResult.reputationAfter,
      satisfaction: weekResult.satisfactionAfter,
      weeklySales: weekResult.revenue,
      xp: newXP,
      consecutiveNoMoneyWeeks: newConsecutiveNoMoney,
      unlockedAchievements: unlocked,
      history: newHistory,
      activeStep: step
    }));
  };

  // Save the score to local storage leaderboard
  const saveResultToLeaderboard = (
    finalXP: number,
    finalMoney: number,
    finalClients: number,
    finalRep: number,
    finalSat: number,
    weeksSurvived: number,
    won: boolean
  ) => {
    const newEntry: RankingEntry = {
      name: gameState.profile.name || "Estudante Anônimo",
      className: gameState.profile.className || "Geral",
      schoolName: gameState.profile.schoolName || "Escola Básica",
      xp: finalXP,
      profit: finalMoney,
      clients: finalClients,
      reputation: finalRep,
      satisfaction: finalSat,
      weeksSurvived,
      date: new Date().toISOString().split("T")[0],
      won
    };

    setLeaderboard(prev => [newEntry, ...prev]);
  };

  // Advance to the next week (loop cycle)
  const handleAdvanceWeek = () => {
    const currentWeekCount = gameState.week;

    if (currentWeekCount >= 20) {
      // Victory! Finished 20 weeks with money in hand
      saveResultToLeaderboard(gameState.xp, gameState.money, gameState.clients, gameState.reputation, gameState.satisfaction, 20, true);
      
      setGameState(prev => ({
        ...prev,
        activeStep: "game_victory"
      }));
      return;
    }

    // Pick next campaign (exclude the same one if possible for variety)
    const availableCampaigns = CAMPAIGNS.filter(c => c.id !== gameState.currentCampaign.id);
    const nextCampaign = availableCampaigns[Math.floor(Math.random() * availableCampaigns.length)];

    setGameState(prev => ({
      ...prev,
      week: currentWeekCount + 1,
      currentCampaign: nextCampaign,
      currentEvent: null,
      activeStep: "decisions"
    }));

    setTempDecisions(null);
  };

  // Reset progress and return to menu
  const handleRestartGame = () => {
    if (gameState.activeStep !== "intro") {
      const confirmRestart = window.confirm("Tem certeza que deseja reiniciar o jogo atual? Todo o progresso desta partida será perdido.");
      if (!confirmRestart) return;
    }

    localStorage.removeItem("marketing_challenge_match_state");
    setGameState({
      profile: { name: "", className: "", schoolName: "" },
      money: 5000,
      clients: 20,
      reputation: 1.0,
      satisfaction: 70,
      weeklySales: 0,
      xp: 0,
      week: 1,
      consecutiveNoMoneyWeeks: 0,
      unlockedAchievements: [],
      history: [],
      currentCampaign: CAMPAIGNS[0],
      currentEvent: null,
      activeStep: "intro",
    });
    setTempDecisions(null);
  };

  const currentWeekHistory = gameState.history[gameState.history.length - 1];
  const didBuyResearchLastWeek = gameState.history.length > 0 
    ? gameState.history[gameState.history.length - 1].decisions.pesquisaMercado 
    : false;

  return (
    <div id="marketing-challenge-app" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* HUD Header (shown only inside game) */}
      {gameState.activeStep !== "intro" && (
        <Header
          money={gameState.money}
          clients={gameState.clients}
          reputation={gameState.reputation}
          satisfaction={gameState.satisfaction}
          weeklySales={gameState.weeklySales}
          xp={gameState.xp}
          week={gameState.week}
          onOpenDictionary={() => setShowDictionary(true)}
          onRestartGame={handleRestartGame}
        />
      )}

      {/* Main viewport layouts */}
      <main className="flex-1 w-full pb-16">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: INTRO REGISTER */}
          {gameState.activeStep === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <IntroScreen
                onStartGame={handleStartGame}
                onOpenDictionary={() => setShowDictionary(true)}
                onOpenRanking={() => setShowRanking(true)}
                onOpenAchievements={() => setShowAchievementsPanel(true)}
                unlockedCount={gameState.unlockedAchievements.length}
              />
            </motion.div>
          )}

          {/* STEP 2: DECISIONS FORM */}
          {gameState.activeStep === "decisions" && (
            <motion.div
              key="decisions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DecisionForm
                currentWeek={gameState.week}
                campaign={gameState.currentCampaign}
                researchTipActive={didBuyResearchLastWeek}
                playerMoney={gameState.money}
                onSubmitDecisions={handleSubmitDecisions}
              />
            </motion.div>
          )}

          {/* STEP 3: RANDOM EVENT */}
          {gameState.activeStep === "event" && gameState.currentEvent && (
            <motion.div
              key="event"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <EventScreen
                event={gameState.currentEvent}
                currentWeek={gameState.week}
                onConfirmOption={handleResolveEventOption}
              />
            </motion.div>
          )}

          {/* STEP 4: WEEKLY FEEDBACK BOARD */}
          {gameState.activeStep === "week_feedback" && currentWeekHistory && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FeedbackScreen
                history={currentWeekHistory}
                playerMoney={gameState.money}
                onAdvance={handleAdvanceWeek}
              />
            </motion.div>
          )}

          {/* STEP 5: GAME OVER REPORT */}
          {gameState.activeStep === "game_over" && (
            <motion.div
              key="game_over"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ReportScreen
                state={gameState}
                onRestart={handleRestartGame}
                onOpenRanking={() => setShowRanking(true)}
              />
            </motion.div>
          )}

          {/* STEP 6: GAME VICTORY REPORT */}
          {gameState.activeStep === "game_victory" && (
            <motion.div
              key="game_victory"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ReportScreen
                state={gameState}
                onRestart={handleRestartGame}
                onOpenRanking={() => setShowRanking(true)}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* GLOBAL OVERLAYS */}
      
      {/* 1. Dicionário de Marketing */}
      {showDictionary && (
        <ConceptDictionary onClose={() => setShowDictionary(false)} />
      )}

      {/* 2. Ranking de Líderes */}
      {showRanking && (
        <RankingScreen
          rankings={leaderboard}
          playerClass={gameState.profile.className}
          onClose={() => setShowRanking(false)}
        />
      )}

      {/* 3. Medalhas de Conquistas */}
      {showAchievementsPanel && (
        <AchievementsScreen
          unlockedList={gameState.unlockedAchievements}
          onClose={() => setShowAchievementsPanel(false)}
        />
      )}

    </div>
  );
}
