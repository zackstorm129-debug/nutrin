import type { AgeBand, AllergenId, Food, FoodCategory, NutrientTag } from "@/content-schema/food";
import type { RecipeMethod } from "@/content-schema/recipe";
import type { SymptomId, TextureStage } from "@/lib/storage/types";
import type { Locale, Msg } from "./config";

/**
 * Localized labels for content enums. The English strings mirror the
 * canonical maps in src/lib/food-utils.ts (which stay for en-only callers);
 * locale-aware surfaces should use these helpers instead.
 */

export const ALLERGEN_MSGS: Record<AllergenId, Msg> = {
  peanut: { en: "Peanut", zh: "花生", pt: "Amendoim" },
  egg: { en: "Egg", zh: "鸡蛋", pt: "Ovo" },
  milk: { en: "Milk (dairy)", zh: "牛奶（乳制品）", pt: "Leite (laticínios)" },
  wheat: { en: "Wheat", zh: "小麦", pt: "Trigo" },
  soy: { en: "Soy", zh: "大豆", pt: "Soja" },
  sesame: { en: "Sesame", zh: "芝麻", pt: "Gergelim" },
  "tree-nut": { en: "Tree nuts", zh: "树坚果", pt: "Castanhas" },
  fish: { en: "Fish", zh: "鱼类", pt: "Peixe" },
  shellfish: { en: "Shellfish", zh: "带壳海鲜", pt: "Frutos do mar" },
};

export const CATEGORY_MSGS: Record<FoodCategory, Msg> = {
  vegetable: { en: "Vegetables", zh: "蔬菜", pt: "Legumes e verduras" },
  fruit: { en: "Fruits", zh: "水果", pt: "Frutas" },
  protein: { en: "Proteins", zh: "蛋白质", pt: "Proteínas" },
  grain: { en: "Grains", zh: "谷物", pt: "Grãos" },
  dairy: { en: "Dairy", zh: "乳制品", pt: "Laticínios" },
  legume: { en: "Legumes", zh: "豆类", pt: "Leguminosas" },
  "herb-spice": { en: "Herbs & spices", zh: "香草与香料", pt: "Ervas e temperos" },
  "fat-other": { en: "Fats & other", zh: "油脂及其他", pt: "Gorduras e outros" },
};

export const NUTRIENT_MSGS: Record<NutrientTag, Msg> = {
  iron: { en: "Iron", zh: "铁", pt: "Ferro" },
  zinc: { en: "Zinc", zh: "锌", pt: "Zinco" },
  protein: { en: "Protein", zh: "蛋白质", pt: "Proteína" },
  omega3: { en: "Omega-3", zh: "Omega-3", pt: "Ômega-3" },
  vitaminA: { en: "Vitamin A", zh: "维生素 A", pt: "Vitamina A" },
  vitaminC: { en: "Vitamin C", zh: "维生素 C", pt: "Vitamina C" },
  vitaminD: { en: "Vitamin D", zh: "维生素 D", pt: "Vitamina D" },
  calcium: { en: "Calcium", zh: "钙", pt: "Cálcio" },
  folate: { en: "Folate", zh: "叶酸", pt: "Folato" },
  fiber: { en: "Fiber", zh: "膳食纤维", pt: "Fibra" },
  healthyFats: { en: "Healthy fats", zh: "健康脂肪", pt: "Gorduras boas" },
  potassium: { en: "Potassium", zh: "钾", pt: "Potássio" },
};

export const BAND_MSGS: Record<AgeBand, Msg> = {
  "6-8m": { en: "6–8 months", zh: "6–8个月", pt: "6–8 meses" },
  "9-12m": { en: "9–12 months", zh: "9–12个月", pt: "9–12 meses" },
  "12-24m": { en: "12–24 months", zh: "12–24个月", pt: "12–24 meses" },
};

export const CHOKING_MSGS: Record<Food["chokingRisk"], Msg> = {
  low: { en: "Low choking risk", zh: "低窒息风险", pt: "Baixo risco de engasgo" },
  moderate: { en: "Moderate choking risk", zh: "中等窒息风险", pt: "Risco moderado de engasgo" },
  high: { en: "High choking risk", zh: "高窒息风险", pt: "Alto risco de engasgo" },
};

export const METHOD_MSGS: Record<RecipeMethod, Msg> = {
  blend: { en: "Blend", zh: "搅打", pt: "Bater" },
  mash: { en: "Mash", zh: "压泥", pt: "Amassar" },
  stir: { en: "Stir", zh: "拌匀", pt: "Misturar" },
  assemble: { en: "Assemble", zh: "组合", pt: "Montar" },
  "freeze-cubes": { en: "Freeze into cubes", zh: "冷冻成块", pt: "Congelar em cubos" },
};

/** Mirrors SYMPTOM_LABELS in src/lib/storage/types.ts (en byte-identical). */
export const SYMPTOM_MSGS: Record<SymptomId, Msg> = {
  "hives-few-near-mouth": { en: "A few hives near the mouth", zh: "嘴巴周围有少量荨麻疹", pt: "Algumas urticárias perto da boca" },
  "hives-widespread": { en: "Widespread hives (body/limbs)", zh: "大面积荨麻疹（躯干/四肢）", pt: "Urticária generalizada (corpo/membros)" },
  "redness-resolving": { en: "Mild redness or rash that faded", zh: "轻微发红或皮疹，已自行消退", pt: "Vermelhidão leve ou assadura que passou" },
  "swelling-face": { en: "Swelling of the face or eyes", zh: "面部或眼部肿胀", pt: "Inchaço no rosto ou nos olhos" },
  "swelling-tongue-lips-drooling": {
    en: "Swelling of tongue/lips, drooling, or trouble swallowing",
    zh: "舌头/嘴唇肿胀、流口水或吞咽困难",
    pt: "Inchaço na língua/lábios, babando, ou dificuldade pra engolir",
  },
  "trouble-breathing": {
    en: "Trouble breathing, wheezing, or persistent cough",
    zh: "呼吸困难、喘息或持续咳嗽",
    pt: "Dificuldade pra respirar, chiado, ou tosse persistente",
  },
  "vomiting-shortly-after": { en: "Vomiting shortly after eating", zh: "进食后不久呕吐", pt: "Vômito logo depois de comer" },
  "vomiting-repetitive": { en: "Repeated, forceful vomiting", zh: "反复剧烈呕吐", pt: "Vômito repetido e forte" },
  "vomiting-delayed-1-4h": {
    en: "Profuse vomiting 1–4 hours after eating",
    zh: "进食后 1–4 小时大量呕吐",
    pt: "Vômito intenso 1–4 horas depois de comer",
  },
  "lethargy-floppy": {
    en: "Unusually pale, floppy, or hard to rouse",
    zh: "异常苍白、浑身发软或难以唤醒",
    pt: "Anormalmente pálido, mole, ou difícil de acordar",
  },
  diarrhea: { en: "Diarrhea", zh: "腹泻", pt: "Diarreia" },
  "gagging-only": {
    en: "Gagging (worked it out on their own)",
    zh: "干呕（自己把食物弄出来了）",
    pt: "Engasgo normal (resolveu sozinho)",
  },
  "contact-redness-acidic": {
    en: "Red skin only where food touched (acidic food)",
    zh: "仅食物接触处皮肤发红（酸性食物）",
    pt: "Pele vermelha só onde a comida tocou (alimento ácido)",
  },
};

/** Mirrors TEXTURE_STAGES in src/lib/storage/types.ts (en byte-identical). */
export const TEXTURE_STAGE_MSGS: Record<TextureStage, { label: Msg; typicalAge: Msg }> = {
  S1: {
    label: { en: "Smooth mash + soft graspable strips", zh: "细滑泥糊 + 易抓握的软条", pt: "Purê liso + tiras macias fáceis de pegar" },
    typicalAge: { en: "≈6–7 months", zh: "约6–7个月", pt: "≈6–7 meses" },
  },
  S2: {
    label: { en: "Lumpy mash + soft bite-size pieces", zh: "带颗粒泥糊 + 一口大小的软块", pt: "Purê com pedacinhos + pedaços macios do tamanho de uma mordida" },
    typicalAge: { en: "≈8–9 months", zh: "约8–9个月", pt: "≈8–9 meses" },
  },
  S3: {
    label: { en: "Chopped soft table food", zh: "切碎的软质家常饭菜", pt: "Comida da família picada e macia" },
    typicalAge: { en: "≈10–12 months", zh: "约10–12个月", pt: "≈10–12 meses" },
  },
  S4: {
    label: { en: "Safely-cut family meals", zh: "安全切分的家庭餐", pt: "Refeições da família cortadas com segurança" },
    typicalAge: { en: "12 months +", zh: "12个月以上", pt: "12 meses +" },
  },
};

export const allergenLabel = (id: AllergenId, l: Locale) => ALLERGEN_MSGS[id][l];
export const categoryLabel = (c: FoodCategory, l: Locale) => CATEGORY_MSGS[c][l];
export const nutrientLabel = (n: NutrientTag, l: Locale) => NUTRIENT_MSGS[n][l];
export const bandLabel = (b: AgeBand, l: Locale) => BAND_MSGS[b][l];
export const chokingLabel = (r: Food["chokingRisk"], l: Locale) => CHOKING_MSGS[r][l];
export const methodLabel = (m: RecipeMethod, l: Locale) => METHOD_MSGS[m][l];
export const symptomLabel = (id: SymptomId, l: Locale) => SYMPTOM_MSGS[id][l];
export const textureStageLabel = (id: TextureStage, l: Locale) => TEXTURE_STAGE_MSGS[id].label[l];
export const textureStageTypicalAge = (id: TextureStage, l: Locale) =>
  TEXTURE_STAGE_MSGS[id].typicalAge[l];
