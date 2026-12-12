import type { Msgs } from "../config";

/** Plan board copy (src/app/plan/page.tsx + PlanBoard.tsx). */
export const planMsgs = {
  title: { en: "Introduction plan", zh: "引入计划", pt: "Plano de introdução" },
  metaDescription: {
    en: "Drag foods onto a 12-week timeline. Iron early and allergens one at a time are the science; the rest of the order is yours.",
    zh: "把食物拖到 12 周的时间线上。富含铁的食物先吃、过敏原一次一种是科学结论；其余的顺序由你决定。",
    pt: "Arraste alimentos numa linha do tempo de 12 semanas. Ferro cedo e um alérgeno de cada vez é o que a ciência recomenda; o resto da ordem é sua.",
  },
  setupTitle: { en: "Set up a profile to plan", zh: "先建立宝宝档案再开始规划", pt: "Configure um perfil pra planejar" },
  setupBody: {
    en: "The planner uses your baby's age and allergy profile to sanity-check every week.",
    zh: "规划器会根据宝宝的月龄和过敏档案，逐周帮你把关。",
    pt: "O planejador usa a idade e o perfil de alergia do seu bebê pra conferir cada semana.",
  },
  setupLink: { en: "Start here →", zh: "从这里开始 →", pt: "Comece aqui →" },
  suggestPlan: { en: "Suggest a plan", zh: "生成建议计划", pt: "Sugerir um plano" },
  resuggestPlan: { en: "Re-suggest plan", zh: "重新生成计划", pt: "Sugerir de novo" },
  clearConfirm: { en: "Clear everything?", zh: "全部清空？", pt: "Limpar tudo?" },
  yes: { en: "Yes", zh: "是", pt: "Sim" },
  no: { en: "No", zh: "否", pt: "Não" },
  clearPlan: { en: "Clear plan", zh: "清空计划", pt: "Limpar plano" },
  intro: {
    en: "Two rules are science: iron-rich foods early, and common allergens one at a time (then kept in rotation). Beyond that, the order is genuinely yours — drag foods around, or tap a food below to add it to the selected week. The board warns, it never dictates.",
    zh: "只有两条规则来自科学：富含铁的食物要早吃，常见过敏原一次引入一种（之后保持轮换）。除此之外，顺序完全由你决定——可以拖动食物，也可以点按下方的食物，把它加进选中的那一周。看板只会提醒，从不替你做主。",
    pt: "Duas regras vêm da ciência: alimentos ricos em ferro cedo, e alérgenos comuns um de cada vez (depois mantidos em rotação). Fora isso, a ordem é toda sua — arraste os alimentos, ou toque num alimento abaixo pra adicionar à semana selecionada. O quadro avisa, nunca decide por você.",
  },
  introLink: { en: "Does order matter? →", zh: "顺序重要吗？→", pt: "A ordem importa? →" },
  noPlanTitle: { en: "No plan yet", zh: "还没有计划", pt: "Ainda sem plano" },
  /** {name} = baby nickname. */
  noPlanBody: {
    en: "\"Suggest a plan\" builds a 12-week starting point from {name}'s age, allergy profile, and what you've already logged — every bit of it editable.",
    zh: "“生成建议计划”会根据{name}的月龄、过敏档案和你已记录的内容，搭好一个 12 周的起点——每一处都可以修改。",
    pt: '"Sugerir um plano" monta um ponto de partida de 12 semanas a partir da idade de {name}, do perfil de alergia e do que você já registrou — tudo editável.',
  },
  worthALook: { en: "Worth a look", zh: "值得看一眼", pt: "Vale uma olhada" },
  // --- Plan drift (foods eaten that the plan never listed) ---
  /** {n} = distinct eaten foods not on the plan, {name} = baby nickname. */
  driftTitle: { en: "{n} foods eaten were never on the plan", zh: "已吃的 {n} 种食物不在计划里", pt: "{n} alimentos comidos nunca estiveram no plano" },
  driftBody: {
    en: "{name} is eating around this plan: {foods}. Re-suggesting rebuilds the remaining steps from what has actually been eaten, and skips every food already tried.",
    zh: "{name}吃的东西已经超出了这个计划：{foods}。重新生成会根据实际吃过的食物重排剩下的步骤，并跳过所有已经尝试过的食物。",
    pt: "{name} está comendo fora deste plano: {foods}. Sugerir de novo reconstrói os próximos passos a partir do que foi comido de verdade, e pula o que já foi testado.",
  },
  driftButton: { en: "Re-suggest from what {name} eats", zh: "按{name}实际吃的重新生成", pt: "Sugerir de novo a partir do que {name} come" },
  // --- First bite (shown while nothing has been eaten yet) ---
  /**
   * A mother wrote in from this exact state: a fresh plan, beef at the top,
   * and no way to tell whether the board assumed foods she had already
   * cleared. These lines say what the plan is, which food is the first bite,
   * and why that food leads.
   */
  firstBiteTitle: { en: "This plan starts at the first bite", zh: "这份计划从第一口辅食开始", pt: "Esse plano começa na primeira mordida" },
  /** {food} = lead food, {date} = its short date. */
  firstBiteNew: {
    en: "Nothing here has been eaten yet, so every food on the board is a new one. {food} on {date} is the first bite.",
    zh: "这里的食物都还没吃过，所以看板上每一种都是新食物。{date}的{food}就是第一口。",
    pt: "Nada aqui foi comido ainda, então todo alimento no quadro é novo. {food} em {date} é a primeira mordida.",
  },
  /** {food} = lead food. One line per rule that can put a food first. */
  firstBiteIron: {
    en: "{food} leads because the iron a baby is born with runs out at about six months. An iron-rich food early is one of the two rules with evidence behind it.",
    zh: "{food}排在最前面，是因为宝宝出生时带的铁储备在六个月左右就用完了。早点吃富含铁的食物，是两条有证据支持的规则之一。",
    pt: "{food} vem primeiro porque o ferro com que o bebê nasce acaba por volta dos seis meses. Um alimento rico em ferro cedo é uma das duas regras com evidência por trás.",
  },
  firstBiteFirstFood: {
    en: "{food} leads because its texture is one of the easiest to get right at a first meal.",
    zh: "{food}排在最前面，是因为它的质地在第一餐里最容易做对。",
    pt: "{food} vem primeiro porque sua textura é uma das mais fáceis de acertar numa primeira refeição.",
  },
  firstBiteAge: {
    en: "{food} leads because it is ready for this age and opens the plan with a food group the later weeks come back to.",
    zh: "{food}排在最前面，是因为它适合这个月龄，而且后面几周还会再吃到同一类食物。",
    pt: "{food} vem primeiro porque é adequado pra essa idade e abre o plano com um grupo alimentar que as semanas seguintes retomam.",
  },
  /** {food} = lead food. Sends a parent to the prep page for the first meal. */
  firstBiteHowTo: { en: "How to serve {food} →", zh: "{food}怎么做给宝宝吃 →", pt: "Como servir {food} →" },
  firstBiteFollow: {
    en: "You can serve it as written. To open with a different food, drag that food into week 1 — the board keeps the {days}-day spacing and the one-new-allergen-a-week rule for you.",
    zh: "可以照着这份计划喂。如果想换一种食物开头，把它拖到第 1 周——间隔 {days} 天、每周只加一种新过敏原，这两条看板会替你守住。",
    pt: "Você pode servir como está escrito. Pra começar com outro alimento, arraste-o pra semana 1 — o quadro mantém o espaçamento de {days} dias e a regra de um alérgeno novo por semana pra você.",
  },
  thisWeek: { en: "This week", zh: "本周", pt: "Esta semana" },
  thisWeekBadge: { en: "this week", zh: "本周", pt: "esta semana" },
  /** {n} = 1-based week number. */
  weekN: { en: "Week {n}", zh: "第 {n} 周", pt: "Semana {n}" },
  dropFoodsHere: { en: "drop foods here", zh: "把食物拖到这里", pt: "solte alimentos aqui" },
  /** {label} = emoji + food name chip label. */
  moveChip: { en: "Move {label}", zh: "移动{label}", pt: "Mover {label}" },
  moveChipWarning: {
    en: "Move {label} — warning: {message}",
    zh: "移动{label}——警告：{message}",
    pt: "Mover {label} — aviso: {message}",
  },
  removeFromPlan: { en: "Remove {label} from plan", zh: "把{label}从计划中移除", pt: "Remover {label} do plano" },
  unplannedFoods: { en: "Unplanned foods", zh: "未安排的食物", pt: "Alimentos não planejados" },
  searchPlaceholder: { en: "Search…", zh: "搜索…", pt: "Buscar…" },
  searchAria: { en: "Search unplanned foods", zh: "搜索未安排的食物", pt: "Buscar alimentos não planejados" },
  tapAddsTo: { en: "Tap adds to", zh: "点按添加到", pt: "Toque adiciona a" },
  weekSelectAria: {
    en: "Week that tapped foods are added to",
    zh: "点按的食物添加到哪一周",
    pt: "Semana em que os alimentos tocados são adicionados",
  },
  startEmpty: { en: "start with an empty board", zh: "从空白看板开始", pt: "começar com um quadro vazio" },
  trayHint: {
    en: "Drag onto a week, or tap to add to the selected week. Drop a planned food back here to remove it.",
    zh: "把食物拖到某一周，或点按加入选中的那一周。把已安排的食物拖回这里即可移除。",
    pt: "Arraste pra uma semana, ou toque pra adicionar à semana selecionada. Solte um alimento planejado de volta aqui pra removê-lo.",
  },

  // --- Day-level scheduling (spacing explainer + chip start dates) ---
  /** {days} = INTRO_SPACING_DAYS. */
  spacingNote: {
    en: "New foods start about {days} days apart, so a reaction can be traced back to one food.",
    zh: "每种新食物之间大约相隔 {days} 天，这样一旦出现反应，就能追溯到具体是哪一种。",
    pt: "Alimentos novos começam com cerca de {days} dias de intervalo, pra que uma reação possa ser rastreada a um alimento.",
  },
  // --- Per-week "add a food" combobox ---
  addFood: { en: "+ Add food", zh: "+ 添加食物", pt: "+ Adicionar alimento" },
  /** {week} = week lane label. */
  addFoodAria: { en: "Add a food to {week}", zh: "添加食物到{week}", pt: "Adicionar um alimento a {week}" },
  closeAddFood: { en: "Close", zh: "收起", pt: "Fechar" },
  /** {week} = week lane label. Kept distinct from the tray's search label. */
  addFoodSearchAria: { en: "Find a food to add to {week}", zh: "查找要添加到{week}的食物", pt: "Buscar um alimento pra adicionar a {week}" },
  addFoodPlaceholder: { en: "Type a food name…", zh: "输入食物名称…", pt: "Digite o nome de um alimento…" },
  addFoodListAria: { en: "Matching foods", zh: "匹配的食物", pt: "Alimentos encontrados" },
  addFoodNoMatch: { en: "No foods match that.", zh: "没有匹配的食物。", pt: "Nenhum alimento encontrado." },
  /** {n} = matches beyond the visible cap. */
  addFoodMore: { en: "{n} more match — keep typing to narrow it down.", zh: "还有 {n} 个匹配——继续输入可以缩小范围。", pt: "{n} resultados a mais — continue digitando pra refinar." },
  /** {months} = food.minAgeMonths. */
  hintMinAge: { en: "{months}m+", zh: "{months} 个月以上", pt: "{months}m+" },
  /** {allergen} = localized allergen label. */
  hintAllergen: { en: "allergen: {allergen}", zh: "过敏原：{allergen}", pt: "alérgeno: {allergen}" },
  hintChoking: { en: "high choking risk", zh: "高窒息风险", pt: "alto risco de engasgo" },
  /** {n} = 1-based week number the food already sits in. */
  hintAlreadyIn: { en: "already in week {n} — picking it moves it", zh: "已在第 {n} 周——选中即可移过来", pt: "já está na semana {n} — escolher move pra cá" },

  // --- Where the plan actually stands (lib/plan-progress) ---
  standingTitle: { en: "Where you are", zh: "当前进度", pt: "Onde você está" },
  /** {done} / {total} = foods introduced out of the plan's length. */
  standingCount: { en: "{done} of {total} introduced", zh: "{total} 种中已引入 {done} 种", pt: "{done} de {total} introduzidos" },
  standingNow: { en: "Introducing now", zh: "正在引入", pt: "Introduzindo agora" },
  standingNothingNow: {
    en: "Nothing new today. Next up has the next food and its date.",
    zh: "今天不加新食物。“接下来”里有下一种食物和它的日期。",
    pt: "Nada novo hoje. Em \"a seguir\" está o próximo alimento e sua data.",
  },
  standingNextUp: { en: "Next up", zh: "接下来", pt: "A seguir" },
  standingOnHold: { en: "On hold", zh: "暂停中", pt: "Em pausa" },
  standingFinished: { en: "Every food on this plan has had its turn.", zh: "这份计划里的食物都轮过一遍了。", pt: "Todo alimento deste plano já teve sua vez." },
  /** {n} = days the plan is running behind its written dates. */
  standingBehind: {
    en: "Running {n} days behind the written dates — the ones below are the real ones.",
    zh: "比原定日期晚了 {n} 天——下面显示的是实际日期。",
    pt: "Rodando {n} dias atrás das datas originais — as de baixo são as reais.",
  },
  resumeOnHold: { en: "Manage holds →", zh: "管理暂停 →", pt: "Gerenciar pausas →" },

  // --- Weekly menu (src/components/plan/WeeklyMenu.tsx) ---
  menuTitle: { en: "This week on the table", zh: "本周上桌", pt: "Esta semana na mesa" },
  menuLede: {
    en: "Recipes built only from what {name} has already cleared, with each day's new food worked into that day.",
    zh: "这些食谱只用{name}已经排敏成功的食物，并把每天要引入的新食物安排在当天。",
    pt: "Receitas feitas só com o que {name} já pode comer, com o alimento novo de cada dia encaixado naquele dia.",
  },
  /** {n} = distinct recipes across the seven days. */
  menuCount: { en: "{n} recipes", zh: "{n} 道", pt: "{n} receitas" },
  menuToday: { en: "Today", zh: "今天", pt: "Hoje" },
  menuTomorrow: { en: "Tomorrow", zh: "明天", pt: "Amanhã" },
  /** {food} = the food the plan introduces that day. */
  menuNewFood: { en: "new: {food}", zh: "新食物：{food}", pt: "novo: {food}" },
  /** Shown when a day has no recipe at all, not when it has no new food. */
  menuNoRecipe: {
    en: "No recipe fits this day yet — serve from the pantry as usual.",
    zh: "这天暂时没有合适的食谱——照常用已有的食材做。",
    pt: "Nenhuma receita se encaixa nesse dia ainda — sirva da despensa como de costume.",
  },
  menuServePlain: {
    en: "No recipe fits it yet — offer it plain beside the meal below.",
    zh: "暂时没有合适的食谱——把它单独放在下面这道菜旁边给宝宝尝。",
    pt: "Nenhuma receita se encaixa ainda — ofereça puro ao lado da refeição abaixo.",
  },
  menuNothingYet: {
    en: "Log a few foods and the week fills in. A recipe appears only when every ingredient is already cleared.",
    zh: "多记录几种食物，这一周就会排满。只有每种食材都已排敏成功，食谱才会出现。",
    pt: "Registre alguns alimentos e a semana se preenche. Uma receita só aparece quando todo ingrediente já está liberado.",
  },
  menuAllRecipes: { en: "All recipes →", zh: "全部食谱 →", pt: "Todas as receitas →" },
  menuFootnote: {
    en: "One new food a day at most, and it always shares the plate with foods settled for a week — so a reaction has one plausible cause.",
    zh: "每天最多一种新食物，而且总是和已经稳定一周的食物搭配——这样出现反应时，原因只有一个。",
    pt: "No máximo um alimento novo por dia, e ele sempre divide o prato com alimentos já estabelecidos há uma semana — assim uma reação tem uma causa plausível.",
  },

  // --- Step status, shared with Today ---
  stepIntroduced: { en: "introduced", zh: "已引入", pt: "introduzido" },
  stepOffered: { en: "offered", zh: "已尝试", pt: "oferecido" },
  stepNow: { en: "now", zh: "进行中", pt: "agora" },
  stepOnHold: { en: "on hold", zh: "暂停中", pt: "em pausa" },
  whenToday: { en: "today", zh: "今天", pt: "hoje" },
  whenTomorrow: { en: "tomorrow", zh: "明天", pt: "amanhã" },
  /** {n} = whole days from today. */
  whenInDays: { en: "in {n} days", zh: "{n} 天后", pt: "em {n} dias" },
  /** {date} = the date the plan originally reserved. */
  originallyOn: { en: "originally {date}", zh: "原定 {date}", pt: "originalmente {date}" },
} satisfies Msgs;
