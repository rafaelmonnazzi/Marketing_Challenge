/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Search, BookOpen, X, HelpCircle, CheckCircle } from "lucide-react";
import { CONCEPTS } from "../data";
import { Concept } from "../types";

interface ConceptDictionaryProps {
  onClose: () => void;
}

export default function ConceptDictionary({ onClose }: ConceptDictionaryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"Todos" | "4Ps" | "Estratégia" | "Métricas" | "Relacionamento">("Todos");

  const categories = ["Todos", "4Ps", "Estratégia", "Métricas", "Relacionamento"];

  const filteredConcepts = CONCEPTS.filter((concept) => {
    const matchesSearch = concept.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          concept.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          concept.example.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === "Todos" || concept.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div id="concept-dictionary-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="concept-dictionary-container" 
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl text-slate-100 overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Dicionário de Marketing</h2>
              <p className="text-xs text-slate-400">Aprenda os conceitos fundamentais para decolar a FreshMix</p>
            </div>
          </div>
          <button 
            id="close-dictionary-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="p-5 border-b border-slate-800 bg-slate-900/50 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              id="search-concept-input"
              type="text"
              placeholder="Pesquisar conceito, termo ou exemplo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm outline-none transition text-white"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                id={`filter-cat-${category.toLowerCase()}`}
                onClick={() => setActiveCategory(category as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                  activeCategory === category
                    ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/10"
                    : "bg-slate-800 hover:bg-slate-755 text-slate-300 border border-slate-700/60"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Concepts List Grid */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4 bg-slate-950/20 max-h-[50vh]">
          {filteredConcepts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredConcepts.map((concept, index) => (
                <div 
                  key={index}
                  id={`concept-card-${concept.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="p-4.5 rounded-xl bg-slate-800/50 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition"
                >
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-white text-base">{concept.title}</h3>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-semibold uppercase">
                        {concept.category}
                      </span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">{concept.definition}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-700/50 bg-emerald-500/5 -mx-4.5 -mb-4.5 p-4 rounded-b-xl flex gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="font-semibold text-emerald-400">Na prática (FreshMix):</span>{" "}
                      <span className="text-slate-300 italic">{concept.example}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <HelpCircle className="w-12 h-12 text-slate-600 mx-auto" />
              <h4 className="text-slate-300 font-bold">Nenhum conceito encontrado</h4>
              <p className="text-xs text-slate-500">Tente buscar por termos mais genéricos como "Preço", "Produto" ou "Marca".</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950/40 border-t border-slate-800 text-center text-xs text-slate-400 font-mono">
          "A melhor propaganda é um cliente satisfeito." – Philip Kotler
        </div>
      </div>
    </div>
  );
}
