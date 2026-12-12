import type { AgeBand } from "@/content-schema/food";
import type { AmountEaten } from "@/lib/storage/types";
import type { Msg, Msgs } from "../config";

/** History page copy (src/app/history/page.tsx). */
export const historyMsgs = {
  title: { en: "History", zh: "历史", pt: "Histórico" },
  exportJson: { en: "Export JSON", zh: "导出 JSON", pt: "Exportar JSON" },
  /** Why the export button is inert — there is simply nothing on this device yet. */
  exportEmpty: {
    en: "Nothing to export yet — set up a profile or log a food first.",
    zh: "目前还没有可导出的内容——先建立档案或记录一次进食。",
    pt: "Ainda não há nada pra exportar — configure um perfil ou registre um alimento primeiro.",
  },
  importJson: { en: "Import JSON", zh: "导入 JSON", pt: "Importar JSON" },
  importFileAria: { en: "Import backup file", zh: "导入备份文件", pt: "Importar arquivo de backup" },
  imported: { en: "Imported {n} log(s).", zh: "已导入 {n} 条记录。", pt: "{n} registro(s) importado(s)." },
  importedSkipped: {
    en: "Imported {n} log(s) — skipped {m} invalid row(s).",
    zh: "已导入 {n} 条记录——已跳过 {m} 条无效数据。",
    pt: "{n} registro(s) importado(s) — {m} linha(s) inválida(s) ignorada(s).",
  },
  nameLogs: { en: "{name} · {n} logs", zh: "{name} · {n} 条记录", pt: "{name} · {n} registros" },
  editProfile: { en: "edit profile", zh: "编辑档案", pt: "editar perfil" },
  addAnotherBaby: { en: "add another baby", zh: "再添加一个宝宝", pt: "adicionar outro bebê" },
  noLogsTitle: { en: "No logs yet", zh: "还没有记录", pt: "Ainda sem registros" },
  logFirstFood: { en: "Log your first food →", zh: "记录第一种食物 →", pt: "Registre o primeiro alimento →" },
  orImport: {
    en: "Or import a backup with the button above.",
    zh: "或用上方按钮导入备份。",
    pt: "Ou importe um backup com o botão acima.",
  },
  mostLogged: { en: "Most-logged foods", zh: "记录最多的食物", pt: "Alimentos mais registrados" },
  ateLine: { en: "· ate {amount} · {band}", zh: "· {amount} · {band}", pt: "· comeu {amount} · {band}" },
  gagging: { en: "gagging", zh: "干呕", pt: "engasgo normal" },
  /** Delete lives inside the edit panel — see JournalEntry. */
  deleteEntry: { en: "Delete entry", zh: "删除记录", pt: "Excluir registro" },
  deleteEntryConfirm: { en: "Delete this entry?", zh: "确定删除这条记录吗？", pt: "Excluir este registro?" },
  yesDelete: { en: "Yes, delete", zh: "是的，删除", pt: "Sim, excluir" },
  keepEntry: { en: "Keep it", zh: "保留", pt: "Manter" },
  deleteLogAria: {
    en: "Delete log of {food} on {date}",
    zh: "删除 {date} 的 {food} 记录",
    pt: "Excluir registro de {food} em {date}",
  },
  confirmDelete: {
    en: "Delete the profile and all logs from this device?",
    zh: "要从这台设备上删除档案和所有记录吗？",
    pt: "Excluir o perfil e todos os registros deste aparelho?",
  },
  yesDeleteEverything: { en: "Yes, delete everything", zh: "是的，全部删除", pt: "Sim, excluir tudo" },
  cancel: { en: "Cancel", zh: "取消", pt: "Cancelar" },
  deleteAllData: {
    en: "Delete all data on this device",
    zh: "删除这台设备上的所有数据",
    pt: "Excluir todos os dados deste aparelho",
  },
} satisfies Msgs;

/**
 * `amountEaten` shown in a log row. English renders the raw enum word
 * (byte-identical to the previous output); zh folds in the "ate" verb.
 */
export const AMOUNT_MSGS: Record<AmountEaten, Msg> = {
  none: { en: "none", zh: "没吃", pt: "nada" },
  taste: { en: "taste", zh: "尝了一口", pt: "provou" },
  some: { en: "some", zh: "吃了一些", pt: "um pouco" },
  lots: { en: "lots", zh: "吃了很多", pt: "bastante" },
};

/**
 * `prepBandUsed` shown in a log row. English renders the raw band id
 * (byte-identical to the previous output); zh spells the age range out.
 */
export const BAND_ID_MSGS: Record<AgeBand, Msg> = {
  "6-8m": { en: "6-8m", zh: "6–8个月", pt: "6-8m" },
  "9-12m": { en: "9-12m", zh: "9–12个月", pt: "9-12m" },
  "12-24m": { en: "12-24m", zh: "12–24个月", pt: "12-24m" },
};
