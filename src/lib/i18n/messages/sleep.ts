import type { Msgs } from "../config";

/** /sleep — the sleep window predictor (Extras). */
export const sleepMsgs = {
  metaTitle: { en: "Sleep windows", zh: "睡眠时段", pt: "Janelas de sono" },
  metaDescription: {
    en: "Nap and bedtime windows predicted from your baby's age and own sleep rhythm.",
    zh: "根据宝宝月龄和自身睡眠节律推算的小睡与就寝时段。",
    pt: "Janelas de soneca e de dormir previstas a partir da idade e do ritmo de sono do seu bebê.",
  },
  heading: { en: "Sleep", zh: "睡眠", pt: "Sono" },
  intro: {
    en: "Nap and bedtime windows from your baby's own rhythm.",
    zh: "根据宝宝自己的节律推算小睡与就寝时段。",
    pt: "Janelas de soneca e de dormir a partir do próprio ritmo do seu bebê.",
  },

  setupTitle: { en: "Set up your baby first", zh: "请先填写宝宝信息", pt: "Configure seu bebê primeiro" },
  setupBody: {
    en: "The predictor needs your baby's age.",
    zh: "预测需要宝宝的月龄。",
    pt: "A previsão precisa da idade do seu bebê.",
  },
  startOnboarding: { en: "Start setup", zh: "开始设置", pt: "Começar configuração" },

  // Status card
  asleepTitle: { en: "Asleep", zh: "睡着了", pt: "Dormindo" },
  asleepFor: { en: "Asleep for {dur}", zh: "已睡 {dur}", pt: "Dormindo há {dur}" },
  asleepSince: { en: "since {time}", zh: "{time} 入睡", pt: "desde {time}" },
  wokeUpBtn: { en: "Woke up", zh: "宝宝醒了", pt: "Acordou" },
  fellAsleepBtn: { en: "Fell asleep", zh: "宝宝睡着了", pt: "Pegou no sono" },
  startBtn: { en: "Start", zh: "开始记录", pt: "Começar" },
  nextNapTitle: { en: "Next nap window", zh: "下次小睡时段", pt: "Próxima janela de soneca" },
  bedtimeTitle: { en: "Bedtime window", zh: "就寝时段", pt: "Janela de dormir" },
  awakeFor: { en: "Awake for {dur} (woke at {time}).", zh: "已清醒 {dur}（{time} 醒来）。", pt: "Acordado há {dur} (acordou às {time})." },
  stateBefore: { en: "The window opens in {dur}.", zh: "距离时段开始还有 {dur}。", pt: "A janela abre em {dur}." },
  stateOpen: {
    en: "Now is a good time to start the wind-down.",
    zh: "现在适合开始哄睡。",
    pt: "Agora é um bom momento pra começar a acalmar.",
  },
  statePast: {
    en: "The window has passed — try for sleep soon.",
    zh: "时段已过——请尽快安排入睡。",
    pt: "A janela já passou — tente colocar pra dormir logo.",
  },
  askLastWake: { en: "When did your baby last wake up?", zh: "宝宝上次是什么时候醒的？", pt: "Quando seu bebê acordou da última vez?" },
  justWokeBtn: { en: "Just now", zh: "刚刚", pt: "Agora mesmo" },
  orPickTime: { en: "Or pick the time", zh: "或选择时间", pt: "Ou escolha o horário" },
  setWakeBtn: { en: "Set wake time", zh: "确定", pt: "Definir horário" },

  // Why this window
  whyTitle: { en: "Why this window", zh: "为什么是这个时段", pt: "Por que esta janela" },
  whyAgePrior: {
    en: "Typical wake window at {age} months: {min}–{max}.",
    zh: "{age} 个月的典型清醒时长：{min}–{max}。",
    pt: "Janela de vigília típica aos {age} meses: {min}–{max}.",
  },
  whyPersonal: {
    en: "Your baby's median wake window over the last 14 days: {dur} ({n} logged).",
    zh: "过去 14 天宝宝清醒时长的中位数：{dur}（记录 {n} 次）。",
    pt: "A mediana da janela de vigília do seu bebê nos últimos 14 dias: {dur} ({n} registrados).",
  },
  whyCollecting: {
    en: "Still learning your baby's pattern — {n} of {need} wake windows logged. The age range leads for now.",
    zh: "还在学习宝宝的规律——已记录 {n}/{need} 个清醒时段，目前以月龄范围为主。",
    pt: "Ainda aprendendo o padrão do seu bebê — {n} de {need} janelas de vigília registradas. A faixa etária prevalece por enquanto.",
  },
  whyShortNap: {
    en: "The last nap was short ({dur}), so the window opens earlier.",
    zh: "上次小睡较短（{dur}），时段相应提前。",
    pt: "A última soneca foi curta ({dur}), então a janela abre mais cedo.",
  },
  whyLongNap: {
    en: "The last nap was long ({dur}), so the window opens later.",
    zh: "上次小睡较长（{dur}），时段相应推后。",
    pt: "A última soneca foi longa ({dur}), então a janela abre mais tarde.",
  },
  whyBedtimeLogs: {
    en: "Estimated bedtime tonight: {time} (from your logs).",
    zh: "今晚预计就寝时间：{time}（来自你的记录）。",
    pt: "Horário estimado de dormir hoje: {time} (dos seus registros).",
  },
  whyBedtimeDefault: {
    en: "Estimated bedtime tonight: {time} (age default).",
    zh: "今晚预计就寝时间：{time}（按月龄默认）。",
    pt: "Horário estimado de dormir hoje: {time} (padrão da idade).",
  },
  newbornNote: {
    en: "Under 2 months, the day–night rhythm is still forming. Treat the window as a loose guide and follow sleepy cues.",
    zh: "2 个月以内昼夜节律还在形成。这个时段只是个大概，看宝宝的睡意信号更准。",
    pt: "Com menos de 2 meses, o ritmo dia-noite ainda está se formando. Trate a janela como um guia solto e siga os sinais de sono.",
  },

  // Today's sessions
  todayTitle: { en: "Today's sleep", zh: "今天的睡眠", pt: "Sono de hoje" },
  todayEmpty: { en: "No sleep logged today yet.", zh: "今天还没有睡眠记录。", pt: "Nenhum sono registrado hoje ainda." },
  totalToday: { en: "Today's total: {dur}", zh: "今日合计：{dur}", pt: "Total de hoje: {dur}" },
  ongoing: { en: "ongoing", zh: "进行中", pt: "em andamento" },

  // Manual entry
  addTitle: { en: "Add a sleep by hand", zh: "手动补记一段睡眠", pt: "Adicionar um sono manualmente" },
  addStart: { en: "Fell asleep", zh: "入睡时间", pt: "Pegou no sono" },
  addEnd: { en: "Woke up", zh: "醒来时间", pt: "Acordou" },
  addEndOptional: { en: "Woke up (optional)", zh: "醒来时间（选填）", pt: "Acordou (opcional)" },
  manualEndOptional: {
    en: "Leave the wake time empty if the baby is still asleep — you can fill it in later.",
    zh: "如果宝宝还在睡，醒来时间留空即可，之后再补。",
    pt: "Deixe o horário de acordar vazio se o bebê ainda estiver dormindo — você pode preencher depois.",
  },
  addBtn: { en: "Add sleep", zh: "添加", pt: "Adicionar sono" },
  addInvalid: {
    en: "The wake time must come after the sleep time.",
    zh: "醒来时间必须晚于入睡时间。",
    pt: "O horário de acordar precisa ser depois do horário de dormir.",
  },

  futureTime: { en: "That time is in the future.", zh: "这个时间还没有到。", pt: "Esse horário está no futuro." },

  // Edit a session
  editEntry: { en: "Edit", zh: "编辑", pt: "Editar" },
  noteLabel: { en: "Note", zh: "备注", pt: "Observação" },
  notePlaceholder: {
    en: "Optional — where, how he fell asleep, what woke him…",
    zh: "可选——在哪睡的、怎么睡着的、被什么弄醒……",
    pt: "Opcional — onde, como pegou no sono, o que acordou…",
  },
  editAria: { en: "Edit the sleep that started at {time}", zh: "编辑 {time} 开始的睡眠", pt: "Editar o sono que começou às {time}" },
  cancel: { en: "Cancel", zh: "取消", pt: "Cancelar" },
  saveChanges: { en: "Save", zh: "保存", pt: "Salvar" },
  stillAsleepNote: {
    en: "Leave the wake time empty while the sleep is still going.",
    zh: "如果这段睡眠还在进行，醒来时间留空即可。",
    pt: "Deixe o horário de acordar vazio enquanto o sono ainda está em andamento.",
  },
  deleteEntry: { en: "Delete", zh: "删除", pt: "Excluir" },
  deleteConfirm: { en: "Delete this sleep?", zh: "删除这段睡眠？", pt: "Excluir este sono?" },
  yesDelete: { en: "Yes, delete", zh: "确认删除", pt: "Sim, excluir" },
  keepEntry: { en: "Keep", zh: "保留", pt: "Manter" },

  // History
  historyTitle: { en: "Sleep history", zh: "睡眠历史", pt: "Histórico de sono" },
  historySummary: {
    en: "Last {n} days · about {dur} of sleep a day · ~{naps} sleeps a day.",
    zh: "最近 {n} 天 · 平均每天约睡 {dur} · 每天约 {naps} 次。",
    pt: "Últimos {n} dias · cerca de {dur} de sono por dia · ~{naps} sonos por dia.",
  },
  historyPerDayTotals: { en: "Hours per day", zh: "每天睡眠时长", pt: "Horas por dia" },
  historyTimeline: { en: "When baby slept", zh: "入睡时段", pt: "Quando o bebê dormiu" },
  historyChartAria: {
    en: "Bar chart of total sleep hours per day",
    zh: "每天睡眠总时长柱状图",
    pt: "Gráfico de barras de horas totais de sono por dia",
  },
  historyRowAria: {
    en: "{date}: {dur} of sleep across {n} sleeps",
    zh: "{date}：共睡 {dur}，分 {n} 次",
    pt: "{date}: {dur} de sono em {n} sonos",
  },
  historyEditHint: {
    en: "Tap a day to see each sleep — and to fix one.",
    zh: "点一天，查看当天每一次睡眠，也可以在这里修改。",
    pt: "Toque num dia pra ver cada sono — e corrigir um.",
  },
  historyDayToggle: { en: "Sleeps on {date}", zh: "{date}的睡眠", pt: "Sonos em {date}" },
  legendNap: { en: "Nap", zh: "小睡", pt: "Soneca" },
  legendNight: { en: "Night", zh: "夜间", pt: "Noite" },

  // Notes
  syncNote: {
    en: "With a signed-in family account, the sleep log and predictions stay in step on every member's device.",
    zh: "登录家庭账户后，睡眠记录和预测会在所有成员的设备间保持同步。",
    pt: "Com uma conta de família conectada, o registro de sono e as previsões ficam sincronizados no aparelho de cada membro.",
  },
  medicalNote: {
    en: "This is an educational guide, not medical advice. Talk to your pediatrician about sleep concerns.",
    zh: "这是科普指南，不是医疗建议。睡眠上拿不准，请咨询儿科医生。",
    pt: "Este é um guia educativo, não é conselho médico. Fale com o pediatra sobre preocupações com o sono.",
  },
} satisfies Msgs;
