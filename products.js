/**
 * Flagship collection. Copy is bilingual.
 * `id` must match a key in MSC_CONFIG.ETSY_LISTING_URLS
 * and MSC_CONFIG.STRIPE_PAYMENT_LINKS.
 */
window.MSC_PRODUCTS = [
  {
    id: "msc-vneck-sweatshirt",
    index: "01",
    price: 48,
    sizes: ["S", "M", "L", "XL"],
    image: {
      webp: "assets/images/vneck-sweatshirt.webp",
      jpg: "assets/images/vneck-sweatshirt.jpg",
      width: 1086,
      height: 1448,
    },
    badge: { en: "LOOK 01", zh: "LOOK 01" },
    name: {
      en: "Seoul Boxy Cropped V-Neck Sweatshirt",
      zh: "韩版落肩短款 V 领卫衣",
    },
    note: {
      en: "Cream cropped V-neck · Made to order",
      zh: "奶油白短款 V 领 · 下单后制作",
    },
    color: { en: "Cream", zh: "奶油白" },
    description: {
      en: "The Seoul signature. A boxy cropped cream V-neck with forest-green and ivory rib at the neck, cuffs, and hem, and a laurel portrait of Miao Sando across the chest.",
      zh: "首尔系列招牌。落肩短款奶油白 V 领卫衣，领口、袖口与下摆是森林绿与象牙色罗纹，胸前是喵三哆的月桂肖像。",
    },
    points: [
      { en: "Boxy cropped fit with forest-green striped rib", zh: "落肩短款，森林绿条纹罗纹" },
      { en: "Laurel portrait of Miao Sando", zh: "喵三哆月桂肖像" },
      { en: "Made to order · lettered MIAO SANDO TENNIS CLUB", zh: "下单后制作 · 印有 MIAO SANDO TENNIS CLUB" },
    ],
  },
  {
    id: "msc-dad-hat",
    index: "02",
    price: 30,
    sizes: ["One Size"],
    image: {
      webp: "assets/images/dad-hat.webp",
      jpg: "assets/images/dad-hat.jpg",
      width: 720,
      height: 960,
    },
    badge: { en: "LOOK 04", zh: "LOOK 04" },
    name: {
      en: "Washed Low-Profile Cap",
      zh: "韩系水洗低顶帽",
    },
    note: {
      en: "Washed forest green · Embroidered to order",
      zh: "水洗森林绿 · 刺绣后出货",
    },
    color: { en: "Washed forest", zh: "水洗森林绿" },
    description: {
      en: "A washed forest low-profile cap with a curved brim. The front is embroidered with Miao Sando’s sapphire-eyed portrait.",
      zh: "水洗森林绿低顶弯檐帽。帽前刺绣喵三哆的蓝宝石眼肖像。",
    },
    points: [
      { en: "Washed forest cotton, curved brim", zh: "水洗森林绿棉质，弯檐" },
      { en: "Embroidered sapphire-eyed cat crest", zh: "刺绣蓝宝石眼猫咪队徽" },
      { en: "Embroidered to order · one size", zh: "刺绣后出货 · 均码" },
    ],
  },
  {
    id: "msc-canvas-tote",
    index: "03",
    price: 28,
    sizes: ["One Size"],
    image: {
      webp: "assets/images/canvas-tote.webp",
      jpg: "assets/images/canvas-tote.jpg",
      width: 840,
      height: 1120,
    },
    badge: { en: "LOOK 04", zh: "LOOK 04" },
    name: {
      en: "Structured Espresso-Trim Canvas Tote",
      zh: "浓缩咖镶边帆布托特包",
    },
    note: {
      en: "Natural canvas · Espresso trim · Court carry",
      zh: "本色帆布 · 浓缩咖镶边 · 球场随行",
    },
    color: { en: "Natural / Espresso", zh: "本色 / 浓缩咖" },
    description: {
      en: "A structured natural-canvas tote with espresso handles and base. The crest holds Miao Sando, lettered MIAO SANDO. Deep enough for a racket and a court day.",
      zh: "挺括本色帆布托特，浓缩咖提手与包底。队徽是喵三哆，写着 MIAO SANDO。深度够放下一支球拍和一整天的球场装备。",
    },
    points: [
      { en: "Structured natural canvas, espresso trim", zh: "挺括本色帆布，浓缩咖镶边" },
      { en: "Fits a racket and court gear", zh: "可放入球拍与球场装备" },
      { en: "One size", zh: "均码" },
    ],
  },
  {
    id: "msc-tee-charcoal",
    index: "04",
    price: 34,
    sizes: ["S", "M", "L", "XL", "2XL"],
    image: {
      webp: "assets/images/tee-charcoal.webp",
      jpg: "assets/images/tee-charcoal.jpg",
      width: 1254,
      height: 1254,
    },
    badge: { en: "NEW DROP", zh: "潮牌主打" },
    name: {
      en: "Court Dept. 01 V-Neck Streetwear Tee — Washed Charcoal",
      zh: "水洗炭黑 V 领潮 T（Court Dept. 01）",
    },
    note: {
      en: "Washed charcoal oversized V-neck · Court Dept. 01",
      zh: "水洗炭黑宽松 V 领 · Court Dept. 01",
    },
    color: { en: "Washed charcoal", zh: "水洗炭黑" },
    description: {
      en: "An oversized washed-charcoal V-neck. Collegiate MIAO SANDO lettering sits over a court portrait of his sister and Miao Sando, finished with TENNIS CLUB · COURT DEPT. 01.",
      zh: "宽松水洗炭黑 V 领。学院体 MIAO SANDO 压在姐姐与喵三哆的球场肖像上，下方是 TENNIS CLUB · COURT DEPT. 01。",
    },
    points: [
      { en: "Washed charcoal, relaxed V-neck", zh: "水洗炭黑，宽松 V 领" },
      { en: "Court Dept. 01 graphic with forest-green rules", zh: "Court Dept. 01 图案，森林绿细线" },
      { en: "Sizes S through 2XL", zh: "尺码 S 至 2XL" },
    ],
  },
  {
    id: "msc-tee-bone",
    index: "05",
    price: 34,
    sizes: ["S", "M", "L", "XL", "2XL"],
    image: {
      webp: "assets/images/tee-bone.webp",
      jpg: "assets/images/tee-bone.jpg",
      width: 1254,
      height: 1254,
    },
    badge: { en: "LOOK 02", zh: "LOOK 02" },
    name: {
      en: "Court Club Est. 2026 V-Neck Tee — Bone White",
      zh: "骨白色 V 领潮 T（Court Club）",
    },
    note: {
      en: "Bone white V-neck · Court Club, est. 2026",
      zh: "骨白色 V 领 · Court Club，创立于 2026",
    },
    color: { en: "Bone white", zh: "骨白" },
    description: {
      en: "A bone-white V-neck with an arched COURT CLUB across the chest, a forest-green portrait panel of Miao Sando and his sister, and the line MIAO SANDO · EST. 2026.",
      zh: "骨白色 V 领，胸前弧形 COURT CLUB，森林绿肖像框里是喵三哆与姐姐，下方一行 MIAO SANDO · EST. 2026。",
    },
    points: [
      { en: "Bone white heavyweight feel, V-neck", zh: "骨白色，有分量的 V 领" },
      { en: "Forest-green COURT CLUB lettering", zh: "森林绿 COURT CLUB 字体" },
      { en: "Sizes S through 2XL", zh: "尺码 S 至 2XL" },
    ],
  },
  {
    id: "msc-pleated-skirt",
    index: "06",
    price: 48,
    sizes: ["XS", "S", "M", "L"],
    image: {
      webp: "assets/images/pleated-skirt.webp",
      jpg: "assets/images/pleated-skirt.jpg",
      width: 1086,
      height: 1448,
    },
    badge: { en: "LOOK 03", zh: "LOOK 03" },
    name: {
      en: "Seoul High-Waist Knife-Pleated Tennis Skort",
      zh: "韩系高腰压褶网球裙",
    },
    note: {
      en: "Ivory knife pleats · built-in shorts & pockets",
      zh: "象牙高压褶 · 内置短裤与口袋",
    },
    color: { en: "Ivory / Forest", zh: "象牙白 / 森林绿" },
    description: {
      en: "A high-waist knife-pleated tennis skort with built-in shorts and pockets. Ivory pleats finish with a forest hem stripe and an embroidered crest of Miao Sando.",
      zh: "高腰压褶网球裙裤，内置短裤与口袋。象牙色褶裥配森林绿下摆条纹，刺绣喵三哆队徽。",
    },
    points: [
      { en: "High waist, knife pleats, built-in shorts", zh: "高腰压褶，内置短裤" },
      { en: "Ivory with forest hem stripe", zh: "象牙白，森林绿下摆条纹" },
      { en: "Embroidered cat crest", zh: "刺绣猫咪队徽" },
    ],
  },
  {
    id: "msc-water-bottle",
    index: "07",
    price: 42,
    sizes: ["32 oz"],
    image: {
      webp: "assets/images/water-bottle.webp",
      jpg: "assets/images/water-bottle.jpg",
      width: 720,
      height: 960,
    },
    badge: { en: "LOOK 04", zh: "LOOK 04" },
    name: {
      en: "Matte Ivory 32oz Tumbler",
      zh: "奶油白 32oz 保温壶",
    },
    note: {
      en: "Matte ivory stainless steel · Forest-green carry-loop lid",
      zh: "磨砂奶油白不锈钢 · 森林绿提环盖",
    },
    color: { en: "Matte ivory", zh: "磨砂奶油白" },
    description: {
      en: "A 32 oz insulated tumbler in matte ivory stainless steel. The lid is forest green with a carry loop, and the crest reads MIAO SANDO.",
      zh: "32 盎司保温壶，磨砂奶油白不锈钢。森林绿提环盖，瓶身队徽写着 MIAO SANDO。",
    },
    points: [
      { en: "Matte ivory stainless steel, 32 oz", zh: "磨砂奶油白不锈钢，32 oz" },
      { en: "Forest-green carry-loop lid", zh: "森林绿提环盖" },
      { en: "Insulated for a full court day", zh: "保温，够打完一场" },
    ],
  },
];
