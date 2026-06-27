/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameState, PlayerDecisions, Campaign, RandomEvent, WeekHistory, DecisionPreco, DecisionPropaganda, DecisionProduto, DecisionPromoModel, DecisionPublicoAlvo, DecisionAtendimento } from "../types";

export function calculateWeekResult(
  currentState: GameState,
  decisions: PlayerDecisions,
  campaign: Campaign,
  event: RandomEvent | null,
  selectedEventOption: number | null
): WeekHistory {
  // 1. Base states
  const clientsBefore = currentState.clients;
  const moneyBefore = currentState.money;
  const reputationBefore = currentState.reputation;
  const satisfactionBefore = currentState.satisfaction;

  let scoreTotal = 0;
  let conceptsUsed: string[] = ["Mix de Marketing (4Ps)", "Tomada de Decisão"];

  // 2. Base costs configuration
  let rentCost = 300;
  // If player hired a employee in the past, salaries cost is higher but helps manage more clients
  const employeeCount = currentState.history.filter(h => h.decisions.atendimento === DecisionAtendimento.CONTRATAR_FUNC).length + 1;
  let salariesCost = employeeCount * 100;
  let baseCosts = rentCost + salariesCost;

  // Let's calculate cost of choices
  let propagandaCost = 0;
  switch (decisions.propaganda) {
    case DecisionPropaganda.PANFLETAGEM: propagandaCost = 80; break;
    case DecisionPropaganda.JORNAL: propagandaCost = 120; break;
    case DecisionPropaganda.FACEBOOK: propagandaCost = 150; break;
    case DecisionPropaganda.RADIO: propagandaCost = 180; break;
    case DecisionPropaganda.INSTAGRAM: propagandaCost = 200; break;
    case DecisionPropaganda.TIKTOK: propagandaCost = 250; break;
    case DecisionPropaganda.OUTDOOR: propagandaCost = 350; break;
    case DecisionPropaganda.YOUTUBE: propagandaCost = 300; break;
    case DecisionPropaganda.INFLUENCIADOR: propagandaCost = 450; break;
    case DecisionPropaganda.TV: propagandaCost = 600; break;
  }

  let produtoCost = 0;
  switch (decisions.produto) {
    case DecisionProduto.MELHORAR_QUALIDADE: produtoCost = 350; break;
    case DecisionProduto.CRIAR_SABOR: produtoCost = 250; break;
    case DecisionProduto.MUDAR_EMBALAGEM: produtoCost = 150; break;
    case DecisionProduto.NAO_INVESTIR: produtoCost = 0; break;
  }

  let promoCost = 0;
  switch (decisions.promo) {
    case DecisionPromoModel.BRINDE: promoCost = 100; break;
    case DecisionPromoModel.FIDELIDADE: promoCost = 120; break;
    case DecisionPromoModel.FRETE_GRATIS: promoCost = 80; break;
    case DecisionPromoModel.CASHBACK: promoCost = 150; break;
    default: promoCost = 0;
  }

  let atendimentoCost = 0;
  switch (decisions.atendimento) {
    case DecisionAtendimento.TREINAR_EQUIPE: atendimentoCost = 250; break;
    case DecisionAtendimento.CONTRATAR_FUNC: atendimentoCost = 400; break;
    case DecisionAtendimento.AUTOMATIZAR: atendimentoCost = 500; break;
    case DecisionAtendimento.NAO_FAZER_NADA: atendimentoCost = 0; break;
  }

  let pesquisaCost = decisions.pesquisaMercado ? 300 : 0;

  let decisionCosts = propagandaCost + produtoCost + promoCost + atendimentoCost + pesquisaCost;
  let totalCostsBeforeSales = baseCosts + decisionCosts;

  // 3. Multipliers & Score Calculations from decisions
  let clientsDelta = 0;
  let reputationDelta = 0;
  let satisfactionDelta = 0;
  let pricePerUnit = 10; // medium

  // Feedback components
  let feedbackPreco = "";
  let feedbackPropagandaTarget = "";
  let feedbackProduto = "";
  let feedbackPromo = "";
  let feedbackAtendimento = "";

  // 3.1 PRICE MATCH
  switch (decisions.preco) {
    case DecisionPreco.MUITO_BARATO:
      pricePerUnit = 5;
      clientsDelta += 15;
      satisfactionDelta += 15;
      reputationDelta -= 0.1; // cheap image
      scoreTotal += 1;
      feedbackPreco = "Você escolheu um preço 'Muito barato' (R$ 5). Isso atraiu muitos curiosos e aumentou a satisfação imediata.";
      if (campaign.type === "preco_sensivel" || campaign.type === "crise") {
        clientsDelta += 18;
        scoreTotal += 3;
        feedbackPreco += " Como o mercado estava extremamente sensível a preço devido à campanha, essa escolha foi um golaço estratégico!";
        conceptsUsed.push("Preço", "Sensibilidade ao Preço");
      } else if (campaign.type === "qualidade") {
        clientsDelta -= 8;
        reputationDelta -= 0.3;
        scoreTotal -= 2;
        feedbackPreco += " No entanto, a campanha da semana exigia qualidade 'Premium'. Vender muito barato gerou desconfiança e prejudicou sua reputação.";
        conceptsUsed.push("Valor Percebido", "Posicionamento");
      }
      break;

    case DecisionPreco.BARATO:
      pricePerUnit = 7;
      clientsDelta += 8;
      satisfactionDelta += 8;
      scoreTotal += 2;
      feedbackPreco = "Você definiu o preço como 'Barato' (R$ 7). É uma boa estratégia para ganhar volume de vendas rapidamente.";
      if (campaign.type === "preco_sensivel" || campaign.type === "crise" || campaign.type === "concorrente") {
        clientsDelta += 10;
        scoreTotal += 2;
        feedbackPreco += " Alinhou-se perfeitamente com a necessidade dos clientes nesta semana!";
        conceptsUsed.push("Preço", "Vantagem Competitiva");
      }
      break;

    case DecisionPreco.MEDIO:
      pricePerUnit = 10;
      clientsDelta += 2;
      satisfactionDelta += 2;
      scoreTotal += 2;
      feedbackPreco = "O preço ficou na média de mercado (R$ 10). Uma escolha equilibrada e segura para a FreshMix.";
      if (campaign.type === "preco_sensivel" || campaign.type === "crise") {
        clientsDelta -= 2;
        feedbackPreco += " Mas com o cenário de crise/preço sensível, alguns clientes preferiram economizar no concorrente.";
      }
      break;

    case DecisionPreco.CARO:
      pricePerUnit = 14;
      clientsDelta -= 5;
      reputationDelta += 0.3;
      satisfactionDelta -= 5;
      scoreTotal += 1;
      feedbackPreco = "Sua decisão de preço foi 'Caro' (R$ 14). Isso aumentou sua reputação de exclusividade, mas limitou a quantidade de compradores.";
      if (campaign.type === "qualidade") {
        clientsDelta += 12; // Quality buyers are attracted
        reputationDelta += 0.4;
        scoreTotal += 3;
        feedbackPreco += " Excelente! Os clientes buscavam qualidade premium nesta semana e pagaram com prazer pela excelência.";
        conceptsUsed.push("Posicionamento", "Valor Percebido");
      } else if (campaign.type === "preco_sensivel" || campaign.type === "crise") {
        clientsDelta -= 15;
        satisfactionDelta -= 15;
        scoreTotal -= 3;
        feedbackPreco += " Infelizmente, sob recessão ou mercado sensível, cobrar caro afastou a maioria do seu público.";
        conceptsUsed.push("Elasticidade-Preço");
      }
      break;

    case DecisionPreco.MUITO_CARO:
      pricePerUnit = 18;
      clientsDelta -= 12;
      reputationDelta += 0.5;
      satisfactionDelta -= 12;
      scoreTotal += 0;
      feedbackPreco = "Preço 'Muito caro' (R$ 18). Você está buscando um posicionamento altamente elitizado para a FreshMix.";
      if (campaign.type === "qualidade" && reputationBefore >= 3.0) {
        clientsDelta += 8;
        scoreTotal += 3;
        feedbackPreco += " Graças à sua alta reputação e ao foco em qualidade da semana, seu público de elite pagou feliz!";
        conceptsUsed.push("Branding", "Segmentação Premium");
      } else {
        clientsDelta -= 18;
        satisfactionDelta -= 10;
        scoreTotal -= 2;
        feedbackPreco += " Os clientes acharam um absurdo pagar R$ 18 por um suco. Suas vendas sofreram uma queda brusca.";
      }
      break;
  }

  // 3.2 PROPAGANDA & TARGET MATCH (Segmentação)
  let isTargetMatch = false;
  let targetMultiplier = 1.0;

  // Let's calculate standard propaganda impact
  let propClients = 0;
  let propRep = 0;

  switch (decisions.propaganda) {
    case DecisionPropaganda.TIKTOK:
      propClients = 12;
      propRep = 0.1;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.JOVENS) {
        isTargetMatch = true;
        propClients += 15;
        scoreTotal += 4;
        feedbackPropagandaTarget = "Casamento perfeito! Divulgar no TikTok para Jovens gerou um engajamento estrondoso. Seus vídeos de sucos decorados viralizaram.";
        conceptsUsed.push("Segmentação de Mercado", "Marketing Digital");
      } else if (decisions.publicoAlvo === DecisionPublicoAlvo.IDOSOS) {
        propClients -= 8;
        scoreTotal -= 2;
        feedbackPropagandaTarget = "Incompatibilidade grave! Idosos raramente usam o TikTok para comprar sucos. Sua verba de marketing foi praticamente desperdiçada.";
      } else {
        feedbackPropagandaTarget = "Você investiu no TikTok. Houve um bom retorno de cliques, mas o público-alvo escolhido poderia ter sido mais específico.";
      }
      break;

    case DecisionPropaganda.INSTAGRAM:
      propClients = 10;
      propRep = 0.2;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.JOVENS || decisions.publicoAlvo === DecisionPublicoAlvo.FITNESS || decisions.publicoAlvo === DecisionPublicoAlvo.ATLETAS) {
        isTargetMatch = true;
        propClients += 12;
        scoreTotal += 3;
        feedbackPropagandaTarget = "Belo acerto! O Instagram alcançou em cheio as pessoas interessadas em estética e vida saudável, ansiosas por provar os sucos FreshMix.";
        conceptsUsed.push("Marketing Digital", "Público-Alvo");
      } else if (decisions.publicoAlvo === DecisionPublicoAlvo.IDOSOS) {
        propClients -= 5;
        scoreTotal -= 1;
        feedbackPropagandaTarget = "Retorno abaixo do esperado. Idosos não responderam muito bem aos posts patrocinados no Instagram.";
      } else {
        feedbackPropagandaTarget = "O Instagram trouxe clientes interessados nas fotos dos sucos naturais da FreshMix.";
      }
      break;

    case DecisionPropaganda.INFLUENCIADOR:
      propClients = 18;
      propRep = 0.3;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.JOVENS || decisions.publicoAlvo === DecisionPublicoAlvo.FITNESS) {
        isTargetMatch = true;
        propClients += 18;
        scoreTotal += 4;
        feedbackPropagandaTarget = "Marketing de Influência brilhante! O público comprou a recomendação do influenciador, associando FreshMix a estilo de vida saudável.";
        conceptsUsed.push("Marketing de Influência", "Valor Percebido");
      } else if (decisions.publicoAlvo === DecisionPublicoAlvo.IDOSOS) {
        propClients -= 10;
        scoreTotal -= 2;
        feedbackPropagandaTarget = "Público desalinhado! Idosos não costumam seguir os influenciadores de dancinha ou fitness que você contratou.";
      } else {
        feedbackPropagandaTarget = "O influenciador divulgou a marca para seus seguidores, trazendo novos clientes curiosos.";
      }
      break;

    case DecisionPropaganda.RADIO:
      propClients = 6;
      propRep = 0.3;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.IDOSOS || decisions.publicoAlvo === DecisionPublicoAlvo.FAMILIAS) {
        isTargetMatch = true;
        propClients += 10;
        scoreTotal += 3;
        feedbackPropagandaTarget = "Ótimo canal! Clientes tradicionais e idosos escutam rádio local e adoraram o jingle cativante da FreshMix.";
        conceptsUsed.push("Marketing Tradicional", "Recall de Marca");
      } else if (decisions.publicoAlvo === DecisionPublicoAlvo.JOVENS) {
        propClients -= 5;
        scoreTotal -= 2;
        feedbackPropagandaTarget = "Grande erro de praça de comunicação! Jovens escutam streaming de música, não rádio AM/FM comercial. Retorno quase zero.";
      } else {
        feedbackPropagandaTarget = "Anunciar na rádio gerou uma presença de marca tradicional simpática no bairro.";
      }
      break;

    case DecisionPropaganda.TV:
      propClients = 25;
      propRep = 0.5;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.FAMILIAS || decisions.publicoAlvo === DecisionPublicoAlvo.ADULTOS) {
        isTargetMatch = true;
        propClients += 12;
        scoreTotal += 3;
        feedbackPropagandaTarget = "Alcance gigantesco! Anunciar na TV local colocou a FreshMix no almoço das famílias. A marca ganhou peso de grife.";
        conceptsUsed.push("Marketing de Massa", "Branding");
      } else {
        feedbackPropagandaTarget = "O anúncio em TV deu ótima visibilidade geral, mas o custo altíssimo reduziu sua margem líquida nesta semana.";
      }
      break;

    case DecisionPropaganda.FACEBOOK:
      propClients = 8;
      propRep = 0.1;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.ADULTOS || decisions.publicoAlvo === DecisionPublicoAlvo.FAMILIAS) {
        isTargetMatch = true;
        propClients += 8;
        scoreTotal += 3;
        feedbackPropagandaTarget = "Boa segmentação demográfica. O Facebook funciona muito bem para adultos e pais de família na sua região.";
        conceptsUsed.push("Segmentação de Mercado");
      } else if (decisions.publicoAlvo === DecisionPublicoAlvo.JOVENS) {
        propClients -= 4;
        scoreTotal -= 1;
        feedbackPropagandaTarget = "Os jovens abandonaram o Facebook. Seu investimento não gerou conexão com esse grupo.";
      } else {
        feedbackPropagandaTarget = "Anunciar no Facebook ajudou a consolidar clientes do bairro.";
      }
      break;

    case DecisionPropaganda.YOUTUBE:
      propClients = 10;
      propRep = 0.2;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.JOVENS || decisions.publicoAlvo === DecisionPublicoAlvo.ATLETAS) {
        isTargetMatch = true;
        propClients += 10;
        scoreTotal += 3;
        feedbackPropagandaTarget = "Vídeos explicativos dos benefícios dos sucos no YouTube atraíram atletas e jovens engajados em nutrição.";
      } else {
        feedbackPropagandaTarget = "A campanha no YouTube ajudou a fixar a marca com belos comerciais em vídeo.";
      }
      break;

    case DecisionPropaganda.PANFLETAGEM:
      propClients = 5;
      propRep = 0.05;
      if (decisions.publicoAlvo === DecisionPublicoAlvo.FAMILIAS || campaign.type === "feriado") {
        isTargetMatch = true;
        propClients += 8;
        scoreTotal += 2;
        feedbackPropagandaTarget = "A panfletagem física no parque perto da FreshMix funcionou muito bem, especialmente com as famílias passeando.";
        conceptsUsed.push("Marketing Local");
      } else {
        feedbackPropagandaTarget = "A panfletagem trouxe alguns clientes locais, mas gera bastante desperdício de papel e baixa conversão digital.";
      }
      break;

    default:
      propClients = 6;
      propRep = 0.1;
      feedbackPropagandaTarget = "A propaganda escolhida gerou um retorno mediano de novos clientes.";
  }

  // Apply Campaign Multipliers for Propaganda
  if (campaign.type === "digital") {
    if (decisions.propaganda === DecisionPropaganda.TIKTOK || 
        decisions.propaganda === DecisionPropaganda.INSTAGRAM || 
        decisions.propaganda === DecisionPropaganda.INFLUENCIADOR) {
      propClients *= 2.0;
      scoreTotal += 3;
      feedbackPropagandaTarget += " O boom do TikTok potencializou exponencialmente sua campanha digital!";
    } else {
      propClients *= 0.5;
      scoreTotal -= 1;
      feedbackPropagandaTarget += " Como o mercado estava super focado no digital, sua mídia analógica teve baixíssimo impacto.";
    }
  } else if (campaign.type === "feriado" && decisions.propaganda === DecisionPropaganda.PANFLETAGEM) {
    propClients *= 2.0;
    scoreTotal += 2;
  }

  clientsDelta += propClients;
  reputationDelta += propRep;

  // 3.3 PRODUCT INVESTMENTS
  switch (decisions.produto) {
    case DecisionProduto.MELHORAR_QUALIDADE:
      reputationDelta += 0.4;
      satisfactionDelta += 15;
      clientsDelta += 5;
      scoreTotal += 2;
      feedbackProduto = "Investir em 'Melhorar qualidade' (R$ 350) aumentou as notas de reputação do estabelecimento.";
      if (campaign.type === "qualidade") {
        reputationDelta += 0.4;
        satisfactionDelta += 10;
        scoreTotal += 3;
        feedbackProduto += " Excelente timing! O público estava sedento por sucos puros de verdade e recompensou sua atitude.";
        conceptsUsed.push("Diferenciação de Produto", "Qualidade");
      }
      break;

    case DecisionProduto.CRIAR_SABOR:
      clientsDelta += 15;
      satisfactionDelta += 10;
      scoreTotal += 3;
      feedbackProduto = "Criar um novo sabor de suco (R$ 250) renovou seu cardápio e gerou curiosidade imediata no público.";
      if (campaign.type === "fitness" && (decisions.publicoAlvo === DecisionPublicoAlvo.FITNESS || decisions.publicoAlvo === DecisionPublicoAlvo.ATLETAS)) {
        clientsDelta += 15;
        scoreTotal += 3;
        feedbackProduto += " Seu novo suco energético detox casou perfeitamente com a febre fitness da semana!";
        conceptsUsed.push("Inovação de Produto", "Extensão de Linha");
      }
      break;

    case DecisionProduto.MUDAR_EMBALAGEM:
      reputationDelta += 0.3;
      satisfactionDelta += 5;
      scoreTotal += 2;
      feedbackProduto = "Você reformulou o design visual das garrafas (R$ 150). O suco FreshMix agora parece muito mais profissional.";
      conceptsUsed.push("Embalagem", "Branding");
      break;

    case DecisionProduto.NAO_INVESTIR:
      feedbackProduto = "Você optou por não investir em melhorias de produto nesta semana, economizando recursos importantes.";
      if (campaign.type === "qualidade") {
        reputationDelta -= 0.3;
        satisfactionDelta -= 10;
        scoreTotal -= 2;
        feedbackProduto += " Porém, com os clientes exigindo alto padrão, sua estagnação gerou reclamações.";
      }
      break;
  }

  // 3.4 PROMOTION
  switch (decisions.promo) {
    case DecisionPromoModel.DESCONTO_10:
      clientsDelta += 10;
      satisfactionDelta += 8;
      scoreTotal += 2;
      feedbackPromo = "A promoção de Desconto de 10% aumentou o giro de caixa.";
      if (campaign.type === "preco_sensivel" || campaign.type === "crise") {
        clientsDelta += 12;
        scoreTotal += 2;
        feedbackPromo += " Em tempos difíceis, os clientes correram para aproveitar o abatimento!";
        conceptsUsed.push("Promoção de Vendas");
      }
      break;

    case DecisionPromoModel.LEVE_2_PAGUE_1:
      clientsDelta += 16;
      satisfactionDelta += 15;
      scoreTotal += 3;
      feedbackPromo = "A tática agressiva 'Leve 2 pague 1' trouxe filas para a FreshMix.";
      if (campaign.type === "concorrente" || campaign.type === "preco_sensivel") {
        clientsDelta += 10;
        scoreTotal += 2;
        feedbackPromo += " Você anulou totalmente a atratividade da concorrência com este super desconto de volume.";
        conceptsUsed.push("Promoção de Vendas", "Combate de Concorrente");
      }
      break;

    case DecisionPromoModel.BRINDE:
      clientsDelta += 8;
      satisfactionDelta += 10;
      scoreTotal += 2;
      feedbackPromo = "Oferecer um Brinde simpático (R$ 100) divertiu muito as crianças e famílias.";
      if (decisions.publicoAlvo === DecisionPublicoAlvo.CRIANCAS || decisions.publicoAlvo === DecisionPublicoAlvo.FAMILIAS) {
        clientsDelta += 10;
        scoreTotal += 2;
        feedbackPromo += " Excelente sintonia com seu público escolhido!";
      }
      break;

    case DecisionPromoModel.FIDELIDADE:
      clientsDelta += 5; // represents retention
      satisfactionDelta += 12;
      reputationDelta += 0.2;
      scoreTotal += 3;
      feedbackPromo = "Você lançou o Programa de Fidelidade (R$ 120). Os clientes regulares agora acumulam pontos para ganhar sucos grátis.";
      conceptsUsed.push("Fidelização", "CRM", "Valor do Tempo de Vida do Cliente (LTV)");
      if (campaign.type === "concorrente") {
        clientsDelta += 10;
        scoreTotal += 2;
        feedbackPromo += " Isso blindou seus clientes recorrentes das ofertas agressivas do rival.";
      }
      break;

    case DecisionPromoModel.FRETE_GRATIS:
      clientsDelta += 6;
      satisfactionDelta += 8;
      scoreTotal += 2;
      feedbackPromo = "Oferecer Frete Grátis (R$ 80) impulsionou os pedidos de delivery feitos por telefone e WhatsApp.";
      break;

    case DecisionPromoModel.CASHBACK:
      clientsDelta += 8;
      satisfactionDelta += 12;
      scoreTotal += 3;
      feedbackPromo = "Adotar Cashback (R$ 150) incentivou o retorno rápido dos clientes para gastar o saldo acumulado.";
      conceptsUsed.push("Marketing de Incentivo");
      break;

    case DecisionPromoModel.NENHUMA:
      feedbackPromo = "Sem promoções ativas nesta rodada. Isso protegeu totalmente as margens de lucro de cada garrafa.";
      if (campaign.type === "concorrente") {
        clientsDelta -= 6;
        satisfactionDelta -= 5;
        feedbackPromo += " Mas o concorrente agressivo acabou roubando parte de seus fregueses.";
      }
      break;
  }

  // 3.5 CUSTOMER SERVICE (Atendimento)
  switch (decisions.atendimento) {
    case DecisionAtendimento.TREINAR_EQUIPE:
      reputationDelta += 0.3;
      satisfactionDelta += 12;
      scoreTotal += 3;
      feedbackAtendimento = "O treinamento da equipe (R$ 250) refletiu em sorrisos e agilidade na entrega. Feedback excelente!";
      conceptsUsed.push("Marketing de Serviços", "Satisfação do Cliente");
      break;

    case DecisionAtendimento.CONTRATAR_FUNC:
      satisfactionDelta += 10;
      clientsDelta += 5; // can manage more volume
      scoreTotal += 2;
      feedbackAtendimento = "Contratar mais um funcionário (R$ 400) eliminou as filas da loja física, tornando o serviço super confortável.";
      conceptsUsed.push("Gestão de Capacidade");
      break;

    case DecisionAtendimento.AUTOMATIZAR:
      satisfactionDelta += 15;
      scoreTotal += 3;
      feedbackAtendimento = "A automatização do atendimento (R$ 500) via Totem/WhatsApp agilizou os pedidos e reduziu erros.";
      conceptsUsed.push("Inovação em Serviços");
      break;

    case DecisionAtendimento.NAO_FAZER_NADA:
      feedbackAtendimento = "Nenhum investimento em atendimento nesta semana.";
      // Penalty if client base is huge and no staff
      if (clientsBefore > 150 && employeeCount < 2) {
        satisfactionDelta -= 12;
        feedbackAtendimento += " As filas ficaram longas e alguns clientes foram embora frustrados com a lentidão.";
      }
      break;
  }

  // 4. RANDOM EVENT RESOLUTION
  let eventFeedbackText = "";
  if (event && selectedEventOption !== null) {
    const option = event.options[selectedEventOption];
    eventFeedbackText = `\n\n📌 EVENTO: ${event.title}\nSua escolha: "${option.text}".\nResultado: ${option.feedback}`;
    
    // Apply event effects
    if (option.impact.money) {
      // If it is negative, it's a cost. If positive, it is added.
      totalCostsBeforeSales -= option.impact.money > 0 ? option.impact.money : 0; // if it's positive revenue, we will handle it, otherwise it is extra cost
      if (option.impact.money < 0) {
        decisionCosts += Math.abs(option.impact.money); // add to decision costs
      }
    }
    if (option.impact.clients) clientsDelta += option.impact.clients;
    if (option.impact.reputation) reputationDelta += option.impact.reputation;
    if (option.impact.satisfaction) satisfactionDelta += option.impact.satisfaction;
    if (option.impact.xp) scoreTotal += Math.floor(option.impact.xp / 10);
  }

  // 5. CALCULATE SALES & BALANCES
  // Final Clients Calculation (bounded)
  let clientsAfter = Math.max(10, clientsBefore + clientsDelta);
  
  // Sales revenue calculation:
  // Each client buys an average of 1.6 juices per week.
  const basePurchaseRate = 1.6;
  const satisfactionMultiplier = 0.5 + (satisfactionBefore / 100); // ranges from 0.5 to 1.5
  const reputationMultiplier = 0.6 + (reputationBefore / 5) * 0.4; // ranges from 0.6 to 1.0

  let totalSalesVolume = Math.round(clientsAfter * basePurchaseRate * satisfactionMultiplier * reputationMultiplier);
  
  // Apply promotion price reductions
  let actualPrice = pricePerUnit;
  if (decisions.promo === DecisionPromoModel.DESCONTO_10) {
    actualPrice *= 0.90;
  } else if (decisions.promo === DecisionPromoModel.LEVE_2_PAGUE_1) {
    actualPrice *= 0.75; // average price drops since buy 2 pay 1 is like 25%-30% off average basket
  }

  let revenue = Math.round(totalSalesVolume * actualPrice);

  // If we had a positive cash flow from event, add to revenue
  if (event && selectedEventOption !== null) {
    const opt = event.options[selectedEventOption];
    if (opt.impact.money && opt.impact.money > 0) {
      revenue += opt.impact.money;
    }
  }

  // Cost of goods sold (COGS): Juice ingredients cost about R$ 2.5 per sold unit
  let ingredientCostPerUnit = 2.5;
  // If improved quality is active, raw materials cost slightly more (R$ 3.0)
  if (decisions.produto === DecisionProduto.MELHORAR_QUALIDADE) {
    ingredientCostPerUnit = 3.2;
  }
  let cogs = Math.round(totalSalesVolume * ingredientCostPerUnit);

  let finalCosts = baseCosts + decisionCosts + cogs;
  
  // If we had an event penalty cost, add it
  if (event && selectedEventOption !== null) {
    const opt = event.options[selectedEventOption];
    if (opt.impact.money && opt.impact.money < 0) {
      finalCosts += Math.abs(opt.impact.money);
    }
  }

  let profit = revenue - finalCosts;
  let moneyAfter = Math.round(moneyBefore + profit);

  // Reputation & Satisfaction bounds
  let reputationAfter = Math.min(5.0, Math.max(1.0, parseFloat((reputationBefore + reputationDelta).toFixed(2))));
  let satisfactionAfter = Math.min(100, Math.max(20, satisfactionBefore + satisfactionDelta));

  // XP calculation
  // Let's base it on score match + survival bonus
  let baseXP = Math.max(20, scoreTotal * 15);
  // Cap XP gained to realistic numbers
  let xpGained = Math.min(250, Math.max(30, baseXP));

  // Adjust for double/triple match multipliers
  if (scoreTotal >= 9) {
    xpGained += 50; // extra bonus
  }

  // 6. COMPOSE SUMMARY FEEDBACK TEXT
  let textFeedback = `${feedbackPreco} ${feedbackPropagandaTarget} ${feedbackProduto} ${feedbackPromo} ${feedbackAtendimento}${eventFeedbackText}\n\n`;
  
  if (profit > 1500) {
    textFeedback += `🎉 Fantástico! Sua estratégia de marketing gerou um volume espetacular de vendas, resultando em um superávit líquido de R$ ${profit.toLocaleString("pt-BR")}. FreshMix está crescendo em ritmo acelerado!`;
  } else if (profit > 0) {
    textFeedback += `📈 Bom trabalho! Você manteve as contas no azul com um lucro de R$ ${profit.toLocaleString("pt-BR")}. O saldo final está seguro e a operação está sustentável.`;
  } else {
    textFeedback += `⚠️ Cuidado! Suas despesas semanais superaram as receitas, gerando um prejuízo de R$ ${Math.abs(profit).toLocaleString("pt-BR")}. É vital rever seu preço ou reduzir gastos promocionais na próxima rodada!`;
  }

  // Unique list of concepts
  conceptsUsed = Array.from(new Set(conceptsUsed));

  return {
    week: currentState.week,
    decisions,
    campaign,
    event,
    selectedEventOption,
    clientsBefore,
    clientsAfter,
    moneyBefore,
    moneyAfter,
    revenue,
    costs: finalCosts,
    profit,
    reputationBefore,
    reputationAfter,
    satisfactionBefore,
    satisfactionAfter,
    xpGained,
    textFeedback,
    conceptsUsed
  };
}
