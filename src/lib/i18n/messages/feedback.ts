import type { Msgs } from "../config";

/** The always-available feedback button + dialog. */
export const feedbackMsgs = {
  open: { en: "Send feedback", zh: "反馈", pt: "Enviar feedback" },
  title: { en: "Tell us anything", zh: "随便跟我们说", pt: "Nos conte qualquer coisa" },
  intro: {
    en: "A missing food, a bug, an idea, or just how it's going — we read every note.",
    zh: "缺了某种食物、遇到问题、有想法，或只是说说用得怎么样——每条我们都会看。",
    pt: "Um alimento faltando, um bug, uma ideia, ou só como está indo — lemos cada nota.",
  },
  catGeneral: { en: "General", zh: "随便说说", pt: "Geral" },
  catFood: { en: "Missing food", zh: "缺食物", pt: "Alimento faltando" },
  catIdea: { en: "Idea", zh: "想法", pt: "Ideia" },
  catBug: { en: "Something's broken", zh: "有问题", pt: "Algo quebrado" },
  messageLabel: { en: "Your message", zh: "留言内容", pt: "Sua mensagem" },
  messagePlaceholder: {
    en: "Type or dictate here…",
    zh: "在这里打字或语音输入…",
    pt: "Digite ou dite aqui…",
  },
  foodPlaceholder: {
    en: "Which food is missing? Add any names you use for it.",
    zh: "缺哪种食物？把你常用的叫法都写上。",
    pt: "Qual alimento está faltando? Adicione os nomes que você usa pra ele.",
  },
  emailLabel: { en: "Email (optional, if you'd like a reply)", zh: "邮箱（选填，想收到回复就留下）", pt: "Email (opcional, se quiser uma resposta)" },
  send: { en: "Send", zh: "发送", pt: "Enviar" },
  sending: { en: "Sending…", zh: "发送中…", pt: "Enviando…" },
  cancel: { en: "Cancel", zh: "取消", pt: "Cancelar" },
  thanksTitle: { en: "Thank you 🙏", zh: "谢谢你 🙏", pt: "Obrigado 🙏" },
  thanksBody: {
    en: "Got it. We look at feedback often and add what people ask for.",
    zh: "收到啦。我们会经常查看反馈，并补上大家想要的。",
    pt: "Recebido. Olhamos o feedback com frequência e adicionamos o que as pessoas pedem.",
  },
  errorBody: {
    en: "That didn't send. Please check your connection and try again.",
    zh: "没能发送出去。请检查网络后再试一次。",
    pt: "Isso não enviou. Verifique sua conexão e tente de novo.",
  },
  close: { en: "Close", zh: "关闭", pt: "Fechar" },
  // The /more card
  moreLabel: { en: "Send feedback", zh: "发送反馈", pt: "Enviar feedback" },
  moreDesc: {
    en: "Request a food, report a bug, or share an idea",
    zh: "反馈缺的食物、报告问题，或分享想法",
    pt: "Peça um alimento, reporte um bug, ou compartilhe uma ideia",
  },
} satisfies Msgs;
