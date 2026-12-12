import type { Msgs } from "../config";

/** App chrome: top nav, mobile tab bar, footer, root metadata. */
export const chromeMsgs = {
  navToday: { en: "Today", zh: "今日", pt: "Hoje" },
  navFoods: { en: "Foods", zh: "食物", pt: "Alimentos" },
  navRecipes: { en: "Recipes", zh: "食谱", pt: "Receitas" },
  navPlan: { en: "Plan", zh: "计划", pt: "Plano" },
  navLearn: { en: "Learn", zh: "学习", pt: "Aprender" },
  navMore: { en: "More", zh: "更多", pt: "Mais" },
  navExtras: { en: "Extras", zh: "其他功能", pt: "Extras" },
  navRead: { en: "Read to baby", zh: "读给宝宝", pt: "Ler pro bebê" },
  navActivities: { en: "Activities", zh: "亲子活动", pt: "Atividades" },
  navSleep: { en: "Sleep windows", zh: "睡眠时段", pt: "Janelas de sono" },
  navCare: { en: "Feeding & diapers", zh: "喂奶与尿布", pt: "Amamentação e fraldas" },
  // Short forms for the nav/tab chrome, where the full names overflow.
  navSleepShort: { en: "Sleep", zh: "睡眠", pt: "Sono" },
  navCareShort: { en: "Care", zh: "护理", pt: "Cuidados" },
  navAllergens: { en: "Allergens", zh: "过敏原", pt: "Alérgenos" },
  navHistory: { en: "History", zh: "历史", pt: "Histórico" },
  navInsights: { en: "Insights", zh: "洞察", pt: "Insights" },
  navGallery: { en: "Food gallery", zh: "食物图鉴", pt: "Galeria de alimentos" },
  navPricing: { en: "Pricing", zh: "价格", pt: "Preço" },
  navAboutUs: { en: "About us", zh: "关于我们", pt: "Sobre nós" },
  navSafety: { en: "Safety", zh: "安全", pt: "Segurança" },
  navEmergency: { en: "Emergency", zh: "紧急", pt: "Emergência" },
  navLog: { en: "+ Log", zh: "+ 记录", pt: "+ Registrar" },
  navLogAria: { en: "Log a food", zh: "记录一种食物", pt: "Registrar um alimento" },
  /** The log button when it opens a picker instead of the food log. */
  navLogPickerAria: {
    en: "Log a feed, diaper, sleep, or food",
    zh: "记录喂奶、尿布、睡眠或辅食",
    pt: "Registrar mamada, fralda, sono ou alimento",
  },
  navSignIn: { en: "Sign in", zh: "登录", pt: "Entrar" },
  navAccount: { en: "Account", zh: "账户", pt: "Conta" },
  navSwitchBaby: { en: "Switch baby", zh: "切换宝宝", pt: "Trocar de bebê" },
  navMain: { en: "Main", zh: "主导航", pt: "Principal" },
  navPrimary: { en: "Primary", zh: "主导航", pt: "Principal" },
  tagline: {
    en: "free, science-based baby solids guide",
    zh: "免费、科学的宝宝辅食指南",
    pt: "guia de introdução alimentar baseado em ciência",
  },
  share: { en: "Share", zh: "分享", pt: "Compartilhar" },
  shareCopied: { en: "Link copied", zh: "链接已复制", pt: "Link copiado" },
  // --- Sharing the app itself (src/components/ShareApp.tsx) ---
  /**
   * A parent telling a friend about the app, not a page sending its own URL.
   * The message is what lands in the other person's chat, so it says what the
   * app is and that it costs nothing, in one line a parent would actually
   * send.
   */
  shareAppTitle: { en: "Tell a friend", zh: "推荐给朋友", pt: "Conta pra uma amiga" },
  shareAppBody: {
    en: "Know another family starting solids? Send them this.",
    zh: "身边有朋友也在给宝宝加辅食吗？把这个发给他们。",
    pt: "Conhece outra família começando a introdução alimentar? Manda isso pra ela.",
  },
  shareAppButton: { en: "Share {brand}", zh: "分享 {brand}", pt: "Compartilhar {brand}" },
  /** {brand} = product name. The text that travels with the link. */
  shareAppMessage: {
    en: "I use {brand} for starting solids — safe textures for every food by age, and allergen introduction step by step. It is free and there are no ads.",
    zh: "我在用 {brand} 给宝宝加辅食——每种食物在各月龄的安全做法，还有过敏原一步步引入的方案。免费，没有广告。",
    pt: "Eu uso o {brand} pra introdução alimentar — textura segura de cada alimento por idade, e introdução de alérgenos passo a passo. É grátis e sem anúncios.",
  },
  shareAppCopied: {
    en: "Copied — paste it anywhere",
    zh: "已复制——可以粘贴到任何地方",
    pt: "Copiado — cole onde quiser",
  },
  siteDescription: {
    en: "A free, open, science-based guide for starting your baby on solid foods: exact safe textures for every food, dynamic daily recommendations, and allergy playbooks grounded in NIAID and AAP guidance.",
    zh: "一份免费、开放、以科学为依据的宝宝辅食添加指南：每种食物在各月龄的安全质地、每日动态推荐、基于 NIAID 和 AAP 指南的过敏原引入方案。",
    pt: "Um guia gratuito, aberto e baseado em ciência para a introdução alimentar do bebê: textura segura exata de cada alimento, recomendações diárias dinâmicas, e protocolos de alergia baseados nas diretrizes da Sociedade Brasileira de Pediatria.",
  },
  footerDisclaimer: {
    en: "{brand} is a free educational guide, not medical advice. Every baby is different — always follow your pediatrician's guidance. In an emergency, call 911.",
    zh: "{brand} 是一份免费的科普指南，不构成医疗建议。每个宝宝都不一样——请始终遵循儿科医生的指导。遇到紧急情况请拨打 911。",
    pt: "{brand} é um guia educativo gratuito, não é orientação médica. Cada bebê é diferente — siga sempre a orientação do pediatra. Em emergência, ligue 192 (SAMU).",
  },
  footerSources: { en: "Sources & methodology", zh: "资料来源与方法", pt: "Fontes e metodologia" },
  footerSafety: {
    en: "Gagging vs. choking & emergencies",
    zh: "干呕与窒息 · 紧急情况",
    pt: "Engasgo vs. sufocamento e emergências",
  },
  footerAccount: { en: "Account & sync", zh: "账户与同步", pt: "Conta e sincronização" },
  footerPricing: { en: "Pricing", zh: "价格", pt: "Preço" },
  footerAboutUs: { en: "About us", zh: "关于我们", pt: "Sobre nós" },
  footerContact: { en: "Contact us", zh: "联系我们", pt: "Fale conosco" },
} satisfies Msgs;
