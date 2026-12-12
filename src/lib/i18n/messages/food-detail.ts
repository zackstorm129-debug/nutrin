import type { AgeBand } from "@/content-schema/food";
import type { Msg, Msgs } from "../config";

/**
 * Food detail page (src/app/foods/[slug]/page.tsx). English question
 * headings interpolate the lowercased food name; zh uses the localized
 * name directly — the page computes the right `{name}` per locale.
 */
export const foodDetailMsgs = {
  metaTitle: {
    en: "{name} for babies — safe texture by age",
    zh: "宝宝吃{name}——按月龄的安全形态",
    pt: "{name} para bebês — textura segura por idade",
  },
  // FAQPage JSON-LD questions (structured data only, never rendered).
  faqServe: {
    en: "How do I serve {name} to a baby at {age}?",
    zh: "{age}的宝宝怎么吃{name}？",
    pt: "Como servir {name} pra um bebê de {age}?",
  },
  faqChoking: {
    en: "Is {name} a choking hazard for babies?",
    zh: "{name}对宝宝有窒息风险吗？",
    pt: "{name} é um risco de engasgo pra bebês?",
  },
  breadcrumbLabel: { en: "Breadcrumb", zh: "面包屑导航", pt: "Navegação" },
  breadcrumbFoods: { en: "Foods", zh: "食物库", pt: "Alimentos" },
  greatFirstFood: { en: "Great first food", zh: "优选第一口辅食", pt: "Ótimo primeiro alimento" },
  factAge: { en: "AGE", zh: "月龄", pt: "IDADE" },
  factAllergen: { en: "COMMON ALLERGEN", zh: "常见过敏原", pt: "ALÉRGENO COMUM" },
  factChoking: { en: "CHOKING RISK", zh: "窒息风险", pt: "RISCO DE ENGASGO" },
  factIron: { en: "IRON", zh: "铁", pt: "FERRO" },
  factGoodFor: { en: "GOOD FOR", zh: "营养亮点", pt: "BOM PARA" },
  monthsPlus: { en: "{n} months +", zh: "{n} 个月+", pt: "{n} meses +" },
  no: { en: "No", zh: "不是", pt: "Não" },
  chokingLow: { en: "Low", zh: "低", pt: "Baixo" },
  chokingLowNote: { en: "· prep still matters", zh: "· 处理方式仍然重要", pt: "· o preparo ainda importa" },
  chokingModerate: { en: "Moderate", zh: "中等", pt: "Moderado" },
  chokingHigh: { en: "High — prep is the fix", zh: "高——正确处理是关键", pt: "Alto — o preparo é a solução" },
  ironRich: { en: "Iron-rich", zh: "富含铁", pt: "Rico em ferro" },
  notIronRich: { en: "Not iron-rich", zh: "铁含量不高", pt: "Não é rico em ferro" },
  whenHeading: { en: "When can babies have {name}?", zh: "宝宝什么时候可以吃{name}？", pt: "Quando o bebê pode comer {name}?" },
  fromMonthsFirstPick: {
    en: "From {n} months (corrected age) — and it’s one of our curated great first foods.",
    zh: "从 {n} 个月起（按矫正月龄）——而且是我们精选的第一口辅食之一。",
    pt: "A partir de {n} meses (idade corrigida) — e é um dos nossos primeiros alimentos selecionados.",
  },
  fromMonthsDefault: {
    en: "From {n} months (corrected age), in the age-right form below.",
    zh: "从 {n} 个月起（按矫正月龄），按下方对应月龄的形态来喂。",
    pt: "A partir de {n} meses (idade corrigida), na forma certa pra idade, abaixo.",
  },
  serveHeading: { en: "How do I serve it at each age?", zh: "每个月龄该怎么喂？", pt: "Como servir em cada idade?" },
  textureHeading: { en: "How do I get the texture right?", zh: "怎么把质地做对？", pt: "Como acertar a textura?" },
  chokingHeading: { en: "Is {name} a choking hazard?", zh: "{name}有窒息风险吗？", pt: "{name} é um risco de engasgo?" },
  chokingFallback: {
    en: "Low risk in the forms above — shape and texture do the safety work. Any food can be a hazard served the wrong way, so match the form to your baby’s age.",
    zh: "按上面的形态来喂，风险很低——安全靠的正是形状和质地。任何食物做法不对都可能带来窒息风险，所以一定要按宝宝的月龄选对形态。",
    pt: "Risco baixo nas formas acima — o formato e a textura fazem a segurança. Qualquer alimento pode virar risco se servido do jeito errado, então combine a forma com a idade do bebê.",
  },
  highChokingTitle: { en: "High choking risk — prep matters", zh: "高窒息风险——处理方式很关键", pt: "Alto risco de engasgo — o preparo importa" },
  chokingCareTitle: { en: "Choking care", zh: "注意防窒息", pt: "Cuidado com engasgo" },
  allergenHeading: { en: "Is {name} a common allergen?", zh: "{name}是常见过敏原吗？", pt: "{name} é um alérgeno comum?" },
  commonAllergenLabel: { en: "Common allergen: {a}", zh: "常见过敏原：{a}", pt: "Alérgeno comum: {a}" },
  allergenBody: {
    en: "Yes — introduce it early in the day, alongside familiar foods, and watch for 2 hours.",
    zh: "是——建议在一天中较早的时段引入，搭配宝宝熟悉的食物，之后观察 2 小时。",
    pt: "Sim — introduza cedo no dia, junto com alimentos já conhecidos, e observe por 2 horas.",
  },
  allergenLink: { en: "See the {a} introduction program →", zh: "查看{a}引入计划 →", pt: "Ver o programa de introdução de {a} →" },
  watchHeading: { en: "Anything to watch for?", zh: "还有什么要注意的？", pt: "Algo pra ficar de olho?" },
  nutrientsHeading: { en: "What nutrients does it bring?", zh: "它能带来哪些营养？", pt: "Quais nutrientes ele traz?" },
  ironTipLabel: { en: "Iron tip: ", zh: "补铁小贴士：", pt: "Dica de ferro: " },
  ironTipBody: {
    en: "vitamin C boosts iron absorption — pair with ",
    zh: "维生素 C 能促进铁的吸收——可以搭配",
    pt: "a vitamina C ajuda a absorver o ferro — combine com ",
  },
  listSep: { en: ", ", zh: "、", pt: ", " },
  sentenceEnd: { en: ".", zh: "。", pt: "." },
  pairingsHeading: { en: "What does it go with?", zh: "它和什么搭配好？", pt: "Com o que ele combina?" },
  recipesHeading: { en: "Recipes that use it", zh: "用到它的食谱", pt: "Receitas que usam ele" },
  ironCTag: { en: "IRON+C", zh: "铁 + 维生素 C", pt: "FERRO+C" },
  logCta: { en: "+ Log {name}", zh: "+ 记录{name}", pt: "+ Registrar {name}" },
  receiptsLabel: {
    en: "RECEIPTS — EVERY CLAIM TRACES TO A FREE PRIMARY SOURCE",
    zh: "出处——每一条建议都能追溯到免费的一手权威来源",
    pt: "FONTES — CADA AFIRMAÇÃO VEM DE UMA FONTE PRIMÁRIA GRATUITA",
  },
  disclaimer: {
    en: "Educational guidance, not medical advice. Every baby develops differently — when in doubt, ask your pediatrician.",
    zh: "以上内容为教育性指导，不构成医疗建议。每个宝宝的发育节奏都不一样——拿不准时，请咨询儿科医生。",
    pt: "Orientação educativa, não é conselho médico. Cada bebê se desenvolve de um jeito — na dúvida, pergunte ao pediatra.",
  },
} satisfies Msgs;

/** Prep-band tabs client component (src/app/foods/[slug]/PrepBands.tsx). */
export const prepBandsMsgs = {
  ageBands: { en: "Age bands", zh: "月龄段", pt: "Faixas de idade" },
  safeFormAt: { en: "Safe form at {band}", zh: "{band}的安全形态", pt: "Forma segura aos {band}" },
  passFailTag: { en: "PASS / FAIL", zh: "合格测试", pt: "PASSA / NÃO PASSA" },
  passFailSr: { en: "Pass/fail test: ", zh: "合格测试：", pt: "Teste passa/não passa: " },
  whyThisForm: { en: "Why this form: ", zh: "为什么是这种形态：", pt: "Por que essa forma: " },
  howToPrepare: { en: "How to prepare", zh: "制作步骤", pt: "Como preparar" },
  commonMistakes: { en: "Common mistakes", zh: "常见错误", pt: "Erros comuns" },
  howMuch: { en: "How much?", zh: "吃多少？", pt: "Quanto?" },
  amountsNote: {
    en: "Amounts are starting points, not targets — watch the baby, not the numbers.",
    zh: "分量只是参考起点，不是任务指标——多看宝宝的状态，别盯着数字。",
    pt: "As quantidades são um ponto de partida, não uma meta — observe o bebê, não os números.",
  },
} satisfies Msgs;

/**
 * Prep-band tab chips use a compact mono style ("6–8 MO") that differs from
 * the app-wide `bandLabel` ("6–8 months"), so the en values stay pinned here.
 */
export const PREP_TAB_MSGS: Record<AgeBand, Msg> = {
  "6-8m": { en: "6–8 MO", zh: "6–8个月", pt: "6–8 M" },
  "9-12m": { en: "9–12 MO", zh: "9–12个月", pt: "9–12 M" },
  "12-24m": { en: "12–24 MO", zh: "12–24个月", pt: "12–24 M" },
};
