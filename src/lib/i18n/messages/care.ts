import type { Msgs } from "../config";

/** /care — breastfeeds, bottles, diaper changes, and symptoms, synced per family. */
export const careMsgs = {
  metaTitle: { en: "Feeding & diapers", zh: "喂奶与尿布", pt: "Amamentação e fraldas" },
  metaDescription: {
    en: "Log breastfeeds, bottles, diaper changes, and symptoms when the baby is unwell, synced to the whole family.",
    zh: "记录亲喂、奶瓶、换尿布，以及宝宝不舒服时的症状，与全家人的设备同步。",
    pt: "Registre mamadas, mamadeiras, trocas de fralda e sintomas quando o bebê não está bem, sincronizado com toda a família.",
  },
  heading: { en: "Feeding & diapers", zh: "喂奶与尿布", pt: "Amamentação e fraldas" },
  intro: {
    en: "Breastfeeds, bottles, diaper changes, and symptoms when the baby is unwell, in the same place as everything else.",
    zh: "亲喂、奶瓶、尿布，还有宝宝不舒服时的症状，和其他记录都在一个地方。",
    pt: "Mamadas, mamadeiras, trocas de fralda e sintomas quando o bebê não está bem, no mesmo lugar que tudo o mais.",
  },

  setupTitle: { en: "Set up your baby first", zh: "请先填写宝宝信息", pt: "Configure seu bebê primeiro" },
  setupBody: { en: "Logging needs a baby profile.", zh: "记录之前需要先建立宝宝档案。", pt: "Registrar precisa de um perfil de bebê." },
  startOnboarding: { en: "Start setup", zh: "开始设置", pt: "Começar configuração" },

  // Breastfeeding (src/app/care/BreastfeedCard.tsx)
  breastTitle: { en: "Breastfeeding", zh: "亲喂", pt: "Amamentação" },
  sideLeft: { en: "Left", zh: "左侧", pt: "Esquerdo" },
  sideRight: { en: "Right", zh: "右侧", pt: "Direito" },
  timerHint: {
    en: "Tap a side to start. Tap the other side to switch, or the same side to pause.",
    zh: "点一侧开始计时。点另一侧切换，再点同一侧暂停。",
    pt: "Toque num lado pra começar. Toque no outro lado pra trocar, ou no mesmo lado pra pausar.",
  },
  timerRunning: { en: "running", zh: "计时中", pt: "em andamento" },
  timerPaused: { en: "Paused", zh: "已暂停", pt: "Pausado" },
  /** {dur} = time on both sides so far. */
  timerTotal: { en: "Total {dur}", zh: "共 {dur}", pt: "Total {dur}" },
  nextSideTag: { en: "Next", zh: "下次", pt: "Próximo" },
  /** {side} = "left"/"right" in the sentence; {ago} = "1 h 40 min". */
  lastFeedLine: {
    en: "Last feed started on the {side} side, {ago} ago.",
    zh: "上次从{side}开始，{ago}前。",
    pt: "A última mamada começou do lado {side}, {ago} atrás.",
  },
  /** Last feed used both sides and nobody said which came first. {ago} = "1 h 40 min". */
  lastFeedLineNoSide: { en: "Last feed was {ago} ago.", zh: "上次喂奶是{ago}前。", pt: "A última mamada foi {ago} atrás." },
  sideWordLeft: { en: "left", zh: "左侧", pt: "esquerdo" },
  sideWordRight: { en: "right", zh: "右侧", pt: "direito" },
  finishFeed: { en: "Done", zh: "喂完了", pt: "Concluído" },
  discardFeed: { en: "Discard", zh: "放弃", pt: "Descartar" },
  discardConfirm: { en: "Discard this feed?", zh: "放弃这次计时？", pt: "Descartar essa mamada?" },
  yesDiscard: { en: "Yes, discard", zh: "确认放弃", pt: "Sim, descartar" },
  keepTiming: { en: "Keep it", zh: "保留", pt: "Manter" },
  addPastFeed: { en: "Enter a past feed", zh: "补记一次", pt: "Registrar mamada anterior" },
  startedAt: { en: "Started at", zh: "开始时间", pt: "Começou às" },
  leftMinutes: { en: "Left (min)", zh: "左侧（分钟）", pt: "Esquerdo (min)" },
  rightMinutes: { en: "Right (min)", zh: "右侧（分钟）", pt: "Direito (min)" },
  startedOn: { en: "Started on", zh: "先喂", pt: "Começou pelo" },
  saveFeed: { en: "Save feed", zh: "保存", pt: "Salvar mamada" },
  breastNotePlaceholder: {
    en: "Optional — latch, sleepy, spit-up…",
    zh: "可选——衔乳、吃睡着了、吐奶……",
    pt: "Opcional — pega, sonolento, regurgitou…",
  },
  feedNeedsTime: {
    en: "Enter the minutes on at least one side.",
    zh: "请至少填一侧的分钟数。",
    pt: "Digite os minutos de pelo menos um lado.",
  },
  feedSideTooLong: { en: "One side can be at most 4 hours.", zh: "一侧最多 4 小时。", pt: "Um lado pode ter no máximo 4 horas." },
  /** Today's split under the timer. {n} feeds, {left}/{right} durations. */
  breastToday: {
    en: "Today: {n} feeds · left {left} · right {right}",
    zh: "今天：{n} 次 · 左侧 {left} · 右侧 {right}",
    pt: "Hoje: {n} mamadas · esquerdo {left} · direito {right}",
  },
  /** One row. {sides} = "left 12 min, right 8 min". */
  breastEntry: { en: "Breastfeed · {sides}", zh: "亲喂 · {sides}", pt: "Mamada · {sides}" },
  /** One side inside a row. {dur} = "12 min". */
  breastSideLeft: { en: "left {dur}", zh: "左 {dur}", pt: "esquerdo {dur}" },
  breastSideRight: { en: "right {dur}", zh: "右 {dur}", pt: "direito {dur}" },
  breastSummary: { en: "{n} breastfeeds · {dur}", zh: "亲喂 {n} 次 · {dur}", pt: "{n} mamadas · {dur}" },

  // Bottle
  formulaTitle: { en: "Bottle", zh: "奶瓶", pt: "Mamadeira" },
  milkLabel: { en: "In the bottle", zh: "瓶里是", pt: "Na mamadeira" },
  milkFormula: { en: "Formula", zh: "配方奶", pt: "Fórmula" },
  milkBreast: { en: "Breast milk", zh: "母乳", pt: "Leite materno" },
  amountLabel: { en: "Amount", zh: "奶量", pt: "Quantidade" },
  customAmount: { en: "Custom", zh: "自定义", pt: "Personalizado" },
  logBottleBtn: { en: "Log bottle", zh: "记录喂奶", pt: "Registrar mamadeira" },
  fedAt: { en: "Fed at", zh: "喂奶时间", pt: "Alimentado às" },
  noteLabel: { en: "Note", zh: "备注", pt: "Observação" },
  notePlaceholder: {
    en: "Optional — which formula, spit-up, how it went…",
    zh: "可选——哪种奶粉、吐奶、喝得怎么样……",
    pt: "Opcional — qual fórmula, regurgitou, como foi…",
  },
  diaperNotePlaceholder: {
    en: "Optional — color, texture, rash…",
    zh: "可选——颜色、性状、红屁屁……",
    pt: "Opcional — cor, textura, assadura…",
  },

  // Diaper
  diaperTitle: { en: "Diaper", zh: "尿布", pt: "Fralda" },
  kindWet: { en: "Wet (pee)", zh: "尿湿", pt: "Molhada (xixi)" },
  kindDirty: { en: "Dirty (poop)", zh: "便便", pt: "Suja (cocô)" },
  kindMixed: { en: "Both", zh: "都有", pt: "Os dois" },
  kindDry: { en: "Dry", zh: "干爽", pt: "Seca" },
  logDiaperBtn: { en: "Log diaper", zh: "记录换尿布", pt: "Registrar fralda" },
  changedAt: { en: "Changed at", zh: "更换时间", pt: "Trocada às" },

  // Symptoms (2026-11-30 feedback; src/app/care/SymptomsCard.tsx)
  symptomsTitle: { en: "Symptoms", zh: "症状", pt: "Sintomas" },
  symptomsIntro: {
    en: "When the baby is unwell, note what you see. Each entry joins the list below, so the whole illness is in one place to show the doctor.",
    zh: "宝宝不舒服时，把看到的情况记下来。每条记录都会排进下面的列表，整个生病过程一目了然，看医生时可以直接给医生看。",
    pt: "Quando o bebê não está bem, anote o que você vê. Cada registro entra na lista abaixo, então toda a doença fica num só lugar pra mostrar ao médico.",
  },
  symptomFever: { en: "Fever", zh: "发烧", pt: "Febre" },
  symptomCough: { en: "Cough", zh: "咳嗽", pt: "Tosse" },
  symptomCongestion: { en: "Runny or stuffy nose", zh: "流鼻涕或鼻塞", pt: "Nariz escorrendo ou entupido" },
  symptomVomiting: { en: "Vomiting", zh: "呕吐", pt: "Vômito" },
  symptomDiarrhea: { en: "Diarrhea", zh: "腹泻", pt: "Diarreia" },
  symptomRash: { en: "Rash", zh: "皮疹", pt: "Assadura/vermelhidão" },
  symptomFussy: { en: "Fussy", zh: "烦躁哭闹", pt: "Irritado" },
  symptomSleepy: { en: "Sleepier than usual", zh: "比平时嗜睡", pt: "Mais sonolento que o normal" },
  symptomEatingLess: { en: "Eating or drinking less", zh: "吃得或喝得少了", pt: "Comendo ou bebendo menos" },
  symptomFewerWet: { en: "Fewer wet diapers", zh: "湿尿布变少", pt: "Menos fraldas molhadas" },
  temperatureLabel: { en: "Temperature", zh: "体温", pt: "Temperatura" },
  /** {min}/{max} = the accepted range, {unit} = C or F. */
  temperatureInvalid: {
    en: "Enter a temperature between {min} and {max} °{unit}.",
    zh: "请输入 {min} 到 {max} °{unit} 之间的体温。",
    pt: "Digite uma temperatura entre {min} e {max} °{unit}.",
  },
  symptomNotePlaceholder: {
    en: "Anything you noticed: how it started, a medicine and its dose, what the doctor said…",
    zh: "看到的任何情况：怎么开始的、吃了什么药和剂量、医生怎么说……",
    pt: "Qualquer coisa que você notou: como começou, um remédio e a dose, o que o médico disse…",
  },
  logSymptomsBtn: { en: "Log symptoms", zh: "记录症状", pt: "Registrar sintomas" },
  noticedAt: { en: "Noticed at", zh: "发现时间", pt: "Notado às" },
  symptomNeedsSomething: {
    en: "Tap a symptom, enter a temperature, or write a note.",
    zh: "请选一个症状、填写体温，或写一句备注。",
    pt: "Toque num sintoma, digite uma temperatura, ou escreva uma observação.",
  },
  /** A symptom entry with only a note. */
  symptomNoteOnly: { en: "Note", zh: "备注", pt: "Observação" },
  /** {n} = days shown. */
  symptomListTitle: { en: "Last {n} days", zh: "最近 {n} 天", pt: "Últimos {n} dias" },
  symptomListEmpty: {
    en: "Nothing logged in the last {n} days.",
    zh: "最近 {n} 天没有症状记录。",
    pt: "Nada registrado nos últimos {n} dias.",
  },
  symptomSummary: { en: "{n} symptom entries", zh: "症状 {n} 条", pt: "{n} registros de sintoma" },
  feverCallNow: {
    en: "A temperature of 100.4 °F (38 °C) or higher in a baby under 3 months needs a call to your pediatrician right away.",
    zh: "不满 3 个月的宝宝，体温达到 38 °C（100.4 °F）或更高，请马上给儿科医生打电话。",
    pt: "Uma temperatura de 38 °C ou mais num bebê com menos de 3 meses precisa de uma ligação pro pediatra imediatamente.",
  },
  feverSource: { en: "AAP: when to call about a fever", zh: "美国儿科学会：发烧时何时联系医生（英文）", pt: "Sociedade Brasileira de Pediatria: quando ligar por febre" },
  emergencySigns: {
    en: "Trouble breathing, blue or gray lips, or a baby who is floppy or hard to wake: call 911 now, before logging anything.",
    zh: "宝宝呼吸困难、嘴唇发青发灰，或者软弱无力、很难叫醒：请立即拨打 911，先别记录。",
    pt: "Dificuldade pra respirar, lábios azulados ou acinzentados, ou um bebê mole ou difícil de acordar: ligue 192 (SAMU) agora, antes de registrar qualquer coisa.",
  },
  emergencyLink: { en: "Safety & emergency", zh: "安全与紧急", pt: "Segurança e emergência" },

  // Lists
  todayTitle: { en: "Today", zh: "今天", pt: "Hoje" },
  todayEmpty: { en: "Nothing logged today yet.", zh: "今天还没有记录。", pt: "Nada registrado hoje ainda." },
  bottleSummary: { en: "{n} bottles · {total}", zh: "{n} 瓶 · {total}", pt: "{n} mamadeiras · {total}" },
  diaperSummary: { en: "{n} diapers", zh: "尿布 {n} 次", pt: "{n} fraldas" },
  sleepSummary: { en: "sleep {dur}", zh: "睡眠 {dur}", pt: "sono {dur}" },
  recentTitle: { en: "Past days", zh: "往日记录", pt: "Dias anteriores" },
  recentHint: {
    en: "Tap a day to see every feed, diaper, and sleep — and to fix one.",
    zh: "点一天，查看当天每一次喂奶、尿布和睡眠，也可以在这里修改。",
    pt: "Toque num dia pra ver cada mamada, fralda e sono — e corrigir um.",
  },
  recentEmpty: { en: "Older days appear here as you log.", zh: "记了几天之后，这里会按天汇总。", pt: "Dias anteriores aparecem aqui conforme você registra." },
  /** Averages over the complete days listed below. {n} days, {bottles}/day, {ml}/day, {diapers}/day. */
  recentAverages: {
    en: "Average over the last {n} days: {bottles} bottles · {ml} ml · {diapers} diaper changes a day.",
    zh: "最近 {n} 天平均：每天 {bottles} 瓶 · {ml} 毫升 · 换尿布 {diapers} 次。",
    pt: "Média dos últimos {n} dias: {bottles} mamadeiras · {ml} ml · {diapers} trocas de fralda por dia.",
  },
  /** The same window with no bottles in it. {n} days, {diapers}/day. */
  recentAveragesNoBottles: {
    en: "Average over the last {n} days: {diapers} diaper changes a day.",
    zh: "最近 {n} 天平均：每天换尿布 {diapers} 次。",
    pt: "Média dos últimos {n} dias: {diapers} trocas de fralda por dia.",
  },
  /** Added when the window holds breastfeeds. {feeds}/day, {dur}/day. */
  recentAveragesBreast: {
    en: "Breastfeeding: {feeds} feeds · {dur} a day.",
    zh: "亲喂：每天 {feeds} 次 · {dur}。",
    pt: "Amamentação: {feeds} mamadas · {dur} por dia.",
  },
  daySleepTitle: { en: "Sleep", zh: "睡眠", pt: "Sono" },
  dayNoCare: { en: "No feeds or diapers logged.", zh: "没有喂奶或尿布记录。", pt: "Nenhuma mamada ou fralda registrada." },

  // Entry rows + edit panel
  formulaEntry: { en: "Bottle · {amount}", zh: "喂奶 · {amount}", pt: "Mamadeira · {amount}" },
  /** A bottle of expressed milk. {amount} = "120 ml". */
  breastMilkEntry: { en: "Bottle · {amount} · breast milk", zh: "喂奶 · {amount} · 母乳", pt: "Mamadeira · {amount} · leite materno" },
  diaperEntry: { en: "Diaper · {kind}", zh: "尿布 · {kind}", pt: "Fralda · {kind}" },
  editEntry: { en: "Edit", zh: "编辑", pt: "Editar" },
  editAria: { en: "Edit the {what} entry at {time}", zh: "编辑 {time} 的{what}记录", pt: "Editar o registro de {what} às {time}" },
  cancel: { en: "Cancel", zh: "取消", pt: "Cancelar" },
  saveChanges: { en: "Save", zh: "保存", pt: "Salvar" },
  amountInvalid: { en: "Enter an amount above zero.", zh: "请输入大于零的奶量。", pt: "Digite uma quantidade maior que zero." },
  futureTime: { en: "That time is in the future.", zh: "这个时间还没有到。", pt: "Esse horário está no futuro." },
  deleteEntry: { en: "Delete", zh: "删除", pt: "Excluir" },
  deleteConfirm: { en: "Delete this entry?", zh: "删除这条记录？", pt: "Excluir este registro?" },
  yesDelete: { en: "Yes, delete", zh: "确认删除", pt: "Sim, excluir" },
  keepEntry: { en: "Keep", zh: "保留", pt: "Manter" },

  // Bottle history (src/components/FeedHistory.tsx)
  feedHistoryTitle: { en: "Bottle history", zh: "喂奶历史", pt: "Histórico de mamadeiras" },
  /** {n} complete days, {ml} avg per day, {count} avg bottles, {sips} % of bottles under the sip line. */
  feedHistorySummary: {
    en: "Last {n} days: about {ml} ml a day in {count} bottles. {sips}% of bottles were sips.",
    zh: "最近 {n} 天：每天约 {ml} 毫升，分 {count} 瓶。其中 {sips}% 是小口。",
    pt: "Últimos {n} dias: cerca de {ml} ml por dia em {count} mamadeiras. {sips}% das mamadeiras foram goles.",
  },
  feedHistoryPerDay: { en: "ml per day", zh: "每天毫升", pt: "ml por dia" },
  feedHistoryTimeline: { en: "When the bottles were", zh: "喂奶时段", pt: "Quando foram as mamadeiras" },
  feedHistoryChartAria: { en: "Formula per day, oldest to newest", zh: "每天奶量，从早到近", pt: "Fórmula por dia, do mais antigo ao mais recente" },
  /** {ml} total, {n} bottles. */
  feedHistoryRowStat: { en: "{ml} ml · {n}", zh: "{ml} 毫升 · {n} 瓶", pt: "{ml} ml · {n}" },
  feedHistoryRowAria: {
    en: "{date}: {ml} ml in {n} bottles, {sips} of them sips",
    zh: "{date}：{n} 瓶共 {ml} 毫升，其中 {sips} 瓶是小口",
    pt: "{date}: {ml} ml em {n} mamadeiras, {sips} delas goles",
  },
  feedLegendFull: { en: "Full, {ml} ml+", zh: "整瓶，{ml} 毫升以上", pt: "Completa, {ml} ml+" },
  feedLegendSip: { en: "Sip, under {ml} ml", zh: "小口，不到 {ml} 毫升", pt: "Gole, menos de {ml} ml" },
  feedLegendNight: { en: "Night sleep", zh: "夜间睡眠", pt: "Sono noturno" },
  feedLegendWindow: { en: "Plan window", zh: "计划窗口", pt: "Janela do plano" },

  syncNote: {
    en: "With a signed-in family account, these logs stay in step on every member's device.",
    zh: "登录家庭账户后，这些记录会在所有成员的设备间保持同步。",
    pt: "Com uma conta de família conectada, esses registros ficam sincronizados no aparelho de cada membro.",
  },
} satisfies Msgs;
