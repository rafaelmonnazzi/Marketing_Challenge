/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { 
  DollarSign, Users, Award, Percent, Target, Heart, Search, HelpCircle, 
  ArrowRight, ShieldCheck, Newspaper, Tv, Radio, MessageSquare, Instagram, 
  Sparkles, Check, CheckCircle2, ChevronRight, Volume2
} from "lucide-react";
import { 
  PlayerDecisions, Campaign, DecisionPreco, DecisionPropaganda, 
  DecisionProduto, DecisionPromoModel, DecisionPublicoAlvo, DecisionAtendimento 
} from "../types";

interface DecisionFormProps {
  currentWeek: number;
  campaign: Campaign;
  researchTipActive: boolean; // did they buy research last week?
  playerMoney: number;
  onSubmitDecisions: (decisions: PlayerDecisions) => void;
}

export default function DecisionForm({
  currentWeek,
  campaign,
  researchTipActive,
  playerMoney,
  onSubmitDecisions
}: DecisionFormProps) {
  // Local state for decisions
  const [preco, setPreco] = useState<DecisionPreco>(DecisionPreco.MEDIO);
  const [propaganda, setPropaganda] = useState<DecisionPropaganda>(DecisionPropaganda.INSTAGRAM);
  const [produto, setProduto] = useState<DecisionProduto>(DecisionProduto.NAO_INVESTIR);
  const [promo, setPromo] = useState<DecisionPromoModel>(DecisionPromoModel.NENHUMA);
  const [publicoAlvo, setPublicoAlvo] = useState<DecisionPublicoAlvo>(DecisionPublicoAlvo.ADULTOS);
  const [atendimento, setAtendimento] = useState<DecisionAtendimento>(DecisionAtendimento.NAO_FAZER_NADA);
  const [pesquisaMercado, setPesquisaMercado] = useState<boolean>(false);

  // Active tab to make mobile navigation smoother if they want to step through
  const [activeTab, setActiveTab] = useState<"preco" | "produto" | "publico" | "propaganda" | "promo" | "atendimento" | "pesquisa">("preco");

  // Calculate total estimated expenses for this week
  const getPropagandaCost = (p: DecisionPropaganda) => {
    switch (p) {
      case DecisionPropaganda.PANFLETAGEM: return 80;
      case DecisionPropaganda.JORNAL: return 120;
      case DecisionPropaganda.FACEBOOK: return 150;
      case DecisionPropaganda.RADIO: return 180;
      case DecisionPropaganda.INSTAGRAM: return 200;
      case DecisionPropaganda.TIKTOK: return 250;
      case DecisionPropaganda.YOUTUBE: return 300;
      case DecisionPropaganda.OUTDOOR: return 350;
      case DecisionPropaganda.INFLUENCIADOR: return 450;
      case DecisionPropaganda.TV: return 600;
    }
  };

  const getProdutoCost = (pr: DecisionProduto) => {
    switch (pr) {
      case DecisionProduto.MELHORAR_QUALIDADE: return 350;
      case DecisionProduto.CRIAR_SABOR: return 250;
      case DecisionProduto.MUDAR_EMBALAGEM: return 150;
      case DecisionProduto.NAO_INVESTIR: return 0;
    }
  };

  const getPromoCost = (pm: DecisionPromoModel) => {
    switch (pm) {
      case DecisionPromoModel.BRINDE: return 100;
      case DecisionPromoModel.FIDELIDADE: return 120;
      case DecisionPromoModel.FRETE_GRATIS: return 80;
      case DecisionPromoModel.CASHBACK: return 150;
      default: return 0;
    }
  };

  const getAtendimentoCost = (at: DecisionAtendimento) => {
    switch (at) {
      case DecisionAtendimento.TREINAR_EQUIPE: return 250;
      case DecisionAtendimento.CONTRATAR_FUNC: return 400;
      case DecisionAtendimento.AUTOMATIZAR: return 500;
      case DecisionAtendimento.NAO_FAZER_NADA: return 0;
    }
  };

  const totalSelectedCosts = 
    getPropagandaCost(propaganda) + 
    getProdutoCost(produto) + 
    getPromoCost(promo) + 
    getAtendimentoCost(atendimento) + 
    (pesquisaMercado ? 300 : 0) + 
    400; // includes estimated shop fixed costs (rent + salary)

  const isOverbudget = totalSelectedCosts > playerMoney;

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitDecisions({
      preco,
      propaganda,
      produto,
      promo,
      publicoAlvo,
      atendimento,
      pesquisaMercado
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="decisions-view">
      <form onSubmit={handleFormSubmit} className="space-y-6">
        
        {/* Campaign Banner / Market Condition */}
        <div 
          id="campaign-banner" 
          className="p-5 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-slate-900/80 to-slate-900 border border-indigo-500/20 shadow-lg relative overflow-hidden"
        >
          {/* Decorative tag */}
          <div className="absolute top-0 right-0 bg-indigo-500 text-slate-950 px-4 py-1 text-[10px] font-black uppercase rounded-bl-xl tracking-wider">
            Campanha Ativa
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-indigo-400 font-mono flex items-center gap-1.5 uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-400" /> Cenário da Semana {currentWeek}
              </h2>
              <h3 className="text-xl font-black text-white font-sans">{campaign.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">{campaign.description}</p>
            </div>
          </div>

          {/* Research Tip Box */}
          {researchTipActive ? (
            <div 
              id="research-tip-box" 
              className="mt-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-xs sm:text-sm text-slate-200 flex gap-2.5 items-start animate-pulse"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-emerald-400 uppercase font-mono tracking-wide text-[11px] block mb-0.5">💡 Insight da sua Pesquisa de Mercado:</span>
                <span className="italic text-slate-300 font-medium">{campaign.tip}</span>
              </div>
            </div>
          ) : (
            <div className="mt-3 text-[11px] text-slate-500 font-mono italic">
              * Você não possui insights de Pesquisa de Mercado ativos. Contrate pesquisa nesta semana para receber dicas valiosas na próxima!
            </div>
          )}
        </div>

        {/* Wizard Navigation Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 overflow-x-auto scrollbar-none gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("preco")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "preco" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            Preço
          </button>
          
          <button
            type="button"
            onClick={() => setActiveTab("produto")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "produto" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Produto
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("publico")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "publico" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Target className="w-3.5 h-3.5 text-blue-400" />
            Público
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("propaganda")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "propaganda" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Volume2 className="w-3.5 h-3.5 text-pink-400" />
            Propaganda
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("promo")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "promo" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Percent className="w-3.5 h-3.5 text-yellow-400" />
            Promoção
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("atendimento")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "atendimento" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-red-400" />
            Atendimento
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pesquisa")}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
              activeTab === "pesquisa" ? "bg-slate-850 text-white border border-slate-700/60" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Search className="w-3.5 h-3.5 text-indigo-400" />
            Pesquisa
          </button>
        </div>

        {/* Content Wizard Body */}
        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6" id="wizard-body">
          
          {/* TAB 1: PREÇO */}
          {activeTab === "preco" && (
            <div className="space-y-4" id="section-preco">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Estratégia de Preço (O primeiro 'P' do Mix)</h3>
                <p className="text-xs text-slate-400">Defina o preço de venda de cada suco natural FreshMix. Lembre-se de alinhar com as tendências da semana!</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
                {[
                  { value: DecisionPreco.MUITO_BARATO, price: "R$ 5", clue: "Ganha clientes rapidamente, mas reduz a margem unitária drasticamente.", text: "Muito Barato" },
                  { value: DecisionPreco.BARATO, price: "R$ 7", clue: "Ajuda no ganho de escala e combate direto de concorrentes barateiros.", text: "Barato" },
                  { value: DecisionPreco.MEDIO, price: "R$ 10", clue: "Preço equilibrado padrão de mercado. Seguro para a maioria das rodadas.", text: "Preço Médio" },
                  { value: DecisionPreco.CARO, price: "R$ 14", clue: "Atrai clientes dispostos a pagar por qualidade, mas afasta públicos em recessão.", text: "Caro" },
                  { value: DecisionPreco.MUITO_CARO, price: "R$ 18", clue: "Posicionamento de altíssimo luxo. Exige excelente reputação de marca.", text: "Muito Caro" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setPreco(item.value)}
                    className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between h-40 ${
                      preco === item.value 
                        ? "bg-slate-800 border-emerald-500 ring-1 ring-emerald-500/20" 
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wide">{item.text}</span>
                      {preco === item.value && <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center"><Check className="w-3 h-3 text-slate-950 stroke-[3]" /></div>}
                    </div>
                    <div>
                      <div className="text-2xl font-black font-mono text-white mt-2">{item.price}</div>
                      <div className="text-[10px] text-slate-400 font-sans mt-2.5 leading-snug">{item.clue}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-850 text-xs text-slate-400 flex gap-2">
                <HelpCircle className="w-4.5 h-4.5 text-slate-500 shrink-0 mt-0.5" />
                <span><strong>Dica de Marketing:</strong> O preço define o seu Posicionamento. Preço muito baixo aumenta clientes, mas reduz lucro; preço alto gera exclusividade, mas exige Produto de altíssima qualidade.</span>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUTO */}
          {activeTab === "produto" && (
            <div className="space-y-4" id="section-produto">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Investimento em Produto (O segundo 'P' do Mix)</h3>
                <p className="text-xs text-slate-400">Qual inovação ou investimento você fará no suco FreshMix nesta semana?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {[
                  { value: DecisionProduto.MELHORAR_QUALIDADE, cost: 350, title: "Melhorar Qualidade", desc: "Comprar frutas 100% orgânicas de produtores artesanais.", impact: "+Reputação e Satisfação alta" },
                  { value: DecisionProduto.CRIAR_SABOR, cost: 250, title: "Criar Novo Sabor", desc: "Adicionar suco verde detox de couve e limão siciliano.", impact: "Gera curiosidade e atrai novos nichos" },
                  { value: DecisionProduto.MUDAR_EMBALAGEM, cost: 150, title: "Mudar Embalagem", desc: "Usar garrafas biodegradáveis elegantes e modernas.", impact: "+Branding e apelo visual premium" },
                  { value: DecisionProduto.NAO_INVESTIR, cost: 0, title: "Não Investir", desc: "Manter o cardápio e a qualidade tradicional nesta rodada.", impact: "Sem custos adicionais" }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setProduto(item.value)}
                    className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between h-44 ${
                      produto === item.value 
                        ? "bg-slate-800 border-purple-500 ring-1 ring-purple-500/20" 
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-xs font-bold font-mono text-purple-400 uppercase tracking-wide">Custo: R$ {item.cost}</span>
                      {produto === item.value && <div className="w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center"><Check className="w-3 h-3 text-slate-950 stroke-[3]" /></div>}
                    </div>
                    <div className="mt-2.5">
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-400 font-sans mt-1 leading-snug">{item.desc}</p>
                    </div>
                    <div className="text-[9px] text-purple-400 font-mono mt-3 uppercase font-bold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 max-w-fit">{item.impact}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PÚBLICO-ALVO */}
          {activeTab === "publico" && (
            <div className="space-y-4" id="section-publico">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Segmentação & Público-Alvo</h3>
                <p className="text-xs text-slate-400">Escolha para qual grupo específico de clientes você direcionará seu marketing e sua comunicação nesta rodada.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-2">
                {[
                  { value: DecisionPublicoAlvo.CRIANCAS, desc: "Foco em sucos doces com brindes colecionáveis." },
                  { value: DecisionPublicoAlvo.JOVENS, desc: "Focados em dancinhas, embalagens instagramáveis e TikTok." },
                  { value: DecisionPublicoAlvo.ADULTOS, desc: "Buscam praticidade para o lanche de trabalho." },
                  { value: DecisionPublicoAlvo.IDOSOS, desc: "Prezam por atendimento cortês e rádio tradicional." },
                  { value: DecisionPublicoAlvo.FAMILIAS, desc: "Sucos de 1 litro para consumo coletivo na mesa." },
                  { value: DecisionPublicoAlvo.ATLETAS, desc: "Buscam sucos energéticos pós-treino." },
                  { value: DecisionPublicoAlvo.FITNESS, desc: "Suco detox funcional sem adição de açúcar." },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setPublicoAlvo(item.value)}
                    className={`p-3 rounded-xl border text-left transition relative flex flex-col justify-between h-36 ${
                      publicoAlvo === item.value 
                        ? "bg-slate-800 border-blue-500 ring-1 ring-blue-500/20" 
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wide">Target</span>
                      {publicoAlvo === item.value && <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center"><Check className="w-2.5 h-2.5 text-slate-950 stroke-[3]" /></div>}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xs sm:text-sm mt-1">{item.value}</h4>
                      <p className="text-[10px] text-slate-400 font-sans mt-2.5 leading-snug">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PROPAGANDA */}
          {activeTab === "propaganda" && (
            <div className="space-y-4" id="section-propaganda">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Propaganda & Mídia (Promoção do Mix)</h3>
                <p className="text-xs text-slate-400">Selecione o veículo de mídia para veicular sua campanha comercial. Atenção: combine o canal com o seu Público-Alvo!</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
                {[
                  { value: DecisionPropaganda.PANFLETAGEM, cost: 80, desc: "Distribuição física nas ruas próximas à loja.", fit: "Ideal para públicos locais e famílias." },
                  { value: DecisionPropaganda.JORNAL, cost: 120, desc: "Anúncio nos classificados do diário do bairro.", fit: "Bom para idosos e adultos tradicionais." },
                  { value: DecisionPropaganda.FACEBOOK, cost: 150, desc: "Posts patrocinados em grupos e feed.", fit: "Excelente para pais de família e adultos." },
                  { value: DecisionPropaganda.RADIO, cost: 180, desc: "Jingle de 15 segundos no rádio AM/FM local.", fit: "Ótimo recall para motoristas e idosos." },
                  { value: DecisionPropaganda.INSTAGRAM, cost: 200, desc: "Stories e Reels impulsionados com belas fotos.", fit: "Muito forte para fitness, jovens e atletas." },
                  { value: DecisionPropaganda.TIKTOK, cost: 250, desc: "Vídeos engraçados e desafios de dancinha.", fit: "Insuperável para o público jovem." },
                  { value: DecisionPropaganda.YOUTUBE, cost: 300, desc: "Anúncio em vídeo antes de tutoriais de receitas.", fit: "Bom para atletas e jovens em geral." },
                  { value: DecisionPropaganda.OUTDOOR, cost: 350, desc: "Placa gigante na calçada em frente ao parque.", fit: "Alta visibilidade para motoristas no calor." },
                  { value: DecisionPropaganda.INFLUENCIADOR, cost: 450, desc: "Parceria com blogueiro fitness da cidade.", fit: "Retorno altíssimo com tendências virais." },
                  { value: DecisionPropaganda.TV, cost: 600, desc: "Comercial curto no telejornal do meio-dia.", fit: "Super alcance em massa para famílias." }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setPropaganda(item.value)}
                    className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between h-44 ${
                      propaganda === item.value 
                        ? "bg-slate-800 border-pink-500 ring-1 ring-pink-500/20" 
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-xs font-bold font-mono text-pink-400 uppercase tracking-wide">Custo: R$ {item.cost}</span>
                      {propaganda === item.value && <div className="w-4 h-4 rounded-full bg-pink-500 flex items-center justify-center"><Check className="w-3 h-3 text-slate-950 stroke-[3]" /></div>}
                    </div>
                    <div className="mt-2">
                      <h4 className="font-bold text-white text-sm">{item.value}</h4>
                      <p className="text-xs text-slate-400 font-sans mt-1 leading-snug">{item.desc}</p>
                    </div>
                    <div className="text-[10px] text-slate-300 italic font-sans leading-tight mt-2.5 bg-slate-950/40 p-2 rounded border border-slate-800/65">{item.fit}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PROMOÇÃO */}
          {activeTab === "promo" && (
            <div className="space-y-4" id="section-promo">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Promoção de Vendas</h3>
                <p className="text-xs text-slate-400">Ative gatilhos promocionais especiais para acelerar as vendas ou fidelizar compradores nesta rodada.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {[
                  { value: DecisionPromoModel.DESCONTO_10, cost: 0, title: "Desconto de 10%", desc: "Desconto de 10% no cardápio de sucos.", impact: "Atrai clientes sensíveis a preço." },
                  { value: DecisionPromoModel.LEVE_2_PAGUE_1, cost: 0, title: "Leve 2 pague 1", desc: "Leve 2 copos e pague apenas 1.", impact: "Giro super acelerado de vendas em feriados." },
                  { value: DecisionPromoModel.BRINDE, cost: 100, title: "Brinde Especial", desc: "Oferecer um canudo de bambu ou chaveiro FreshMix.", impact: "Aumenta muito a satisfação de crianças." },
                  { value: DecisionPromoModel.FIDELIDADE, cost: 120, title: "Programa Fidelidade", desc: "A cada 9 sucos comprados, ganhe o 10º grátis.", impact: "Retém clientes diante de concorrência forte." },
                  { value: DecisionPromoModel.FRETE_GRATIS, cost: 80, title: "Frete Grátis", desc: "Entrega gratuita para o bairro via WhatsApp.", impact: "Estimula pedidos de delivery." },
                  { value: DecisionPromoModel.CASHBACK, cost: 150, title: "Cashback Dinheiro de Volta", desc: "Devolve R$ 2 do valor para a próxima compra.", impact: "Fideliza e força o retorno do cliente." },
                  { value: DecisionPromoModel.NENHUMA, cost: 0, title: "Nenhuma Promoção", desc: "Preços normais cheios de cardápio.", impact: "Protege e maximiza a margem de lucro líquido." }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setPromo(item.value)}
                    className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between h-44 ${
                      promo === item.value 
                        ? "bg-slate-800 border-yellow-500 ring-1 ring-yellow-500/20" 
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-xs font-bold font-mono text-yellow-400 uppercase tracking-wide">Custo: R$ {item.cost}</span>
                      {promo === item.value && <div className="w-4 h-4 rounded-full bg-yellow-500 flex items-center justify-center"><Check className="w-3 h-3 text-slate-950 stroke-[3]" /></div>}
                    </div>
                    <div className="mt-2.5">
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-400 font-sans mt-1 leading-snug">{item.desc}</p>
                    </div>
                    <div className="text-[9px] text-yellow-400 font-mono mt-3 uppercase font-bold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20 max-w-fit">{item.impact}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: ATENDIMENTO */}
          {activeTab === "atendimento" && (
            <div className="space-y-4" id="section-atendimento">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Qualidade do Atendimento</h3>
                <p className="text-xs text-slate-400">Melhore as interações com o cliente e evite que a insatisfação com as filas arruíne sua marca!</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {[
                  { value: DecisionAtendimento.TREINAR_EQUIPE, cost: 250, title: "Treinar Equipe", desc: "Curso de atendimento cortês e vendas rápidas.", impact: "Eleva reputação e satisfação consideravelmente" },
                  { value: DecisionAtendimento.CONTRATAR_FUNC, cost: 400, title: "Contratar Funcionário", desc: "Colocar mais um atendente no balcão de sucos.", impact: "Elimina as filas e amplia capacidade de clientes" },
                  { value: DecisionAtendimento.AUTOMATIZAR, cost: 500, title: "Automatizar Loja", desc: "Totem de autoatendimento digital por QR code.", impact: "Agiliza pedidos e reduz desvios operacionais" },
                  { value: DecisionAtendimento.NAO_FAZER_NADA, cost: 0, title: "Não Fazer Nada", desc: "Manter equipe e processos exatamente como estão.", impact: "Sem custos imediatos" }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setAtendimento(item.value)}
                    className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between h-44 ${
                      atendimento === item.value 
                        ? "bg-slate-800 border-red-500 ring-1 ring-red-500/20" 
                        : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-xs font-bold font-mono text-red-400 uppercase tracking-wide">Custo: R$ {item.cost}</span>
                      {atendimento === item.value && <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center"><Check className="w-3 h-3 text-slate-950 stroke-[3]" /></div>}
                    </div>
                    <div className="mt-2.5">
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-400 font-sans mt-1 leading-snug">{item.desc}</p>
                    </div>
                    <div className="text-[9px] text-red-400 font-mono mt-3 uppercase font-bold bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 max-w-fit">{item.impact}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: PESQUISA DE MERCADO */}
          {activeTab === "pesquisa" && (
            <div className="space-y-4" id="section-pesquisa">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">Pesquisa de Mercado</h3>
                <p className="text-xs text-slate-400">Contrate uma agência local para coletar dados reais sobre o comportamento de compras da próxima semana.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setPesquisaMercado(true)}
                  className={`p-5 rounded-2xl border text-left transition relative flex flex-col justify-between h-48 ${
                    pesquisaMercado 
                      ? "bg-slate-800 border-indigo-500 ring-1 ring-indigo-500/20" 
                      : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wide">Custo: R$ 300</span>
                    {pesquisaMercado && <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center"><Check className="w-3.5 h-3.5 text-slate-950 stroke-[3]" /></div>}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Fazer Pesquisa de Mercado</h4>
                    <p className="text-xs text-slate-400 font-sans mt-1.5 leading-relaxed">Você gastará R$ 300 para entrevistar moradores. Isso desbloqueará a dica exata e os multiplicadores de bônus na próxima rodada!</p>
                  </div>
                  <div className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider font-mono bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/20 max-w-fit">Insight Garantido</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPesquisaMercado(false)}
                  className={`p-5 rounded-2xl border text-left transition relative flex flex-col justify-between h-48 ${
                    !pesquisaMercado 
                      ? "bg-slate-800 border-indigo-500 ring-1 ring-indigo-500/20" 
                      : "bg-slate-950/40 border-slate-850 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wide">Custo: R$ 0</span>
                    {!pesquisaMercado && <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center"><Check className="w-3.5 h-3.5 text-slate-950 stroke-[3]" /></div>}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Não Fazer Pesquisa</h4>
                    <p className="text-xs text-slate-400 font-sans mt-1.5 leading-relaxed">Economize seu caixa nesta rodada. Suas decisões na próxima semana serão baseadas em palpites e intuição pura.</p>
                  </div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-mono bg-slate-900 px-2.5 py-1 rounded border border-slate-800 max-w-fit">Economia Imediata</div>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Dashboard Actions / Cost calculations */}
        <div 
          id="decision-footer-summary" 
          className="p-5 rounded-2xl bg-slate-950 border border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xs font-semibold text-slate-400 uppercase font-mono">Estimativa de Investimento</h4>
            <div className="flex items-baseline justify-center sm:justify-start gap-1.5 flex-wrap">
              <span className={`text-xl font-bold font-mono ${isOverbudget ? "text-red-400" : "text-white"}`}>
                R$ {totalSelectedCosts.toLocaleString("pt-BR")}
              </span>
              <span className="text-xs text-slate-500 font-sans">
                (inclui R$ 400 de custos fixos operacionais)
              </span>
            </div>
            {isOverbudget && (
              <div id="overbudget-warning" className="text-[10px] font-bold text-red-400 animate-pulse uppercase tracking-wide">
                ⚠️ ALERTA: Custo total excede seu saldo de R$ {playerMoney}! Reduza despesas!
              </div>
            )}
          </div>

          <div className="flex gap-2.5 w-full sm:w-auto shrink-0">
            {/* Quick Helper to auto jump tabs if needed */}
            <button
              id="submit-choices-btn"
              type="submit"
              disabled={isOverbudget}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl text-slate-950 font-bold text-sm tracking-tight flex items-center justify-center gap-2 cursor-pointer transition ${
                isOverbudget 
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/30" 
                  : "bg-emerald-500 hover:bg-emerald-400 shadow-md shadow-emerald-500/15 active:scale-98"
              }`}
            >
              <span>Submeter Decisões</span>
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}
