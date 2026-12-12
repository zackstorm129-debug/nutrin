import type { Msgs } from "../config";

/** The /more page: the phone's version of the desktop "More" menu. */
export const moreMsgs = {
  metaTitle: { en: "More", zh: "更多", pt: "Mais" },
  metaDescription: {
    en: "All app sections: foods, recipes, guides, allergens, insights, safety, and extras.",
    zh: "应用的全部板块：食物、食谱、指南、过敏原、洞察、安全与其他功能。",
    pt: "Todas as seções do app: alimentos, receitas, guias, alérgenos, estatísticas, segurança e extras.",
  },
  heading: { en: "More", zh: "更多", pt: "Mais" },
  intro: {
    en: "Everything the tab bar doesn't fit.",
    zh: "标签栏放不下的都在这里。",
    pt: "Tudo que não cabe na barra de navegação.",
  },
  descFoods: {
    en: "Every food, with the safe cut and texture per age",
    zh: "每种食物在各月龄的安全切法与质地",
    pt: "Cada alimento, com o corte e a textura segura por idade",
  },
  descRecipes: {
    en: "Simple meals from foods baby can already eat",
    zh: "用宝宝已经能吃的食物做的简单餐食",
    pt: "Refeições simples com alimentos que o bebê já pode comer",
  },
  descLearn: { en: "Short guides on starting solids", zh: "辅食入门短指南", pt: "Guias curtos sobre introdução alimentar" },
  descAllergens: { en: "Introduce the top 9 allergens on a schedule", zh: "按计划引入九大过敏原", pt: "Introduza os 9 principais alérgenos num cronograma" },
  descInsights: { en: "Progress, variety, and patterns from your logs", zh: "从记录中看进度、多样性和规律", pt: "Progresso, variedade e padrões dos seus registros" },
  descGallery: {
    en: "Light up every food baby has cleared, and earn badges",
    zh: "点亮宝宝吃过的每一种食物，收集成就徽章",
    pt: "Acenda cada alimento que o bebê já experimentou, e ganhe emblemas",
  },
  descSafety: { en: "Gagging vs. choking, and what to do", zh: "干呕与窒息的分辨和处理", pt: "Engasgo normal vs. sufocamento, e o que fazer" },
  descRead: { en: "Rhymes and 古诗 to read aloud, with pinyin", zh: "童谣与古诗，带拼音朗读", pt: "Rimas e poemas pra ler em voz alta" },
  descActivities: {
    en: "Log reading, singing, exercise, and more — one tap",
    zh: "一键记录读书、唱歌、运动等亲子活动",
    pt: "Registre leitura, música, exercício e mais — num toque",
  },
  descSleep: {
    en: "Nap and bedtime windows from your baby's rhythm",
    zh: "根据宝宝节律推算小睡与就寝时段",
    pt: "Janelas de soneca e de dormir a partir do ritmo do bebê",
  },
  descCare: {
    en: "Log breastfeeds, bottles, and diaper changes, synced to family",
    zh: "记录亲喂、奶瓶与换尿布，与家人同步",
    pt: "Registre mamadas, mamadeiras e trocas de fralda, sincronizado com a família",
  },
  descTour: { en: "A 30-second walkthrough of the app", zh: "30 秒了解应用", pt: "Um tour de 30 segundos pelo app" },
} satisfies Msgs;
