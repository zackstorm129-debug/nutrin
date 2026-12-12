import type { Msgs } from "../config";

/** The Full day view dashboard (src/app/today/FullDayToday.tsx). */
export const fullDayMsgs = {
  greeting: { en: "Today for {name}", zh: "{name}的今天", pt: "Hoje pra {name}" },

  // Today's progress bar (src/app/today/DayProgress.tsx)
  progressTitle: { en: "Today's progress", zh: "今天的进度", pt: "Progresso de hoje" },
  /** {done} of {total} goals. */
  progressAria: { en: "{done} of {total} goals done today", zh: "今天完成了 {done}/{total} 个目标", pt: "{done} de {total} metas feitas hoje" },
  /** {food} = the plan's food for today. */
  progressPlanFood: { en: "Plan food: {food}", zh: "计划食物：{food}", pt: "Alimento do plano: {food}" },
  progressSolids: { en: "Solids today", zh: "今天吃辅食", pt: "Alimentação hoje" },
  /** {n} activities logged today, {goal} = the daily goal. */
  progressActivities: { en: "Activities {n} of {goal}", zh: "亲子活动 {n}/{goal}", pt: "Atividades {n} de {goal}" },
  progressAllDone: { en: "Every goal done today. 🎉", zh: "今天的目标都完成啦。🎉", pt: "Todas as metas de hoje feitas. 🎉" },
  toDoTitle: { en: "To do today", zh: "今天要做的", pt: "Pra fazer hoje" },
  toDoHint: { en: "Swipe right, or tap ✓, when it's done.", zh: "做完后向右滑动，或点 ✓。", pt: "Deslize pra direita, ou toque em ✓, quando terminar." },
  allCaughtUp: { en: "All caught up for today. 🎉", zh: "今天都做完啦。🎉", pt: "Tudo em dia hoje. 🎉" },
  tryFood: { en: "Try {food}", zh: "尝试{food}", pt: "Experimentar {food}" },
  /** A food the baby already eats — it fills the tray around the plan. */
  keepOffering: { en: "Keep offering {food}", zh: "继续给{food}", pt: "Continuar oferecendo {food}" },
  /** The plan step being introduced again inside its observation window. */
  offerAgain: { en: "Offer {food} again", zh: "再给一次{food}", pt: "Oferecer {food} de novo" },
  /** {k} = position of the step, {total} = steps in the plan. */
  planStep: { en: "On the plan · step {k} of {total}", zh: "计划中 · 第 {k}/{total} 步", pt: "No plano · passo {k} de {total}" },
  /** {day} = day inside the observation window, {days} = its length. */
  planWatching: {
    en: "On the plan · day {day} of {days}, watching for a reaction",
    zh: "计划中 · 观察期第 {day}/{days} 天，留意反应",
    pt: "No plano · dia {day} de {days}, observando reação",
  },
  markEaten: { en: "Ate it", zh: "已吃", pt: "Comeu" },
  /** {name} = baby nickname. Shown at the top of the list when there is no plan. */
  noPlanRow: { en: "Build {name}'s plan first", zh: "先给{name}搭一个计划", pt: "Monte o plano de {name} primeiro" },
  noPlanRowBody: {
    en: "The picks below are a best guess until there is a plan for them to follow.",
    zh: "有了计划，下面的推荐才会照着计划走。现在只是大致的猜测。",
    pt: "As sugestões abaixo são um palpite até existir um plano pra seguir.",
  },
  /** {n} = distinct eaten foods the plan never listed. */
  offPlanRow: { en: "{n} foods eaten were never on the plan", zh: "已吃的 {n} 种食物不在计划里", pt: "{n} alimentos comidos nunca estiveram no plano" },
  /** {name} = baby nickname. */
  offPlanRowBody: {
    en: "Re-suggest the rest of the plan from what {name} actually eats.",
    zh: "根据{name}实际吃过的食物，重新生成剩下的计划。",
    pt: "Sugira de novo o resto do plano a partir do que {name} realmente come.",
  },

  doneTitle: { en: "Done today", zh: "今天已完成", pt: "Feito hoje" },
  solidsTitle: { en: "Solids", zh: "辅食", pt: "Alimentação" },
  sleepTitle: { en: "Sleep", zh: "睡眠", pt: "Sono" },
  feedingTitle: { en: "Feeding", zh: "喂奶", pt: "Mamadas" },
  diapersTitle: { en: "Diapers", zh: "尿布", pt: "Fraldas" },

  solidsEaten: { en: "{n} eaten", zh: "已吃 {n} 种", pt: "{n} comidos" },
  noneYet: { en: "None yet", zh: "还没有", pt: "Nenhum ainda" },
  bottlesToday: { en: "{n} bottles · {total}", zh: "{n} 瓶 · {total}", pt: "{n} mamadeiras · {total}" },
  /** {n} feeds at the breast, {dur} on both sides together. */
  breastfeedsToday: { en: "{n} breastfeeds · {dur}", zh: "亲喂 {n} 次 · {dur}", pt: "{n} mamadas · {dur}" },
  diapersCount: { en: "{n} changes", zh: "换了 {n} 次", pt: "{n} trocas" },
  sleepSoFar: { en: "{dur} so far", zh: "已睡 {dur}", pt: "{dur} até agora" },
  nextWindow: { en: "Next: {a} – {b}", zh: "下次：{a}–{b}", pt: "Próximo: {a} – {b}" },
  activitiesTitle: { en: "Activities", zh: "亲子活动", pt: "Atividades" },
  activitiesCount: { en: "{n} logged", zh: "记了 {n} 次", pt: "{n} registradas" },
  logActivity: { en: "Log activity", zh: "记录活动", pt: "Registrar atividade" },
  // Symptoms card (2026-11-30 feedback)
  symptomsTitle: { en: "Symptoms", zh: "症状", pt: "Sintomas" },
  symptomsNone: { en: "None noted", zh: "没有记录", pt: "Nenhum notado" },
  /** {n} symptom entries today. */
  symptomsToday: { en: "{n} entries today", zh: "今天记了 {n} 条", pt: "{n} registros hoje" },
  /** {when} = "Sat 3:10 PM" for the latest entry of the last two weeks. */
  symptomsLastAt: { en: "Last: {when}", zh: "最近一条：{when}", pt: "Último: {when}" },
  logSymptoms: { en: "Log symptoms", zh: "记录症状", pt: "Registrar sintomas" },

  // Quick actions / links
  logFood: { en: "Log food", zh: "记辅食", pt: "Registrar alimento" },
  logBottle: { en: "Bottle", zh: "奶瓶", pt: "Mamadeira" },
  logBreast: { en: "Breastfeed", zh: "亲喂", pt: "Amamentação" },
  logFeed: { en: "Log feed", zh: "记喂奶", pt: "Registrar mamada" },
  logDiaper: { en: "Diaper", zh: "尿布", pt: "Fralda" },
  logSleep: { en: "Sleep", zh: "睡眠", pt: "Sono" },
  logSymptom: { en: "Symptoms", zh: "症状", pt: "Sintomas" },
  history: { en: "History", zh: "历史", pt: "Histórico" },
  plan: { en: "Plan", zh: "计划", pt: "Plano" },
  open: { en: "Open", zh: "打开", pt: "Abrir" },

  // Choose your cards (2026-10-28 feedback; design/today-widgets.md)
  customize: { en: "Customize", zh: "自定义", pt: "Personalizar" },
  customizeTitle: { en: "Choose your cards", zh: "选择要显示的卡片", pt: "Escolha seus cartões" },
  customizeHint: {
    en: "Turn off the cards you don't use, and move the ones you check most to the top. This changes only this phone.",
    zh: "关掉用不上的卡片，把最常看的移到上面。只影响这台手机。",
    pt: "Desligue os cartões que você não usa, e mova os que você mais olha pro topo. Isso muda só neste celular.",
  },
  customizeDone: { en: "Done", zh: "完成", pt: "Concluído" },
  customizeReset: { en: "Reset", zh: "恢复默认", pt: "Redefinir" },
  /** {card} = a card name. */
  moveUp: { en: "Move {card} up", zh: "把“{card}”上移", pt: "Mover {card} pra cima" },
  moveDown: { en: "Move {card} down", zh: "把“{card}”下移", pt: "Mover {card} pra baixo" },
  showCard: { en: "Show {card}", zh: "显示“{card}”", pt: "Mostrar {card}" },
  allHidden: { en: "All cards are hidden.", zh: "所有卡片都已隐藏。", pt: "Todos os cartões estão ocultos." },
  allHiddenLink: { en: "Choose cards", zh: "选择卡片", pt: "Escolher cartões" },
  tipTitle: { en: "New: choose your cards", zh: "新功能：自选卡片", pt: "Novo: escolha seus cartões" },
  tipBody: {
    en: "Hide the cards you don't use, and put the ones you check most at the top.",
    zh: "隐藏用不上的卡片，把最常看的放在最上面。",
    pt: "Oculte os cartões que você não usa, e coloque os que mais olha no topo.",
  },
  tipCustomize: { en: "Customize", zh: "去设置", pt: "Personalizar" },
  tipDismiss: { en: "Got it", zh: "知道了", pt: "Entendi" },
  cardProgressBody: { en: "The plan food and the 5-activity goal", zh: "计划食物和 5 个亲子活动的目标", pt: "O alimento do plano e a meta de 5 atividades" },
  cardTodoBody: { en: "The plan food and foods to try — swipe to log", zh: "计划食物和推荐食物，滑动即可记录", pt: "O alimento do plano e alimentos pra tentar — deslize pra registrar" },
  cardSolidsBody: { en: "Foods eaten today", zh: "今天吃过的辅食", pt: "Alimentos comidos hoje" },
  cardSleepBody: { en: "Sleep so far and the next window", zh: "今天的睡眠和下一个入睡窗口", pt: "Sono até agora e a próxima janela" },
  cardFeedingBody: { en: "Bottles and breastfeeds today", zh: "今天的奶瓶和亲喂", pt: "Mamadeiras e mamadas hoje" },
  // The Feeding card when one of its two modules is off (design/modules.md).
  cardBottlesBody: { en: "Bottles today", zh: "今天的奶瓶", pt: "Mamadeiras hoje" },
  cardBreastBody: { en: "Breastfeeds today", zh: "今天的亲喂", pt: "Mamadas hoje" },
  cardDiapersBody: { en: "Diaper changes today", zh: "今天换尿布的次数", pt: "Trocas de fralda hoje" },
  cardActivitiesBody: { en: "Activities done today", zh: "今天做过的亲子活动", pt: "Atividades feitas hoje" },
  cardSymptomsBody: {
    en: "What you noticed while the baby is unwell",
    zh: "宝宝不舒服时记下的症状",
    pt: "O que você notou enquanto o bebê não estava bem",
  },
} satisfies Msgs;
