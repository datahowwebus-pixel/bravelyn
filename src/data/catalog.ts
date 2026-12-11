export type GarmentSize = 'XS' | 'S' | 'M' | 'L';

export interface Garment {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  fabricSpec: string;
  price: number;
  sizes: GarmentSize[];
  defaultSize: GarmentSize;
  imageUrl: string;
  imageCropClass?: string;
  modelImageUrl: string;
  modelCropClass?: string;
  railOrder?: number;
  railHookOffsetPx?: number;
}

export interface Look {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  modelImageUrl: string;
  modelCropClass?: string;
  garmentIds: string[];
}

export interface BagItem {
  garment: Garment;
  size: GarmentSize;
  quantity: number;
}

export const GARMENTS: Record<string, Garment> = {
  'monolith-cashmere-coat': {
    id: 'monolith-cashmere-coat',
    name: 'Monolith Cashmere Wrap Coat',
    category: 'ATELIER OUTERWEAR',
    subtitle: 'Double-faced ivory Mongolian cashmere, belted waist',
    description:
      'Hand-finished from unbleached double-faced Mongolian cashmere with a sculpted shawl collar, patch pockets, and self-tie belt for architectural drape.',
    fabricSpec: '100% DOUBLE-FACED CASHMERE · HAND FINISHED',
    price: 890,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/product_cashmere_coat_flat_1796759710275.jpg',
    modelImageUrl: '/src/assets/images/editorial_cashmere_coat_model_1796759709477.jpg',
  },
  'nocturne-leather-trench': {
    id: 'nocturne-leather-trench',
    name: 'Nocturne Nappa Trench',
    category: 'LEATHER ARCHIVE',
    subtitle: 'Full-grain mahogany lambskin, storm lapel & belt',
    description:
      'Supple drum-dyed Spanish Nappa leather cut into an elongated double-breasted trench with horn buttons, belted cuffs, and cupro lining.',
    fabricSpec: '100% SPANISH NAPPA LAMBSKIN · SPECIALIST CARE',
    price: 1240,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/product_leather_trench_flat_1796759710460.jpg',
    modelImageUrl: '/src/assets/images/editorial_leather_trench_model_1796759710705.jpg',
  },
  'sculpted-wool-cape': {
    id: 'sculpted-wool-cape',
    name: 'Sculpted Charcoal Cape',
    category: 'ARCHITECTURAL WOOL',
    subtitle: 'Structured virgin wool melton, concealed placket',
    description:
      'Minimalist collarless cape tailored from dense Biella virgin wool melton with deep arm slits and clean concealed front fastening.',
    fabricSpec: '100% BIELLA VIRGIN WOOL · DRY CLEAN ONLY',
    price: 760,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/product_charcoal_cape_flat_1796759711167.jpg',
    modelImageUrl: '/src/assets/images/editorial_charcoal_cape_model_1796759711236.jpg',
  },
  'valverde-shearling-aviator': {
    id: 'valverde-shearling-aviator',
    name: 'Valverde Shearling Aviator',
    category: 'SUEDE & SHEARLING',
    subtitle: 'Cognac lamb suede, natural merino shearling collar',
    description:
      'Supple cognac lambskin suede blouson lined with dense Spanish merino shearling at the collar, rib-knit cuffs, and bellows flap pockets.',
    fabricSpec: '100% LAMB SUEDE & MERINO SHEARLING',
    price: 1120,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/product_shearling_aviator_1796760184747.jpg',
    modelImageUrl: '/src/assets/images/model_shearling_aviator_1796760185700.jpg',
  },
  'retiro-emerald-shirt': {
    id: 'retiro-emerald-shirt',
    name: 'Retiro Emerald Silk Shirt',
    category: 'EVENING SILK',
    subtitle: 'Forest emerald 22-momme mulberry silk, horn buttons',
    description:
      'Luminous fluid shirt cut from deep forest-emerald mulberry silk twill with French seams, mother-of-pearl hardware, and elongated cuffs.',
    fabricSpec: '100% MULBERRY SILK TWILL · DRY CLEAN',
    price: 360,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/product_emerald_silk_shirt_1796760185217.jpg',
    imageCropClass: '[clip-path:inset(7%_0_0_0)]',
    modelImageUrl: '/src/assets/images/model_emerald_silk_shirt_1796760186558.jpg',
  },
  'castellana-midnight-blazer': {
    id: 'castellana-midnight-blazer',
    name: 'Castellana Midnight Blazer',
    category: 'CHALK-STRIPE TAILORING',
    subtitle: 'Midnight navy chalk-stripe worsted wool, peak lapel',
    description:
      'Double-breasted Savile-cut blazer woven in Biella from Super 130s midnight worsted wool with fine chalk stripes and horn buttons.',
    fabricSpec: '100% SUPER 130S WORSTED WOOL · HALF-CANVAS',
    price: 740,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/product_midnight_double_suit_1796760185975.jpg',
    modelImageUrl: '/src/assets/images/model_midnight_double_suit_1796760186482.jpg',
  },
  'alabaster-merino-set': {
    id: 'alabaster-merino-set',
    name: 'Alabaster Ribbed Merino Knit',
    category: 'KNITWEAR ARCHIVE',
    subtitle: 'Fine-gauge brushed Australian merino rib, funnel collar',
    description:
      'Architectural vertical-ribbed turtleneck knitted from extra-fine unbleached merino wool with seamless saddle shoulders and elongated cuffs.',
    fabricSpec: '100% EXTRA-FINE MERINO WOOL · HAND WASH',
    price: 340,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/product_alabaster_merino_set_1796761065577.jpg',
    imageCropClass: '[clip-path:inset(9.5%_0_0_0)]',
    modelImageUrl: '/src/assets/images/model_alabaster_merino_set_1796761065862.jpg',
  },
  'toledo-saffron-dress': {
    id: 'toledo-saffron-dress',
    name: 'Toledo Saffron Draped Dress',
    category: 'SCULPTURAL SILK',
    subtitle: 'Burnt ochre double-weave silk satin, bias-gathered waist',
    description:
      'Fluid evening midi dress sculpted on the bias from luminous burnt-saffron mulberry silk satin with asymmetric waterfall draping.',
    fabricSpec: '100% MULBERRY SILK SATIN · SPECIALIST CLEAN',
    price: 580,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/product_saffron_draped_dress_1796761065382.jpg',
    modelImageUrl: '/src/assets/images/model_saffron_draped_dress_1796761065639.jpg',
  },
  'granada-cobalt-coat': {
    id: 'granada-cobalt-coat',
    name: 'Granada Cobalt Opera Coat',
    category: 'EVENING OUTERWEAR',
    subtitle: 'Deep cobalt silk-wool broadcloth, sculpted peak lapel',
    description:
      'Tailored full-length evening coat cut from structured silk-and-wool broadcloth in deep cobalt with crisp horn closure and welt pockets.',
    fabricSpec: '65% VIRGIN WOOL · 35% SILK BROADCLOTH',
    price: 960,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/product_cobalt_opera_coat_1796761066584.jpg',
    modelImageUrl: '/src/assets/images/model_cobalt_opera_coat_1796761066550.jpg',
  },
  'granada-terracotta-jacket': {
    id: 'granada-terracotta-jacket',
    name: 'Granada Terracotta Tweed Blazer',
    category: 'TAILORING',
    subtitle: 'Burnt-coral Spanish bouclé tweed, dark horn buttons',
    description:
      'Architectural tailored blazer woven from textured terracotta bouclé tweed with notch lapels, flap pockets, and natural horn buttons.',
    fabricSpec: '82% VIRGIN WOOL · 18% SILK BOUCLÉ',
    price: 560,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/garment_terracotta_tweed_jacket_1797013133812.jpg',
    modelImageUrl: '/src/assets/images/model_terracotta_tweed_jacket_1797013133952.jpg',
  },
  'salamanca-pistachio-blazer': {
    id: 'salamanca-pistachio-blazer',
    name: 'Salamanca Pistachio Linen Suit',
    category: 'TAILORING',
    subtitle: 'Sage-pistachio double-breasted European linen, peak lapel',
    description:
      'Relaxed double-breasted jacket cut from breathable Belgian linen in washed sage-pistachio with wide peak lapels and horn buttons.',
    fabricSpec: '100% EUROPEAN FLAX LINEN · UNLINED',
    price: 495,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_pistachio_linen_blazer_1797013134180.jpg',
    modelImageUrl: '/src/assets/images/model_pistachio_linen_blazer_1797013134221.jpg',
  },
  'cordoba-plum-cardigan': {
    id: 'cordoba-plum-cardigan',
    name: 'Córdoba Plum Mohair Cardigan',
    category: 'KNITWEAR',
    subtitle: 'Aubergine brushed kid-mohair knit, dark horn buttons',
    description:
      'Relaxed luxury cardigan knitted from brushed South African kid-mohair and alpaca blend in deep aubergine plum.',
    fabricSpec: '70% KID MOHAIR · 30% MERINO ALPACA',
    price: 380,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/garment_plum_mohair_knit_1797013134880.jpg',
    modelImageUrl: '/src/assets/images/model_plum_mohair_knit_1797013135548.jpg',
  },
  'serrano-coat': {
    id: 'serrano-coat',
    name: 'Serrano Double-Breasted Coat',
    category: 'OUTERWEAR',
    subtitle: 'Virgin wool, tailored silhouette, horn buttons',
    description:
      'Architectural double-breasted overcoat sculpted from dense double-faced Italian virgin wool in warm camel with wide peak lapels and hand-finished seams.',
    fabricSpec: '100% VIRGIN WOOL · ITALIAN MILL FABRIC',
    price: 680,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_camel_coat_1796758034971.jpg',
    modelImageUrl: '/src/assets/images/look_2_wool_model_1796758033781.jpg',
  },
  'retiro-jacket': {
    id: 'retiro-jacket',
    name: 'Retiro Field Jacket',
    category: 'OUTERWEAR',
    subtitle: 'Olive cotton-twill, storm placket',
    description:
      'Utility-inspired field jacket structured from water-repellent olive cotton twill with four bellows pockets and concealed zip placket.',
    fabricSpec: '100% WAXED COTTON TWILL · SPOT CLEAN',
    price: 420,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_olive_field_jacket_1796759064303.jpg',
    modelImageUrl: '/src/assets/images/model_olive_field_jacket_1796759403355.jpg',
  },
  'almagro-shirt': {
    id: 'almagro-shirt',
    name: 'Almagro Poplin Shirt',
    category: 'SHIRTING',
    subtitle: 'Sky-blue organic cotton poplin, pearl buttons',
    description:
      'Crisp single-needle tailored shirt cut in long-staple sky-blue cotton poplin with a softly structured collar and curved gusset hem.',
    fabricSpec: '100% ORGANIC COTTON · MACHINE WASH WARM',
    price: 185,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_blue_poplin_shirt_1796759065018.jpg',
    modelImageUrl: '/src/assets/images/model_blue_poplin_shirt_1796759402637.jpg',
  },
  'velazquez-blazer': {
    id: 'velazquez-blazer',
    name: 'Velázquez Evening Blazer',
    category: 'TAILORING',
    subtitle: 'Jet-black Barathea wool, peak lapel',
    description:
      'Sharp single-button evening jacket tailored in dense Barathea wool with crisp peak lapels and clean welt pockets.',
    fabricSpec: '100% BARATHEA WOOL · SILK TRIM',
    price: 520,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/garment_black_evening_blazer_1796759065818.jpg',
    modelImageUrl: '/src/assets/images/model_black_evening_blazer_1796759403755.jpg',
  },
  'cibeles-slip': {
    id: 'cibeles-slip',
    name: 'Cibeles Slip Dress',
    category: 'EVENING',
    subtitle: 'Bias-cut Mulberry silk, oxblood satin',
    description:
      'Bias-cut 100% Mulberry silk satin with a soft cowl neckline and adjustable straps in deep oxblood.',
    fabricSpec: '19-MOMME MULBERRY SILK · DRY CLEAN ONLY',
    price: 295,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_burgundy_slip_1796758035500.jpg',
    modelImageUrl: '/src/assets/images/look_4_silk_model_1796758034323.jpg',
  },
  'solano-blouson': {
    id: 'solano-blouson',
    name: 'Solano Suede Blouson',
    category: 'OUTERWEAR',
    subtitle: 'Espresso goat suede, twin chest pockets',
    description:
      'Supple full-grain goat suede blouson finished with tonal zip closure, twin chest flap pockets, and a satin-twill interior.',
    fabricSpec: '100% GOAT SUEDE · SPECIALIST LEATHER CARE',
    price: 540,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_espresso_suede_jacket_1796759065158.jpg',
    modelImageUrl: '/src/assets/images/look_3_suede_model_1796758034118.jpg',
    modelCropClass: 'object-bottom scale-[1.12] origin-bottom',
  },
  'gaudi-vest': {
    id: 'gaudi-vest',
    name: 'Gaudí Tailored Vest',
    category: 'TAILORING',
    subtitle: 'Sand linen weave, darted waist, horn buttons',
    description:
      'A sharply contoured sleeveless waistcoat tailored in sand-toned European linen with welt pockets and natural horn buttons.',
    fabricSpec: '100% EUROPEAN LINEN · BEMBERG LINING',
    price: 195,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/garment_sand_linen_vest_1796759065002.jpg',
    modelImageUrl: '/src/assets/images/look_1_linen_model_1796758034608.jpg',
  },
  'prado-jacket': {
    id: 'prado-jacket',
    name: 'Prado Wool Jacket',
    category: 'TAILORING',
    subtitle: 'Heather slate virgin wool, soft shoulder',
    description:
      'Architectural studio blazer woven in speckled slate wool with half-canvas construction and natural horn buttoning.',
    fabricSpec: '100% VIRGIN WOOL · DRY CLEAN ONLY',
    price: 460,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/garment_grey_wool_blazer_1796759066058.jpg',
    imageCropClass: '[clip-path:inset(9.5%_0_0_0)]',
    modelImageUrl: '/src/assets/images/model_grey_wool_blazer_1796759402038.jpg',
  },
  'cartagena-leather-bomber': {
    id: 'cartagena-leather-bomber',
    name: 'Cartagena Ivory Leather Blouson',
    category: 'LEATHER ARCHIVE',
    subtitle: 'Stone full-grain lambskin, brushed two-way zip',
    description:
      'Supple ivory-stone lambskin cropped bomber featuring a sculptural stand collar, brushed palladium hardware, and ribbed wool-blend hem.',
    fabricSpec: '100% SPANISH LAMBSKIN · SPECIALIST CLEAN',
    price: 820,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/rail_ivory_leather_bomber_1797013413078.jpg',
    modelImageUrl: '/src/assets/images/rail_ivory_leather_bomber_1797013413078.jpg',
    railOrder: 1,
    railHookOffsetPx: -5,
  },
  'avila-crimson-polo': {
    id: 'avila-crimson-polo',
    name: 'Ávila Crimson Merino Polo',
    category: 'KNITWEAR',
    subtitle: 'Bordeaux extra-fine merino knit, horn buttons',
    description:
      'Fine-gauge knitted long-sleeve polo sculpted from extra-fine Italian merino wool in deep Venetian crimson with tailored rib cuffs.',
    fabricSpec: '100% ITALIAN MERINO WOOL · HAND WASH',
    price: 245,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/rail_crimson_merino_polo_1797013414392.jpg',
    modelImageUrl: '/src/assets/images/rail_crimson_merino_polo_1797013414392.jpg',
    railOrder: 2,
    railHookOffsetPx: 0,
  },
  'palma-pleated-skirt': {
    id: 'palma-pleated-skirt',
    name: 'Palma Knife-Pleated Wool Skirt',
    category: 'TAILORING',
    subtitle: 'Charcoal virgin wool suiting, architectural pleats',
    description:
      'Mid-calf pleated skirt tailored from crisp high-twist charcoal virgin wool with razor-sharp pressed pleats and concealed waist hook.',
    fabricSpec: '100% HIGH-TWIST VIRGIN WOOL · DRY CLEAN',
    price: 330,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/rail_charcoal_pleated_skirt_1797013414193.jpg',
    imageCropClass: '[clip-path:inset(6.2%_0_0_0)]',
    modelImageUrl: '/src/assets/images/rail_charcoal_pleated_skirt_1797013414193.jpg',
    railOrder: 3,
    railHookOffsetPx: 2,
  },
  'segovia-gabardine-mac': {
    id: 'segovia-gabardine-mac',
    name: 'Segovia Gabardine Raincoat',
    category: 'OUTERWEAR',
    subtitle: 'Stone bonded cotton twill, concealed storm fly',
    description:
      'Clean single-breasted macintosh engineered from tightly woven water-repellent organic cotton gabardine with buttoned tab cuffs.',
    fabricSpec: '100% ORGANIC COTTON GABARDINE',
    price: 590,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/rail_sand_trench_mac_1797013414779.jpg',
    modelImageUrl: '/src/assets/images/rail_sand_trench_mac_1797013414779.jpg',
    railOrder: 4,
    railHookOffsetPx: 0,
  },
  'marina-teal-blouse': {
    id: 'marina-teal-blouse',
    name: 'Marina Midnight Silk Blouse',
    category: 'EVENING SILK',
    subtitle: 'Deep marine-teal 22-momme silk satin, cowl drape',
    description:
      'Fluid evening shirt crafted from heavy mulberry silk charmeuse featuring an integrated draped funnel neckline and gold-rimmed cuffs.',
    fabricSpec: '100% MULBERRY SILK CHARMEUSE · DRY CLEAN',
    price: 340,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    imageUrl: '/src/assets/images/rail_navy_silk_blouse_1797013415442.jpg',
    modelImageUrl: '/src/assets/images/rail_navy_silk_blouse_1797013415442.jpg',
    railOrder: 5,
    railHookOffsetPx: 0,
  },
  'elche-velvet-jacket': {
    id: 'elche-velvet-jacket',
    name: 'Elche Bronze Velvet Tuxedo',
    category: 'EVENING TAILORING',
    subtitle: 'Umber Italian cotton velvet, satin shawl collar',
    description:
      'Plush Italian cotton velvet smoking jacket finished with tonal duchesse satin shawl lapels, silk-covered button, and welt pockets.',
    fabricSpec: '100% ITALIAN COTTON VELVET · SILK LAPEL',
    price: 640,
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    imageUrl: '/src/assets/images/rail_bronze_velvet_blazer_1797013415503.jpg',
    modelImageUrl: '/src/assets/images/rail_bronze_velvet_blazer_1797013415503.jpg',
    railOrder: 6,
    railHookOffsetPx: 0,
  },
};

export const LOOKS: Look[] = [
  {
    id: 'look-1',
    indexLabel: '01 / 07',
    title: 'THREE PIECE - LINEN & SUIT',
    subtitle: 'Warm stone linen tailoring paired with crisp shirting',
    modelImageUrl: '/src/assets/images/look_1_linen_model_1796758034608.jpg',
    garmentIds: ['gaudi-vest', 'almagro-shirt', 'prado-jacket'],
  },
  {
    id: 'look-2',
    indexLabel: '02 / 07',
    title: 'THREE PIECE - WOOL & KNIT',
    subtitle: 'Double-faced camel outerwear layered over dark tailoring',
    modelImageUrl: '/src/assets/images/look_2_wool_model_1796758033781.jpg',
    garmentIds: ['serrano-coat', 'velazquez-blazer', 'gaudi-vest'],
  },
  {
    id: 'look-3',
    indexLabel: '03 / 07',
    title: 'THREE PIECE - SUEDE & FIELD',
    subtitle: 'Tactile goat suede paired with organic poplin and twill',
    modelImageUrl: '/src/assets/images/look_3_suede_model_1796758034118.jpg',
    modelCropClass: 'object-bottom scale-[1.12] origin-bottom',
    garmentIds: ['solano-blouson', 'almagro-shirt', 'retiro-jacket'],
  },
  {
    id: 'look-4',
    indexLabel: '04 / 07',
    title: 'THREE PIECE - SILK & EVENING',
    subtitle: 'Bias-draped oxblood silk anchored by Barathea wool',
    modelImageUrl: '/src/assets/images/look_4_silk_model_1796758034323.jpg',
    garmentIds: ['cibeles-slip', 'velazquez-blazer', 'serrano-coat'],
  },
  {
    id: 'look-5',
    indexLabel: '05 / 07',
    title: 'THREE PIECE - TERRACOTTA BOUCLÉ',
    subtitle: 'Burnt-coral textured bouclé tweed styled with ivory & slate',
    modelImageUrl: '/src/assets/images/model_terracotta_tweed_jacket_1797013133952.jpg',
    garmentIds: ['granada-terracotta-jacket', 'almagro-shirt', 'prado-jacket'],
  },
  {
    id: 'look-6',
    indexLabel: '06 / 07',
    title: 'THREE PIECE - PISTACHIO LINEN',
    subtitle: 'Washed sage double-breasted linen balanced with earthy suede',
    modelImageUrl: '/src/assets/images/model_pistachio_linen_blazer_1797013134221.jpg',
    garmentIds: ['salamanca-pistachio-blazer', 'gaudi-vest', 'solano-blouson'],
  },
  {
    id: 'look-7',
    indexLabel: '07 / 07',
    title: 'THREE PIECE - PLUM MOHAIR KNIT',
    subtitle: 'Brushed aubergine mohair knit paired with evening silk & Barathea',
    modelImageUrl: '/src/assets/images/model_plum_mohair_knit_1797013135548.jpg',
    garmentIds: ['cordoba-plum-cardigan', 'velazquez-blazer', 'cibeles-slip'],
  },
];

export const RAIL_GARMENTS: Garment[] = Object.values(GARMENTS)
  .filter((g) => typeof g.railOrder === 'number')
  .sort((a, b) => (a.railOrder ?? 99) - (b.railOrder ?? 99));

export const formatEuro = (amount: number): string =>
  `€${amount.toLocaleString('en-US')}`;
