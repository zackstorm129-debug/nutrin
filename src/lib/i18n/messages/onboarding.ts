import type { Msg, Msgs } from "../config";

/** Onboarding wizard copy (src/app/onboarding/page.tsx + OnboardingWizard.tsx). */
export const onboardingMsgs = {
  metaTitle: { en: "Set up your plan", zh: "设置你的计划", pt: "Configure seu plano" },
  /** aria-label on the step progress segments. */
  stepAria: { en: "Step {step} of {total}", zh: "第 {step} 步，共 {total} 步", pt: "Passo {step} de {total}" },

  // Step 0 — basics
  aboutTitle: { en: "About your baby", zh: "宝宝信息", pt: "Sobre o seu bebê" },
  nameLabel: { en: "Name or nickname", zh: "名字或昵称", pt: "Nome ou apelido" },
  namePlaceholder: { en: "e.g. Mango", zh: "例如：芒果", pt: "ex.: Sofia" },
  birthDateLabel: { en: "Birth date", zh: "出生日期", pt: "Data de nascimento" },
  prematureCheck: { en: "Born more than 3 weeks early", zh: "早产超过 3 周", pt: "Nasceu com mais de 3 semanas de antecedência" },
  dueDateLabel: { en: "Original due date", zh: "原预产期", pt: "Data prevista original" },
  correctedAgeNote: {
    en: "We'll use corrected age for every recommendation — standard practice for babies born early.",
    zh: "所有建议都会按矫正月龄计算——这是针对早产宝宝的标准做法。",
    pt: "Vamos usar a idade corrigida em cada recomendação — prática padrão pra bebês prematuros.",
  },
  feedHow: { en: "How do you want to feed?", zh: "你想怎么喂？", pt: "Como você quer alimentar?" },
  pureesLabel: { en: "Purées & mashes first", zh: "先吃泥糊", pt: "Papinhas e purês primeiro" },
  pureesDesc: {
    en: "Spoon-led, moving to finger foods over time",
    zh: "以勺喂为主，逐步过渡到手指食物",
    pt: "Com colher, passando pra alimentos de mão com o tempo",
  },
  babyLedLabel: { en: "Baby-led (finger foods)", zh: "宝宝自主进食（手指食物）", pt: "BLW (alimentos de mão)" },
  babyLedDesc: {
    en: "Soft graspable pieces from the start",
    zh: "从一开始就吃软的、好抓握的小块",
    pt: "Pedaços macios e fáceis de segurar desde o início",
  },
  mixedLabel: { en: "A mix of both", zh: "两种都来", pt: "Um pouco dos dois" },
  mixedDesc: {
    en: "We'll show both preps — most families land here",
    zh: "两种做法都会展示——大多数家庭都是这样",
    pt: "Vamos mostrar os dois preparos — a maioria das famílias fica aqui",
  },
  nextAllergy: { en: "Next: allergy questions", zh: "下一步：过敏问题", pt: "Próximo: perguntas sobre alergia" },

  // Step 0 — birth-date feedback. Nothing here blocks except a future date:
  // a too-young baby still gets a profile, and Today explains the wait.
  /** Live echo under the birth date — the fastest way to spot a mistyped year. */
  babyIsAge: { en: "{name} is {age}.", zh: "{name}{age}。", pt: "{name} tem {age}." },
  ageWeeks: { en: "{n} weeks old today", zh: "今天 {n} 周大", pt: "{n} semanas hoje" },
  ageMonths: { en: "{n} months old today", zh: "今天 {n} 个月大", pt: "{n} meses hoje" },
  ageWeeksCorrected: { en: "{n} weeks corrected today", zh: "今天矫正 {n} 周", pt: "{n} semanas corrigidas hoje" },
  ageMonthsCorrected: { en: "{n} months corrected today", zh: "今天矫正 {n} 个月", pt: "{n} meses corrigidos hoje" },
  tooYoungTitle: { en: "Too early for solids — and that's fine", zh: "现在开始辅食还太早——这很正常", pt: "Ainda é cedo pra sólidos — e tudo bem" },
  tooYoungBody: {
    en: "Milk or formula is all {name} needs right now. Set the profile up anyway: we'll show you what to watch for, and food picks turn on around {date}.",
    zh: "现在{name}只需要母乳或配方奶。你还是可以先建好档案：我们会告诉你该观察什么，食物推荐会在 {date} 前后开启。",
    pt: "Leite ou fórmula é tudo que {name} precisa agora. Configure o perfil mesmo assim: vamos mostrar o que observar, e as sugestões de alimentos ligam perto de {date}.",
  },
  earlyWindowTitle: { en: "In the pediatrician-guided window", zh: "儿科医生指导下的提前窗口", pt: "Na janela orientada pelo pediatra" },
  earlyWindowBody: {
    en: "Most babies start at 6 months — for {name}, around {date}. Between 4 and 6 months we only unlock the plan if your pediatrician has told you to start.",
    zh: "大多数宝宝在 6 个月开始——{name}大约在 {date}。在 4–6 个月之间，只有当儿科医生明确让你开始时，我们才会解锁计划。",
    pt: "A maioria dos bebês começa aos 6 meses — pra {name}, por volta de {date}. Entre 4 e 6 meses só liberamos o plano se o pediatra orientou a começar.",
  },
  whenToStartLink: { en: "Read: when to start solids", zh: "延伸阅读：什么时候开始辅食", pt: "Leia: quando começar a introdução alimentar" },

  // Shared "why is this button not doing anything" panel.
  fixBeforeNext: { en: "Before you continue:", zh: "继续之前，还差：", pt: "Antes de continuar:" },
  needBirthDate: {
    en: "Add a birth date — every recommendation is keyed to your baby's age.",
    zh: "请填写出生日期——所有推荐都以宝宝的月龄为准。",
    pt: "Adicione a data de nascimento — toda recomendação depende da idade do bebê.",
  },
  needFullBirthDate: {
    en: "The birth date looks incomplete — fill in the month, day and year.",
    zh: "出生日期填写不完整——请把年、月、日都填上。",
    pt: "A data de nascimento parece incompleta — preencha mês, dia e ano.",
  },
  birthDateFuture: {
    en: "That birth date is in the future. If you're expecting, come back once your baby has arrived.",
    zh: "这个出生日期在未来。如果还没出生，等宝宝出生后再回来。",
    pt: "Essa data de nascimento está no futuro. Se você está grávida, volte quando o bebê nascer.",
  },
  needDueDate: {
    en: "Add the original due date, or uncheck “born more than 3 weeks early”.",
    zh: "请填写原预产期，或取消勾选“早产超过 3 周”。",
    pt: 'Adicione a data prevista original, ou desmarque "nasceu com mais de 3 semanas de antecedência".',
  },
  dueDateBeforeBirth: {
    en: "The due date should come after the birth date for a baby born early.",
    zh: "早产宝宝的预产期应该晚于出生日期。",
    pt: "A data prevista deve vir depois da data de nascimento pra um bebê prematuro.",
  },
  needFeedingStyle: {
    en: "Pick how you'd like to feed — you can change this any time.",
    zh: "请选择你想怎么喂——之后随时可以修改。",
    pt: "Escolha como você quer alimentar — pode mudar isso a qualquer momento.",
  },
  needEczema: { en: "Answer the eczema question.", zh: "请回答湿疹的问题。", pt: "Responda a pergunta sobre eczema." },
  needAllergyAnswer: {
    en: "Answer whether there's a diagnosed food allergy.",
    zh: "请回答是否已确诊食物过敏。",
    pt: "Responda se há alguma alergia alimentar diagnosticada.",
  },
  needFamilyAnswer: {
    en: "Answer the family history question.",
    zh: "请回答家族史的问题。",
    pt: "Responda a pergunta sobre histórico familiar.",
  },
  needDisclaimer: {
    en: "Tick the box above to confirm you've read this.",
    zh: "请勾选上面的方框，确认你已阅读。",
    pt: "Marque a caixa acima pra confirmar que você leu isso.",
  },

  // Step 1 — allergy risk quiz
  riskTitle: { en: "A few quick allergy questions", zh: "几个简短的过敏问题", pt: "Algumas perguntas rápidas sobre alergia" },
  riskLede: {
    en: "These set the allergen introduction plan (based on the NIAID guidelines).",
    zh: "这些问题决定过敏原引入计划（基于 NIAID 指南）。",
    pt: "Isso define o plano de introdução de alérgenos (baseado no protocolo da Sociedade Brasileira de Pediatria).",
  },
  eczemaQ: { en: "Does your baby have eczema?", zh: "宝宝有湿疹吗？", pt: "Seu bebê tem eczema?" },
  no: { en: "No", zh: "没有", pt: "Não" },
  yes: { en: "Yes", zh: "有", pt: "Sim" },
  mildModerate: { en: "Mild to moderate", zh: "轻到中度", pt: "Leve a moderado" },
  severe: { en: "Severe", zh: "重度", pt: "Grave" },
  eczemaHelp: {
    en: "Mild–moderate: occasional patches, managed with moisturizer or mild treatment. Severe: persistent or widespread, needs prescription treatment.",
    zh: "轻到中度：偶尔出现斑块，用润肤霜或温和治疗就能控制。重度：持续或大面积出现，需要处方药治疗。",
    pt: "Leve a moderado: manchas ocasionais, controladas com hidratante ou tratamento leve. Grave: persistente ou generalizado, precisa de tratamento com receita.",
  },
  allergyQ: { en: "Any diagnosed food allergy already?", zh: "已经确诊过食物过敏吗？", pt: "Alguma alergia alimentar já diagnosticada?" },
  knownWhichQ: { en: "Which one(s)?", zh: "是哪一种？", pt: "Qual(is)?" },
  knownWhichHelp: {
    en: "Tap any that apply. We'll keep these — and the foods that contain them — out of your suggestions and your plan.",
    zh: "点选所有相关的。我们会把这些以及含有它们的食物从推荐和计划中排除。",
    pt: "Toque em todos que se aplicam. Vamos manter esses — e os alimentos que os contêm — fora das suas sugestões e do plano.",
  },
  /** Shown under both allergen pickers — CMPA is the one parents ask about most. */
  cmpaHint: {
    en: "Cow's milk protein allergy (CMPA) is the most common one in the first year — that's “Milk (dairy)”.",
    zh: "牛奶蛋白过敏（CMPA）是第一年里最常见的一种——对应“牛奶（乳制品）”。",
    pt: "Alergia à proteína do leite de vaca (APLV) é a mais comum no primeiro ano — é o item “Leite (laticínios)”.",
  },
  avoidingTitle: {
    en: "We're avoiding a food, but nothing is confirmed.",
    zh: "我们在回避某种食物，但还没有确诊。",
    pt: "Estamos evitando um alimento, mas nada está confirmado.",
  },
  avoidingDesc: {
    en: "Optional — a reaction you suspect, or something you've been advised to hold off on for now.",
    zh: "可选——你怀疑有反应，或者有人建议暂时先别吃的食物。",
    pt: "Opcional — uma reação que você suspeita, ou algo que te orientaram a segurar por enquanto.",
  },
  avoidingWhichQ: { en: "What are you holding off on?", zh: "你们暂时不打算给宝宝吃什么？", pt: "O que você está segurando?" },
  avoidingWhichHelp: {
    en: "We'll leave it out of your suggestions for now, and you can change this any time. It's worth mentioning at your next pediatrician visit — Nutrin can't tell whether a food is really the cause.",
    zh: "我们暂时不会在推荐里安排它，你随时可以修改。这件事值得在下次儿科就诊时提一下——Nutrin 无法判断某种食物是不是真正的原因。",
    pt: "Vamos deixar isso fora das suas sugestões por enquanto, e você pode mudar isso quando quiser. Vale a pena mencionar na próxima consulta — o Nutrin não consegue saber se um alimento é realmente a causa.",
  },
  familyQ: {
    en: "Parent or sibling with food allergy, eczema, or asthma?",
    zh: "父母或兄弟姐妹有食物过敏、湿疹或哮喘吗？",
    pt: "Algum dos pais ou irmão tem alergia alimentar, eczema ou asma?",
  },
  highRiskNote: {
    en: "This puts your baby in the higher-risk group for peanut allergy. We'll hold peanut until you confirm your pediatrician or allergist has cleared it — worth asking about at the 4- or 6-month visit.",
    zh: "这意味着宝宝属于花生过敏的较高风险人群。我们会先不安排花生，直到你确认儿科医生或过敏专科医生已同意引入——可以在 4 个月或 6 个月体检时问一下。",
    pt: "Isso coloca seu bebê no grupo de maior risco pra alergia a amendoim. Vamos segurar o amendoim até você confirmar que o pediatra ou alergista liberou — vale perguntar na consulta de 4 ou 6 meses.",
  },
  back: { en: "Back", zh: "返回", pt: "Voltar" },
  nextReadiness: { en: "Next: readiness", zh: "下一步：准备信号", pt: "Próximo: sinais de prontidão" },

  // Step 2 — readiness quiz
  readinessTitle: {
    en: "Is {name} showing the readiness signs?",
    zh: "{name}出现准备好的信号了吗？",
    pt: "{name} está mostrando os sinais de prontidão?",
  },
  yourBaby: { en: "your baby", zh: "宝宝", pt: "seu bebê" },
  yourBabyCap: { en: "Your baby", zh: "宝宝", pt: "Seu bebê" },
  readinessLede: {
    en: "Most babies show all of these around 6 months. Check what you're seeing:",
    zh: "大多数宝宝在 6 个月左右会出现所有这些信号。勾选你已经观察到的：",
    pt: "A maioria dos bebês mostra todos esses sinais por volta dos 6 meses. Marque o que você está vendo:",
  },
  notAllYet: {
    en: "Not all there yet? Totally normal — save the profile anyway and we'll show you what to watch for instead of food picks. Or, if your pediatrician told you to start, check the box below and the program unlocks today.",
    zh: "还没全部出现？完全正常——照样保存档案，我们会告诉你该观察什么，而不是推荐食物。如果儿科医生让你现在开始，勾选下面的选项，计划今天就会解锁。",
    pt: "Ainda não apareceu tudo? Totalmente normal — salve o perfil mesmo assim e vamos te mostrar o que observar em vez de sugestões de comida. Ou, se o pediatra orientou a começar, marque a caixa abaixo e o programa libera hoje.",
  },
  earlyStartTitle: {
    en: "We're starting on our pediatrician's specific advice.",
    zh: "我们是按儿科医生的明确建议开始的。",
    pt: "Estamos começando por orientação específica do pediatra.",
  },
  earlyStartDesc: {
    en: "This unlocks the program from 4 months, even before every readiness sign appears — pediatrician-guided programs often start early.",
    zh: "这会从 4 个月起解锁计划，即使准备信号还没全部出现——医生指导下的方案常常提前开始。",
    pt: "Isso libera o programa a partir dos 4 meses, mesmo antes de todos os sinais aparecerem — programas orientados pelo pediatra costumam começar mais cedo.",
  },
  nextLastThing: { en: "Next: one last thing", zh: "下一步：最后一件事", pt: "Próximo: uma última coisa" },

  // Step 3 — disclaimer + verdict + branch
  finishTitle: { en: "One last thing", zh: "最后一件事", pt: "Uma última coisa" },
  disclaimer: {
    en: "I understand Nutrin is a free educational guide, not medical advice, and that my pediatrician's guidance comes first. All data stays on this device unless I export it.",
    zh: "我了解 Nutrin 是免费的科普指南，不是医疗建议；儿科医生的意见永远优先。所有数据都保存在这台设备上，除非我自己导出。",
    pt: "Entendo que o Nutrin é um guia educativo gratuito, não é conselho médico, e que a orientação do meu pediatra vem primeiro. Todos os dados ficam neste aparelho a menos que eu exporte.",
  },
  verdictEyebrow: {
    en: "Readiness verdict · {count} of {total} signs",
    zh: "准备程度判定 · {count}/{total} 个信号",
    pt: "Veredito de prontidão · {count} de {total} sinais",
  },
  itsTime: { en: "It's time", zh: "是时候了", pt: "Chegou a hora" },
  /** Rendered inside the accent-colored span that closes the headline. */
  itsTimeDot: { en: ".", zh: "。", pt: "." },
  allSignsBody: {
    en: "{name} is showing all {total} readiness signs. Tomorrow morning is a perfectly good day one — your first week is built around iron-rich, one-ingredient starts.",
    zh: "{name}已经出现全部 {total} 个准备信号。明天早上就是很好的第一天——第一周的安排以富含铁的单一食材为主。",
    pt: "{name} está mostrando todos os {total} sinais de prontidão. Amanhã de manhã é um ótimo dia um — sua primeira semana é feita de ingredientes únicos ricos em ferro.",
  },
  earlyStartBody: {
    en: "You're starting on your pediatrician's specific advice — the plan unlocks today, and we'll keep picks to smooth, mashable first foods.",
    zh: "你们是按儿科医生的明确建议开始的——计划今天解锁，我们会把推荐控制在细腻、可压成泥的初期食物。",
    pt: "Vocês estão começando por orientação específica do pediatra — o plano libera hoje, e vamos manter as sugestões em alimentos lisos e fáceis de amassar.",
  },
  notYetTitle: { en: "Not yet — and that's normal", zh: "还没到时候——这很正常", pt: "Ainda não — e isso é normal" },
  /** Rendered inside the accent-colored span that closes the headline. */
  notYetDot: { en: ".", zh: "。", pt: "." },
  notYetBody: {
    en: "{name} isn't showing all the signs, so we won't suggest foods yet. We'll show you exactly what to watch for, and the plan flips on the day the signs line up.",
    zh: "{name}还没出现全部信号，所以我们暂时不推荐食物。我们会明确告诉你该观察什么，等信号齐了，计划当天就会开启。",
    pt: "{name} ainda não está mostrando todos os sinais, então não vamos sugerir alimentos ainda. Vamos mostrar exatamente o que observar, e o plano liga no dia em que os sinais baterem.",
  },
  watchingFor: { en: "Watching for", zh: "正在观察", pt: "Observando" },
  pedAdviceQ: {
    en: "Starting on your pediatrician's advice?",
    zh: "是按儿科医生的建议开始的？",
    pt: "Começando por orientação do pediatra?",
  },
  pedAdviceDesc: {
    en: "That unlocks the program from 4 months — we'll keep picks to smooth, mashable first foods.",
    zh: "这会从 4 个月起解锁计划——推荐会控制在细腻、可压成泥的初期食物。",
    pt: "Isso libera o programa a partir dos 4 meses — vamos manter as sugestões em alimentos lisos e fáceis de amassar.",
  },
  beginToday: { en: "Begin today", zh: "今天就开始", pt: "Começar hoje" },
  saveProfile: { en: "Save profile", zh: "保存档案", pt: "Salvar perfil" },
  startFresh: { en: "Start fresh → see today's plan", zh: "从头开始 → 看今天的计划", pt: "Começar do zero → ver o plano de hoje" },
  alreadyStarted: { en: "We've already started → import", zh: "我们已经开始了 → 导入进度", pt: "Já começamos → importar progresso" },

  // Shell
  h1Edit: { en: "Edit profile", zh: "编辑档案", pt: "Editar perfil" },
  h1Add: { en: "Add another baby", zh: "再添加一个宝宝", pt: "Adicionar outro bebê" },
  h1Setup: { en: "Let's set up your plan", zh: "来设置你的计划吧", pt: "Vamos configurar seu plano" },
  stepOf: { en: "STEP {step} OF {total}", zh: "第 {step} 步，共 {total} 步", pt: "PASSO {step} DE {total}" },
  twoMin: { en: "~2 MIN TOTAL", zh: "总共约 2 分钟", pt: "~2 MIN NO TOTAL" },
  browseBefore: { en: "Prefer to look around first?", zh: "想先随便看看？", pt: "Prefere dar uma olhada primeiro?" },
  browseLink: { en: "Browse the food library", zh: "浏览食物库", pt: "Navegar na biblioteca de alimentos" },
  browseAfter: { en: "without a profile.", zh: "不需要先建档案。", pt: "sem precisar de perfil." },
} satisfies Msgs;

/** The five readiness signs, in display order (checkbox rows + "watching for" list). */
export const READINESS_SIGN_MSGS: Msg[] = [
  { en: "Sits upright with little or no support", zh: "几乎不用扶就能坐直", pt: "Senta ereto com pouco ou nenhum apoio" },
  { en: "Steady head control", zh: "头部稳定，不摇晃", pt: "Controle firme da cabeça" },
  { en: "Brings hands and toys to the mouth", zh: "会把手和玩具送进嘴里", pt: "Leva as mãos e brinquedos à boca" },
  { en: "Watches your food with real interest", zh: "盯着你的食物，兴趣十足", pt: "Observa sua comida com interesse real" },
  {
    en: "The tongue-thrust reflex has faded (food isn't automatically pushed back out)",
    zh: "挺舌反射已消退（食物不会被自动顶出来）",
    pt: "O reflexo de protrusão da língua já diminuiu (a comida não é automaticamente empurrada pra fora)",
  },
];
