import type { AmountUnit, Enjoyment, MealSlot } from "@/lib/storage/types";
import type { Msg, Msgs } from "../config";

/**
 * Journal copy — the timeline on /history plus the optional detail fields
 * shared by the log form and the journal's edit dialog.
 */
export const journalMsgs = {
  entriesFor: { en: "{n} entries for {name}", zh: "{name}的 {n} 条记录", pt: "{n} registros de {name}" },
  oneEntryFor: { en: "1 entry for {name}", zh: "{name}的 1 条记录", pt: "1 registro de {name}" },
  firstTry: { en: "first try", zh: "第一次尝试", pt: "primeira vez" },
  dayFirstTries: { en: "{n} new", zh: "{n} 种新食物", pt: "{n} novos" },
  noTime: { en: "no time set", zh: "未记录时间", pt: "sem horário definido" },
  editEntry: { en: "edit", zh: "编辑", pt: "editar" },
  editEntryAria: { en: "Edit the {food} entry on {date}", zh: "编辑 {date} 的{food}记录", pt: "Editar o registro de {food} em {date}" },
  saveChanges: { en: "Save changes", zh: "保存修改", pt: "Salvar alterações" },
  cancel: { en: "Cancel", zh: "取消", pt: "Cancelar" },
  photoAlt: { en: "Photo of {food}", zh: "{food}的照片", pt: "Foto de {food}" },
  /**
   * Shown where a photo would be when the log carries a photo id but this
   * device doesn't hold the bytes — see lib/media/photos for why images stay
   * on the device that took them.
   */
  photoElsewhere: {
    en: "Photo is on the device that added it",
    zh: "照片保存在添加它的那台设备上",
    pt: "A foto está no aparelho que a adicionou",
  },
  filterLabel: { en: "Show", zh: "筛选", pt: "Mostrar" },
  filterAll: { en: "Everything", zh: "全部", pt: "Tudo" },
  filterFirsts: { en: "First tries", zh: "第一次尝试", pt: "Primeiras vezes" },
  filterReactions: { en: "Reactions", zh: "有反应", pt: "Reações" },
  filterEmpty: {
    en: "No entries match this filter yet.",
    zh: "这个筛选下还没有记录。",
    pt: "Nenhum registro corresponde a esse filtro ainda.",
  },
  /**
   * The amount phrase on its own. historyMsgs.ateLine carries a leading "·"
   * baked in, which renders as a dangling separator whenever the entry has no
   * measured quantity in front of it; the journal composes its own separators.
   */
  ateAmount: { en: "ate {amount}", zh: "{amount}", pt: "comeu {amount}" },
} satisfies Msgs;

/**
 * Labels for the optional detail fields. Shared verbatim by the log form and
 * the journal edit dialog so the same field never gets two names.
 */
export const logDetailMsgs = {
  detailsToggle: { en: "Add details", zh: "添加详情", pt: "Adicionar detalhes" },
  detailsHint: {
    en: "All optional — time, a measured amount, a photo.",
    zh: "都是可选的——时间、具体分量、照片。",
    pt: "Tudo opcional — horário, quantidade medida, uma foto.",
  },
  timeLabel: { en: "Time", zh: "时间", pt: "Hora" },
  mealLabel: { en: "Meal", zh: "餐次", pt: "Refeição" },
  mealNone: { en: "Not set", zh: "未设置", pt: "Não definido" },
  quantityLabel: { en: "Measured amount", zh: "具体分量", pt: "Quantidade medida" },
  quantityPlaceholder: { en: "e.g. 20", zh: "例如 20", pt: "ex: 20" },
  quantityAria: { en: "Measured amount value", zh: "具体分量数值", pt: "Valor da quantidade medida" },
  unitAria: { en: "Measured amount unit", zh: "具体分量单位", pt: "Unidade da quantidade medida" },
  notesLabel: { en: "Notes", zh: "备注", pt: "Observações" },
  notesPlaceholder: {
    en: "Anything you want to remember about this feed…",
    zh: "关于这次进食，想记下的任何事…",
    pt: "Qualquer coisa que você queira lembrar dessa refeição…",
  },
  photoLabel: { en: "Photo", zh: "照片", pt: "Foto" },
  addPhoto: { en: "Add photo", zh: "添加照片", pt: "Adicionar foto" },
  replacePhoto: { en: "Replace", zh: "替换", pt: "Substituir" },
  removePhoto: { en: "Remove", zh: "移除", pt: "Remover" },
  /** Sets the expectation before someone relies on photos syncing. */
  photoLocalOnly: {
    en: "Photos stay on this device — they aren't uploaded or synced.",
    zh: "照片只保存在这台设备上——不会上传，也不会同步。",
    pt: "Fotos ficam neste aparelho — não são enviadas nem sincronizadas.",
  },
  photoFailed: {
    en: "Couldn't save that photo on this device. The entry saved without it.",
    zh: "无法在这台设备上保存这张照片。记录已保存，但不含照片。",
    pt: "Não deu pra salvar essa foto neste aparelho. O registro foi salvo sem ela.",
  },
} satisfies Msgs;

export const MEAL_SLOT_MSGS: Record<MealSlot, Msg> = {
  breakfast: { en: "Breakfast", zh: "早餐", pt: "Café da manhã" },
  lunch: { en: "Lunch", zh: "午餐", pt: "Almoço" },
  dinner: { en: "Dinner", zh: "晚餐", pt: "Jantar" },
  snack: { en: "Snack", zh: "加餐", pt: "Lanche" },
};

/** Unit labels. The metric symbols are universal; the spoons are not. */
export const UNIT_MSGS: Record<AmountUnit, Msg> = {
  ml: { en: "ml", zh: "毫升", pt: "ml" },
  g: { en: "g", zh: "克", pt: "g" },
  oz: { en: "oz", zh: "盎司", pt: "oz" },
  tbsp: { en: "tbsp", zh: "汤匙", pt: "colher de sopa" },
  tsp: { en: "tsp", zh: "茶匙", pt: "colher de chá" },
};

/** Short reaction labels for the journal row (the log form uses its own set). */
export const ENJOYMENT_SHORT_MSGS: Record<Enjoyment, Msg> = {
  loved: { en: "Loved it", zh: "超爱", pt: "Amou" },
  neutral: { en: "Neutral", zh: "一般", pt: "Neutro" },
  disliked: { en: "Disliked", zh: "不喜欢", pt: "Não gostou" },
  refused: { en: "Refused", zh: "拒绝", pt: "Recusou" },
};
