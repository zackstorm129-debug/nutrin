import type { Msgs } from "../config";

/** "About us" business page copy (src/app/about-us/page.tsx) — distinct
 * from /about, which covers sources, methodology and privacy. */
export const aboutUsMsgs = {
  metaTitle: { en: "About us", zh: "关于我们", pt: "Sobre nós" },
  metaDescription: {
    en: "Why Nutrin exists, who it's for, and what we're building toward.",
    zh: "Nutrin 为何存在，它为谁而生，以及我们的目标。",
    pt: "Por que o Nutrin existe, pra quem ele é, e aonde estamos indo.",
  },
  heroEyebrow: { en: "ABOUT US", zh: "关于我们", pt: "SOBRE NÓS" },
  heroTitle: { en: "Built for the 3 a.m. question", zh: "为凌晨三点的疑问而生", pt: "Feito pra pergunta das 3 da manhã" },
  heroBody: {
    en: "\"Can my baby have this?\" — asked while holding a spoon, not while researching. Nutrin exists so that question has a fast, trustworthy answer every time.",
    zh: "“我的宝宝能吃这个吗？”——是在喂饭的那一刻问出口的，不是在查资料的时候。Nutrin 的存在，就是为了让这个问题每次都能得到快速、可信的答案。",
    pt: '"Meu bebê pode comer isso?" — perguntado com a colher na mão, não fazendo pesquisa. O Nutrin existe pra essa pergunta ter uma resposta rápida e confiável, toda vez.',
  },
  missionTitle: { en: "What we believe", zh: "我们的理念", pt: "No que a gente acredita" },
  mission1: {
    en: "Good information about feeding a baby shouldn't be locked behind a paywall. The research is public; organizing it well is the hard part, and that part is free.",
    zh: "喂养宝宝的靠谱信息不该被付费墙挡住。这些研究本来就是公开的；真正难的是把它整理好，而这部分我们是免费的。",
    pt: "Informação boa sobre alimentar um bebê não devia ficar trancada atrás de um paywall. A pesquisa é pública; o difícil é organizar bem, e essa parte é grátis.",
  },
  mission2: {
    en: "Brazilian families deserve an app written in Brazilian Portuguese, for Brazilian ingredients and Brazilian pediatric guidelines — not a translation of someone else's checklist.",
    zh: "巴西家庭值得拥有一款用巴西葡萄牙语写成、针对巴西食材和巴西儿科指南的应用——而不是别人清单的翻译版。",
    pt: "Família brasileira merece um app escrito em português do Brasil, pensado pros alimentos e as diretrizes pediátricas daqui — não a tradução de uma lista de outro país.",
  },
  mission3: {
    en: "Every claim needs a source. If we can't point to where a recommendation comes from, it doesn't ship.",
    zh: "每一条结论都需要有出处。如果我们说不清一条建议是从哪里来的，它就不会上线。",
    pt: "Toda afirmação precisa de uma fonte. Se a gente não consegue apontar de onde vem uma recomendação, ela não vai pro ar.",
  },
  originTitle: { en: "Where it came from", zh: "从哪里开始", pt: "De onde veio" },
  originBody: {
    en: "Nutrin started from an open-source feeding guide and was rebuilt from the ground up for Brazilian families: translated, adapted to local pediatric guidance, and shaped by feedback from the parents actually using it day to day.",
    zh: "Nutrin 起步于一个开源的辅食喂养指南，并为巴西家庭从头重建：翻译、适配本地儿科指南，并根据每天真正在使用它的家长们的反馈不断打磨。",
    pt: "O Nutrin começou a partir de um guia de alimentação de código aberto e foi reconstruído do zero pra família brasileira: traduzido, adaptado às diretrizes pediátricas daqui, e moldado pelo feedback de quem usa de verdade, no dia a dia.",
  },
  howWeMakeMoneyTitle: { en: "How we make money", zh: "我们如何盈利", pt: "Como a gente ganha dinheiro" },
  howWeMakeMoneyBody: {
    en: "The core app — every food, every recipe, the full plan — is free and always will be. Nutrin Plus is an optional paid tier for families who want cloud sync and extra tools; it's what keeps the lights on, and it never changes what the free plan includes.",
    zh: "核心应用——所有食物、所有食谱、完整计划——是免费的，并将永远免费。Nutrin Plus 是一个可选的付费层级，适合想要云同步和额外工具的家庭；它是维持运营的来源，但永远不会改变免费方案所包含的内容。",
    pt: "O núcleo do app — cada alimento, cada receita, o plano completo — é grátis e vai continuar sendo. O Nutrin Plus é um plano pago opcional pra quem quer sincronização na nuvem e ferramentas extras; é o que mantém o projeto de pé, e nunca muda o que o plano grátis já inclui.",
  },
  ctaTitle: { en: "Questions, ideas, or something that looks wrong?", zh: "有疑问、建议，或发现了什么不对劲？", pt: "Dúvidas, ideias, ou algo que parece errado?" },
  ctaBody: { en: "We read every message.", zh: "我们会认真阅读每一条消息。", pt: "A gente lê cada mensagem." },
  ctaEmail: { en: "Email us", zh: "给我们发邮件", pt: "Mande um email" },
  ctaPricing: { en: "See pricing", zh: "查看价格", pt: "Ver o preço" },
} satisfies Msgs;
