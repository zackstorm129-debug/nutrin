import type { Msgs } from "../config";

/** D4 family sharing card (src/components/FamilyCard.tsx). */
export const familyCardMsgs = {
  family: { en: "Family", zh: "家庭", pt: "Família" },
  explainer: {
    en: "Co-parents sign in with their own account and see the same baby — every log flows both ways. Co-parents have full access, including editing and deleting.",
    zh: "另一位家长用自己的账户登录，看到的是同一个宝宝——每条记录都双向同步。对方拥有完整权限，包括编辑和删除。",
    pt: "Outros cuidadores entram com a própria conta e veem o mesmo bebê — todo registro flui dos dois lados. Cuidadores têm acesso completo, incluindo editar e excluir.",
  },
  sendLink: {
    en: "Send this link to your co-parent — it works for 72 hours:",
    zh: "把这个链接发给另一位家长——72 小时内有效：",
    pt: "Envie este link pro outro cuidador — funciona por 72 horas:",
  },
  copied: { en: "Copied ✓", zh: "已复制 ✓", pt: "Copiado ✓" },
  copy: { en: "Copy", zh: "复制", pt: "Copiar" },
  invite: { en: "Invite a co-parent", zh: "邀请另一位家长", pt: "Convidar um cuidador" },
  remove: { en: "remove", zh: "移除", pt: "remover" },
  you: { en: "you", zh: "你", pt: "você" },
} satisfies Msgs;

/** D4 invite landing page (src/app/join/[token]/page.tsx). */
export const joinMsgs = {
  title: { en: "Join the family", zh: "加入这个家庭", pt: "Entrar na família" },
  /** Rendered inside the accent-colored span that closes the headline. */
  titleDot: { en: ".", zh: "。", pt: "." },
  checking: { en: "Checking the invite…", zh: "正在检查邀请…", pt: "Verificando o convite…" },
  loadError: {
    en: "Couldn't load this invite — check the link.",
    zh: "无法加载这个邀请——请检查链接。",
    pt: "Não deu pra carregar esse convite — verifique o link.",
  },
  /** Between the bold inviter name and the bold baby nickname. */
  invitedMid: { en: " invited you to co-parent ", zh: "邀请你共同参与", pt: " te convidou pra cuidar junto de " },
  /** Right after the bold baby nickname. */
  invitedAfter: {
    en: "'s food journey — same baby, same logs, your own account.",
    zh: "的辅食之旅——同一个宝宝、同样的记录，各自用自己的账户。",
    pt: " — mesmo bebê, mesmos registros, sua própria conta.",
  },
  acceptAs: { en: "Accept as {email}", zh: "以 {email} 的身份接受", pt: "Aceitar como {email}" },
  acceptError: {
    en: "Couldn't accept the invite — try again.",
    zh: "接受邀请失败——请再试一次。",
    pt: "Não deu pra aceitar o convite — tente de novo.",
  },
  signInFirstBefore: { en: "First, ", zh: "请先", pt: "Primeiro, " },
  signInFirstLink: {
    en: "sign in or create your own account",
    zh: "登录或创建你自己的账户",
    pt: "entre ou crie sua própria conta",
  },
  signInFirstAfter: {
    en: ", then reopen this link — it's good for 72 hours.",
    zh: "，然后重新打开这个链接——72 小时内有效。",
    pt: ", depois reabra este link — ele vale por 72 horas.",
  },
} satisfies Msgs;
