import type { Msg, Msgs } from "../config";
import type { AllergenStatus } from "@/lib/storage/types";

/** Import flow copy (src/app/onboarding/import/page.tsx + ImportFlow.tsx). */
export const importFlowMsgs = {
  metaTitle: { en: "Import where you are", zh: "导入当前进度", pt: "Importe de onde você está" },

  // No-profile gate
  noProfileTitle: { en: "First, a 2-minute profile", zh: "先花 2 分钟建个档案", pt: "Primeiro, um perfil de 2 minutos" },
  noProfileBefore: {
    en: "The import needs a baby profile to attach to.",
    zh: "导入的记录需要挂在一个宝宝档案下。",
    pt: "A importação precisa de um perfil de bebê pra se vincular.",
  },
  noProfileLink: { en: "Set it up →", zh: "去设置 →", pt: "Configurar →" },
  noProfileAfter: {
    en: "(the last step brings you right back here).",
    zh: "（最后一步会把你带回这里）。",
    pt: "(o último passo te traz de volta aqui).",
  },

  // Header
  h1: { en: "Where are you already?", zh: "你们已经进行到哪儿了？", pt: "Onde vocês já estão?" },
  lede: {
    en: "Tap everything {name} has tried. The plan picks up from exactly here — no starting over.",
    zh: "点选{name}已经尝试过的所有食物。计划会从这里接着走——不用从头再来。",
    pt: "Toque em tudo que {name} já experimentou. O plano continua exatamente daqui — sem recomeçar.",
  },

  // Backup restore
  backupTitle: { en: "Have a backup file?", zh: "有备份文件？", pt: "Tem um arquivo de backup?" },
  backupDesc: {
    en: "Restore a full Nutrin export instead of ticking boxes.",
    zh: "直接恢复完整的 Nutrin 导出文件，不用逐个勾选。",
    pt: "Restaure uma exportação completa do Nutrin em vez de marcar caixas uma a uma.",
  },
  restoreBtn: { en: "Restore from JSON", zh: "从 JSON 恢复", pt: "Restaurar do JSON" },
  restoreAria: { en: "Restore backup file", zh: "恢复备份文件", pt: "Restaurar arquivo de backup" },

  // Allergen statuses
  allergenTitle: {
    en: "Allergen status (where the checklist isn't enough)",
    zh: "过敏原状态（勾选清单不够用时）",
    pt: "Status de alérgenos (quando a checklist não é suficiente)",
  },
  allergenDesc: {
    en: "One try vs. an established routine matters for allergens. Adjust any that need it.",
    zh: "过敏原这里，只试过一次和已经形成规律，差别很大。需要的话逐项调整。",
    pt: "Uma tentativa vs. uma rotina já estabelecida faz diferença pros alérgenos. Ajuste os que precisarem.",
  },

  // Texture stage
  textureTitle: { en: "Current texture stage", zh: "当前质地阶段", pt: "Estágio de textura atual" },

  // Footer actions
  doneBtn: {
    en: "Done — build my plan ({count} foods)",
    zh: "完成——生成我的计划（{count} 种食物）",
    pt: "Pronto — montar meu plano ({count} alimentos)",
  },
  skip: { en: "Skip for now", zh: "先跳过", pt: "Pular por enquanto" },
} satisfies Msgs;

/** Option labels for the allergen status pickers — option VALUES (ids) never change. */
export const IMPORT_STATUS_MSGS: { id: AllergenStatus | "auto"; label: Msg }[] = [
  { id: "auto", label: { en: "From the checklist", zh: "按勾选清单", pt: "Pela checklist" } },
  { id: "introducing", label: { en: "Started (1–2 tries)", zh: "已开始（试过 1–2 次）", pt: "Começado (1–2 tentativas)" } },
  { id: "maintaining", label: { en: "Going well (3+ tries)", zh: "进展顺利（3 次以上）", pt: "Indo bem (3+ tentativas)" } },
  { id: "reacted-paused", label: { en: "Reacted — paused", zh: "有过反应——已暂停", pt: "Reagiu — pausado" } },
  { id: "avoid-per-doctor", label: { en: "Avoiding per doctor", zh: "遵医嘱回避", pt: "Evitando por orientação médica" } },
];
