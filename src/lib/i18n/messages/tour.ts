import type { Msgs } from "../config";

/** Guided walkthrough (Tour.tsx): the one-time offer card + the spotlight steps. */
export const tourMsgs = {
  offerTitle: { en: "New here?", zh: "第一次来？", pt: "Primeira vez aqui?" },
  offerBody: {
    en: "Take a 30-second tour of the buttons that matter.",
    zh: "花 30 秒，认识几个最有用的按钮。",
    pt: "Faça um tour de 30 segundos pelos botões que importam.",
  },
  showMeAround: { en: "Show me around", zh: "带我看看", pt: "Me mostre" },
  offerDismiss: { en: "No thanks", zh: "不用了", pt: "Não, obrigado" },
  back: { en: "Back", zh: "上一步", pt: "Voltar" },
  next: { en: "Next", zh: "下一步", pt: "Próximo" },
  done: { en: "Done", zh: "完成", pt: "Concluído" },
  skip: { en: "Skip tour", zh: "跳过", pt: "Pular tour" },
  stepLabel: { en: "{n} of {total}", zh: "第 {n} 步，共 {total} 步", pt: "{n} de {total}" },

  navTitle: { en: "Your daily loop", zh: "每天的主线", pt: "Seu ciclo diário" },
  navBody: {
    en: "Today shows what to serve, History keeps the feeding journal, and Plan lays out the days ahead.",
    zh: "“今日”告诉你今天吃什么，“历史”是喂养日记，“计划”排好接下来的日子。",
    pt: "Hoje mostra o que servir, Histórico mantém o diário alimentar, e Plano organiza os próximos dias.",
  },
  logTitle: { en: "Log every taste", zh: "记录每一口", pt: "Registre cada mordida" },
  logBody: {
    en: "One tap after each meal. The log drives tomorrow's picks, allergen tracking, and insights.",
    zh: "每餐后点一下。明日推荐、过敏原追踪和洞察，都靠这些记录。",
    pt: "Um toque depois de cada refeição. O registro guia as sugestões de amanhã, o tracker de alérgenos e as estatísticas.",
  },
  foodsTitle: { en: "The food library", zh: "食物库", pt: "A biblioteca de alimentos" },
  foodsBody: {
    en: "Every food, with the safe cut and texture for your baby's age. Look a food up here before you serve it the first time.",
    zh: "每种食物在当前月龄的安全切法和质地。第一次喂之前，先来这里查一查。",
    pt: "Cada alimento, com o corte e a textura segura pra idade do seu bebê. Consulte aqui antes de servir pela primeira vez.",
  },
  moreTitle: { en: "More lives here", zh: "更多都在这里", pt: "Mais fica aqui" },
  moreBody: {
    en: "Guides, allergens, and insights — plus extras like the read-aloud shelf of rhymes and 古诗.",
    zh: "学习指南、过敏原、洞察，还有“读给宝宝”的童谣与古诗。",
    pt: "Guias, alérgenos e estatísticas — além de extras como a prateleira de leitura em voz alta.",
  },
  emergencyTitle: { en: "Emergency, one tap away", zh: "紧急情况，一键直达", pt: "Emergência, a um toque" },
  emergencyBody: {
    en: "Gagging vs. choking, and what to do. Read it once now, before you need it.",
    zh: "干呕与窒息的分辨和处理。建议现在先读一遍，有备无患。",
    pt: "Engasgo normal vs. sufocamento, e o que fazer. Leia agora, antes de precisar.",
  },
  searchTitle: { en: "Search everything", zh: "搜索一切", pt: "Busque tudo" },
  searchBody: {
    en: "Any food, recipe, or feature. English or 中文 both work.",
    zh: "任何食物、食谱或功能，中文英文都能搜。",
    pt: "Qualquer alimento, receita ou funcionalidade.",
  },
  languageTitle: { en: "English · 中文 · Português", zh: "中英葡切换", pt: "Português · English · 中文" },
  languageBody: {
    en: "The whole app switches languages here — handy for grandparents.",
    zh: "整个应用在这里切换语言——给爷爷奶奶用很方便。",
    pt: "O app inteiro troca de idioma aqui — útil pros avós.",
  },
} satisfies Msgs;
