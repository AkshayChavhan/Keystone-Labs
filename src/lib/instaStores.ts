// Sample online stores for sellers who take orders on Instagram, shown at /leads/insta-business.
// The layout follows Saakie (saakiebyknk.in), a store we built. Each seller gets their own name and
// colours; products and prices come from the kind of goods they sell and are examples only. We don't
// copy the seller's own photos. Adding a seller is one line in SELLERS; adding a city is one entry in
// STORE_CITIES.

export const STORE_CITIES = [
  { slug: 'pune', label: 'Pune' },
  { slug: 'nagpur', label: 'Nagpur' },
  { slug: 'amravati', label: 'Amravati' },
  { slug: 'mumbai', label: 'Mumbai' },
  { slug: 'lonavala', label: 'Lonavala' },
  { slug: 'yavatmal', label: 'Yavatmal' },
] as const;

export type StoreCityId = (typeof STORE_CITIES)[number]['slug'];

export type StoreIcon =
  | 'saree'
  | 'gem'
  | 'flower'
  | 'clock'
  | 'frame'
  | 'key'
  | 'gift'
  | 'cake'
  | 'flame'
  | 'drop'
  | 'shirt'
  | 'bag'
  | 'cookie'
  | 'nut'
  | 'heart';

export interface StoreProduct {
  name: string;
  price: number;
  /** Price before a discount. */
  was?: number;
  icon: StoreIcon;
  /** Only the saree samples have photos (from the Saakie store). The rest show an icon. */
  image?: string;
}

export interface StoreCategory {
  name: string;
  products: StoreProduct[];
}

export interface StoreKind {
  heroTitle: string;
  heroText: string;
  /** What the shop sells, plural, for buttons and headings. */
  noun: string;
  categories: StoreCategory[];
}

const p = (name: string, price: number, icon: StoreIcon, was?: number): StoreProduct => ({ name, price, icon, was });
const saree = (name: string, price: number, photo: string, was?: number): StoreProduct => ({
  name,
  price,
  was,
  icon: 'saree',
  image: `/images/try/saree-${photo}.webp`,
});

export const STORE_KINDS = {
  sarees: {
    heroTitle: 'Tradition in every thread',
    heroText: 'Handpicked sarees for weddings, festivals and every day.',
    noun: 'sarees',
    categories: [
      { name: 'Paithani', products: [saree('Gold tissue Paithani', 4200, 'gold', 4950), saree('Red Paithani', 3850, 'red')] },
      { name: 'Cotton', products: [saree('Yellow cotton saree', 2450, 'yellow'), saree('Red cotton saree', 2450, 'red')] },
      { name: 'Designer', products: [saree('Floral work saree', 3600, 'floral', 4200), saree('Festive tissue saree', 4600, 'gold')] },
    ],
  },
  jewellery: {
    heroTitle: 'Made by hand, worn with pride',
    heroText: 'Traditional Maharashtrian jewellery, ready or made to order.',
    noun: 'jewellery',
    categories: [
      { name: 'Nath', products: [p('Pearl nath', 450, 'gem'), p('Peshwai nath', 650, 'gem', 750), p('Press-on nath', 250, 'gem')] },
      { name: 'Earrings', products: [p('Ear cuffs', 350, 'flower'), p('Jhumkas', 480, 'flower'), p('Kudya', 300, 'flower')] },
      { name: 'Sets', products: [p('Thushi set', 1250, 'heart', 1450), p('Mundavalya pair', 550, 'heart'), p('Baby shower set', 1650, 'heart')] },
    ],
  },
  resin: {
    heroTitle: 'Memories, kept forever',
    heroText: 'Custom resin clocks, frames and gifts with your own names and flowers.',
    noun: 'resin gifts',
    categories: [
      { name: 'Clocks and frames', products: [p('Resin wall clock', 2400, 'clock', 2800), p('Flower preservation frame', 3200, 'frame'), p('Family nameplate', 1800, 'frame')] },
      { name: 'Gifts', products: [p('Name keychain', 199, 'key'), p('Coaster set of 4', 799, 'gift'), p('Engagement ring tray', 1600, 'gift')] },
      { name: 'Jewellery', products: [p('Flower pendant', 450, 'flower'), p('Pressed flower bangle', 550, 'flower'), p('Initial bracelet', 399, 'heart')] },
    ],
  },
  crochet: {
    heroTitle: 'Stitched with love',
    heroText: 'Handmade crochet flowers, charms and gifts.',
    noun: 'crochet pieces',
    categories: [
      { name: 'Forever flowers', products: [p('Rose bouquet', 899, 'flower', 999), p('Sunflower stem', 249, 'flower'), p('Tulip pot', 499, 'flower')] },
      { name: 'Charms', products: [p('Bag charm', 199, 'bag'), p('Key charm', 149, 'key'), p('Hair clips, pair', 180, 'heart')] },
      { name: 'Gifts', products: [p('Amigurumi bunny', 650, 'heart'), p('Bottle cover', 350, 'bag'), p('Crochet hamper', 1200, 'gift')] },
    ],
  },
  hampers: {
    heroTitle: 'Gifts that feel personal',
    heroText: 'Hampers for weddings, festivals, birthdays and offices.',
    noun: 'hampers',
    categories: [
      { name: 'Hampers', products: [p('Festive hamper', 1499, 'gift', 1750), p('Baby hamper', 1899, 'gift'), p('Corporate hamper', 999, 'gift')] },
      { name: 'Return gifts', products: [p('Kids return gift', 149, 'gift'), p('Potli with dry fruits', 249, 'bag'), p('Wedding favour box', 199, 'gift')] },
      { name: 'Wedding', products: [p('Ring platter', 1600, 'heart'), p('Trousseau tray', 2200, 'heart'), p('Chocolate bouquet', 799, 'flower')] },
    ],
  },
  candles: {
    heroTitle: 'Light up your home',
    heroText: 'Hand-poured candles and natural soaps.',
    noun: 'candles and soaps',
    categories: [
      { name: 'Candles', products: [p('Jasmine soy candle', 399, 'flame'), p('Vanilla jar candle', 449, 'flame', 499), p('Diya set of 6', 299, 'flame')] },
      { name: 'Soaps', products: [p('Rose soap', 149, 'drop'), p('Sandalwood soap', 179, 'drop'), p('Charcoal soap', 169, 'drop')] },
      { name: 'Gift sets', products: [p('Candle pair box', 799, 'gift'), p('Soap trio box', 449, 'gift'), p('Festive set', 999, 'gift', 1150)] },
    ],
  },
  chocolates: {
    heroTitle: 'Homemade sweetness',
    heroText: 'Pure veg chocolates, freshly made to order.',
    noun: 'chocolates',
    categories: [
      { name: 'Chocolates', products: [p('Dark chocolate box', 399, 'cookie'), p('Caramel bites', 349, 'cookie'), p('Almond fudge', 449, 'nut')] },
      { name: 'Gift boxes', products: [p('Assorted box of 12', 499, 'gift', 575), p('Festive box of 24', 899, 'gift'), p('Chocolate bouquet', 699, 'flower')] },
      { name: 'Cakes', products: [p('Chocolate cake, 500 g', 550, 'cake'), p('Brownies, box of 6', 420, 'cake'), p('Cupcakes, box of 6', 390, 'cake')] },
    ],
  },
  dryfruits: {
    heroTitle: 'Good things in a box',
    heroText: 'Premium dry fruits, flavoured nuts and gift hampers.',
    noun: 'dry fruits',
    categories: [
      { name: 'Dry fruits', products: [p('Cashews, 500 g', 560, 'nut'), p('Almonds, 500 g', 520, 'nut'), p('Pistachios, 250 g', 420, 'nut')] },
      { name: 'Flavoured', products: [p('Peri peri cashews', 320, 'nut'), p('Honey almonds', 340, 'nut'), p('Trail mix', 290, 'nut')] },
      { name: 'Hampers', products: [p('Festive box', 1199, 'gift', 1350), p('Wedding box', 1899, 'gift'), p('Office gift box', 799, 'gift')] },
    ],
  },
  thrift: {
    heroTitle: 'One piece. Your piece.',
    heroText: 'Handpicked pre-loved clothes. When it is gone, it is gone.',
    noun: 'finds',
    categories: [
      { name: 'Tops', products: [p('Denim shirt, L', 449, 'shirt'), p('Graphic tee, M', 299, 'shirt'), p('Linen top, XL', 399, 'shirt', 499)] },
      { name: 'Dresses', products: [p('Summer dress, M', 599, 'saree'), p('Wrap dress, L', 649, 'saree'), p('Kurti, XXL', 399, 'saree')] },
      { name: 'Layers', products: [p('Denim jacket', 899, 'shirt'), p('Knit cardigan', 549, 'shirt'), p('Tote bag', 249, 'bag')] },
    ],
  },
} satisfies Record<string, StoreKind>;

export type StoreKindId = keyof typeof STORE_KINDS;

export interface SellerStore {
  slug: string;
  name: string;
  /** Instagram handle, without the @. */
  handle: string;
  kind: StoreKindId;
  /** Main colour: header, buttons and banner. Dark enough for white text. */
  colour: string;
  city: StoreCityId;
}

const s = (
  slug: string,
  name: string,
  handle: string,
  kind: StoreKindId,
  colour: string,
  city: StoreCityId = 'pune',
): SellerStore => ({ slug, name, handle, kind, colour, city });

export const SELLERS: SellerStore[] = [
  s('peach-petals', 'Peach Petals', 'peach_petals_pune', 'hampers', '#9a3b24'),
  s('vivah-collection', 'Vivah Collection', 'vivahcollection_sarees', 'sarees', '#7c1631'),
  s('artistic-bloom', 'Artistic Bloom', '_artisticbloom_', 'hampers', '#8c2f5a'),
  s('make-art-design', 'Make Art Design Studio', 'make_art_design_studio', 'resin', '#14505c'),
  s('curledup-art', 'Curled Up Art', 'curledup_art', 'resin', '#4a2c6f'),
  s('alankar-swati', 'Alankar by Swati', 'handmade_alankar_swati', 'jewellery', '#7a1f1f'),
  s('craftistique', 'Craftistique', 'craftistique__', 'crochet', '#8a3352'),
  s('marathmola-saaj', 'Marathmola Saaj', 'marathmolasaaj11', 'jewellery', '#5c1a2b'),
  s('stitches-by-gk', 'Stitches by GK', 'stitches_by_gk', 'hampers', '#2f4a39'),
  s('shubhangi-sarees', 'Shubhangi Saree Collection', 'shubhangi.saree.collection', 'sarees', '#8b1a2f'),
  s('resin-art-by-renu', 'Resin Art by Renu', 'resin_art_by_renu', 'resin', '#0f5f56'),
  s('the-resin-story', 'The Resin Story', 'the_resin_story9', 'resin', '#7a3d1d'),
  s('thrifty-tribe', 'Thrifty Tribe', 'thrifty.tribe.store', 'thrift', '#22326b'),
  s('ashu-art-jewellery', 'Ashu Art Jewellery', 'ashu_art_jewellery__pune', 'jewellery', '#6b2a80'),
  s('abhinava-creation', 'Abhinava Creation', 'abhinava_creation08', 'jewellery', '#7c2d12'),
  s('parshwa-dryfruits', 'Parshwa Dryfruit Studio', 'parshwaimpex', 'dryfruits', '#5b4210'),
  s('archwool', 'Archwool', 'arch.wool', 'crochet', '#23408e'),
  s('isva-candles', 'Isva Candles', 'isva_candles', 'candles', '#1c1917'),
  s('crochetbeast', 'Crochetbeast', 'crochebeast', 'crochet', '#155e4b'),
  s('crochet-by-anita', 'Crochet by Anita', 'crochet_by_anita26', 'crochet', '#9d2c4a'),
  s('lets-resin-it', "Let's Resin It", 'lets_resinit', 'resin', '#1e4f78'),
  s('rupkala-sarees', 'Rupkala Sarees', 'rupkalasareescollection', 'sarees', '#4c1d57'),
  s('mouth-melters', 'Mouth Melters', 'mouth_melters_ss', 'chocolates', '#4a2a1a'),
  s('essence', 'Essence', 'ess.ence__', 'candles', '#3f4f36'),
  s('hook-on-heaven', 'Hook on Heaven', 'hook.on.heaven', 'crochet', '#7b3f55'),
  s('curated-with-muskaan', 'Curated with Muskaan', 'curated_with_muskaan', 'hampers', '#8c2f5a', 'nagpur'),
  s('shubharambh-sarees', 'Shubharambh Sarees', 'shubharambh__saree', 'sarees', '#7c1631', 'nagpur'),
  s('diwan-sarees', 'Diwan Sarees', 'diwan_sarees_nagpur', 'sarees', '#8b1a2f', 'nagpur'),
  s('pb-creations', 'PB Creations', 'pbcreations_2316', 'hampers', '#5b4210', 'nagpur'),
  s('shree-resin', 'Shree Resin Art', 'shree_resin', 'resin', '#14505c', 'nagpur'),
  s('hampers-deck', 'Hampers Deck', 'hampersdeck', 'hampers', '#2f4a39', 'nagpur'),
  s('taufa-house', 'Taufa House', 'taufahouse', 'hampers', '#9a3b24', 'nagpur'),
  s('ayushis-chocolates', "Ayushi's Homemade Chocolates", 'ayushischocolates', 'chocolates', '#4a2a1a', 'nagpur'),
  s('craft-angels', 'Craft Angels', '__craft_angels__', 'resin', '#4a2c6f', 'nagpur'),
  s('shobha-sarees', 'Shobha Saree Centre', 'shobha_saree_centre1', 'sarees', '#6b1d52', 'nagpur'),
  s('neha-artist-corner', 'Neha Artist Corner', 'nehaartistscorners.nagpur', 'resin', '#0f5f56', 'nagpur'),
  s('create-with-neso', 'Create with NeSo', 'create_with_neso_', 'crochet', '#8a3352', 'nagpur'),
  s('silk-shine', 'Silk Shine by Nikki', 'silk_shine_collection_by_nikki', 'jewellery', '#6b2a80', 'nagpur'),
  s('kailash-sarees', 'Kailash Saree Center', 'kailashsareecenter', 'sarees', '#4c1d57', 'nagpur'),
  s('twisted-story', 'Twisted Story', 'twisted_story_nagpur', 'crochet', '#7b3f55', 'nagpur'),
  s('maharashtracha-saaj', 'Maharashtracha Saaj', 'mharastrcha.saaj', 'jewellery', '#7a1f1f', 'nagpur'),
  s('ts-resin-art', 'TS Resin Art', 'ts.resin_art', 'resin', '#1e4f78', 'nagpur'),
  s('velmora-candles', 'Velmora Candles', 'velmora_luxury_candle', 'candles', '#1c1917', 'nagpur'),
  s('thriftova', 'Thriftova', 'thriftova', 'thrift', '#22326b', 'nagpur'),
  s('kaya-jewellery', 'K A Y A Jewellery', 'k_a_y_a_jewellery_amravati', 'jewellery', '#6b2a80', 'amravati'),
  s('jalaram-jewellery', 'Jalaram Jewellery', 'jalaram_jewellery_stores', 'jewellery', '#7a1f1f', 'amravati'),
  s('hampers-by-sayera', 'Hampers by Sayera', 'hampers_by_sayera27', 'hampers', '#8c2f5a', 'amravati'),
  s('diya-saree', 'Diya Saree', 'diyasaree_amravati_', 'sarees', '#7c1631', 'amravati'),
  s('radha-jewellery', 'Radha Jewellery', 'radha_jewellery_amravati', 'jewellery', '#5c1a2b', 'amravati'),
  s('govind-agencies', 'Govind Agencies', 'govindagencies_amravati', 'sarees', '#8b1a2f', 'amravati'),
  s('anandi-sarees', 'Anandi Sarees', 'anandi_sarees_and_dresses', 'sarees', '#6b1d52', 'amravati'),
  s('saaj-creation', 'Saaj Creation', 'official_saaj_creation', 'jewellery', '#7a1f1f', 'mumbai'),
  s('the-crochet-house', 'The Crochet House', 'the.crochethouse', 'crochet', '#8a3352', 'mumbai'),
  s('artstrike', 'Artstrike by Shilpa', 'artstrike_byshilpa', 'resin', '#14505c', 'mumbai'),
  s('maahi-sarees', 'Maahi Sarees', 'mahisarees_dadar', 'sarees', '#7c1631', 'mumbai'),
  s('resin-by-aarti', 'Resin by Aarti', 'resin_by_aarti', 'resin', '#4a2c6f', 'mumbai'),
  s('saheli-saree', 'Saheli Saree', 'saheli.mumbai', 'sarees', '#8b1a2f', 'mumbai'),
  s('aphrodite-customs', 'Aphrodite Customs', 'aphrodite.customs', 'resin', '#1e4f78', 'mumbai'),
  s('daanee-creations', 'Daanee Creations', 'daaneecreations', 'hampers', '#9a3b24', 'mumbai'),
  s('aesthete-crochet', 'Aesthete Crochet', 'aesthetecrochet', 'crochet', '#155e4b', 'mumbai'),
  s('the-cuties-loop', 'The Cuties Loop', 'thecutiesloop', 'crochet', '#9d2c4a', 'mumbai'),
  s('tanmani', 'Tanmani', 'tanmani_official', 'jewellery', '#6b2a80', 'mumbai'),
  s('the-hoop-company', 'The Hoop Company', 'thehoop.company', 'jewellery', '#22326b', 'mumbai'),
  s('loops-by-trish', 'Loops by Trish', 'loopsbytrish.__2111', 'crochet', '#7b3f55', 'mumbai'),
  s('coopers-fudge', 'Coopers Fudge and Chikki', 'coopersfudgesandchikkis', 'chocolates', '#4a2a1a', 'lonavala'),
  s('famous-lonavala-chikki', 'Famous Lonavala Chikki', 'famous_lonavala_chikki_rj27', 'chocolates', '#7c2d12', 'lonavala'),
  s('swara-nx', 'Swara NX', 'swara_nx_yavatmal', 'sarees', '#6b1d52', 'yavatmal'),
  s('kanchan-sarees', 'Kanchan Sarees', 'kanchan_sarees_yavatmal', 'sarees', '#8b1a2f', 'yavatmal'),
  s('kumkum-collection', 'Kumkum Collection', 'kumkum_collection_yavatmal', 'sarees', '#7c1631', 'yavatmal'),
  s('bhavani-sarees', 'Bhavani Sarees', 'bhavanisarees_yavatmal', 'sarees', '#4c1d57', 'yavatmal'),
  s('parakh-saree', 'Parakh Saree', 'parakh_saree_amravati', 'sarees', '#7a1f1f', 'amravati'),
  s('amragift', 'AmraGift Co', 'amravatihampersco7', 'hampers', '#1c1917', 'amravati'),
  s('aabha-candles', 'Aabha Candle Creations', 'aabhacandlecreations', 'candles', '#1c1917', 'mumbai'),
  s('the-blessings-box', 'The Blessings Box', 'theblessingbox_thane', 'chocolates', '#1c1917', 'mumbai'),
  s('vedikas-candles', "Vedika's Candle World", 'vedikas_candle_world', 'candles', '#14505c', 'mumbai'),
  s('citylyt-candles', 'Citylyt Candles', 'city.lyt', 'candles', '#4a2c6f', 'nagpur'),
  s('the-crochet-corner', 'The Crochet Corner', 'the.crochetcorner_23', 'crochet', '#14505c', 'nagpur'),
  s('crochet-knot', 'Crochet Knot', 'crochet.knot_nagpur', 'crochet', '#4a2c6f', 'nagpur'),
  s('ck-creation', 'CK Creation', 'ckcreation786', 'jewellery', '#7c2d12', 'nagpur'),
  s('alora-thrifts', 'Alora Thrift Store', 'alorathrifts', 'thrift', '#155e4b', 'nagpur'),
  s('nagpur-thrift-store', 'Nagpur Thrift Store', 'nagpurthriftstore', 'thrift', '#1c1917', 'nagpur'),
  s('salonisation', 'Salonisation', 'salonithrifts', 'thrift', '#7c2d12', 'pune'),
  s('pune-chocolates', 'Pune Chocolates', 'pune_chocolates_sandwiches', 'chocolates', '#14505c', 'pune'),
  s('thrift-story', 'Thrift Story', 'thriftwithx', 'thrift', '#8a3352', 'pune'),
  s('shine-saree', 'Shine Saree Collection', 'shine_saree_collection_', 'sarees', '#155e4b', 'pune'),
  s('saree-premier', 'Saree Premier', 'saree_pune_premier', 'sarees', '#4a2c6f', 'pune'),
  s('suman-collection', 'Suman Collection', 'the__suman_collection', 'sarees', '#155e4b', 'yavatmal'),
  s('khandelwal-saree', 'Khandelwal Saree', 'khandelwalsareeyavatmal', 'sarees', '#8a3352', 'yavatmal'),
  s('smiley-collection', 'Smiley Collection', 'smiley_collection_yavatmal', 'sarees', '#155e4b', 'yavatmal'),
  s('expensive-craft', 'Expensive Craft', 'expensive.craft_yavatmal', 'crochet', '#4a2c6f', 'yavatmal'),
];

export const storeCity = (slug: string) => STORE_CITIES.find((city) => city.slug === slug);

export const sellersIn = (city: string) => SELLERS.filter((seller) => seller.city === city);

/** The seller's sample, only under the city they belong to. */
export const sellerIn = (city: string, slug: string) => sellersIn(city).find((seller) => seller.slug === slug);
