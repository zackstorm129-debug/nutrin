import type { Msgs } from "../config";

/** Pricing page copy (src/app/pricing/page.tsx). */
export const pricingMsgs = {
  metaTitle: { en: "Pricing", zh: "价格", pt: "Preço" },
  metaDescription: {
    en: "Nutrin's core — every food, every recipe, the full 12-week plan — stays free forever. Nutrin Plus adds cloud sync, PDF reports and more.",
    zh: "Nutrin 的核心功能——所有食物、所有食谱、完整的12周计划——永久免费。Nutrin Plus 增加云同步、PDF 报告等功能。",
    pt: "O núcleo do Nutrin — todo alimento, toda receita, o plano completo de 12 semanas — continua grátis pra sempre. O Nutrin Plus adiciona sincronização na nuvem, relatórios em PDF e mais.",
  },
  heroEyebrow: { en: "PRICING", zh: "价格", pt: "PREÇO" },
  heroTitle: { en: "Choose your plan", zh: "选择你的方案", pt: "Escolha seu plano" },
  heroBody: {
    en: "The free plan is the whole app, not a trial. Plus is for families who want their data synced across devices and a report ready for the pediatrician.",
    zh: "免费方案就是完整的应用，不是试用版。Plus 方案适合想要跨设备同步数据、随时准备好儿科医生报告的家庭。",
    pt: "O plano grátis é o app inteiro, não é um teste. O Plus é pra famílias que querem os dados sincronizados entre aparelhos e um relatório pronto pro pediatra.",
  },

  // Free plan card
  freeName: { en: "Free", zh: "免费", pt: "Grátis" },
  freeTagline: { en: "Everything to start, forever free", zh: "开始所需的一切，永久免费", pt: "Tudo pra começar, grátis pra sempre" },
  freePriceBig: { en: "R$0", zh: "R$0", pt: "R$0" },
  freePriceNote: { en: "No card required", zh: "无需信用卡", pt: "Sem cartão, sem pegadinha" },
  freeCta: { en: "Start free", zh: "免费开始", pt: "Começar grátis" },
  freeFeat1: { en: "All 166 foods, with the exact safe texture by age", zh: "全部166种食物，按月龄的精确安全质地", pt: "Os 166 alimentos, com a textura segura exata por idade" },
  freeFeat2: { en: "All 40 recipes", zh: "全部40道食谱", pt: "As 40 receitas" },
  freeFeat3: { en: "The full 12-week introduction plan", zh: "完整的12周引入计划", pt: "O plano completo de 12 semanas de introdução" },
  freeFeat4: { en: "Daily log, history and food gallery", zh: "每日记录、历史和食物图鉴", pt: "Registro diário, histórico e galeria de alimentos" },
  freeFeat5: { en: "Allergen schedule and safety guide", zh: "过敏原引入计划和安全指南", pt: "Cronograma de alérgenos e guia de segurança" },
  freeFeat6: { en: "One co-parent invite, data on your device", zh: "一个共同看护者邀请，数据存在本机", pt: "Um convite pra um co-responsável, dados no seu aparelho" },

  // Plus plan card
  plusName: { en: "Plus", zh: "Plus", pt: "Plus" },
  plusRecommended: { en: "Recommended", zh: "推荐", pt: "Recomendado" },
  plusTagline: { en: "For families who want it synced everywhere", zh: "适合希望随时随地同步的家庭", pt: "Pra família que quer tudo sincronizado" },
  plusPriceBig: { en: "12x of R$9.90", zh: "12期，每期 R$9.90", pt: "12x de R$9,90" },
  plusPriceNote: { en: "or R$99.90 upfront · 12 months of access · renews yearly", zh: "或一次性支付 R$99.90 · 12个月使用期 · 每年续费", pt: "ou R$99,90 à vista · 12 meses de acesso · renovação anual" },
  plusComingSoon: { en: "Coming soon", zh: "即将推出", pt: "Em breve" },
  plusCta: { en: "Join the waitlist", zh: "加入等待名单", pt: "Entrar na lista de espera" },
  plusFeat1: { en: "Everything in Free", zh: "免费方案的全部内容", pt: "Tudo do Grátis" },
  plusFeat2: { en: "Cloud sync across every device, automatic backup", zh: "跨所有设备云同步，自动备份", pt: "Sincronização na nuvem entre todos os aparelhos, backup automático" },
  plusFeat3: { en: "Unlimited babies and co-parent invites", zh: "不限数量的宝宝档案和共同看护者邀请", pt: "Bebês e convites de co-responsável ilimitados" },
  plusFeat4: { en: "One-tap PDF report to take to the pediatrician", zh: "一键生成 PDF 报告，带给儿科医生", pt: "Relatório em PDF pronto pra levar ao pediatra" },
  plusFeat5: { en: "Advanced insights: variety, patterns and trends over time", zh: "高级洞察：多样性、规律与长期趋势", pt: "Insights avançados: variedade, padrões e tendências ao longo do tempo" },
  plusFeat6: { en: "Priority support by WhatsApp", zh: "WhatsApp 优先支持", pt: "Suporte prioritário por WhatsApp" },

  trustLine: {
    en: "Secure checkout. No hidden fees. Cancel anytime.",
    zh: "安全结账。无隐藏费用。随时可取消。",
    pt: "Checkout seguro. Sem taxas escondidas. Cancele quando quiser.",
  },
  questionsLine: { en: "Questions about the plans?", zh: "对方案有疑问？", pt: "Dúvidas sobre os planos?" },
  talkToUs: { en: "Talk to us", zh: "联系我们", pt: "Fale com a gente" },

  // Comparison table
  compareTitle: { en: "What each plan includes", zh: "每个方案包含什么", pt: "O que cada plano inclui" },
  compareFeature: { en: "Feature", zh: "功能", pt: "Recurso" },
  included: { en: "Included", zh: "已包含", pt: "Incluído" },
  notIncluded: { en: "Not included", zh: "不包含", pt: "Não incluído" },
  groupCore: { en: "CORE", zh: "核心功能", pt: "NÚCLEO DO APP" },
  rowFoods: { en: "All foods and recipes", zh: "全部食物和食谱", pt: "Todos os alimentos e receitas" },
  rowPlan: { en: "12-week plan and daily log", zh: "12周计划和每日记录", pt: "Plano de 12 semanas e registro diário" },
  rowSafety: { en: "Allergen schedule and safety guide", zh: "过敏原计划和安全指南", pt: "Cronograma de alérgenos e guia de segurança" },
  groupSync: { en: "SYNC & FAMILY", zh: "同步与家庭", pt: "SINCRONIZAÇÃO E FAMÍLIA" },
  rowDevice: { en: "Data on this device only", zh: "数据仅存于本机", pt: "Dados só neste aparelho" },
  rowCloud: { en: "Cloud sync across devices", zh: "跨设备云同步", pt: "Sincronização na nuvem entre aparelhos" },
  rowBabies: { en: "Number of babies / co-parent invites", zh: "宝宝数量/共同看护者邀请", pt: "Bebês / convites de co-responsável" },
  rowBabiesFreeValue: { en: "1 baby, 1 invite", zh: "1个宝宝，1个邀请", pt: "1 bebê, 1 convite" },
  rowBabiesPlusValue: { en: "Unlimited", zh: "不限", pt: "Ilimitado" },
  groupReports: { en: "REPORTS & INSIGHTS", zh: "报告与洞察", pt: "RELATÓRIOS E INSIGHTS" },
  rowBasicInsights: { en: "Progress and streak insights", zh: "进度和连续记录洞察", pt: "Insights de progresso e sequência" },
  rowAdvancedInsights: { en: "Advanced variety & trend insights", zh: "高级多样性与趋势洞察", pt: "Insights avançados de variedade e tendência" },
  rowPdf: { en: "PDF report for the pediatrician", zh: "儿科医生 PDF 报告", pt: "Relatório em PDF pro pediatra" },
  groupSupport: { en: "SUPPORT", zh: "支持", pt: "SUPORTE" },
  rowEmailSupport: { en: "Email support", zh: "邮件支持", pt: "Suporte por email" },
  rowPrioritySupport: { en: "Priority WhatsApp support", zh: "WhatsApp 优先支持", pt: "Suporte prioritário por WhatsApp" },

  // Guarantee
  guaranteeTitle: { en: "FULL REFUND", zh: "全额退款", pt: "REEMBOLSO INTEGRAL" },
  guaranteeDays: { en: "7 DAYS", zh: "7 天", pt: "7 DIAS" },
  guaranteeBody: {
    en: "Try Plus for 7 days. If it's not for you, we refund every cent.",
    zh: "免费试用 Plus 7 天。如果不适合你，我们全额退款。",
    pt: "Experimente o Plus por 7 dias. Se não for pra você, devolvemos cada centavo.",
  },

  // FAQ
  faqTitle: { en: "Frequently asked questions", zh: "常见问题", pt: "Perguntas frequentes" },
  faq1q: { en: "Will the free plan ever stop being free?", zh: "免费方案以后会收费吗？", pt: "O plano grátis algum dia vai deixar de ser grátis?" },
  faq1a: {
    en: "No. The foods, recipes, plan and daily log are the reason Nutrin exists, and they stay free for every family, forever. Plus only adds things on top: sync, reports and extra support.",
    zh: "不会。食物、食谱、计划和每日记录是 Nutrin 存在的意义，对所有家庭永久免费。Plus 只是在此基础上增加同步、报告和额外支持。",
    pt: "Não. Os alimentos, receitas, plano e registro diário são a razão do Nutrin existir, e continuam grátis pra toda família, pra sempre. O Plus só adiciona coisas por cima: sincronização, relatórios e suporte extra.",
  },
  faq2q: { en: "What happens to my data if I don't subscribe?", zh: "如果不订阅，我的数据会怎样？", pt: "O que acontece com meus dados se eu não assinar?" },
  faq2a: {
    en: "Nothing changes. Your data stays saved on your own device, exactly like today. Plus adds an extra copy in the cloud, synced across your devices.",
    zh: "什么都不会变。你的数据照常保存在你自己的设备上。Plus 只是额外增加一份云端副本，在你的设备间同步。",
    pt: "Nada muda. Seus dados continuam salvos no seu próprio aparelho, exatamente como hoje. O Plus adiciona uma cópia extra na nuvem, sincronizada entre seus aparelhos.",
  },
  faq3q: { en: "Can I cancel anytime?", zh: "可以随时取消吗？", pt: "Posso cancelar quando quiser?" },
  faq3a: {
    en: "Yes. Cancel whenever you want; you keep access until the end of the period you already paid for, and your data on your device is never touched.",
    zh: "可以。随时可以取消；你会保留到已付费周期结束前的使用权限，且你设备上的数据不会受到任何影响。",
    pt: "Sim. Cancele quando quiser; você mantém o acesso até o fim do período já pago, e os dados no seu aparelho nunca são afetados.",
  },
  faq4q: { en: "What's the difference between Free and Plus?", zh: "免费版和 Plus 版有什么区别？", pt: "Qual é a diferença entre o Grátis e o Plus?" },
  faq4a: {
    en: "The app itself — every food, recipe, plan and log — is identical in both. Plus adds cloud sync across devices, unlimited babies and co-parent invites, a PDF report for the pediatrician, advanced insights, and priority support.",
    zh: "应用本身——每种食物、食谱、计划和记录——两者完全相同。Plus 增加了跨设备云同步、不限数量的宝宝档案和共同看护者邀请、儿科医生 PDF 报告、高级洞察，以及优先支持。",
    pt: "O app em si — cada alimento, receita, plano e registro — é idêntico nos dois. O Plus adiciona sincronização na nuvem entre aparelhos, bebês e convites de co-responsável ilimitados, relatório em PDF pro pediatra, insights avançados, e suporte prioritário.",
  },
  faq5q: { en: "Does it work on my phone?", zh: "手机上能用吗？", pt: "Funciona no celular?" },
  faq5a: {
    en: "Yes. Nutrin runs in your phone's browser and can be added to your home screen like an app — no app-store install needed.",
    zh: "可以。Nutrin 直接在手机浏览器中运行，可以像应用一样添加到主屏幕——无需在应用商店安装。",
    pt: "Sim. O Nutrin roda direto no navegador do seu celular, e pode ser adicionado à tela inicial como um app — sem precisar instalar pela loja.",
  },
  faq6q: { en: "How do I talk to you?", zh: "怎么联系你们？", pt: "Como falo com vocês?" },
  faq6a: {
    en: "By email at {email}. We read every message and usually reply within a few days.",
    zh: "发邮件到 {email}。我们会认真阅读每一条消息，通常几天内回复。",
    pt: "Por email, em {email}. Lemos cada mensagem e normalmente respondemos em poucos dias.",
  },
  faqNotFound: { en: "Didn't find your question?", zh: "没有找到你的问题？", pt: "Não encontrou sua dúvida?" },

  // Final CTA
  finalTitle: { en: "Start today, free", zh: "今天就免费开始", pt: "Comece hoje, de graça" },
  finalBody: {
    en: "No credit card, no trial that expires. Just an exact plan for your baby, starting now.",
    zh: "无需信用卡，没有到期试用。现在就能为你的宝宝制定精确的计划。",
    pt: "Sem cartão, sem teste que expira. Só um plano exato pro seu bebê, a partir de agora.",
  },
  finalCta: { en: "Choose my plan", zh: "选择我的方案", pt: "Escolher meu plano" },
} satisfies Msgs;
