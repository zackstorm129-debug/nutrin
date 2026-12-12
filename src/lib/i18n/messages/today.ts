import type { Msg, Msgs } from "../config";

/** Today dashboard copy (src/app/today/page.tsx). */
export const todayMsgs = {
  // ——— Progress ring ———
  pctFoodsTried: { en: "{pct}% of foods tried", zh: "已尝试 {pct}% 的食物", pt: "{pct}% dos alimentos testados" },

  // ——— State C: no profile yet ———
  meetTitle: { en: "Let's meet your baby", zh: "来认识一下宝宝", pt: "Vamos conhecer seu bebê" },
  meetTitleDot: { en: ".", zh: "。", pt: "." },
  meetLede: {
    en: "Two minutes of setup and we'll build a day-by-day plan — whether you're starting from scratch or already mid-journey.",
    zh: "只需两分钟设置，我们就会为你搭建一份逐日计划——无论你是从零开始，还是已经在半路上。",
    pt: "Dois minutos de configuração e montamos um plano dia a dia — quer você esteja começando do zero ou já no meio do caminho.",
  },
  startFresh: { en: "We're starting fresh", zh: "我们才刚开始", pt: "Estamos começando agora" },
  alreadyStarted: { en: "We've already started", zh: "我们已经开始了", pt: "Já começamos" },
  browseBefore: { en: "Prefer to look around first? ", zh: "想先随便看看？", pt: "Prefere dar uma olhada primeiro? " },
  browseFoodsLink: { en: "Browse all {n} foods", zh: "浏览全部 {n} 种食物", pt: "Ver todos os {n} alimentos" },
  browseAfter: { en: " without a profile.", zh: "，无需创建档案。", pt: " sem precisar de um perfil." },

  // ——— State B: gated (not quite solids time) ———
  gatedEyebrow: { en: "{name} · {age} mo corrected", zh: "{name} · 矫正月龄 {age} 个月", pt: "{name} · {age} m corrigidos" },
  almostThere: { en: "Almost there", zh: "就快到了", pt: "Quase lá" },
  almostThereDot: { en: ".", zh: "。", pt: "." },
  gatedLede: {
    en: "Not quite solids time yet — and that's exactly what today is for. Here's what to watch for; we'll flip to food picks the moment the signs line up.",
    zh: "还没到吃辅食的时候——而今天要做的正是等待和观察。下面是要留意的信号。只要信号都齐了，我们马上切换到食物推荐。",
    pt: "Ainda não é a hora da introdução alimentar — e é exatamente pra isso que serve o hoje. Aqui está o que observar; assim que os sinais aparecerem, a gente muda pras sugestões de alimento.",
  },
  readinessTitle: { en: "Readiness watch list", zh: "准备度观察清单", pt: "Lista de sinais de prontidão" },
  fiveSigns: { en: "5 signs", zh: "5 个信号", pt: "5 sinais" },
  notAllThereYet: {
    en: "Not all there yet? Totally normal — most babies show all five around 6 months.",
    zh: "还没全部出现？完全正常——大多数宝宝要到 6 个月左右才会五个信号齐全。",
    pt: "Ainda não apareceram todos? Totalmente normal — a maioria dos bebês mostra os cinco por volta dos 6 meses.",
  },
  pedsTitle: { en: "Starting on your pediatrician's advice?", zh: "在儿科医生的建议下开始？", pt: "Começando por orientação do pediatra?" },
  pedsBody: {
    en: "Plenty of families start solids between 4 and 6 months on their pediatrician's specific guidance — sometimes before every readiness sign has appeared. If that's you, start the program today: we'll keep suggestions to smooth, mashable first foods, and your pediatrician's advice always comes first.",
    zh: "不少家庭会遵照儿科医生的明确指导，在 4–6 个月之间开始添加辅食——有时并不是每个准备信号都已出现。如果你正是这种情况，今天就可以开始：我们会把建议限定在细腻、易压成泥的初期食物，而儿科医生的建议永远优先。",
    pt: "Muitas famílias começam a introdução entre 4 e 6 meses por orientação específica do pediatra — às vezes antes de todos os sinais aparecerem. Se é o seu caso, comece o programa hoje: vamos manter as sugestões em alimentos lisos e fáceis de amassar, e a orientação do seu pediatra sempre vem primeiro.",
  },
  pedsButton: {
    en: "Our pediatrician advised us to start — begin today",
    zh: "儿科医生建议我们开始——今天就开始",
    pt: "Nosso pediatra orientou a começar — começar hoje",
  },
  // Gated screen: the milk-feeding months still have a place to log.
  gatedCareTitle: { en: "Until then: feeds, diapers, and sleep", zh: "在那之前：喂奶、尿布和睡眠", pt: "Até lá: mamadas, fraldas e sono" },
  gatedCareBody: {
    en: "Log breastfeeds, bottles, diaper changes, and sleep. A signed-in family sees every entry.",
    zh: "记录亲喂、奶瓶、换尿布和睡眠。登录家庭账户后，家人都能看到每一条记录。",
    pt: "Registre mamadas, mamadeiras, trocas de fralda e sono. Uma família conectada vê cada registro.",
  },
  meanwhileBefore: { en: "Meanwhile, browse the ", zh: "在此期间，可以先浏览", pt: "Enquanto isso, veja a " },
  foodLibraryLink: { en: "food library", zh: "食物库", pt: "biblioteca de alimentos" },
  meanwhileMid: { en: " or update the ", zh: "，或更新", pt: " ou atualize a " },
  readinessChecklistLink: { en: "readiness checklist", zh: "准备度清单", pt: "checklist de prontidão" },
  meanwhileEnd: { en: ".", zh: "。", pt: "." },

  // ——— State A: ready — header row ———
  eyebrow: { en: "{date} · {age} mo · stage {stage}", zh: "{date} · {age} 个月 · 阶段 {stage}", pt: "{date} · {age} m · fase {stage}" },
  eyebrowCorrected: {
    en: "{date} · {age} mo corrected · stage {stage}",
    zh: "{date} · 矫正月龄 {age} 个月 · 阶段 {stage}",
    pt: "{date} · {age} m corrigidos · fase {stage}",
  },
  prevDay: { en: "Previous day", zh: "上一天", pt: "Dia anterior" },
  nextDay: { en: "Next day", zh: "下一天", pt: "Próximo dia" },
  /** The forward arrow stops here; say so rather than just greying it out. */
  previewCap: {
    en: "Preview stops {n} days out — further than that, the picks depend on what actually gets eaten.",
    zh: "预览最多只能看到 {n} 天后——再往后，推荐取决于宝宝实际吃了什么。",
    pt: "A prévia vai até {n} dias — além disso, as sugestões dependem do que realmente for comido.",
  },
  backToToday: { en: "← back to today", zh: "← 回到今天", pt: "← voltar pra hoje" },
  todayFor: { en: "Today for {name}", zh: "{name}的今天", pt: "Hoje pra {name}" },
  tomorrowFor: { en: "Tomorrow for {name}", zh: "{name}的明天", pt: "Amanhã pra {name}" },
  dayFor: { en: "{day} for {name}", zh: "{name}的{day}", pt: "{day} pra {name}" },
  syncing: { en: "syncing…", zh: "同步中…", pt: "sincronizando…" },
  syncRetrying: { en: "sync retrying", zh: "同步重试中", pt: "tentando sincronizar" },
  synced: { en: "synced ✓", zh: "已同步 ✓", pt: "sincronizado ✓" },
  foodsAllergensStat: {
    en: "{tried} / {total} foods · {n} / 9 allergens",
    zh: "{tried} / {total} 种食物 · {n} / 9 种过敏原",
    pt: "{tried} / {total} alimentos · {n} / 9 alérgenos",
  },

  // ——— Preview banner ———
  previewingTomorrow: { en: "Previewing tomorrow", zh: "预览明天", pt: "Prévia de amanhã" },
  previewingDay: { en: "Previewing {day}", zh: "预览{day}", pt: "Prévia de {day}" },
  previewBefore: {
    en: "Suggestions assume the history you have today — each food you actually log sharpens the days after it. Changes on the ",
    zh: "这些建议基于你今天已有的记录——每实际记录一种食物，之后几天的建议就会更准。你在",
    pt: "As sugestões assumem o histórico que você tem hoje — cada alimento que você realmente registra ajusta os dias seguintes. Mudanças no ",
  },
  planBoardLink: { en: "plan board", zh: "计划板", pt: "quadro do plano" },
  previewAfter: { en: " show up here instantly.", zh: "上的改动会立刻显示在这里。", pt: " aparecem aqui na hora." },

  // ——— Account / backup nudges ———
  saveDataTitle: { en: "Save {name}'s data", zh: "保存{name}的数据", pt: "Salvar os dados de {name}" },
  accountBody: {
    en: "{n} logs live only on this device. Sign in once and everything follows you to any phone or laptop — free, no individual tracking.",
    zh: "{n} 条记录只保存在这台设备上。登录一次，数据就会跟着你出现在任何手机或电脑上——免费，也不会跟踪个人。",
    pt: "{n} registros existem só neste aparelho. Entre uma vez e tudo te acompanha em qualquer celular ou computador — grátis, sem rastreamento individual.",
  },
  accountLink: { en: "Sign in with Google or email →", zh: "用 Google 或邮箱登录 →", pt: "Entrar com Google ou email →" },
  backupTitle: { en: "Back up {name}'s history", zh: "备份{name}的记录", pt: "Fazer backup do histórico de {name}" },
  backupBody: {
    en: "{n} logs live only on this device. A one-tap export keeps them safe if the browser clears its storage.",
    zh: "{n} 条记录只保存在这台设备上。一键导出即可留个备份，就算浏览器清除了存储也不怕。",
    pt: "{n} registros existem só neste aparelho. Um toque pra exportar mantém tudo seguro se o navegador apagar os dados.",
  },
  exportNow: { en: "Export now →", zh: "立即导出 →", pt: "Exportar agora →" },
  remindNextWeek: { en: "remind me next week", zh: "下周再提醒我", pt: "me lembre semana que vem" },

  // ——— Check-ins ———
  checkIns: { en: "Check-ins", zh: "观察提醒", pt: "Verificações" },
  checkReaction: { en: "Check for a reaction to {food}", zh: "看看{food}有没有引起反应", pt: "Verificar reação a {food}" },
  dueAt: { en: "due {time}", zh: "{time} 该看了", pt: "às {time}" },
  logWhatYouSee: { en: "Log what you see", zh: "记录观察结果", pt: "Registrar o que você vê" },
  allClear: { en: "All clear ✓", zh: "一切正常 ✓", pt: "Tudo certo ✓" },
  upcomingCheck: {
    en: "Upcoming: {food} check at {time}",
    zh: "接下来：{time} 观察{food}的反应",
    pt: "Em breve: verificar {food} às {time}",
  },
  dismiss: { en: "dismiss", zh: "忽略", pt: "dispensar" },

  // ——— Warnings ———
  playbook: { en: "Playbook →", zh: "应对手册 →", pt: "Guia de ação →" },
  manageHolds: { en: "Manage holds →", zh: "管理暂停 →", pt: "Gerenciar pausas →" },
  hideNote: { en: "Hide", zh: "隐藏", pt: "Ocultar" },
  /** {message} = the note being hidden, so the button says what it hides. */
  hideNoteAria: { en: "Hide this note: {message}", zh: "隐藏这条提示：{message}", pt: "Ocultar esta nota: {message}" },
  hiddenNotesOne: { en: "1 note hidden.", zh: "已隐藏 1 条提示。", pt: "1 nota oculta." },
  hiddenNotesMany: { en: "{n} notes hidden.", zh: "已隐藏 {n} 条提示。", pt: "{n} notas ocultas." },
  showHiddenNotes: { en: "Show them", zh: "重新显示", pt: "Mostrar" },
  hidingKeepsHold: {
    en: "Hiding a note changes nothing it describes: a hold stays in force, and the note comes back if it happens again.",
    zh: "隐藏提示不会改变它所描述的情况：暂停依然有效，如果再次发生，提示会重新出现。",
    pt: "Ocultar uma nota não muda o que ela descreve: uma pausa continua valendo, e a nota volta se acontecer de novo.",
  },

  // ——— Coming up (the plan, read forward) ———
  comingUp: { en: "Coming up", zh: "接下来", pt: "A caminho" },
  /** {name} = baby nickname. */
  comingUpLede: {
    en: "The next foods on {name}'s plan, with enough notice to shop or batch-cook.",
    zh: "{name}计划里接下来的食物——提前知道，好去采购或一次多做。",
    pt: "Os próximos alimentos no plano de {name}, com antecedência pra comprar ou cozinhar em lote.",
  },
  comingUpNowLabel: { en: "On the tray now", zh: "正在引入", pt: "Na bandeja agora" },
  comingUpNothingNew: {
    en: "Nothing new on the tray today. The next food and its date are below.",
    zh: "今天餐盘上没有新食物。下一种食物和日期列在下面。",
    pt: "Nada novo na bandeja hoje. O próximo alimento e sua data estão abaixo.",
  },
  comingUpEmpty: {
    en: "Every food on the plan has had its turn. Add more to keep the run going.",
    zh: "计划里的食物都轮过一遍了。再加一些，继续这个节奏。",
    pt: "Todo alimento do plano já teve sua vez. Adicione mais pra continuar.",
  },
  comingUpOnHold: { en: "Waiting on a hold", zh: "因暂停而搁置", pt: "Esperando por causa de uma pausa" },
  wholePlanLink: { en: "The whole plan →", zh: "完整计划 →", pt: "O plano inteiro →" },
  /** {done} / {total} = foods introduced out of the plan's length. */
  planProgressStat: { en: "{done} of {total} introduced", zh: "{total} 种中已引入 {done} 种", pt: "{done} de {total} introduzidos" },
  noPlanTitle: { en: "No plan yet", zh: "还没有计划", pt: "Ainda sem plano" },
  /** {name} = baby nickname. */
  noPlanBody: {
    en: "A plan paces new foods so a reaction always points at one of them — and it's what fills this list with what to buy next.",
    zh: "计划会安排新食物的节奏，让出现反应时总能追溯到具体某一种。有了计划，这份清单才会列出接下来要买的食物。",
    pt: "Um plano espaça os alimentos novos pra que uma reação sempre aponte pra um deles — e é o que preenche esta lista com o que comprar.",
  },
  buildPlanLink: { en: "Build a plan →", zh: "生成计划 →", pt: "Montar um plano →" },

  // ——— Today's picks ———
  todaysPicks: { en: "Today's picks", zh: "今日推荐", pt: "Sugestões de hoje" },
  tomorrowsPicks: { en: "Tomorrow's picks", zh: "明日推荐", pt: "Sugestões de amanhã" },
  picksForDay: { en: "Picks for {day}", zh: "{day}的推荐", pt: "Sugestões de {day}" },
  picksCriteria: {
    en: "Iron · allergen pace · variety · texture",
    zh: "铁 · 过敏原节奏 · 多样性 · 质地",
    pt: "Ferro · ritmo de alérgenos · variedade · textura",
  },
  gentleStart: {
    en: "Starting gently: one new food at a time, kept going for 2–3 days while you watch — more picks unlock as foods are introduced.",
    zh: "温和起步：一次只引入一种新食物，连着吃 2–3 天并留心观察——引入的食物多了，推荐也会随之增多。",
    pt: "Começando com calma: um alimento novo por vez, mantido por 2–3 dias enquanto você observa — mais sugestões aparecem conforme os alimentos são introduzidos.",
  },
  allergenBadge: { en: "Allergen: {allergen}", zh: "过敏原：{allergen}", pt: "Alérgeno: {allergen}" },
  familiar: { en: "Familiar", zh: "已熟悉", pt: "Conhecido" },
  greatFirstFood: { en: "Great first food", zh: "优选第一口辅食", pt: "Ótimo primeiro alimento" },
  newFood: { en: "New food", zh: "新食物", pt: "Alimento novo" },
  ironRichSuffix: { en: " · iron-rich", zh: " · 富含铁", pt: " · rico em ferro" },
  howToServe: { en: "How to serve →", zh: "做法 →", pt: "Como servir →" },
  logIt: { en: "Log it", zh: "记录", pt: "Registrar" },

  // ——— Nutrient profile + benefits (src/components/NutrientProfile.tsx) ———
  nutrientMixTitle: { en: "Today's nutrient mix", zh: "今日营养构成", pt: "Mistura de nutrientes de hoje" },
  nutrientMixSub: {
    en: "How many of today's {n} picks carry each nutrient.",
    zh: "今日 {n} 种推荐中，每项营养分别有几种食物提供。",
    pt: "Quantas das {n} sugestões de hoje trazem cada nutriente.",
  },
  nutrientMixSubOne: {
    en: "What today's pick brings to the table.",
    zh: "今天这一种推荐能提供什么。",
    pt: "O que a sugestão de hoje traz pra mesa.",
  },
  nutrientChartLabel: {
    en: "Nutrients across today's {n} picks — {list}",
    zh: "今日 {n} 种推荐覆盖的营养——{list}",
    pt: "Nutrientes nas {n} sugestões de hoje — {list}",
  },
  nutrientChartLabelOne: {
    en: "Nutrients in today's pick — {list}",
    zh: "今日这一种推荐覆盖的营养——{list}",
    pt: "Nutrientes na sugestão de hoje — {list}",
  },
  nutrientAriaItem: { en: "{nutrient} in {n} of {m}", zh: "{nutrient}：{m} 种中有 {n} 种", pt: "{nutrient} em {n} de {m}" },
  nutrientAlso: { en: "Also: {list}", zh: "还有：{list}", pt: "Também: {list}" },
  foodGroups: { en: "Food groups: {list}", zh: "食物类别：{list}", pt: "Grupos alimentares: {list}" },
  listSep: { en: ", ", zh: "、", pt: ", " },
  benefitsTitle: { en: "What these picks bring", zh: "这些推荐能带来什么", pt: "O que essas sugestões trazem" },
  benefitSep: { en: " — ", zh: "：", pt: " — " },

  // ——— Allergen plan ———
  allergenPlan: { en: "Allergen plan", zh: "过敏原计划", pt: "Plano de alérgenos" },
  nOf9Underway: { en: "{n} of 9 underway", zh: "已开始 {n}/9", pt: "{n} de 9 em andamento" },
  nOf9AllergensUnderway: {
    en: "{n} of 9 allergens underway",
    zh: "9 种过敏原中已开始 {n} 种",
    pt: "{n} de 9 alérgenos em andamento",
  },
  nextUpAllergen: { en: "Next up: {allergen}", zh: "下一个：{allergen}", pt: "A seguir: {allergen}" },
  onHold: { en: "on hold", zh: "暂停", pt: "em pausa" },
  manageTracker: { en: "Manage in the allergen tracker →", zh: "去过敏原追踪管理 →", pt: "Gerenciar no tracker de alérgenos →" },
  allNineUnderway: {
    en: "All nine common allergens are underway or done — keep them in rotation.",
    zh: "九大常见过敏原都已开始或完成——记得保持轮换。",
    pt: "Os nove alérgenos comuns já estão em andamento ou concluídos — mantenha em rotação.",
  },

  // ——— Texture stage ———
  textureStage: { en: "Texture stage", zh: "质地阶段", pt: "Estágio de textura" },
  moveTo: { en: "Move to {stage} →", zh: "进入 {stage} →", pt: "Avançar para {stage} →" },
  keepPracticing: {
    en: "Keep practicing at this stage — the app will suggest moving up when the logs show consistent, confident eating.",
    zh: "先在这个阶段继续练习——等记录显示宝宝吃得稳定、自信时，应用会建议升级。",
    pt: "Continue praticando nesse estágio — o app vai sugerir avançar quando os registros mostrarem que o bebê come de forma consistente e confiante.",
  },

  // ——— Meals / combos ———
  mealIdeasBefore: {
    en: "Meal ideas appear here once a few foods are logged safe — in the meantime, browse all ",
    zh: "等有几种食物记录为安全，这里就会出现餐食灵感——现在可以先浏览全部",
    pt: "Ideias de refeição aparecem aqui assim que alguns alimentos forem registrados como seguros — enquanto isso, veja todas as ",
  },
  recipesLink: { en: "{n} blender-simple recipes", zh: "{n} 道用搅拌机就能做的简单食谱", pt: "{n} receitas simples de liquidificador" },
  mealIdeasAfter: { en: ".", zh: "。", pt: "." },
  makeItAMeal: { en: "Make it a meal", zh: "凑成一餐", pt: "Transformar em refeição" },
  allRecipesLink: { en: "All recipes →", zh: "全部食谱 →", pt: "Todas as receitas →" },
  todayBadgeSuffix: { en: " · today", zh: " · 今日", pt: " · hoje" },
  comboFootnote: {
    en: "Only foods {name} has already handled safely (plus today's picks) make this list.",
    zh: "只有{name}已经安全吃过的食物（加上今日推荐）才会列在这里。",
    pt: "Só entram nesta lista alimentos que {name} já comeu com segurança (mais as sugestões de hoje).",
  },

  // ——— Safe so far ———
  safeSoFar: { en: "Safe so far", zh: "目前安全", pt: "Seguro até agora" },
  oneFood: { en: "{n} food", zh: "{n} 种食物", pt: "{n} alimento" },
  manyFoods: { en: "{n} foods", zh: "{n} 种食物", pt: "{n} alimentos" },
  safeLede: {
    en: "Eaten at least once with no reaction logged — {name}'s growing pantry. Keep favorites in rotation while the new ones arrive.",
    zh: "至少吃过一次且没有记录到反应——{name}的安全食物越来越多。新食物陆续加入，喜欢的食物也要保持轮换。",
    pt: "Comido pelo menos uma vez sem reação registrada — a despensa de {name} crescendo. Mantenha os favoritos em rotação enquanto os novos chegam.",
  },
  nMore: { en: "+{n} more →", zh: "还有 {n} 种 →", pt: "+{n} mais →" },

  // ——— Retry queue ———
  worthAnotherTry: { en: "Worth another try →", zh: "值得再试 →", pt: "Vale outra tentativa →" },
  tryOne: { en: "try", zh: "次尝试", pt: "tentativa" },
  tryMany: { en: "tries", zh: "次尝试", pt: "tentativas" },
  refusalsNormal: {
    en: "Refusals are normal — it can take 8–15 relaxed offers before a food clicks.",
    zh: "宝宝不肯吃很正常——一种食物往往要轻松地试上 8–15 次才肯吃。",
    pt: "Recusar é normal — pode levar de 8 a 15 oferecimentos tranquilos até o bebê aceitar um alimento.",
  },

  // ——— Footer CTA ———
  quickLog: { en: "+ Quick log", zh: "+ 快速记录", pt: "+ Registro rápido" },
} satisfies Msgs;

/** Caregiver view (src/app/today/CaregiverToday.tsx) — the simplified Today
 * a helper sees on their own device: just the day's foods and their prep. */
export const caregiverMsgs = {
  emergencyLink: {
    en: "Worried right now? Emergency guide",
    zh: "现在就担心？看安全指南",
    pt: "Preocupado agora? Guia de emergência",
  },
  serveLede: {
    en: "What to serve {name} today, and exactly how to prepare it.",
    zh: "今天给{name}吃什么，以及具体怎么准备。",
    pt: "O que servir pra {name} hoje, e exatamente como preparar.",
  },
  howToPrepare: { en: "How to prepare", zh: "制作步骤", pt: "Como preparar" },
  textureCheck: { en: "Safe-texture check:", zh: "安全质地检查：", pt: "Verificação de textura segura:" },
  typicalAmount: { en: "Typical amount:", zh: "常见分量：", pt: "Quantidade típica:" },
  fullGuide: { en: "Full guide →", zh: "查看完整指南 →", pt: "Guia completo →" },
  nothingPlanned: {
    en: "No planned foods today — any familiar favorite is a great choice.",
    zh: "今天没有安排新食物——任何吃惯的食物都是好选择。",
    pt: "Nenhum alimento planejado hoje — qualquer favorito já conhecido é uma ótima escolha.",
  },
  caregiverNote: {
    en: "You're in caregiver view — just today's foods and how to prepare them.",
    zh: "当前是看护人视图——只显示今天的食物和做法。",
    pt: "Você está na visão de cuidador — só os alimentos de hoje e como prepará-los.",
  },
  showFullApp: { en: "Show the full app", zh: "显示完整应用", pt: "Mostrar o app completo" },
} satisfies Msgs;

/** The 5 readiness signs shown in onboarding (OnboardingWizard.tsx) — we
 * don't store per-sign answers, so the gated state renders them as an
 * unchecked watch list, never as fabricated progress. */
export const READINESS_SIGNS: Msg[] = [
  {
    en: "Sits upright with little or no support",
    zh: "几乎不用扶就能坐直",
    pt: "Senta ereto com pouco ou nenhum apoio",
  },
  {
    en: "Steady head control",
    zh: "头部稳定，不摇晃",
    pt: "Controle firme da cabeça",
  },
  {
    en: "Brings hands and toys to the mouth",
    zh: "会把手和玩具送进嘴里",
    pt: "Leva as mãos e brinquedos à boca",
  },
  {
    en: "Watches your food with real interest",
    zh: "盯着你的食物，兴趣十足",
    pt: "Observa sua comida com interesse de verdade",
  },
  {
    en: "The tongue-thrust reflex has faded (food isn't automatically pushed back out)",
    zh: "挺舌反射已消退（食物不会被自动顶出来）",
    pt: "O reflexo de empurrar a língua já diminuiu (a comida não é automaticamente empurrada pra fora)",
  },
];
