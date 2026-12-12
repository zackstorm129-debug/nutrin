import type { AchievementId } from "@/lib/gallery";
import type { Msg } from "../config";

/** Food gallery page copy (src/app/gallery/page.tsx). */
export const galleryMsgs = {
  metaTitle: { en: "Food gallery", zh: "食物图鉴", pt: "Galeria de alimentos" },
  metaDescription: {
    en: "Light up every food your baby has cleared, and earn badges along the way.",
    zh: "点亮宝宝吃过的每一种食物，一路收集成就徽章。",
    pt: "Acenda cada alimento que seu bebê já comeu, e ganhe emblemas pelo caminho.",
  },
  title: { en: "Food gallery", zh: "食物图鉴", pt: "Galeria de alimentos" },
  intro: {
    en: "Every food is a tile. Eat it on 3 different days with no reaction and it lights up.",
    zh: "每种食物都是一格图鉴。在 3 个不同的日子吃到且没有反应，就会点亮。",
    pt: "Cada alimento é um quadrado. Coma em 3 dias diferentes sem reação e ele acende.",
  },
  setupTitle: { en: "Set up a profile to start collecting", zh: "先建立档案才能开始收集", pt: "Configure um perfil pra começar a colecionar" },
  setupBody: { en: "The gallery is built from your own logs.", zh: "图鉴由你自己的记录点亮。", pt: "A galeria é construída a partir dos seus registros." },
  startOnboarding: { en: "Start onboarding →", zh: "开始设置 →", pt: "Começar configuração →" },
  unlockedOfTotal: { en: "{n} of {total} foods unlocked", zh: "已点亮 {n} / {total} 种食物", pt: "{n} de {total} alimentos desbloqueados" },
  achievementsTitle: { en: "Achievements", zh: "成就", pt: "Conquistas" },
  noTierYet: {
    en: "Unlock your first food to earn your first badge.",
    zh: "点亮第一种食物，就能拿到第一个徽章。",
    pt: "Desbloqueie o primeiro alimento pra ganhar seu primeiro emblema.",
  },
  nextTier: { en: "{n} more to “{name}”", zh: "再点亮 {n} 种就是“{name}”", pt: "mais {n} pra \"{name}\"" },
  allTiersEarned: { en: "Every badge earned — the whole table is yours.", zh: "所有徽章都已收集——整张餐桌都是你们的。", pt: "Todos os emblemas conquistados — a mesa toda é sua." },
  progressAria: { en: "Progress toward the next badge", zh: "距离下一个徽章的进度", pt: "Progresso até o próximo emblema" },
  tierEarnedAria: { en: "{name} — earned", zh: "{name}——已达成", pt: "{name} — conquistado" },
  tierLockedAria: { en: "{name} — at {n} foods", zh: "{name}——点亮 {n} 种后达成", pt: "{name} — aos {n} alimentos" },
  legendUnlocked: { en: "Unlocked", zh: "已点亮", pt: "Desbloqueado" },
  legendInProgress: { en: "In progress", zh: "进行中", pt: "Em andamento" },
  legendNotTried: { en: "Not tried", zh: "未尝试", pt: "Não testado" },
  legendReacted: { en: "Reacted", zh: "有反应", pt: "Reagiu" },
  stateProgress: { en: "{n} of {total} eating days", zh: "已吃 {n} / {total} 天", pt: "{n} de {total} dias comendo" },
  reactionsTitle: { en: "Reactions", zh: "有反应记录的食物", pt: "Reações" },
  reactionsBody: {
    en: "These foods have a logged reaction. Talk to your pediatrician before offering them again.",
    zh: "这些食物记录过反应。再次提供之前，先和儿科医生确认。",
    pt: "Esses alimentos têm uma reação registrada. Fale com o pediatra antes de oferecer de novo.",
  },
  logMore: { en: "Log a food →", zh: "记录一种食物 →", pt: "Registrar um alimento →" },
  // Mark cleared without a log (user feedback, 2026-10-25).
  markStart: { en: "Mark foods already cleared", zh: "标记已排敏的食物", pt: "Marcar alimentos já liberados" },
  markDone: { en: "Done", zh: "完成", pt: "Concluído" },
  markTitle: { en: "Mark foods already cleared", zh: "标记已排敏的食物", pt: "Marcar alimentos já liberados" },
  markHint: {
    en: "Tap each food your baby already ate on 3 days with no reaction, for example before you used the app, or on a day nobody logged. It lights up and counts as cleared. No day in the history changes. Tap it again to undo.",
    zh: "点一下宝宝已经在 3 天里吃过、没有反应的食物，比如用这个 App 之前吃过的，或者某天漏记了不知道是哪天的。它会点亮并算作已排敏，历史记录里的任何一天都不会改变。再点一下可以撤销。",
    pt: "Toque em cada alimento que seu bebê já comeu em 3 dias sem reação, por exemplo antes de usar o app, ou num dia que ninguém registrou. Ele acende e conta como liberado. Nenhum dia no histórico muda. Toque de novo pra desfazer.",
  },
  markAllergenNote: {
    en: "Mark a common allergen only when you are sure. The plan then stops introducing it and treats it as one to keep in the diet.",
    zh: "常见过敏原请确认无误后再标记。标记后，计划不再安排引入它，而是把它当作需要保持常吃的食物。",
    pt: "Marque um alérgeno comum só quando tiver certeza. O plano então para de introduzi-lo e passa a tratá-lo como algo pra manter na dieta.",
  },
  markCount: { en: "{n} marked without a log", zh: "{n} 种为手动标记", pt: "{n} marcados sem registro" },
  markTapAria: { en: "{name} — tap to mark cleared", zh: "{name}——点一下标记为已排敏", pt: "{name} — toque pra marcar como liberado" },
  markedAria: { en: "{name} — marked cleared, tap to undo", zh: "{name}——已标记排敏，点一下撤销", pt: "{name} — marcado como liberado, toque pra desfazer" },
  markLoggedAria: { en: "{name} — already cleared from logs", zh: "{name}——已通过记录点亮", pt: "{name} — já liberado pelos registros" },
  markReactedAria: { en: "{name} — has a logged reaction, cannot mark", zh: "{name}——有反应记录，不能标记", pt: "{name} — tem uma reação registrada, não pode marcar" },
} as const;

export const ACHIEVEMENT_NAME_MSGS: Record<AchievementId, Msg> = {
  "first-bite": { en: "First bite", zh: "第一口", pt: "Primeira mordida" },
  "first-forays": { en: "First forays", zh: "小试牛刀", pt: "Primeiras incursões" },
  "little-snacker": { en: "Little snacker", zh: "小吃家", pt: "Pequeno petisqueiro" },
  "brave-taster": { en: "Brave taster", zh: "勇敢尝新", pt: "Provador corajoso" },
  "food-explorer": { en: "Food explorer", zh: "美食探险家", pt: "Explorador de comidas" },
  "little-gourmet": { en: "Little gourmet", zh: "大美食家", pt: "Pequeno gourmet" },
  "table-legend": { en: "Table legend", zh: "传奇食客", pt: "Lenda da mesa" },
};
