import type { AmountEaten, Enjoyment } from "@/lib/storage/types";
import type { Msg, Msgs } from "../config";

/** Log page metadata (src/app/log/page.tsx). */
export const logPageMsgs = {
  metaTitle: { en: "Log a food", zh: "记录食物", pt: "Registrar um alimento" },
} satisfies Msgs;

/** Log form copy (src/app/log/LogForm.tsx). */
export const logFormMsgs = {
  setupTitle: { en: "Set up your baby's profile first", zh: "先设置宝宝的档案", pt: "Configure o perfil do seu bebê primeiro" },
  setupBody: {
    en: "Logging needs a profile so recommendations can adapt.",
    zh: "需要先有档案，推荐才能跟着宝宝调整。",
    pt: "Registrar precisa de um perfil pra que as recomendações se ajustem.",
  },
  startHere: { en: "Start here →", zh: "从这里开始 →", pt: "Comece aqui →" },
  loggedNice: { en: "Logged — nice work. 🎉", zh: "已记录——干得漂亮。🎉", pt: "Registrado — mandou bem. 🎉" },
  inTheBook: {
    en: "{food} is in the book for {name}.",
    zh: "已经把{food}记进{name}的记录里了。",
    pt: "{food} já está no registro de {name}.",
  },
  inTheBookMany: {
    en: "{foods} are in the book for {name}.",
    zh: "{foods}都记进{name}的记录里了。",
    pt: "{foods} já estão no registro de {name}.",
  },
  backToToday: { en: "Back to Today", zh: "返回今天", pt: "Voltar pra Hoje" },
  logAnother: { en: "Log another food", zh: "再记一种食物", pt: "Registrar outro alimento" },
  allergenPaused: {
    en: "The {allergen} group is now paused in your plan.",
    zh: "{allergen}这一组已在你的计划中暂停。",
    pt: "O grupo {allergen} agora está pausado no seu plano.",
  },
  reactionPlaybook: { en: "See the reaction playbook →", zh: "查看反应应对手册 →", pt: "Ver o protocolo de reação →" },
  emergencyGuide: { en: "Emergency guide", zh: "安全指南", pt: "Guia de emergência" },
  checkInTitle: { en: "Check-in", zh: "反应观察", pt: "Observação" },
  logAFood: { en: "Log a food", zh: "记录食物", pt: "Registrar um alimento" },
  worriedNow: {
    en: "Worried right now? Emergency guide",
    zh: "现在就担心？看安全指南",
    pt: "Preocupada agora? Guia de emergência",
  },
  howLooks: {
    en: "How does {name} look after {food}?",
    zh: "吃过{food}后，{name}看起来怎么样？",
    pt: "Como {name} está depois de {food}?",
  },
  tickAnything: {
    en: "Tick anything you're seeing below, or give the all-clear.",
    zh: "在下面勾选你观察到的情况，或直接报平安。",
    pt: "Marque qualquer coisa que você esteja vendo abaixo, ou dê o sinal de tudo certo.",
  },
  allClear: { en: "All clear — no symptoms ✓", zh: "一切正常——没有症状 ✓", pt: "Tudo certo — sem sintomas ✓" },
  foodSection: { en: "Food", zh: "食物", pt: "Alimento" },
  searchPlaceholder: { en: "Type to search (e.g. carrot)…", zh: "输入搜索（如：胡萝卜）…", pt: "Digite pra buscar (ex: cenoura)…" },
  /** The same picker, once the meal already holds a food. */
  addMorePlaceholder: { en: "Add another food to this meal…", zh: "再加一种这餐吃的食物…", pt: "Adicionar outro alimento a esta refeição…" },
  removeFood: { en: "Remove {food}", zh: "去掉{food}", pt: "Remover {food}" },
  mealCount: {
    en: "{n} foods in this meal. Each one gets its own entry, saved in one go.",
    zh: "这餐有 {n} 种食物。每种单独成一条记录，一次保存。",
    pt: "{n} alimentos nesta refeição. Cada um vira um registro próprio, salvos de uma vez.",
  },
  addCustom: { en: 'Add "{food}" as a custom food', zh: "把“{food}”添加为自定义食物", pt: 'Adicionar "{food}" como alimento personalizado' },
  customTag: { en: "custom", zh: "自定义", pt: "personalizado" },
  customNoPrep: {
    en: "A custom food logs by name only — no cut, texture, or allergen guidance. Requested it so we can add it fully.",
    zh: "自定义食物只按名称记录，没有切法、质地或过敏原指导。已把它反馈给我们，方便后续补齐。",
    pt: "Um alimento personalizado é registrado só pelo nome — sem corte, textura, ou orientação de alérgeno. Já pedimos pra adicionarmos ele por completo.",
  },
  searchAria: { en: "Search food to log", zh: "搜索要记录的食物", pt: "Buscar alimento pra registrar" },
  prepUsed: { en: "Prep used", zh: "所用做法", pt: "Preparo usado" },
  /** Why the plate shows stage buttons instead of one food's prep text. */
  mealPrepNote: {
    en: "One stage for the whole plate. Each food records the prep it is served at.",
    zh: "整盘用同一个阶段。每种食物按它自己的做法记录。",
    pt: "Um estágio pra refeição inteira. Cada alimento registra o preparo em que foi servido.",
  },
  /** One new allergen at a time — said before the save, not after. */
  newAllergensTitle: { en: "New allergens: {allergens}", zh: "新过敏原：{allergens}", pt: "Alérgenos novos: {allergens}" },
  newAllergensBody: {
    en: "Give one new allergen at a time. After two new ones in the same meal, a reaction does not show which food caused it. You can still save this meal, and the check-ins follow both.",
    zh: "新过敏原一次只加一种。一餐里加两种，万一有反应就分不清是哪一种引起的。这餐仍然可以保存，观察提醒会同时盯着这两种。",
    pt: "Dê um alérgeno novo de cada vez. Com dois novos na mesma refeição, uma reação não mostra qual alimento causou. Você ainda pode salvar esta refeição, e as observações acompanham os dois.",
  },
  howMuch: { en: "How much went in?", zh: "吃进去多少？", pt: "Quanto comeu?" },
  howDidItGo: { en: "How did it go?", zh: "吃得怎么样？", pt: "Como foi?" },
  /** Trailing space in `en` is intentional — it sits before the inline link. */
  gaggingBefore: { en: "Some gagging (normal reflex — see ", zh: "有点干呕（正常反射——见", pt: "Engasgou um pouco (reflexo normal — veja " },
  gaggingLink: { en: "gagging vs. choking", zh: "干呕与窒息的区别", pt: "engasgo normal vs. sufocamento" },
  gaggingAfter: { en: ")", zh: "）", pt: ")" },
  anySymptoms: {
    en: "Any symptoms? (rash, hives, vomiting…)",
    zh: "有症状吗？（皮疹、荨麻疹、呕吐…）",
    pt: "Algum sintoma? (assadura, urticária, vômito…)",
  },
  dateLabel: { en: "Date", zh: "日期", pt: "Data" },
  saveLog: { en: "Save log", zh: "保存记录", pt: "Salvar registro" },
} satisfies Msgs;

/** Mirrors the former AMOUNTS labels in LogForm (en byte-identical). */
export const AMOUNT_MSGS: Record<AmountEaten, Msg> = {
  none: { en: "None", zh: "没吃", pt: "Nada" },
  taste: { en: "A taste", zh: "尝了一口", pt: "Só provou" },
  some: { en: "Some", zh: "吃了一些", pt: "Um pouco" },
  lots: { en: "Lots!", zh: "吃了很多！", pt: "Bastante!" },
};

/** Mirrors the former ENJOYMENT labels in LogForm (en byte-identical). */
export const ENJOYMENT_MSGS: Record<Enjoyment, Msg> = {
  loved: { en: "😍 Loved", zh: "😍 超爱", pt: "😍 Adorou" },
  neutral: { en: "😐 Neutral", zh: "😐 一般", pt: "😐 Neutro" },
  disliked: { en: "😖 Disliked", zh: "😖 不喜欢", pt: "😖 Não gostou" },
  refused: { en: "🙅 Refused", zh: "🙅 拒绝", pt: "🙅 Recusou" },
};

/** Check-in offer copy (src/app/log/CheckInOffer.tsx). */
export const checkInOfferMsgs = {
  allergenPrompt: {
    en: "{food} is a common allergen — want a reminder to check for symptoms?",
    zh: "{food}是常见过敏原——要不要设个提醒，回头看看有没有症状？",
    pt: "{food} é um alérgeno comum — quer um lembrete pra checar sintomas depois?",
  },
  allergenPromptMany: {
    en: "{foods} are common allergens — want a reminder to check for symptoms?",
    zh: "{foods}都是常见过敏原——要不要设个提醒，回头看看有没有症状？",
    pt: "{foods} são alérgenos comuns — quer um lembrete pra checar sintomas depois?",
  },
  /** Which food of a several-food meal the check-ins are filed under, and why. */
  watchAllergens: {
    en: "The check-ins follow {foods}. A common allergen is what a symptom check is for.",
    zh: "观察提醒盯着{foods}。常见过敏原正是需要回头查看症状的那一类。",
    pt: "As observações acompanham {foods}. Um alérgeno comum é justamente pra isso que serve a checagem de sintomas.",
  },
  watchFirstFood: {
    en: "One check-in covers the meal, filed under {foods}.",
    zh: "整餐用一个观察提醒，记在{foods}名下。",
    pt: "Uma observação cobre a refeição, registrada em {foods}.",
  },
  genericPrompt: {
    en: "Want a reminder to check on how this went down?",
    zh: "要不要设个提醒，回头看看这餐吃得怎么样？",
    pt: "Quer um lembrete pra ver como foi essa refeição?",
  },
  /** Where a scheduled reminder actually shows up — set before scheduling. */
  remindersWhere: {
    en: "Reminders pop up on your Today screen — and arrive as a push notification on this device when you're signed in.",
    zh: "提醒会出现在“今日”页面——登录后还会以推送通知的形式发送到这台设备。",
    pt: "Os lembretes aparecem na tela Hoje — e chegam como notificação push neste aparelho quando você está logada.",
  },
  /** Why the schedule button is inert until something is picked. */
  schedulePickFirst: {
    en: "Pick at least one reminder above to schedule it.",
    zh: "请先在上面选择至少一项提醒。",
    pt: "Escolha pelo menos um lembrete acima pra agendar.",
  },
  scheduleOne: { en: "Schedule check-in", zh: "安排观察提醒", pt: "Agendar observação" },
  scheduleMany: { en: "Schedule check-ins", zh: "安排观察提醒", pt: "Agendar observações" },
  scheduledOne: {
    en: "✓ {n} check-in scheduled — they'll wait for you on the Today screen.",
    zh: "✓ 已安排 {n} 个观察提醒——它们会在“今日”页面等你。",
    pt: "✓ {n} observação agendada — ela vai esperar por você na tela Hoje.",
  },
  scheduledMany: {
    en: "✓ {n} check-ins scheduled — they'll wait for you on the Today screen.",
    zh: "✓ 已安排 {n} 个观察提醒——它们会在“今日”页面等你。",
    pt: "✓ {n} observações agendadas — elas vão esperar por você na tela Hoje.",
  },
  putInCalendar: {
    en: "Closing the browser? Put them in your calendar so nothing slips:",
    zh: "会关掉浏览器？把提醒放进日历，一个都不漏：",
    pt: "Vai fechar o navegador? Coloque no seu calendário pra não esquecer:",
  },
  /** Product name — stays "Google Calendar" in zh too. */
  googleCalendar: { en: "Google Calendar", zh: "Google Calendar", pt: "Google Agenda" },
  icsButton: { en: "⬇ .ics for Apple/Outlook", zh: "⬇ .ics（Apple/Outlook 日历用）", pt: "⬇ .ics pra Apple/Outlook" },
  /** Push notification copy (user-visible notification text). */
  pushTitle: { en: "Check {nickname} — {food}", zh: "查看{nickname}——{food}", pt: "Observe {nickname} — {food}" },
  pushBody: {
    en: "Watch for: {signs}. Tap to log what you see.",
    zh: "注意观察：{signs}。点一下记录你看到的情况。",
    pt: "Observe: {signs}. Toque pra registrar o que você vir.",
  },
} satisfies Msgs;

/** Fallback reaction signs for non-allergen foods (en byte-identical to the old inline list). */
export const FALLBACK_REACTION_SIGNS: Msg[] = [
  { en: "hives or rash", zh: "荨麻疹或皮疹", pt: "urticária ou assadura" },
  { en: "vomiting", zh: "呕吐", pt: "vômito" },
  { en: "swelling", zh: "肿胀", pt: "inchaço" },
  { en: "unusual sleepiness", zh: "异常嗜睡", pt: "sonolência incomum" },
];
