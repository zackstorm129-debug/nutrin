import type { Msg } from "../config";

/**
 * Cut-diagram variants + localized captions/annotations. The art itself
 * lives in src/components/diagrams/CutDiagram.tsx, which re-exports
 * `DiagramVariant` so existing consumer imports keep working.
 */
export type DiagramVariant =
  | "batons"
  | "bite-size"
  | "quarter-lengthwise"
  | "thin-spread"
  | "strips"
  | "mash"
  | "shred"
  | "ribbons"
  | "wedge-handle";

/** Figure caption + SVG aria-label (en byte-identical to the original DIAGRAM_CAPTIONS). */
export const DIAGRAM_CAPTION_MSGS: Record<DiagramVariant, Msg> = {
  batons: { en: "Soft stick, about two adult fingers", zh: "软条，约两根成人手指宽", pt: "Bastão macio, do tamanho de dois dedos de adulto" },
  "bite-size": { en: "Pinky-nail pieces for pincer grasp", zh: "小指指甲盖大小，练习二指捏取", pt: "Pedaços do tamanho da unha do mindinho, pra pegar com a pinça" },
  "quarter-lengthwise": {
    en: "Always quartered lengthwise — never coins",
    zh: "务必纵向切成四条——绝不要切成圆片",
    pt: "Sempre cortado em quatro no sentido do comprimento — nunca em rodelas",
  },
  "thin-spread": {
    en: "Paper-thin spread or drizzly-thin mix",
    zh: "抹成薄薄一层，或稀到能滴落的糊",
    pt: "Camada bem fininha, ou mistura rala",
  },
  strips: { en: "Finger-width strips", zh: "手指宽的长条", pt: "Tiras da largura de um dedo" },
  mash: { en: "Smooth, spoonable mash", zh: "细滑、可用勺舀的泥糊", pt: "Purê liso, de colher" },
  shred: { en: "Finely shredded and moist", zh: "切得细碎且湿润", pt: "Desfiado fininho e úmido" },
  ribbons: { en: "Paper-thin peeler ribbons", zh: "削皮器刨出的极薄薄片", pt: "Fitas bem finas, feitas no descascador" },
  "wedge-handle": { en: "Wedge with a built-in grip handle", zh: "自带抓握把手的角块", pt: "Gomo com uma parte pra segurar" },
};

/** Short annotation rendered inside each diagram's SVG. */
export const DIAGRAM_LABEL_MSGS: Record<DiagramVariant, Msg> = {
  batons: { en: "2 fingers", zh: "两根手指", pt: "2 dedos" },
  "bite-size": { en: "pinky nail", zh: "小指指甲盖", pt: "unha do mindinho" },
  "quarter-lengthwise": { en: "4 long spears", zh: "四根长条", pt: "4 tiras longas" },
  "thin-spread": { en: "see-through layer", zh: "薄到透光", pt: "camada transparente" },
  strips: { en: "finger-width strips", zh: "手指宽长条", pt: "tiras largura de dedo" },
  mash: { en: "smooth & spoonable", zh: "细滑可舀", pt: "liso e de colher" },
  shred: { en: "fine, moist shreds", zh: "细碎湿润", pt: "desfiado e úmido" },
  ribbons: { en: "paper-thin ribbons", zh: "薄如纸的刨片", pt: "fitas finíssimas" },
  "wedge-handle": { en: "grip zone", zh: "抓握区", pt: "área pra segurar" },
};
