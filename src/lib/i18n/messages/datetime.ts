import type { Msgs } from "../config";

/** Shared date + typed-time fields (DateTimeField, TimeConfirm). */
export const datetimeMsgs = {
  dateLabel: { en: "Date", zh: "日期", pt: "Data" },
  timeLabel: { en: "Time", zh: "时间", pt: "Hora" },
  timePlaceholder: { en: "7:35 pm", zh: "19:35", pt: "19:35" },
  timeInvalid: {
    en: "Enter a time like 7:35 pm or 19:35.",
    zh: "请输入时间，例如 19:35 或 下午 7:35。",
    pt: "Digite um horário como 19:35.",
  },
  cancel: { en: "Cancel", zh: "取消", pt: "Cancelar" },
  /** History lists open on the latest week. {n} = days still hidden. */
  showOlderDays: { en: "Show {n} older days", zh: "显示更早的 {n} 天", pt: "Mostrar mais {n} dias" },
  showFewerDays: { en: "Show only the last 7 days", zh: "只看最近 7 天", pt: "Mostrar só os últimos 7 dias" },
} satisfies Msgs;
