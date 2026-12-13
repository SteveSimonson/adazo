/**
 * Adazo curated catalog — women\'s health & beauty Amazon Associates picks.
 * Purchase fulfillment via Amazon (see src/lib/amazon.ts).
 * Amazon product imagery used where ASINs are linked (authorized Associate use).
 *
 * Seed set: well-known high-demand ASINs for launch. Expand via BSR import + editorial.
 */
import type { Product } from './types'

export const products: Product[] = [
  {
    id: 'ad-001',
    slug: 'cerave-hydrating-facial-cleanser',
    name: 'CeraVe Hydrating Facial Cleanser',
    tagline: 'Gentle cleanse with ceramides — barrier-friendly daily starter.',
    description:
      "Choose this fragrance-free cream wash for normal to dry skin if you prefer a soft rinse with ceramides and very little lather.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'CeraVe',
    material: 'Cleanser · ceramides + hyaluronic acid',
    features: [
      'Non-foaming hydrating formula for normal to dry skin',
      'Ceramides help support the skin barrier',
      'Fragrance-free daily face wash',
      'Widely recommended drugstore staple',
    ],
    specs: [
      { label: 'Skin type', value: 'Normal to dry' },
      { label: 'Key actives', value: 'Ceramides, hyaluronic acid' },
      { label: 'Fragrance', value: 'Fragrance-free' },
    ],
    priceHint: 16.99,
    asin: 'B01MSSDEPK',
    searchKeywords: 'CeraVe Hydrating Facial Cleanser',
    badge: 'Editor pick',
    images: [
      'https://m.media-amazon.com/images/I/71V-hFCug0L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/813wb7pa79L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71kRZaBDv-L._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 90000,
    hue: 200,
    materialFamily: 'skincare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 1,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-002',
    slug: 'la-roche-posay-toleriane-double-repair',
    name: "La Roche-Posay Toleriane Double Repair Moisturizer",
    tagline: 'Ceramide moisturizer for a calm, resilient barrier.',
    description:
      "This light, oil-free face cream pairs ceramides with niacinamide. Choose the separate Toleriane UV version if you want SPF.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'La Roche-Posay',
    material: 'Moisturizer · ceramides + niacinamide',
    features: [
      'Lightweight daily face moisturizer',
      'Niacinamide + ceramides',
      'Suitable for sensitive skin routines',
      'Oil-free finish',
    ],
    specs: [
      { label: 'Skin type', value: 'Normal to dry / sensitive-friendly' },
      { label: 'Key actives', value: 'Ceramides, niacinamide' },
      { label: 'Finish', value: 'Oil-free' },
    ],
    priceHint: 22.99,
    asin: 'B01N9SPQHQ',
    searchKeywords: 'La Roche-Posay Toleriane Double Repair Face Moisturizer',
    badge: 'Bestseller',
    images: [
      'https://m.media-amazon.com/images/I/51x78epntaL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/9116IeFE79L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91kSK0n-FnL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/716zIMHh+hL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 50000,
    hue: 210,
    materialFamily: 'skincare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 2,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-003',
    slug: 'neutrogena-hydro-boost-water-gel',
    name: 'Neutrogena Hydro Boost Water Gel',
    tagline: 'Hyaluronic hydration that feels like water, not weight.',
    description:
      "The Water Gel has a light hyaluronic acid texture. If scent matters, check the label carefully against the fragrance-free Gel-Cream.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'Neutrogena',
    material: 'Gel moisturizer · hyaluronic acid',
    features: [
      'Hyaluronic acid hydration',
      'Oil-free water gel texture',
      'Popular everyday moisturizer',
    ],
    specs: [
      { label: 'Texture', value: 'Water gel' },
      { label: 'Key actives', value: 'Hyaluronic acid' },
    ],
    priceHint: 19.97,
    asin: 'B00NR1YQHM',
    searchKeywords: 'Neutrogena Hydro Boost Water Gel',
    images: [
      'https://m.media-amazon.com/images/I/61fhuufzENL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81FKUL-0--L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81-Y9hO-fiL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71v+phL5DoL._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 80000,
    hue: 195,
    materialFamily: 'skincare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 3,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-004',
    slug: 'the-ordinary-niacinamide-10-zinc-1',
    name: "The Ordinary Niacinamide 10% + Zinc 1% Serum",
    tagline: 'Targeted serum for oil balance and look of pores.',
    description:
      "A thin layer of this watery serum fits under moisturizer. If your foundation pills, check how much serum you apply beneath it.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'The Ordinary',
    material: 'Serum · niacinamide + zinc',
    features: [
      '10% niacinamide + 1% zinc',
      'Lightweight water-based serum',
      'Budget-friendly treatment step',
    ],
    specs: [
      { label: 'Format', value: 'Serum' },
      { label: 'Key actives', value: 'Niacinamide 10%, zinc 1%' },
    ],
    priceHint: 6.5,
    asin: 'B01MDTVZTZ',
    searchKeywords: 'The Ordinary Niacinamide 10% + Zinc 1%',
    badge: 'Value pick',
    images: [
      'https://m.media-amazon.com/images/I/612NxRjAoCL._SL1500_.jpg',
      'https://m.media-amazon.com/images/I/81TtdjfUduL._SL1500_.jpg',
      'https://m.media-amazon.com/images/I/71gT5-W8WEL._SL1500_.jpg',
      'https://m.media-amazon.com/images/I/71Y6JkQW6dL._SL1500_.jpg',
      'https://m.media-amazon.com/images/I/71Q0SoLNrzL._SL1500_.jpg',
      'https://m.media-amazon.com/images/I/71GGYOOrm1L._SL1500_.jpg',
    ],
    rating: 4.5,
    reviewCount: 100000,
    hue: 45,
    materialFamily: 'skincare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 4,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-005',
    slug: 'elf-holy-hydration-makeup-melting-cleansing-balm',
    name: 'e.l.f. Holy Hydration! Makeup Melting Cleansing Balm',
    tagline: 'Melt makeup without stripping — gentle first cleanse.',
    description:
      "This scented balm melts into makeup on dry skin. Add water to turn the oil milky before rinsing it away at the end of the day.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'e.l.f.',
    material: 'Cleansing balm',
    features: [
      'Melts makeup and sunscreen',
      'Hydrating balm texture',
      'Accessible price point',
    ],
    specs: [
      { label: 'Step', value: 'First cleanse / balm' },
      { label: 'Best for', value: 'Makeup wearers' },
    ],
    priceHint: 10.0,
    asin: 'B0CX35NT6Y',
    searchKeywords: 'elf Holy Hydration Makeup Melting Cleansing Balm',
    images: [
      'https://m.media-amazon.com/images/I/61Nj6idynDL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41vjccLp-uL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71RBLun-lOL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71i1o-pO2VL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 20000,
    hue: 320,
    materialFamily: 'skincare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 5,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-006',
    slug: 'olaplex-no3-hair-perfector',
    name: "Olaplex No. 3 Hair Perfector",
    tagline: 'The pre-shampoo treatment you rinse out.',
    description:
      "Choose this rinse-out treatment if you have time for a step before shampoo. Check the bottle for No. 3 or No. 3PLUS before ordering.",
    category: 'hair',
    collection: 'Hair',
    brand: 'Olaplex',
    material: 'Hair treatment',
    features: [
      'Rinse-out treatment before shampoo',
      'Listing has shown No.3 and No.3PLUS',
      'Not the No.7 leave-in oil',
    ],
    specs: [
      { label: 'Use', value: 'Pre-shampoo, then rinse' },
      { label: 'Name', value: 'No.3 or No.3PLUS on the bottle' },
    ],
    priceHint: 30.0,
    asin: 'B00SNM5US4',
    searchKeywords: 'Olaplex No.3 Hair Perfector No.3PLUS treatment',
    badge: 'Hair hero',
    images: [
      'https://m.media-amazon.com/images/I/61J1mJhNJfL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81SIzpaN1aL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71csjsqSm0L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71Xh2y7NuaL._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 70000,
    hue: 280,
    materialFamily: 'haircare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 6,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-007',
    slug: 'living-proof-dry-shampoo',
    name: "Living Proof Perfect Hair Day Dry Shampoo, 9.9 oz",
    tagline: 'The original aerosol, in the 9.9 oz can.',
    description:
      "The original Perfect Hair Day aerosol refreshes oily roots between washes. Look for the 9.9 oz can if you usually buy the smaller size.",
    category: 'hair',
    collection: 'Hair',
    brand: 'Living Proof',
    material: 'Dry shampoo',
    features: [
      'Original Perfect Hair Day aerosol',
      '9.9 oz on this listing',
      'Not Advanced Clean',
    ],
    specs: [
      { label: 'Format', value: 'Aerosol dry shampoo' },
      { label: 'Best for', value: 'Day-two hair' },
    ],
    priceHint: 29.0,
    asin: 'B0BQ3YFRC5',
    searchKeywords: 'Living Proof Perfect Hair Day Dry Shampoo original 9.9 oz',
    images: [
      'https://m.media-amazon.com/images/I/51AJlfCjZKL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91Sm3Bx2BnL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71smaRkb4TL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81KitQoUtGL._AC_SL1000_.jpg',
    ],
    rating: 4.4,
    reviewCount: 25000,
    hue: 0,
    materialFamily: 'haircare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 7,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-008',
    slug: 'maybelline-lash-sensational-sky-high-mascara',
    name: "Maybelline Sky High Washable Mascara, Cosmic Black",
    tagline: 'Washable Sky High in Cosmic Black.',
    description:
      "For long lashes with a washable finish, look for Cosmic Black on the tube. Sky High also comes in waterproof and Very Black versions.",
    category: 'makeup',
    collection: 'Makeup',
    brand: 'Maybelline',
    material: 'Mascara',
    features: [
      'Washable Cosmic Black',
      'Not waterproof',
      'Not Very Black',
    ],
    specs: [
      { label: 'Finish', value: 'Length + volume' },
      { label: 'Type', value: 'Mascara' },
    ],
    priceHint: 11.97,
    asin: 'B09J5HRNTM',
    searchKeywords: 'Maybelline Lash Sensational Sky High washable mascara Cosmic Black',
    badge: 'Makeup pick',
    images: [
      'https://m.media-amazon.com/images/I/71P6TqIG5AL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91LnDGXxJ-L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91cij58+yJL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81wrB2+4QlL._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 90000,
    hue: 350,
    materialFamily: 'makeup',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 8,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-009',
    slug: 'rare-beauty-soft-pinch-liquid-blush',
    name: "Rare Beauty Soft Pinch Liquid Blush in Grace",
    tagline: 'Liquid blush in Grace. A dot is enough.',
    description:
      "Grace brings a matte finish to the Soft Pinch range. Start with a tiny dot of liquid blush on each cheek and blend before adding more.",
    category: 'makeup',
    collection: 'Makeup',
    brand: 'Rare Beauty',
    material: 'Liquid blush',
    features: [
      'Shade Grace',
      'Liquid blush',
      'US listing describes it as matte',
    ],
    specs: [
      { label: 'Shade', value: 'Grace' },
      { label: 'Format', value: 'Liquid blush' },
    ],
    priceHint: 23.0,
    asin: 'B08KFMXXJS',
    searchKeywords: 'Rare Beauty Soft Pinch Liquid Blush Grace',
    images: [
      'https://m.media-amazon.com/images/I/41ax7Vh+ikL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/31VNbm0bdEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61VGfshzZ1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41ESlTfvJvL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 15000,
    hue: 340,
    materialFamily: 'makeup',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 9,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-010',
    slug: 'eos-shea-better-body-lotion',
    name: 'eos Shea Better Body Lotion',
    tagline: '24-hour moisture with a soft, non-greasy feel.',
    description:
      "Pick a scent you enjoy wearing beyond the shower. This shea lotion spreads easily over arms and legs and needs a moment to settle.",
    category: 'body',
    collection: 'Body',
    brand: 'eos',
    material: 'Body lotion · shea',
    features: [
      '24-hour moisture claim on many listings',
      'Shea butter formula',
      'Popular everyday body care',
    ],
    specs: [
      { label: 'Area', value: 'Body' },
      { label: 'Key ingredient', value: 'Shea butter' },
    ],
    priceHint: 10.98,
    asin: 'B0DVMLK1MG',
    searchKeywords: 'eos Shea Better Body Lotion',
    images: [
      'https://m.media-amazon.com/images/I/71-kfz9RkXL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81PLCyuF8yL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71ktIwsTU1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/611NkDRs-PL._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 60000,
    hue: 30,
    materialFamily: 'skincare',
    source: 'curated',
    limitedTime: true,
    weekOf: "2026-07-27",
    expiresAt: "2026-08-03T14:00:00Z",
    bsrRank: 10,
    bsrCategory: "Editor limited edit",
  },
  {
    id: 'ad-011',
    slug: 'sol-de-janeiro-brazilian-crush-body-mist',
    name: "Sol de Janeiro Cheirosa 59 Hair & Body Mist",
    tagline: 'Woody gourmand. Cheirosa 59.',
    description:
      "Cheirosa 59 pairs plum and vanilla orchid with sandalwood. Try this mist if you like a sweet fragrance with a woody finish.",
    category: 'body',
    collection: 'Body',
    brand: 'Sol de Janeiro',
    material: 'Body mist',
    features: [
      'Cheirosa 59',
      'Woody gourmand on the listing',
      'Hair and body mist',
    ],
    specs: [
      { label: 'Scent', value: 'Cheirosa 59' },
      { label: 'Format', value: 'Hair and body mist' },
    ],
    priceHint: 20.0,
    asin: 'B0CN3TNZCV',
    searchKeywords: 'Sol de Janeiro Cheirosa 59 hair body fragrance mist',
    badge: 'Cult favorite',
    images: [
      'https://m.media-amazon.com/images/I/51nYScuryUL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61HDQEbU54L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/813LhgNORZL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81-0+D65OzL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 40000,
    hue: 15,
    materialFamily: 'other',
    source: 'curated',
  },
  {
    id: 'ad-012',
    slug: 'supergoop-unseen-sunscreen-spf-40',
    name: 'Supergoop! Unseen Sunscreen Stick SPF 40',
    tagline: 'The clear SPF 40 stick, for a swipe over makeup.',
    description:
      "The clear 0.7 oz stick slips into a small bag for touch-ups over makeup. Check the format if you normally use the Unseen gel.",
    category: 'sun-spf',
    collection: 'SPF',
    brand: 'Supergoop!',
    material: 'Sunscreen stick · SPF 40',
    features: [
      'Clear stick, about 0.7 oz',
      'SPF 40',
      'Not the Unseen gel',
    ],
    specs: [
      { label: 'SPF', value: '40' },
      { label: 'Format', value: 'Stick' },
    ],
    priceHint: 38.0,
    asin: 'B0DMWVG4G6',
    searchKeywords: 'Supergoop Unseen Sunscreen Stick SPF 40',
    badge: 'SPF staple',
    images: [
      'https://m.media-amazon.com/images/I/61Z17MeYsaL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/615kr5VebZL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71yFb5IdAvL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81isMDTEV0L._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 30000,
    hue: 50,
    materialFamily: 'skincare',
    source: 'curated',
  },
  {
    id: 'ad-013',
    slug: 'biore-uv-aqua-rich-watery-essence',
    name: "Bioré UV Aqua Rich SPF 50",
    tagline: 'Read the brand on the bottle before you buy the legend.',
    description:
      "Check the brand and bottle before ordering Aqua Rich. The linked listing has also shown an SPF 50 moisturizer under a different name.",
    category: 'sun-spf',
    collection: 'SPF',
    brand: 'Biore',
    material: 'Sunscreen',
    features: [
      'Confirm the brand is Bioré',
      'SPF belongs on the drug facts',
      'Japanese Watery Essence is a different product',
    ],
    specs: [
      { label: 'Check', value: 'Brand and drug facts on the listing' },
    ],
    priceHint: 15.0,
    asin: 'B0H6G7LZ15',
    searchKeywords: 'Biore UV Aqua Rich SPF 50 sunscreen',
    images: [
      'https://m.media-amazon.com/images/I/7183WGELcyL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/7191WtHE6qL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51yssoA1NEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61OcTtDZyiL._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 20000,
    hue: 190,
    materialFamily: 'skincare',
    source: 'curated',
  },
  {
    id: 'ad-014',
    slug: 'dyson-airwrap-multi-styler',
    name: "Dyson Airwrap Co-anda2x Straight+Wavy, Ceramic Pink",
    tagline: 'The Co-anda2x for straight and wavy hair.',
    description:
      "This Ceramic Pink Airwrap kit is for straight and wavy hair. Compare the included brushes and barrels with the styles you wear most.",
    category: 'tools',
    collection: 'Tools',
    brand: 'Dyson',
    material: 'Hair styling tool',
    features: [
      'Co-anda2x Straight+Wavy',
      'Older Airwrap barrels do not fit',
      'Confirm the attachment list in the title',
    ],
    specs: [
      { label: 'Model', value: 'Airwrap Co-anda2x Straight+Wavy' },
      { label: 'Color', value: 'Ceramic Pink' },
    ],
    priceHint: 599.0,
    asin: 'B0F9679PP3',
    searchKeywords: 'Dyson Airwrap Co-anda2x Straight Wavy Ceramic Pink',
    badge: 'Investment tool',
    images: [
      'https://m.media-amazon.com/images/I/61ULqKtcJlL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71pcs8WQMdL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61Sba9b+I7L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/612kzX-CJ7L._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 10000,
    hue: 220,
    materialFamily: 'device',
    source: 'curated',
  },
  {
    id: 'ad-015',
    slug: 'revlon-one-step-volumizer-plus',
    name: "Revlon One-Step Volumizer Dryer Brush, 2.8 Inch",
    tagline: 'The 2.8-inch fixed-head brush, not the Plus 2.0.',
    description:
      "The original One-Step uses a broad, fixed oval brush to shape a blowout. For a smaller detachable head, look at the Plus 2.0.",
    category: 'tools',
    collection: 'Tools',
    brand: 'REVLON',
    material: 'Hot air brush',
    features: [
      '2.8-inch fixed oval head',
      'Not the 2.4-inch Plus 2.0',
      'Blowout brush',
    ],
    specs: [
      { label: 'Head', value: '2.8-inch fixed oval' },
      { label: 'Use', value: 'Blowout / volume' },
    ],
    priceHint: 49.99,
    asin: 'B01LSUQSB0',
    searchKeywords: 'REVLON One-Step Volumizer Hair Dryer Hot Air Brush',
    images: [
      'https://m.media-amazon.com/images/I/61SrWfdHa1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91SSk4c0N0L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81OclohsgML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81tpvVqQ4UL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/713w3-vBTgL._AC_SL1000_.jpg',
    ],
    rating: 4.4,
    reviewCount: 100000,
    hue: 10,
    materialFamily: 'device',
    source: 'curated',
  },
  {
    id: 'ad-016',
    slug: 'laneige-lip-sleeping-mask',
    name: "Laneige Lip Sleeping Mask Berry Duo",
    tagline: 'Clear Berry mask, a full jar plus a mini.',
    description:
      "A full jar for the nightstand and a mini for weekends away make this clear Berry pair a practical gift for fans of richer lip masks.",
    category: 'lips',
    collection: 'Lips',
    brand: 'LANEIGE',
    material: 'Lip mask',
    features: [
      'Berry duo, full jar plus a mini',
      'Clear, not a tint',
      'Overnight mask',
    ],
    specs: [
      { label: 'Scent', value: 'Berry' },
      { label: 'Count', value: 'Full jar plus mini' },
    ],
    priceHint: 24.0,
    asin: 'B0G4XXCP1D',
    searchKeywords: 'LANEIGE Lip Sleeping Mask Berry Duo',
    badge: 'Lip care',
    images: [
      'https://m.media-amazon.com/images/I/51Fc6wlC+oL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51QmAq7IboL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51UvAtF10pL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/517CInowiyL._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 80000,
    hue: 330,
    materialFamily: 'skincare',
    source: 'curated',
  },
  {
    id: 'ad-017',
    slug: 'vital-proteins-collagen-peptides',
    name: "Vital Proteins Unflavored Collagen Peptides",
    tagline: 'Unflavored collagen for coffee, smoothies, and daily routines.',
    description:
      "This unflavored collagen powder stirs into coffee, tea or a smoothie. Choose it if you prefer to keep the flavor of your usual drink.",
    category: 'wellness',
    collection: 'Wellness',
    brand: 'Vital Proteins',
    material: 'Collagen peptides powder',
    features: [
      'Unflavored collagen powder',
      'Mixes into hot or cold drinks',
      'High-demand wellness SKU',
    ],
    specs: [
      { label: 'Format', value: 'Powder' },
      { label: 'Type', value: 'Collagen peptides' },
    ],
    priceHint: 27.0,
    asin: 'B00K6JUG4K',
    searchKeywords: 'Vital Proteins Collagen Peptides',
    images: [
      'https://m.media-amazon.com/images/I/71dh8ovfnrL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81OiRmRmMKL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81Fb68e4XjL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71A7F3NxvML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/711lJus8l-L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/616plnvWMvL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 90000,
    hue: 40,
    materialFamily: 'supplement',
    source: 'curated',
  },
  {
    id: 'ad-018',
    slug: 'the-inkey-list-retinol-eye-cream',
    name: 'The INKEY List Retinol Eye Cream',
    tagline: 'Approachable retinol eye care for night routines.',
    description:
      "This nighttime eye cream uses a stabilized retinoid complex. Compare it with a facial serum if you are shopping for a full-face step.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'The INKEY List',
    material: 'Eye cream · retinol',
    features: [
      'Retinol eye cream',
      'Accessible price',
      'Night-routine friendly',
    ],
    specs: [
      { label: 'Actives', value: 'Retinol' },
      { label: 'Area', value: 'Eye contour' },
    ],
    priceHint: 14.99,
    asin: 'B0CBT1K3L6',
    searchKeywords: 'The INKEY List Retinol Eye Cream',
    images: [
      'https://m.media-amazon.com/images/I/41zHVXUSFVL._SL1000_.jpg',
      'https://m.media-amazon.com/images/I/8145ZHdX7PL._SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61wkpGVM9BL._SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61AjTPlE0LL._SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71BxbIlp6TL._SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71gU0X36xqL._SL1000_.jpg',
    ],
    rating: 4.3,
    reviewCount: 15000,
    hue: 260,
    materialFamily: 'skincare',
    source: 'curated',
  },
  {
    id: 'ad-019',
    slug: 'gisou-honey-infused-hair-oil',
    name: 'Gisou Honey Infused Hair Oil',
    tagline: 'Shine oil for ends, frizz, and soft-finish styling.',
    description:
      "A few drops of this honey-scented oil add shine to the ends of medium or thick hair. Fine hair may find the finish too rich.",
    category: 'hair',
    collection: 'Hair',
    brand: 'Gisou',
    material: 'Hair oil',
    features: [
      'Leave-in hair oil',
      'Shine and softness focus',
      'Social-favorite hair care',
    ],
    specs: [
      { label: 'Format', value: 'Hair oil' },
      { label: 'Use', value: 'Ends / styling' },
    ],
    priceHint: 36.0,
    asin: 'B0FM7YZVY3',
    searchKeywords: 'Gisou Honey Infused Hair Oil',
    images: [
      'https://m.media-amazon.com/images/I/61j6HOdl7NL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71OCMOKdK1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61qYG3s+1kL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71JeYsrrzKL._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 10000,
    hue: 45,
    materialFamily: 'haircare',
    source: 'curated',
  },
  {
    id: 'ad-020',
    slug: 'tatcha-the-dewy-skin-cream',
    name: 'Tatcha The Dewy Skin Cream',
    tagline: 'Rich, plush cream for dry skin that wants a dewy finish.',
    description:
      "A plush moisturizer for dry skin that leaves a luminous finish. If you blot shine before applying makeup, consider a lighter cream.",
    category: 'luxury',
    collection: 'Luxury Beauty',
    brand: 'Tatcha',
    material: 'Rich cream moisturizer',
    features: [
      'Rich cream texture',
      'Dewy finish',
      'Prestige beauty — top-shelf selection',
    ],
    specs: [
      { label: 'Skin type', value: 'Dry / dehydrated' },
      { label: 'Finish', value: 'Dewy' },
      { label: 'Shelf', value: 'Prestige · top shelf' },
    ],
    priceHint: 72.0,
    asin: 'B0GFQ5QGP5',
    searchKeywords: 'Tatcha The Dewy Skin Cream',
    badge: 'Prestige',
    images: [
      'https://m.media-amazon.com/images/I/61hBZFTi8qL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71Cvbr4JY3L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71Z+pUE2l2L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71ZtJ+-YMgL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 12000,
    hue: 160,
    materialFamily: 'luxury',
    source: 'curated',
  },
  {
    id: 'ad-021',
    slug: 'sk-ii-facial-treatment-essence',
    name: 'SK-II Facial Treatment Essence',
    tagline: 'Cult prestige essence — signature Pitera step.',
    description:
      "This watery Pitera essence goes on before serum and cream. Choose it if you enjoy layering light textures in your skincare routine.",
    category: 'luxury',
    collection: 'Luxury Beauty',
    brand: 'SK-II',
    material: 'Facial essence',
    features: [
      'Prestige treatment essence',
      'Prestige skincare',
      'Prestige beauty — top-shelf selection',
    ],
    specs: [
      { label: 'Step', value: 'Essence / treatment' },
      { label: 'Shelf', value: 'Prestige · top shelf' },
    ],
    priceHint: 99.0,
    asin: 'B0FL9S44DL',
    searchKeywords: 'SK-II Facial Treatment Essence',
    badge: 'Prestige',
    images: [
      'https://m.media-amazon.com/images/I/61oNY3CSJQL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71-kdayjHyL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71w7rf6GHOL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71w6UYir6mL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 8000,
    hue: 50,
    materialFamily: 'luxury',
    source: 'curated',
  },
  {
    id: 'ad-022',
    slug: 'drunk-elephant-protini-polypeptide-cream',
    name: 'Drunk Elephant Protini Polypeptide Cream',
    tagline: 'Peptide-forward prestige moisturizer.',
    description:
      "Protini pairs nine signal peptides with a fragrance-free gel-cream texture. Try it if a thick balm feels heavy under makeup.",
    category: 'luxury',
    collection: 'Luxury Beauty',
    brand: 'Drunk Elephant',
    material: 'Polypeptide cream',
    features: [
      'Prestige moisturizer',
      'Peptide-focused formula story',
      'Prestige beauty — top-shelf selection',
    ],
    specs: [
      { label: 'Type', value: 'Face cream' },
      { label: 'Shelf', value: 'Prestige · top shelf' },
    ],
    priceHint: 68.0,
    asin: 'B08KWRN54G',
    searchKeywords: 'Drunk Elephant Protini Polypeptide Cream',
    badge: 'Prestige',
    images: [
      'https://m.media-amazon.com/images/I/51HzPP4D9KL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/810sD5jm8zL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/819qaN1COTL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61zl1Q2yk6L._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 15000,
    hue: 320,
    materialFamily: 'luxury',
    source: 'curated',
  },
  {
    id: 'ad-023',
    slug: 'charlotte-tilbury-pillow-talk-lipstick',
    name: "Charlotte Tilbury Matte Lipstick, Pillow Talk Medium",
    tagline: 'The deeper Pillow Talk, not the original nude-pink.',
    description:
      "Pillow Talk Medium is the deeper berry pink in the Matte Revolution line. Check the shade name if you usually wear the lighter original.",
    category: 'luxury',
    collection: 'Luxury Beauty',
    brand: 'Charlotte Tilbury',
    material: 'Matte lipstick',
    features: [
      'Pillow Talk Medium',
      'Not original Pillow Talk',
      'Matte Revolution',
    ],
    specs: [
      { label: 'Shade', value: 'Pillow Talk Medium' },
      { label: 'Finish', value: 'Matte' },
    ],
    priceHint: 35.0,
    asin: 'B0848Y5D4B',
    searchKeywords: 'Charlotte Tilbury Matte Revolution Pillow Talk Medium',
    badge: 'Prestige',
    images: [
      'https://m.media-amazon.com/images/I/61TM3BeC7iL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81pnOt+8GqL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/712y7Dtu9XL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81hzmMCFBkL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 20000,
    hue: 340,
    materialFamily: 'luxury',
    source: 'curated',
  },
  {
    id: 'ad-024',
    slug: 'la-mer-creme-de-la-mer',
    name: 'La Mer Crème de la Mer Moisturizing Cream',
    tagline: "A rich cream to warm between your fingertips.",
    description:
      "Warm this dense cream between your fingers until it turns sheer. The rich finish suits someone who likes a substantial last layer.",
    category: 'luxury',
    collection: 'Luxury Beauty',
    brand: 'La Mer',
    material: 'Moisturizing cream',
    features: [
      'Ultra-prestige moisturizer',
      'Collector piece',
      'Prestige beauty — top-shelf selection',
    ],
    specs: [
      { label: 'Tier', value: 'Prestige / Luxury Beauty' },
      { label: 'Shelf', value: 'Prestige · top shelf' },
    ],
    priceHint: 190.0,
    asin: 'B0D1T4FF37',
    searchKeywords: 'La Mer Creme de la Mer moisturizing cream',
    badge: 'Prestige',
    images: [
      'https://m.media-amazon.com/images/I/61YFx9myqPL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/618WTN5PlML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61OPY-ycB1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61QJRXq29GL._AC_SL1000_.jpg',
    ],
    rating: 4.5,
    reviewCount: 5000,
    hue: 200,
    materialFamily: 'luxury',
    source: 'curated',
  },
  {
    id: 'ad-025',
    slug: 'ysl-libre-eau-de-parfum',
    name: 'Yves Saint Laurent Libre Eau de Parfum',
    tagline: 'Modern floral-lavender fragrance with gift energy.',
    description:
      "Lavender and orange blossom give the original Libre a bright floral opening over vanilla. Check the bottle if you wear Libre Intense.",
    category: 'fragrance',
    collection: 'Fragrance',
    brand: 'Yves Saint Laurent',
    material: 'Eau de parfum',
    features: [
      'Prestige women\'s fragrance',
      'Gift-ready',
      'Prestige fragrance selection',
    ],
    specs: [
      { label: 'Concentration', value: 'Eau de Parfum' },
      { label: 'Audience', value: 'Women' },
    ],
    priceHint: 98.0,
    asin: 'B07X1YGWSX',
    searchKeywords: 'Yves Saint Laurent Libre Eau de Parfum',
    badge: 'Fragrance',
    images: [
      'https://m.media-amazon.com/images/I/51v0HbffdGL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61P4VIdN9ZL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61DXbJw27rL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61ikQK0DdIL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 10000,
    hue: 280,
    materialFamily: 'fragrance',
    source: 'curated',
  },
  {
    id: 'ad-026',
    slug: 'viktor-rolf-flowerbomb',
    name: "Viktor&Rolf Flowerbomb Eau de Parfum",
    tagline: 'Explosive floral — perennial fragrance gift.',
    description:
      "Jasmine, rose and vanilla meet a patchouli base in Flowerbomb. Try it if you want a sweet floral perfume with a noticeable trail.",
    category: 'fragrance',
    collection: 'Fragrance',
    brand: 'Viktor&Rolf',
    material: 'Eau de parfum',
    features: [
      'Floral eau de parfum',
      'Gift-friendly bottle story',
      'Signature fragrance',
    ],
    specs: [
      { label: 'Concentration', value: 'Eau de Parfum' },
      { label: 'Family', value: 'Floral' },
    ],
    priceHint: 120.0,
    asin: 'B00BEG4QH2',
    searchKeywords: 'Viktor Rolf Flowerbomb Eau de Parfum',
    badge: 'Fragrance',
    images: [
      'https://m.media-amazon.com/images/I/61ZR3eNks5L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81i39nBxCyL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81yowewHG6L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81RmHu8-TWL._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 15000,
    hue: 320,
    materialFamily: 'fragrance',
    source: 'curated',
  },
  {
    id: 'ad-027',
    slug: 'chanel-chance-eau-tendre',
    name: "Chanel Chance Eau Tendre Eau de Toilette",
    tagline: 'Soft floral-fruity CHANEL classic.',
    description:
      "Grapefruit and soft flowers give this eau de toilette a fresh, fruity character. Look for the EDT label when comparing pink bottles.",
    category: 'fragrance',
    collection: 'Fragrance',
    brand: 'CHANEL',
    material: 'Eau de toilette',
    features: [
      'Designer fragrance',
      'High brand search volume',
      'Gift-ready',
    ],
    specs: [
      { label: 'Concentration', value: 'Eau de Toilette' },
      { label: 'Brand', value: 'CHANEL' },
    ],
    priceHint: 105.0,
    asin: 'B00B0ZLF9Y',
    searchKeywords: 'Chanel Chance Eau Tendre Eau de Toilette',
    badge: 'Fragrance',
    images: [
      'https://m.media-amazon.com/images/I/713iNaGYSsL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71vwTu8tFeL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51qGlYvQqqL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 8000,
    hue: 300,
    materialFamily: 'fragrance',
    source: 'curated',
  },
  {
    id: 'ad-028',
    slug: 'paco-rabanne-olympea',
    name: "Rabanne Olympéa Absolu Intense, 80 mL",
    tagline: 'The Absolu Intense, 80 ml. Not the original Olympéa.',
    description:
      "Look for Absolu Intense and the 80 mL size on the bottle. Fans of the original Olympéa may want to sample this version first.",
    category: 'fragrance',
    collection: 'Fragrance',
    brand: 'Paco Rabanne',
    material: 'Eau de parfum',
    features: [
      'Olympéa Absolu Intense',
      '80 ml eau de parfum',
      'Not the original Olympéa',
    ],
    specs: [
      { label: 'Concentration', value: 'Eau de Parfum, Absolu Intense, 80 ml' },
    ],
    priceHint: 85.0,
    asin: 'B0F9FPRM4C',
    searchKeywords: 'Rabanne Olympéa Absolu Intense Eau de Parfum 80 ml',
    images: [
      'https://m.media-amazon.com/images/I/41Sps7mEVaL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51OkztwqabL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61-BR01BolL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61wPGXJ+7CL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 12000,
    hue: 45,
    materialFamily: 'fragrance',
    source: 'curated',
  },
  {
    id: 'ad-029',
    slug: 'cerave-resurfacing-retinol-serum',
    name: 'CeraVe Resurfacing Retinol Serum',
    tagline: 'A face retinol for a first routine — not an eye cream.',
    description:
      "This fragrance-free facial serum combines encapsulated retinol with ceramides. Check the name if you are looking for an eye cream.",
    category: 'skincare',
    collection: 'Skincare',
    brand: 'CeraVe',
    material: 'Serum · encapsulated retinol',
    features: [
      'Face serum, not an eye cream',
      'Encapsulated retinol with ceramides',
      'Fragrance-free',
      'Built for post-mark texture more than a strong peel',
    ],
    specs: [
      { label: 'Area', value: 'Face' },
      { label: 'Key actives', value: 'Encapsulated retinol, ceramides, niacinamide' },
      { label: 'Fragrance', value: 'Fragrance-free' },
    ],
    priceHint: 18.68,
    asin: 'B07VWSN95S',
    searchKeywords: 'CeraVe Resurfacing Retinol Serum',
    badge: 'Editor pick',
    images: [
      'https://m.media-amazon.com/images/I/71zvPJqU7FL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71zg4Osiq2L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/710Bu5Yik-L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71riAk3JuaL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    reviewCount: 54000,
    hue: 200,
    materialFamily: 'skincare',
    source: 'curated',
  },
  {
    id: 'ad-030',
    slug: 'olaplex-no7-bonding-oil',
    name: "Olaplex No. 7 Bonding Oil",
    tagline: 'A few drops of shine oil, sold as lighter than a scented honey oil.',
    description:
      "Choose No. 7 for a light finishing step on the ends of your hair. Its subtler scent leaves room for a favorite perfume.",
    category: 'hair',
    collection: 'Hair',
    brand: 'Olaplex',
    material: 'Hair oil · bonding oil',
    features: [
      'Leave-in oil, not a rinse-out treatment',
      'Sold as a few drops, not a palmful',
      'Heat protectant claim up to 450°F on the listing',
      'Less of a perfume than a honey hair oil',
    ],
    specs: [
      { label: 'Size', value: '1 fl oz' },
      { label: 'Use', value: 'Mids and ends, wet or dry' },
      { label: 'Amount', value: '2–3 drops' },
    ],
    priceHint: 30,
    asin: 'B07VR1NDSQ',
    searchKeywords: 'Olaplex No.7 Bonding Oil',
    badge: 'Editor pick',
    images: [
      'https://m.media-amazon.com/images/I/71LK2tkaqBL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71OxzsFl0qL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71sh7YOocwL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81CJi8zGdpL._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 57000,
    hue: 30,
    materialFamily: 'haircare',
    source: 'curated',
  },
  {
    id: 'ad-031',
    slug: 'summer-fridays-lip-butter-balm',
    name: "Summer Fridays Lip Butter Balm in Pink Sugar",
    tagline: 'A thin day balm with a sheer pink — the other lip, not the night jar.',
    description:
      "Pink Sugar adds a sheer pink tint in a thin layer. The squeeze tube suits daytime touch-ups if an overnight lip mask feels heavy.",
    category: 'lips',
    collection: 'Lips',
    brand: 'Summer Fridays',
    material: 'Lip balm · shea and murumuru',
    features: [
      'Day balm, thin layer',
      'Sheer pink, not a neutral',
      'Sold as smooth rather than a heavy sleeping mask',
    ],
    specs: [
      { label: 'Shade', value: 'Pink Sugar' },
      { label: 'Size', value: '0.5 oz' },
      { label: 'Use', value: 'Day, thin layer' },
    ],
    priceHint: 24,
    asin: 'B0C42HJRBF',
    searchKeywords: 'Summer Fridays Lip Butter Balm Pink Sugar',
    badge: 'Editor pick',
    images: [
      'https://m.media-amazon.com/images/I/51d8K2j9shL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41YZkveViYL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/715KBzNyUFL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61a9vm0uy8L._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 6700,
    hue: 340,
    materialFamily: 'makeup',
    source: 'curated',
  },
  {
    id: 'ad-032',
    slug: 'cerave-moisturizing-cream',
    name: "CeraVe Moisturizing Cream, 19 oz",
    tagline: 'The unscented tub for winter legs when a scented lotion is the problem.',
    description:
      "The 19 oz tub makes sense for daily use on arms and legs. Pick this fragrance-free ceramide cream if scented lotions compete with perfume.",
    category: 'body',
    collection: 'Body',
    brand: 'CeraVe',
    material: 'Cream · ceramides',
    features: [
      'Fragrance-free',
      '19 oz tub for body, not a travel lotion',
      'Ceramides and hyaluronic acid',
      'The unscented alternative to a shea body lotion',
    ],
    specs: [
      { label: 'Size', value: '19 oz' },
      { label: 'Fragrance', value: 'Fragrance-free' },
      { label: 'Use', value: 'Face and body' },
    ],
    priceHint: 18.96,
    asin: 'B00TTD9BRC',
    searchKeywords: 'CeraVe Moisturizing Cream 19 oz',
    badge: 'Editor pick',
    images: [
      'https://m.media-amazon.com/images/I/61EidjXUBrL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61-Ut3jOyyL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91cwHnwUVEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71-J8bHp1nL._AC_SL1000_.jpg',
    ],
    rating: 4.7,
    reviewCount: 148000,
    hue: 210,
    materialFamily: 'skincare',
    source: 'curated',
  },
  {
    id: 'ad-jew-01',
    slug: 'dazzlingrock-necklace-lk8m',
    name: "Dazzlingrock 18K White Gold Diamond Necklace",
    tagline: "Marquise, pear and round stones in white gold.",
    description:
      "Marquise, pear and round diamonds create a varied line across the neckline. Compare the shape with a single pendant before choosing.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'Dazzlingrock',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'Dazzlingrock piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Necklace' },
      { label: 'Brand', value: 'Dazzlingrock' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 70396,
    asin: 'B0DZNFLK8M',
    searchKeywords: 'Dazzlingrock Necklace luxury jewelry women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71ax-LIoDIL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81fWTSwXUCL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81P4P5-L6WL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81pzRDEDQxL._AC_SL1000_.jpg',
    ],
    rating: 4,
    hue: 45,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-02',
    slug: 'affy-necklace-dzs3',
    name: "AFFY 18K Gold Diamond Chain, 16.29 cttw, 27 Inch",
    tagline: "A long chain with rose-cut and antique-cut diamonds.",
    description:
      "Rose-cut and antique-cut diamonds run along a 27-inch gold chain. Measure the drop over your favorite neckline to judge where it sits.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'AFFY',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'AFFY piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Necklace' },
      { label: 'Brand', value: 'AFFY' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 59648,
    asin: 'B07DGXDZS3',
    searchKeywords: 'AFFY Necklace luxury jewelry women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/51FqEuAG1iL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51BDevTx-7L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61+R7pcpYmL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41nwzQXSrbL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 47,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-03',
    slug: 'chow-sang-sang-necklace-29s8',
    name: "Chow Sang Sang 24K Gold Diamond Steed Necklace",
    tagline: "A steed and cloud motif in 24K gold.",
    description:
      "A diamond steed above hollow clouds gives this 999.9 gold necklace its distinctive motif. Soft 24K gold needs care around harder jewelry.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'CHOW SANG SANG',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'CHOW SANG SANG piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Necklace' },
      { label: 'Brand', value: 'CHOW SANG SANG' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 4890,
    asin: 'B0GKHL29S8',
    searchKeywords: 'CHOW SANG SANG Necklace luxury jewelry women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/813A3SsQ6rL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/610BD1TdCVL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61bOhFjJ5WL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61oHDLh2DXL._AC_SL1000_.jpg',
    ],
    rating: 1,
    hue: 49,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-04',
    slug: 'houston-diamond-tennis-bracelet-9g2k',
    name: "Houston Diamond District 14K Lab Diamond Bracelet",
    tagline: "A white gold setting for a line of lab-grown diamonds.",
    description:
      "This white gold tennis bracelet spans 2 to 50 carats across variants. Confirm the total weight and wrist length of the strand you select.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'Houston Diamond',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'Houston Diamond piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Tennis bracelet' },
      { label: 'Brand', value: 'Houston Diamond' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 1306,
    asin: 'B0C3N79G2K',
    searchKeywords: 'Houston Diamond Tennis bracelet luxury jewelry women',
    badge: 'Luxury jewelry',
    images: [
      'https://m.media-amazon.com/images/I/61ywE32t-gL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61ugeBKHTYL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61OhGLa4dXL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61fcP9xZxzL._AC_SL1000_.jpg',
    ],
    rating: 4.1,
    hue: 51,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-05',
    slug: 'fine-jewelry-necklace-jzkd',
    name: "IGI Round Lab-Grown Diamond Solitaire Pendant",
    tagline: "A single round stone on a fine chain.",
    description:
      "A round solitaire lets the stone set the scale. Compare the selected diamond with its IGI report across the 0.25 to 4 carat range.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'Fine Jewelry',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'Fine Jewelry piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Necklace' },
      { label: 'Brand', value: 'Fine Jewelry' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 1329,
    asin: 'B0D24HJZKD',
    searchKeywords: 'Fine Jewelry Necklace luxury jewelry women',
    badge: 'Luxury jewelry',
    images: [
      'https://m.media-amazon.com/images/I/61QzBt6j2aL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71EoOn7DPkL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/911FRmuUblL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/711Ta4tYddL._AC_SL1000_.jpg',
    ],
    rating: 4.6,
    hue: 53,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-06',
    slug: 'fine-jewelry-tennis-bracelet-5cxp',
    name: "IGI Lab-Grown Diamond Tennis Bracelet, 3 to 10 ct",
    tagline: "Compare the total carat weight and the gold setting.",
    description:
      "Check the IGI report against your chosen bracelet. The range includes both 14K and 18K gold and several total diamond weights.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'Fine Jewelry',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'Fine Jewelry piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Tennis bracelet' },
      { label: 'Brand', value: 'Fine Jewelry' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 3360,
    asin: 'B0DWNJ5CXP',
    searchKeywords: 'Fine Jewelry Tennis bracelet luxury jewelry women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/61f6ppbZb5L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61sXyiN6giL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/513Q16A7qML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61x+okSocpL._AC_SL1000_.jpg',
    ],
    rating: 4.9,
    hue: 55,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-07',
    slug: 'le-vian-bracelet-2r3q',
    name: "Le Vian 14K Gold Chocolate Diamond Bolo Bracelet",
    tagline: "An adjustable bolo with brown diamonds.",
    description:
      "A sliding bolo closure adjusts the fit of this brown diamond bracelet. Compare the two and three carat versions against your wrist.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'LE VIAN',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'LE VIAN piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Bracelet' },
      { label: 'Brand', value: 'LE VIAN' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 2700,
    asin: 'B0DQ2M2R3Q',
    searchKeywords: 'LE VIAN Bracelet luxury jewelry women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71yczyN9ZBL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/713cBtogL1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81hB5sVaTvL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71eRDwUwVRL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 57,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-jew-08',
    slug: 'jewels-by-lux-tennis-bracelet-wqkb',
    name: "Jewels By Lux 14K Multicolor Sapphire Bracelet",
    tagline: "A line of multicolored sapphires.",
    description:
      "Round natural sapphires bring three carats of color to this tennis bracelet. Choose yellow or white gold to match your usual stack.",
    category: 'jewelry',
    collection: 'Luxury Jewelry',
    brand: 'Jewels By Lux',
    material: 'Fine jewelry',
    features: [
      'Big-ticket luxury jewelry',
      'Jewels By Lux piece',
      'Fine jewelry finish',
      'Pairs with handbags and fragrance',
    ],
    specs: [
      { label: 'Type', value: 'Tennis bracelet' },
      { label: 'Brand', value: 'Jewels By Lux' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 1380,
    asin: 'B0G7FVWQKB',
    searchKeywords: 'Jewels By Lux Tennis bracelet luxury jewelry women',
    badge: 'Luxury jewelry',
    images: [
      'https://m.media-amazon.com/images/I/61fQqTmNS4L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61LmG7U7e7L._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 59,
    materialFamily: 'jewelry',
    source: 'curated',
  },
  {
    id: 'ad-bag-01',
    slug: 'louis-vuitton-pochette-4blf',
    name: "Preloved Louis Vuitton Monogram Pochette Accessoires",
    tagline: "Pre-loved monogram pouch with a zip closure.",
    description:
      "Measure your phone against the zip opening of this compact monogram pouch. Ask for close-ups of the removable strap and its clips.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Louis Vuitton',
    material: 'Pre-loved designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Louis Vuitton designer piece',
      'Pre-loved / resale market',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Pochette' },
      { label: 'Brand', value: 'Louis Vuitton' },
      { label: 'Condition', value: 'Pre-loved (verify listing)' },
    ],
    priceHint: 1190,
    asin: 'B08MB94BLF',
    searchKeywords: 'Louis Vuitton Pochette luxury handbag women',
    badge: 'Luxury bag',
    images: [
      'https://m.media-amazon.com/images/I/7133PRPVmxL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71HRBhnUjIL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71gfZaDBApL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71MQ2DtO3zL._AC_SL1000_.jpg',
    ],
    rating: 3.2,
    hue: 25,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-02',
    slug: 'gucci-tote-kfwh',
    name: "Pre-Loved Gucci GG Supreme Canvas Tote",
    tagline: "Pre-loved canvas tote with the GG motif.",
    description:
      "Check the depth and closure of this GG coated-canvas tote before planning a work bag. Look closely at the handles for signs of wear.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Gucci',
    material: 'Pre-loved designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Gucci designer piece',
      'Pre-loved / resale market',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Tote' },
      { label: 'Brand', value: 'Gucci' },
      { label: 'Condition', value: 'Pre-loved (verify listing)' },
    ],
    priceHint: 1145,
    asin: 'B0G4NHKFWH',
    searchKeywords: 'Gucci Tote luxury handbag women',
    badge: 'Luxury bag',
    images: [
      'https://m.media-amazon.com/images/I/718sIzwZOxL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81Iu1KUbtwL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/715TqhOzmSL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81PuNs-YALL._AC_SL1000_.jpg',
    ],
    rating: 3,
    hue: 28,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-03',
    slug: 'louis-vuitton-tote-k56m',
    name: "Pre-Loved Louis Vuitton Luco Monogram Tote",
    tagline: "Pre-loved monogram tote with flat straps.",
    description:
      "Flat vachetta straps and a zip top define the Luco. Compare the base depth with your laptop sleeve before relying on it for work.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Louis Vuitton',
    material: 'Pre-loved designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Louis Vuitton designer piece',
      'Pre-loved / resale market',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Tote' },
      { label: 'Brand', value: 'Louis Vuitton' },
      { label: 'Condition', value: 'Pre-loved (verify listing)' },
    ],
    priceHint: 1695,
    asin: 'B08TSYK56M',
    searchKeywords: 'Louis Vuitton Tote luxury handbag women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71nMgBmpQhL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81ajSjGG5oL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71oVdNxJvPL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71jCip0+WcL._AC_SL1000_.jpg',
    ],
    rating: 3.4,
    hue: 31,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-04',
    slug: 'prada-tote-hpwg',
    name: "Prada Black Nylon Shopping Tote 1BG189",
    tagline: "Soft black nylon with room for daily essentials.",
    description:
      "Soft black nylon relaxes when the tote is empty. Confirm the handle drop and whether the seller includes a longer strap for shoulder carry.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Prada',
    material: 'Designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Prada designer piece',
      'Luxury handbag finish',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Tote' },
      { label: 'Brand', value: 'Prada' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 2450,
    asin: 'B07HCQHPWG',
    searchKeywords: 'Prada Tote luxury handbag women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/51PwlF0w3KL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/510DB8IImPL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41QvRqj+llS._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/31KgnHFAkdS._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 34,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-05',
    slug: 'prada-crossbody-ctjd',
    name: "Prada Midnight Black Nylon & Saffiano Crossbody",
    tagline: "Nylon and leather for hands-free travel.",
    description:
      "Midnight black nylon meets textured leather trim on this Prada crossbody. Check the pocket layout against your phone and travel wallet.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Prada',
    material: 'Designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Prada designer piece',
      'Luxury handbag finish',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Crossbody' },
      { label: 'Brand', value: 'Prada' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 2200,
    asin: 'B07F19CTJD',
    searchKeywords: 'Prada Crossbody luxury handbag women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71sOAuXLrkL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61TfJr1AUwL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71ZrChPYMSL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/816Y6FvX1jL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 37,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-06',
    slug: 'prada-crossbody-pggj',
    name: "Prada Blue-Black Studded Glacé Crossbody 1BD147",
    tagline: "A studded flap in blue-black leather.",
    description:
      "Studded trim frames smooth blue-black leather on the 1BD147. Ask for close-ups of the corners and flap to check for surface marks.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Prada',
    material: 'Designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Prada designer piece',
      'Luxury handbag finish',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Crossbody' },
      { label: 'Brand', value: 'Prada' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 2995,
    asin: 'B089CQPGGJ',
    searchKeywords: 'Prada Crossbody luxury handbag women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/719P2jAy+xL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71FuJbqOdwL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81CoorZ6w2L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61xmk2uGAKL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 40,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-07',
    slug: 'gucci-belt-bag-76kr',
    name: "Pre-Loved Gucci Brown GG Canvas Belt Bag, One Size",
    tagline: "A pre-loved belt bag in brown GG canvas.",
    description:
      "Measure the adjustable strap against where you plan to wear this slim brown bag. Check the canvas folds for creasing around the hip.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Gucci',
    material: 'Pre-loved designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Gucci designer piece',
      'Pre-loved / resale market',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Belt bag' },
      { label: 'Brand', value: 'Gucci' },
      { label: 'Condition', value: 'Pre-loved (verify listing)' },
    ],
    priceHint: 995,
    asin: 'B09CLK76KR',
    searchKeywords: 'Gucci Belt bag luxury handbag women',
    badge: 'Luxury bag',
    images: [
      'https://m.media-amazon.com/images/I/71b3KXIxhUL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71LxT64uNwL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71me4t3a4tL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81WsHdSLagL._AC_SL1000_.jpg',
    ],
    rating: 3.7,
    hue: 43,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-08',
    slug: 'jacquemus-handbag-sx9c',
    name: "Jacquemus The Bambimou Shoulder Bag",
    tagline: "A soft shoulder bag with a padded silhouette.",
    description:
      "The Bambimou comes in several sizes. Compare the opening and interior depth with your phone, cardholder and keys before choosing.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Jacquemus',
    material: 'Designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Jacquemus designer piece',
      'Luxury handbag finish',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Handbag' },
      { label: 'Brand', value: 'Jacquemus' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 971,
    asin: 'B0BZZXSX9C',
    searchKeywords: 'Jacquemus Handbag luxury handbag women',
    badge: 'Luxury bag',
    images: [
      'https://m.media-amazon.com/images/I/61NbgCEmwqL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/719z7Cu2fcL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61SlGU99EjL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71ujH88yPHL._AC_SL1000_.jpg',
    ],
    rating: 2,
    hue: 26,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-09',
    slug: 'prada-top-handle-g1d4',
    name: "Prada Bianco Saffiano Leather Top Handle Bag",
    tagline: "White Saffiano leather with a structured handle.",
    description:
      "White Saffiano leather gives this Prada bag a crisp, monochrome look. Ask to see the matching strap if you plan to carry it hands-free.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Prada',
    material: 'Designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Prada designer piece',
      'Luxury handbag finish',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Top handle' },
      { label: 'Brand', value: 'Prada' },
      { label: 'Condition', value: 'New (verify listing)' },
    ],
    priceHint: 3750,
    asin: 'B0FBSNG1D4',
    searchKeywords: 'Prada Top handle luxury handbag women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/619tBqVWH6L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61KnXHqSH6L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61U2xepOF1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71ePlHFHMeL._AC_SL1000_.jpg',
    ],
    rating: 4.8,
    hue: 29,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-bag-10',
    slug: 'louis-vuitton-handbag-qvp3',
    name: "Louis Vuitton Babylone Monogram Bag, Pre-Loved",
    tagline: "A pre-loved bag in classic monogram canvas.",
    description:
      "The monogram Babylone has a wide profile and shallow sides. Compare the depth with your daily essentials and inspect the corners for wear.",
    category: 'handbags',
    collection: 'Luxury Handbags',
    brand: 'Louis Vuitton',
    material: 'Pre-loved designer handbag',
    features: [
      'Big-ticket luxury fashion',
      'Louis Vuitton designer piece',
      'Pre-loved / resale market',
      'Pairs with fragrance and jewelry edits',
    ],
    specs: [
      { label: 'Type', value: 'Handbag' },
      { label: 'Brand', value: 'Louis Vuitton' },
      { label: 'Condition', value: 'Pre-loved (verify listing)' },
    ],
    priceHint: 1890,
    asin: 'B08NFDQVP3',
    searchKeywords: 'Louis Vuitton Handbag luxury handbag women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71gjCEjEMdL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71LNVgE1spL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71MWbDVY0VL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81McPZ9hClL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 32,
    materialFamily: 'handbag',
    source: 'curated',
  },
  {
    id: 'ad-watch-01',
    slug: 'rado-quartz-watch-8pg4',
    name: "Rado Florence Quartz 30 mm, White Dial",
    tagline: "Quartz movement with a white dial and date window.",
    description:
      "A white dial with a date window keeps this two-tone Florence easy to read. Silver and rose gold tones pair with mixed-metal jewelry.",
    category: 'watches',
    collection: 'Luxury Watches',
    brand: 'Rado',
    material: 'Luxury watch',
    features: [
      'Big-ticket luxury watch',
      'Rado timepiece',
      'Fashion finish for the wrist',
      'Pairs with handbags and jewelry',
    ],
    specs: [
      { label: 'Type', value: 'Quartz watch' },
      { label: 'Brand', value: 'Rado' },
    ],
    priceHint: 1350,
    asin: 'B0B9T98PG4',
    searchKeywords: 'Rado luxury watch women',
    badge: 'Luxury watch',
    images: [
      'https://m.media-amazon.com/images/I/61l1zRU7VnL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61OvQmOrRcL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61ofuGnrVLL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 210,
    materialFamily: 'watch',
    source: 'curated',
  },
  {
    id: 'ad-watch-02',
    slug: 'tissot-automatic-watch-dfk5',
    name: "Tissot Ballade Powermatic 48 COSC 30 mm",
    tagline: "Automatic movement in a 30 mm case.",
    description:
      "Looking for a small automatic watch? The 30 mm Ballade has a steel case. Match the Powermatic 48 reference when comparing versions.",
    category: 'watches',
    collection: 'Luxury Watches',
    brand: 'Tissot',
    material: 'Luxury watch',
    features: [
      'Big-ticket luxury watch',
      'Tissot timepiece',
      'Fashion finish for the wrist',
      'Pairs with handbags and jewelry',
    ],
    specs: [
      { label: 'Type', value: 'Automatic watch' },
      { label: 'Brand', value: 'Tissot' },
    ],
    priceHint: 1225,
    asin: 'B0FSG1DFK5',
    searchKeywords: 'Tissot luxury watch women',
    badge: 'Luxury watch',
    images: [
      'https://m.media-amazon.com/images/I/71ZMCmxnWaL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61pjgMLcX-L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81vXeQpIHlL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/9153n84848L._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 213,
    materialFamily: 'watch',
    source: 'curated',
  },
  {
    id: 'ad-watch-03',
    slug: 'versace-chronograph-g8ck',
    name: "Versace Classic Round Chronograph Bracelet Watch",
    tagline: "A round chronograph on a bracelet.",
    description:
      "Choose the round Versace chronograph for a metal bracelet and stopwatch function. Ask for the case diameter to judge the fit on your wrist.",
    category: 'watches',
    collection: 'Luxury Watches',
    brand: 'Versace',
    material: 'Luxury watch',
    features: [
      'Big-ticket luxury watch',
      'Versace timepiece',
      'Fashion finish for the wrist',
      'Pairs with handbags and jewelry',
    ],
    specs: [
      { label: 'Type', value: 'Chronograph' },
      { label: 'Brand', value: 'Versace' },
    ],
    priceHint: 1085,
    asin: 'B0GJ69G8CK',
    searchKeywords: 'Versace luxury watch women',
    badge: 'Luxury watch',
    images: [
      'https://m.media-amazon.com/images/I/71mi-3+kqnL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61lBKSfMVOL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71Vd+Tbqm5L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71tr-PG+AkL._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 216,
    materialFamily: 'watch',
    source: 'curated',
  },
  {
    id: 'ad-watch-04',
    slug: 'rado-automatic-watch-z2m1',
    name: "Rado Centrix Automatic 30 mm, Silver-White Dial",
    tagline: "A silver-white dial with a date window.",
    description:
      "This 30 mm Centrix has an automatic movement and a date window on its silver-white dial. Match the reference to confirm bracelet materials.",
    category: 'watches',
    collection: 'Luxury Watches',
    brand: 'Rado',
    material: 'Luxury watch',
    features: [
      'Big-ticket luxury watch',
      'Rado timepiece',
      'Fashion finish for the wrist',
      'Pairs with handbags and jewelry',
    ],
    specs: [
      { label: 'Type', value: 'Automatic watch' },
      { label: 'Brand', value: 'Rado' },
    ],
    priceHint: 3000,
    asin: 'B0C7ZKZ2M1',
    searchKeywords: 'Rado luxury watch women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/61HZ7b+umZL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71ZB12tMmPL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71Sf1UilFML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71YfKF6ZaoL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 219,
    materialFamily: 'watch',
    source: 'curated',
  },
  {
    id: 'ad-watch-05',
    slug: 'versace-luxury-watch-m7s1',
    name: "Versace Antlia Leather Strap Watch",
    tagline: "A leather strap for a softer fit at the wrist.",
    description:
      "The leather strap gives this Antlia a different fit from the bracelet version. Check the length and buckle position against a watch you own.",
    category: 'watches',
    collection: 'Luxury Watches',
    brand: 'Versace',
    material: 'Luxury watch',
    features: [
      'Big-ticket luxury watch',
      'Versace timepiece',
      'Fashion finish for the wrist',
      'Pairs with handbags and jewelry',
    ],
    specs: [
      { label: 'Type', value: 'Luxury watch' },
      { label: 'Brand', value: 'Versace' },
    ],
    priceHint: 1015,
    asin: 'B0GWX6M7S1',
    searchKeywords: 'Versace luxury watch women',
    badge: 'Luxury watch',
    images: [
      'https://m.media-amazon.com/images/I/61KgjULiqEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51DTCG2VBmL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71tQHG0ccgL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61SDBrg5XAL._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 222,
    materialFamily: 'watch',
    source: 'curated',
  },
  {
    id: 'ad-watch-06',
    slug: 'rado-automatic-watch-341n',
    name: "Rado DiaStar Original Open Heart 30 mm, Yellow Dial",
    tagline: "A yellow dial in an oval case.",
    description:
      "A yellow dial frames a glimpse of the automatic movement. Choose this 30 mm oval DiaStar if you want color and a view of the mechanics.",
    category: 'watches',
    collection: 'Luxury Watches',
    brand: 'Rado',
    material: 'Luxury watch',
    features: [
      'Big-ticket luxury watch',
      'Rado timepiece',
      'Fashion finish for the wrist',
      'Pairs with handbags and jewelry',
    ],
    specs: [
      { label: 'Type', value: 'Automatic watch' },
      { label: 'Brand', value: 'Rado' },
    ],
    priceHint: 1800,
    asin: 'B0F44V341N',
    searchKeywords: 'Rado luxury watch women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71imnW8JpNL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71m9ZWBAgdL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81zpLyipKcL._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 225,
    materialFamily: 'watch',
    source: 'curated',
  },
  {
    id: 'ad-gold-01',
    slug: '18k-gold-chain-necklace-2l6g',
    name: "18K Gold Heart Necklace with Cubic Zirconia",
    tagline: "A cubic zirconia heart in 18K gold.",
    description:
      "Cubic zirconia adds sparkle to an 18K gold heart. Check the chain length against a favorite neckline before choosing this as a gift.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '18K gold',
    features: [
      'Solid gold',
      '18K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Gold chain necklace' },
      { label: 'Karat', value: '18K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 699,
    asin: 'B07Q9Z2L6G',
    searchKeywords: '18K Gold chain necklace solid gold women',
    badge: 'Gold',
    images: [
      'https://m.media-amazon.com/images/I/611bdJjqKQL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51Lzpjpqi6L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61gNNgZ+SxL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/816S-G4brVL._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 48,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-02',
    slug: '18k-rope-chain-1g9x',
    name: "Nuragold 18K Yellow Gold Diamond-Cut Rope, 3 mm",
    tagline: "A 3 mm rope chain with diamond-cut facets.",
    description:
      "The diamond-cut facets catch light along the twisted gold links. Pick the 3 mm rope for a bolder outline than the finer 2 mm version.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '18K gold',
    features: [
      'Solid gold',
      '18K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Rope chain' },
      { label: 'Karat', value: '18K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 1039,
    asin: 'B0BFLT1G9X',
    searchKeywords: '18K Rope chain solid gold women',
    badge: 'Gold',
    images: [
      'https://m.media-amazon.com/images/I/71Lb75zPJhL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81XFp1yTupL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71XyQICodbL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71Pc7la3p1L._AC_SL1000_.jpg',
    ],
    rating: 3.1,
    hue: 49,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-03',
    slug: '14k-box-chain-fvcq',
    name: "Jewelry Affairs 14K Yellow Gold Round Box, 3.4 mm",
    tagline: "A 3.4 mm round box chain in yellow gold.",
    description:
      "Rounded box links give this yellow gold chain a substantial profile. For a pendant, measure the opening against both the chain and its clasp.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Box chain' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 2952,
    asin: 'B00URTFVCQ',
    searchKeywords: '14K Box chain solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71B4qH26dxL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71HK24TbM1L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61SeAZmYM8L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71fmTH58BrL._AC_SL1000_.jpg',
    ],
    rating: 4.8,
    hue: 50,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-04',
    slug: '14k-herringbone-chain-lf26',
    name: "Jewelry Affairs 14K Imperial Herringbone, 4.7 mm",
    tagline: "A flat 4.7 mm chain for an open neckline.",
    description:
      "A flat ribbon of solid yellow gold sits between the slim 3 mm and broad 6 mm styles. Choose 4.7 mm for a distinct line along the collarbone.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Herringbone chain' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 2946,
    asin: 'B003YTLF26',
    searchKeywords: '14K Herringbone chain solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71YOyLB6wEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61omt3U+dXL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71DY43zOY8L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71n4nKDzzuL._AC_SL1000_.jpg',
    ],
    rating: 4.1,
    hue: 51,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-05',
    slug: '18k-rope-chain-7g3j',
    name: "Nuragold 18K Yellow Gold Diamond-Cut Rope, 2 mm",
    tagline: "A slim 2 mm rope with a diamond-cut finish.",
    description:
      "The finer 2 mm rope adds a glint of yellow gold to a layered look. Compare the drop with your other necklaces to keep the twists visible.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '18K gold',
    features: [
      'Solid gold',
      '18K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Rope chain' },
      { label: 'Karat', value: '18K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 530,
    asin: 'B0BFK67G3J',
    searchKeywords: '18K Rope chain solid gold women',
    badge: 'Gold',
    images: [
      'https://m.media-amazon.com/images/I/71RZ3RV5DHL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81bYVims+HL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71exJPEV58L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71EZR0boXdL._AC_SL1000_.jpg',
    ],
    rating: 3.9,
    hue: 52,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-06',
    slug: '14k-herringbone-chain-gmpg',
    name: "Jewelry Affairs 14K Imperial Herringbone, 6 mm",
    tagline: "A wide 6 mm ribbon of yellow gold.",
    description:
      "The wide 6 mm herringbone lays a bold band of solid yellow gold across the neckline. Wear it alone to show off the flat, closely set links.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Herringbone chain' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 3793,
    asin: 'B07F7GGMPG',
    searchKeywords: '14K Herringbone chain solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71YOyLB6wEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71NmITqpkXL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81EZ3u2JnRL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71m-OiLMp7L._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 53,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-07',
    slug: '18k-cuban-link-chain-3gdl',
    name: "Nuragold 18K Solid Yellow Gold Miami Cuban Chain",
    tagline: "Interlocking Miami Cuban links in yellow gold.",
    description:
      "Interlocking Miami Cuban links give solid yellow gold a broad profile. Compare width and length together to judge how it will sit over a collar.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '18K gold',
    features: [
      'Solid gold',
      '18K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Cuban link chain' },
      { label: 'Karat', value: '18K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 4257,
    asin: 'B0DD1Y3GDL',
    searchKeywords: '18K Cuban link chain solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/81n463vdjQL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71kEezeZM6L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/91qsXZ9fsYL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/81NNmTeNr8L._AC_SL1000_.jpg',
    ],
    rating: 4,
    hue: 54,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-08',
    slug: '14k-herringbone-chain-ffhw',
    name: "Jewelry Affairs 14K Imperial Herringbone, 3 mm",
    tagline: "A slim 3 mm herringbone for layering.",
    description:
      "For a narrow ribbon of solid yellow gold, choose the 3 mm Imperial herringbone. Its flat links give a smoother outline than a twisted rope.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Herringbone chain' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 1511,
    asin: 'B003YTFFHW',
    searchKeywords: '14K Herringbone chain solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/71MscxU0xrL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71+xGW7FgEL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71k18TYAzxL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61Irwe5aRJL._AC_SL1000_.jpg',
    ],
    rating: 4.2,
    hue: 55,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-09',
    slug: '10k-wedding-band-y5tz',
    name: "10K Yellow Gold Half-Round Wedding Band, 10 mm",
    tagline: "A wide band with a curved outer face.",
    description:
      "A half-round profile softens the outline of this wide gold band. Try a 10 mm ring sizer to check comfort when you bend your fingers.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '10K gold',
    features: [
      'Solid gold',
      '10K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Wedding band' },
      { label: 'Karat', value: '10K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 963,
    asin: 'B085PYY5TZ',
    searchKeywords: '10K Wedding band solid gold women',
    badge: 'Gold',
    images: [
      'https://m.media-amazon.com/images/I/71TlC0zLn6L._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51jJsd+mWsL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61FTQycfZBL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71dOaJk+E6L._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 56,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-10',
    slug: '14k-wedding-band-g5z2',
    name: "14K White Gold Rolling Ring, Three Bands",
    tagline: "Three polished bands that roll together.",
    description:
      "Three polished white gold bands roll over one another as you move. Check the combined width if you plan to stack this ring with another.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Wedding band' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 1664,
    asin: 'B085T5G5Z2',
    searchKeywords: '14K Wedding band solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/711am5WYwiL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61FTQycfZBL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71dOaJk+E6L._AC_SL1000_.jpg',
    ],
    rating: 4.3,
    hue: 57,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-11',
    slug: '14k-gold-pendant-fpww',
    name: "Houston Diamond District 14K Lab Diamond Pendant",
    tagline: "A lab-grown solitaire in white gold.",
    description:
      "One lab-grown diamond sits in 14K white gold. Compare the stone diameter for your selected carat size to see how large it will look.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Gold pendant' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 1706,
    asin: 'B0F749FPWW',
    searchKeywords: '14K Gold pendant solid gold women',
    badge: 'Big ticket',
    images: [
      'https://m.media-amazon.com/images/I/41nawlyqrnS._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41X8XDGkqML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/41krV7XMFCL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/318lh+n8BlL._AC_SL1000_.jpg',
    ],
    rating: 5,
    hue: 58,
    materialFamily: 'gold',
    source: 'curated',
  },
  {
    id: 'ad-gold-12',
    slug: '14k-box-chain-2aaa',
    name: "Jewelry Affairs 14K Adjustable Box Chain, 22 in",
    tagline: "Adjustable length for different necklines.",
    description:
      "The 1.15 mm yellow gold box chain adjusts up to 22 inches. Shorten it for a higher neckline or leave more space below a second necklace.",
    category: 'gold',
    collection: 'Gold',
    brand: 'Fine Gold',
    material: '14K gold',
    features: [
      'Solid gold',
      '14K gold piece',
      'Big-ticket gold polish',
      'Pairs with handbags and watches',
    ],
    specs: [
      { label: 'Type', value: 'Box chain' },
      { label: 'Karat', value: '14K' },
      { label: 'Metal', value: 'Gold (verify listing)' },
    ],
    priceHint: 1016,
    asin: 'B004EU2AAA',
    searchKeywords: '14K Box chain solid gold women',
    badge: 'Gold',
    images: [
      'https://m.media-amazon.com/images/I/71-AL35GIML._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/61w5KbT7-iL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/51FDd8fjLpL._AC_SL1000_.jpg',
      'https://m.media-amazon.com/images/I/71KXutDYxUL._AC_SL1000_.jpg',
    ],
    rating: 4.4,
    hue: 59,
    materialFamily: 'gold',
    source: 'curated',
  },
{
  "id": "ad-101",
  "slug": "medicube-medicube-capsule-cream-salmon-dna-pdrn",
  "name": "medicube Salmon DNA PDRN Capsule Cream, 55 g",
  "tagline": "1.94 oz (55 g); all skin types",
  "description": "Looking for the capsule texture in medicube’s PDRN range? Choose the 55 g cream jar and compare its ingredient list with the jelly formula.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "medicube",
  "material": "Formula",
  "features": [
    "1.94 oz (55 g); all skin types",
    "medicube skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.94 oz (55 g); all skin types"
    },
    {
      "label": "Brand",
      "value": "medicube"
    }
  ],
  "priceHint": 20,
  "asin": "B0DTKCN3Z4",
  "searchKeywords": "medicube medicube Capsule Cream with Salmon DNA PDRN",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51yJ5VGB3qL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31dsZPChNAL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41IHOOfSdEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41dADRqfQiL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41JAuDlqXyL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Ukz6wITML._AC_SL1500_.jpg"
  ],
  "hue": 40,
  "source": "curated",
},
{
  "id": "ad-102",
  "slug": "revlon-revlon-colorstay-overtime-lipcolor-350-bare-maximum",
  "name": "Revlon ColorStay Overtime Lipcolor 350 Bare Maximum",
  "tagline": "0.07 fl oz (2 ml); available in 30 shades",
  "description": "Bare Maximum is shade 350 in the ColorStay Overtime range. Match the number on your current tube when replacing this 2 mL lip color.",
  "category": "lips",
  "collection": "Lips",
  "brand": "Revlon",
  "material": "Formula",
  "features": [
    "0.07 fl oz (2 ml); available in 30 shades",
    "Revlon lips",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.07 fl oz (2 ml); available in 30 shades"
    },
    {
      "label": "Brand",
      "value": "Revlon"
    }
  ],
  "priceHint": 9,
  "asin": "B001P2JZBC",
  "searchKeywords": "Revlon Revlon ColorStay Overtime Lipcolor, 350 Bare Maximum",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71wkxNs+csL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41bD7R2jKqL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61845mO2MmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/614RzV2g9CL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71135x4290L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61T8y2+k+XL._AC_SL1500_.jpg"
  ],
  "hue": 336,
  "source": "curated",
},
{
  "id": "ad-103",
  "slug": "vanicream-vanicream-daily-facial-moisturizer-lightweight-non-greasy",
  "name": "Vanicream Daily Facial Moisturizer, 3 fl oz",
  "tagline": "3 fl oz; fragrance-free formula for sensitive skin",
  "description": "For sensitive skin and a light finish, Vanicream’s fragrance-free facial moisturizer comes in a 3 fl oz bottle with a non-greasy formula.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "Vanicream",
  "material": "Formula",
  "features": [
    "3 fl oz; fragrance-free formula for sensitive skin",
    "Vanicream skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "3 fl oz; fragrance-free formula for sensitive skin"
    },
    {
      "label": "Brand",
      "value": "Vanicream"
    }
  ],
  "priceHint": 18,
  "asin": "B08BW46XXK",
  "searchKeywords": "Vanicream Vanicream Daily Facial Moisturizer, Lightweight, Non-Greasy, 3 Fl",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61i5bO31JRL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71Y8s0TfNQL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/713H5x493vL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71rM2dG6-JL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71q8s90l5IL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71p6i2555CL._AC_SL1500_.jpg"
  ],
  "hue": 128,
  "source": "curated",
},
{
  "id": "ad-104",
  "slug": "olay-olay-face-moisturizer-regenerist-micro-sculpting-cream",
  "name": "Olay Regenerist Micro-Sculpting Cream Fragrance-Free",
  "tagline": "1.7 oz, fragrance-free",
  "description": "Choose the fragrance-free 1.7 oz jar of Olay Regenerist Micro-Sculpting Cream if you prefer to leave scent out of your daily face routine.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "Olay",
  "material": "Formula",
  "features": [
    "1.7 oz, fragrance-free",
    "Olay skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.7 oz, fragrance-free"
    },
    {
      "label": "Brand",
      "value": "Olay"
    }
  ],
  "priceHint": 24,
  "asin": "B007M81B4M",
  "searchKeywords": "Olay Olay Face Moisturizer, Regenerist Micro-Sculpting Cream for Women,",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41OyGCG8nYL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41kFuJs3D+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51iiOB1ma6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51N3cXWa2cL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51ZYXxKnAHL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/411Sru-xZfL._AC_SL1500_.jpg"
  ],
  "hue": 166,
  "source": "curated",
},
{
  "id": "ad-105",
  "slug": "medicube-medicube-jelly-cream-hyaluronic-acid-long-lasting",
  "name": "medicube Hyaluronic Acid Jelly Cream, 50 mL",
  "tagline": "50 mL jar with a jelly texture.",
  "description": "Prefer a jelly texture over a traditional face cream? This 50 mL medicube formula pairs that distinctive consistency with hyaluronic acid.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "medicube",
  "material": "Formula",
  "features": [
    "1.69 fl.oz (50 ml)",
    "medicube skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.69 fl.oz (50 ml)"
    },
    {
      "label": "Brand",
      "value": "medicube"
    }
  ],
  "priceHint": 15,
  "asin": "B0FPQ3Z16S",
  "searchKeywords": "medicube medicube Jelly Cream with Hyaluronic Acid for Long-lasting",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41xGxXY6AFL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41423dljgfL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41m2YRcG9VL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41vEmsi3f-L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41xVxfFBAjL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41bZPICiCiL._AC_SL1500_.jpg"
  ],
  "hue": 100,
  "source": "curated",
},
{
  "id": "ad-106",
  "slug": "aestura-aestura-atobarrier365-cream-ceramides-80-ml",
  "name": "AESTURA ATOBARRIER365 Ceramide Cream, 80 mL",
  "tagline": "80 mL ceramide cream.",
  "description": "The 80 mL ATOBARRIER365 cream is a generous size for a daily routine. Look for the ceramide cream label when comparing AESTURA formulas.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "AESTURA",
  "material": "Formula",
  "features": [
    "80 mL / 2.70 fl oz",
    "AESTURA skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "80 mL / 2.70 fl oz"
    },
    {
      "label": "Brand",
      "value": "AESTURA"
    }
  ],
  "priceHint": 32,
  "asin": "B09YDCCJBJ",
  "searchKeywords": "AESTURA AESTURA ATOBARRIER365 Cream with Ceramides, 80 ML",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31urAopo7rL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51I1L1p-zyL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/418uLpvb4FL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/4168roMo+FL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51MmS72EnGL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41AB30T2KxL._AC_SL1500_.jpg"
  ],
  "hue": 55,
  "source": "curated",
},
{
  "id": "ad-107",
  "slug": "revlon-revlon-colorstay-pencil-waterproof-eyeliner-202-black",
  "name": "Revlon ColorStay Waterproof Pencil 202 Black Brown",
  "tagline": "Waterproof pencil in Black Brown.",
  "description": "Black Brown gives a softer line than jet black. Choose shade 202 in Revlon’s waterproof, smudge-proof pencil for a dark brown finish.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Revlon",
  "material": "Formula",
  "features": [
    "Waterproof pencil in Black Brown.",
    "Revlon makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "Waterproof pencil in Black Brown."
    },
    {
      "label": "Brand",
      "value": "Revlon"
    }
  ],
  "priceHint": 8,
  "asin": "B000H3I2JG",
  "searchKeywords": "Revlon Revlon ColorStay Pencil Waterproof Eyeliner, 202 Black Brown",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41VGuNER8FL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51vIE7ISF+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/516joFpPtPL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/513BscBm6cL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51Ux0u1aeXL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41L8eAjUKfL._AC_SL1500_.jpg"
  ],
  "hue": 196,
  "source": "curated",
},
{
  "id": "ad-108",
  "slug": "l-oreal-paris-l-oreal-paris-revitalift-triple",
  "name": "L’Oréal Paris Revitalift Triple Power Cream, 50 mL",
  "tagline": "1.7 oz / 50 ml jar; scented (fragrance) formula",
  "description": "This 50 mL Revitalift Triple Power face cream contains fragrance. Check the jar label if you prefer to skip scent in your daily routine.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "L'Oreal Paris",
  "material": "Formula",
  "features": [
    "1.7 oz / 50 ml jar; scented (fragrance) formula",
    "L'Oreal Paris skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.7 oz / 50 ml jar; scented (fragrance) formula"
    },
    {
      "label": "Brand",
      "value": "L'Oreal Paris"
    }
  ],
  "priceHint": 21,
  "asin": "B008EKY8VK",
  "searchKeywords": "L'Oreal Paris L'Oreal Paris Revitalift Triple Power Anti-Aging Face Moisturizer, Pro",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71FNxwqISJL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/417CElRN9WL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41fSnYvDxOL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51c00RFiauL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51Dt8WyfRWL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41MBUS16vlL._AC_SL1500_.jpg"
  ],
  "hue": 56,
  "source": "curated",
},
{
  "id": "ad-109",
  "slug": "purito-purito-oat-calming-gel-cream-sensitive-skin",
  "name": "PURITO Oat Calming Gel Cream, 100 mL",
  "tagline": "100 mL oat gel cream.",
  "description": "PURITO pairs oat with a gel-cream texture in this 100 mL moisturizer for sensitive skin. Consider it if dense creams feel too heavy.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "PURITO",
  "material": "Formula",
  "features": [
    "100 ml / 3.38 fl.oz",
    "PURITO skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "100 ml / 3.38 fl.oz"
    },
    {
      "label": "Brand",
      "value": "PURITO"
    }
  ],
  "priceHint": 17,
  "asin": "B09C1LW874",
  "searchKeywords": "PURITO PURITO Oat Calming Gel Cream for Sensitive Skin,",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41PcJuLnUsL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31fgexFLWmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51sU1kPOZ0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41KzykP-LrL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41ikv8iawbL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41jb0kXNJkL._AC_SL1500_.jpg"
  ],
  "hue": 40,
  "source": "curated",
},
{
  "id": "ad-110",
  "slug": "terra-lotus-terra-lotus-organic-grass-fed-beef",
  "name": "Terra Lotus Unscented Beef Tallow Balm, 2 oz",
  "tagline": "2 Oz (56 g), Unscented",
  "description": "This unscented balm uses grass-fed beef tallow and comes in a 2 oz jar. Choose a plant-based alternative if you avoid animal ingredients.",
  "category": "skincare",
  "collection": "Skincare",
  "brand": "Terra Lotus",
  "material": "Formula",
  "features": [
    "2 Oz (56 g), Unscented",
    "Terra Lotus skincare",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "2 Oz (56 g), Unscented"
    },
    {
      "label": "Brand",
      "value": "Terra Lotus"
    }
  ],
  "priceHint": 20,
  "asin": "B0FFW9SQRW",
  "searchKeywords": "Terra Lotus Terra Lotus Organic Grass-Fed Beef Tallow Balm with Raw",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61G4Ut9ZxmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41V35lzIdaL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51dJDsY1LPL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41-p3tGH3zL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51lg+zcGqoL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41ktQoS2f3L._AC_SL1500_.jpg"
  ],
  "hue": 140,
  "source": "curated",
},
{
  "id": "ad-111",
  "slug": "maybelline-maybelline-color-sensational-lipstick-lip-makeup-cream",
  "name": "Maybelline Color Sensational Pink Wink Lipstick",
  "tagline": "0.15 oz; 22-shade range (Pink Wink is a cool-toned medium pink)",
  "description": "Pink Wink gives a cool, medium pink in a cream finish. Compare the shade in daylight if you usually reach for warmer peach or coral tones.",
  "category": "lips",
  "collection": "Lips",
  "brand": "Maybelline",
  "material": "Formula",
  "features": [
    "0.15 oz; 22-shade range (Pink Wink is a cool-toned medium pink)",
    "Maybelline lips",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.15 oz; 22-shade range (Pink Wink is a cool-toned medium pink)"
    },
    {
      "label": "Brand",
      "value": "Maybelline"
    }
  ],
  "priceHint": 6,
  "asin": "B002LFNOVY",
  "searchKeywords": "Maybelline Maybelline Color Sensational Lipstick, Lip Makeup, Cream Finish,",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71e+4ATg9fL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31uLH6dzeuL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41+wX24Cq4L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51+Tgi+1kEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41SAcWuqRgL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/610-KZ26ZbL._AC_SL1500_.jpg"
  ],
  "hue": 286,
  "source": "curated",
},
{
  "id": "ad-112",
  "slug": "covergirl-covergirl-outlast-all-day-lip-color-moisturizing",
  "name": "COVERGIRL Outlast All-Day Lip Color 140 Good Mauve",
  "tagline": "New Neutrals Shade Collection (7 shades); shade Good Mauve 140",
  "description": "Pick Good Mauve 140 from the New Neutrals range if you like mauve lip color with a separate moisturizing topcoat for touch-ups.",
  "category": "lips",
  "collection": "Lips",
  "brand": "COVERGIRL",
  "material": "Formula",
  "features": [
    "New Neutrals Shade Collection (7 shades); shade Good Mauve 140",
    "COVERGIRL lips",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "New Neutrals Shade Collection (7 shades); shade Good Mauve 140"
    },
    {
      "label": "Brand",
      "value": "COVERGIRL"
    }
  ],
  "priceHint": 9,
  "asin": "B08Q1L93C3",
  "searchKeywords": "COVERGIRL COVERGIRL Outlast All-Day Lip Color with Moisturizing Topcoat,",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31T3HTk4sbL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41VT-j96zSL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31NPgOE5ipL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Ufn5fEV8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41aH9nI2kxL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41gFHK-6BtL._AC_SL1500_.jpg"
  ],
  "hue": 219,
  "source": "curated",
},
{
  "id": "ad-113",
  "slug": "maybelline-maybelline-serum-lipstick-hydrating-lip-makeup-8hrs",
  "name": "Maybelline Serum Lipstick, 0.12 oz",
  "tagline": "0.12 oz; 16 shades total (8 matte, 8 satin)",
  "description": "Decide between a matte finish and a satin sheen before picking a color. Maybelline’s serum lipstick range has eight shades in each finish.",
  "category": "lips",
  "collection": "Lips",
  "brand": "Maybelline",
  "material": "Formula",
  "features": [
    "0.12 oz; 16 shades total (8 matte, 8 satin)",
    "Maybelline lips",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.12 oz; 16 shades total (8 matte, 8 satin)"
    },
    {
      "label": "Brand",
      "value": "Maybelline"
    }
  ],
  "priceHint": 8,
  "asin": "B0FTT9WMD9",
  "searchKeywords": "Maybelline Maybelline Serum Lipstick, Hydrating Lip Makeup with 8HRs",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/217v05i3QNL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31zRI3PKpAL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41aMdOOUqiL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41J+nQ4wpkL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41SOMnYSLgL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41nsFBQOkIL._AC_SL1500_.jpg"
  ],
  "hue": 189,
  "source": "curated",
},
{
  "id": "ad-114",
  "slug": "evpct-evpct-3pcs-dark-red-purple-plum-matte",
  "name": "evpct Matte Liquid Lipstick Trio, Red to Plum",
  "tagline": "3 x 0.21 fl oz (0.63 fl oz total)",
  "description": "Compare deep red, purple and plum in a single matte lip set. Each of the three liquid colors comes in its own 0.21 fl oz tube.",
  "category": "lips",
  "collection": "Lips",
  "brand": "evpct",
  "material": "Formula",
  "features": [
    "3 x 0.21 fl oz (0.63 fl oz total)",
    "evpct lips",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "3 x 0.21 fl oz (0.63 fl oz total)"
    },
    {
      "label": "Brand",
      "value": "evpct"
    }
  ],
  "priceHint": 8,
  "asin": "B0CCDG5NHJ",
  "searchKeywords": "evpct evpct 3Pcs Dark Red Purple Plum Matte Liquid",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/414DFyQyA8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51CHgV29-nL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41mei+hT+5L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41eURb3t5AL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41cbuSYRm3L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51caztlo8jL._AC_SL1500_.jpg"
  ],
  "hue": 343,
  "source": "curated",
},
{
  "id": "ad-115",
  "slug": "lip-bar-lip-bar-nonstop-liquid-matte-lipstick",
  "name": "The Lip Bar Bawse Lady Liquid Matte Lipstick",
  "tagline": "0.24 fl oz liquid matte lipstick; full-coverage, cool deep-red shade",
  "description": "Bawse Lady is a cool deep red with full coverage and a matte finish. Pick this liquid lipstick when you want bold color in place of a sheer tint.",
  "category": "lips",
  "collection": "Lips",
  "brand": "The Lip Bar",
  "material": "Formula",
  "features": [
    "0.24 fl oz liquid matte lipstick; full-coverage, cool deep-red shade",
    "The Lip Bar lips",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.24 fl oz liquid matte lipstick; full-coverage, cool deep-red shade"
    },
    {
      "label": "Brand",
      "value": "The Lip Bar"
    }
  ],
  "priceHint": 13,
  "asin": "B07CKFQXNZ",
  "searchKeywords": "The Lip Bar The Lip Bar Nonstop Liquid Matte Lipstick, Bawse Lady",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41RChju3kSL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51nAAUS3f8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51gcQg8JDhL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51aRI3UFh6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51iU6WzGDRL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41tJ0DP46DL._AC_SL1500_.jpg"
  ],
  "hue": 287,
  "source": "curated",
},
{
  "id": "ad-116",
  "slug": "marc-anthony-marc-anthony-grow-long-detangling-leave",
  "name": "Marc Anthony Grow Long Leave-In Spray, 250 mL",
  "tagline": "8.4 fl oz / 250 ml bottle; sulfate-free leave-in spray for dry, damaged hair",
  "description": "Add a detangling step after washing with this sulfate-free leave-in conditioner. The 250 mL spray is designed for dry or damaged hair.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Marc Anthony",
  "material": "Formula",
  "features": [
    "8.4 fl oz / 250 ml bottle; sulfate-free leave-in spray for dry, damaged hair",
    "Marc Anthony hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "8.4 fl oz / 250 ml bottle; sulfate-free leave-in spray for dry, damaged hair"
    },
    {
      "label": "Brand",
      "value": "Marc Anthony"
    }
  ],
  "priceHint": 9,
  "asin": "B076FHJ3K5",
  "searchKeywords": "Marc Anthony Marc Anthony Grow Long, Detangling Leave-In Hair Conditioner Spray",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31TxB3aIcKL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51a8LTETmdL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51UhvSDOjOL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41UfA8l-aGL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51zK0fUbFpL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51tBg5YP2EL._AC_SL1500_.jpg"
  ],
  "hue": 293,
  "source": "curated",
},
{
  "id": "ad-117",
  "slug": "essence-essence-lash-princess-false-lash-effect-mascara",
  "name": "essence Lash Princess False Lash Effect Black",
  "tagline": "0.4 fl oz, shade Black",
  "description": "Choose the 0.4 fl oz Black tube for the original False Lash Effect look. If you need waterproof wear, check for that label before ordering.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "essence",
  "material": "Formula",
  "features": [
    "0.4 fl oz, shade Black",
    "essence makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.4 fl oz, shade Black"
    },
    {
      "label": "Brand",
      "value": "essence"
    }
  ],
  "priceHint": 5,
  "asin": "B00T0C9XRK",
  "searchKeywords": "essence essence Lash Princess False Lash Effect Mascara",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71JKC7rsK2L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/615WoYgkXlL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71s8+011n+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71-331-m+NL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/715+7t+0+NL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61H8Gy0K13L._AC_SL1500_.jpg"
  ],
  "hue": 56,
  "source": "curated",
},
{
  "id": "ad-118",
  "slug": "native-native-coconut-vanilla-shampoo-conditioner",
  "name": "Native Coconut & Vanilla Shampoo and Conditioner",
  "tagline": "16.5 fl oz each (2-pack), scent Coconut & Vanilla",
  "description": "Both 16.5 fl oz bottles carry the sweet coconut and vanilla scent. Choose this matching shampoo and conditioner if you enjoy a scented wash.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Native",
  "material": "Formula",
  "features": [
    "16.5 fl oz each (2-pack), scent Coconut & Vanilla",
    "Native hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "16.5 fl oz each (2-pack), scent Coconut & Vanilla"
    },
    {
      "label": "Brand",
      "value": "Native"
    }
  ],
  "priceHint": 22,
  "asin": "B0BBBSMV94",
  "searchKeywords": "Native Native Coconut & Vanilla Shampoo and Conditioner",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71r9Zwpw9lL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41P2y3wsrJL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41xk9FMwt6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41TNkdVw3lL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51IDaOk3yPL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51i+HcHymxL._AC_SL1500_.jpg"
  ],
  "hue": 328,
  "source": "curated",
},
{
  "id": "ad-119",
  "slug": "wavytalk-wavytalk-thermal-brush-1-5-heated-round",
  "name": "Wavytalk Thermal Round Brush, 1.5 in",
  "tagline": "1.5 inch barrel, 5 heat settings (300-420°F), dry hair only",
  "description": "Use this heated round brush on dry hair to shape the ends. Its 1.5-inch barrel and five heat settings suit styling after blow-drying.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Wavytalk",
  "material": "Formula",
  "features": [
    "1.5 inch barrel, 5 heat settings (300-420°F), dry hair only",
    "Wavytalk tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.5 inch barrel, 5 heat settings (300-420°F), dry hair only"
    },
    {
      "label": "Brand",
      "value": "Wavytalk"
    }
  ],
  "priceHint": 50,
  "asin": "B0CQSNXLJR",
  "searchKeywords": "Wavytalk Wavytalk Thermal Brush 1.5″ Heated Round Brush for",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31hHjN8nIfL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41EbcjEbaAL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51bwuC2zGJL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41CjpWosi1L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51H9Wz+BRJL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51reinvMINL._AC_SL1500_.jpg"
  ],
  "hue": 135,
  "source": "curated",
},
{
  "id": "ad-120",
  "slug": "tresemm-tresemm-rich-moisture-shampoo-conditioner-set",
  "name": "TRESemmé Rich Moisture Shampoo and Conditioner",
  "tagline": "16.5 oz each (2-pack), Rich Moisture with hyaluronic acid, scented",
  "description": "The Rich Moisture duo pairs a scented shampoo and conditioner with hyaluronic acid. Each bottle holds 16.5 oz for a matching wash routine.",
  "category": "hair",
  "collection": "Hair",
  "brand": "TRESemmé",
  "material": "Formula",
  "features": [
    "16.5 oz each (2-pack), Rich Moisture with hyaluronic acid, scented",
    "TRESemmé hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "16.5 oz each (2-pack), Rich Moisture with hyaluronic acid, scented"
    },
    {
      "label": "Brand",
      "value": "TRESemmé"
    }
  ],
  "priceHint": 11,
  "asin": "B0DXQFGJBJ",
  "searchKeywords": "TRESemmé TRESemmé Rich Moisture Shampoo & Conditioner Set",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61Ljn+yI7rL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41jnDzWe3aL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41fUoySZDEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41famlOC2mL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41KJn3fGk1L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51+rHG4OHxL._AC_SL1500_.jpg"
  ],
  "hue": 343,
  "source": "curated",
},
{
  "id": "ad-121",
  "slug": "pantene-pantene-shampoo-conditioner-set-daily-moisture-renewal",
  "name": "Pantene Daily Moisture Renewal Wash Duo",
  "tagline": "52.8 fl oz total, for dry, color-treated, straight-to-curly hair",
  "description": "For dry or color-treated hair, Pantene pairs shampoo and conditioner in a 52.8 fl oz set. The total covers both bottles together.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Pantene",
  "material": "Formula",
  "features": [
    "52.8 fl oz total, for dry, color-treated, straight-to-curly hair",
    "Pantene hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "52.8 fl oz total, for dry, color-treated, straight-to-curly hair"
    },
    {
      "label": "Brand",
      "value": "Pantene"
    }
  ],
  "priceHint": 19,
  "asin": "B0GPDP1NQ1",
  "searchKeywords": "Pantene Pantene Shampoo & Conditioner Set, Daily Moisture Renewal",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41xHMjCq+VL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41CWuo70MbL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/416trCC9kRL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51RL71tYVVL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51WHBL8dyLL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/410t0Xm2eAL._AC_SL1500_.jpg"
  ],
  "hue": 1,
  "source": "curated",
},
{
  "id": "ad-122",
  "slug": "e-l-f-e-l-f-instant-lift",
  "name": "e.l.f. Instant Lift Brow Pencil in Blonde",
  "tagline": "0.01 oz, shade Blonde",
  "description": "The Blonde shade suits lighter brows and a subtle outline. Check the pencil color against your brow hairs if your roots are darker.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "e.l.f.",
  "material": "Formula",
  "features": [
    "0.01 oz, shade Blonde",
    "e.l.f. makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.01 oz, shade Blonde"
    },
    {
      "label": "Brand",
      "value": "e.l.f."
    }
  ],
  "priceHint": 4,
  "asin": "B07PBQZ3KF",
  "searchKeywords": "e.l.f. e.l.f. Instant Lift Brow Pencil",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51q4yBqcL0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/21gS93bwlaL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41svnMgbFuL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41e6eUbPGdL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51gcPpWsPkL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41mxl-DgdiL._AC_SL1500_.jpg"
  ],
  "hue": 303,
  "source": "curated",
},
{
  "id": "ad-123",
  "slug": "l-oreal-paris-l-oreal-paris-elvive-hyaluron",
  "name": "L’Oréal Paris Elvive Hyaluron Plump Wash Duo",
  "tagline": "53 Fl Oz, for dry/dehydrated hair",
  "description": "This shampoo and conditioner set for dry hair totals 53 fl oz. Compare that combined volume with your usual bottles before stocking up.",
  "category": "hair",
  "collection": "Hair",
  "brand": "L'Oreal Paris",
  "material": "Formula",
  "features": [
    "53 Fl Oz, for dry/dehydrated hair",
    "L'Oreal Paris hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "53 Fl Oz, for dry/dehydrated hair"
    },
    {
      "label": "Brand",
      "value": "L'Oreal Paris"
    }
  ],
  "priceHint": 17,
  "asin": "B0BJNX6R5X",
  "searchKeywords": "L'Oreal Paris L'Oreal Paris Elvive Hyaluron Plump Shampoo and Conditioner Set",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41AjF9pPPpL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51GcDXZUNwL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/4156GuRKlOL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41d-ytaicmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41j1JmaM1dL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/417cJB+ndDL._AC_SL1500_.jpg"
  ],
  "hue": 213,
  "source": "curated",
},
{
  "id": "ad-124",
  "slug": "l-or-al-paris-l-or-al-paris",
  "name": "L’Oréal Voluminous Original Mascara, Blackest Black",
  "tagline": "0.28 fl. oz., Blackest Black shade",
  "description": "Blackest Black is the shade to look for when you want a dark lash line. This 0.28 fl oz tube is the Voluminous Original formula.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "L'Oréal Paris",
  "material": "Formula",
  "features": [
    "0.28 fl. oz., Blackest Black shade",
    "L'Oréal Paris makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.28 fl. oz., Blackest Black shade"
    },
    {
      "label": "Brand",
      "value": "L'Oréal Paris"
    }
  ],
  "priceHint": 9,
  "asin": "B004BIZ0PM",
  "searchKeywords": "L'Oréal Paris L'Oréal Paris Voluminous Original Mascara",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61vuiK6d7RL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31-ICBRxi9L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41mKiTE2CCL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51QbebbD3EL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51S5ycthWNL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/510AYIaKo0L._AC_SL1500_.jpg"
  ],
  "hue": 346,
  "source": "curated",
},
{
  "id": "ad-125",
  "slug": "l-oreal-paris-l-oreal-paris-everpure-moisture",
  "name": "L’Oréal Paris EverPure Moisture Wash Duo",
  "tagline": "17 fl oz set, rosemary botanicals scent",
  "description": "A rosemary scent runs through this EverPure Moisture shampoo and conditioner set. Choose the 17 fl oz pair if you enjoy herbal notes.",
  "category": "hair",
  "collection": "Hair",
  "brand": "L'Oreal Paris",
  "material": "Formula",
  "features": [
    "17 fl oz set, rosemary botanicals scent",
    "L'Oreal Paris hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "17 fl oz set, rosemary botanicals scent"
    },
    {
      "label": "Brand",
      "value": "L'Oreal Paris"
    }
  ],
  "priceHint": 18,
  "asin": "B07QC43BXB",
  "searchKeywords": "L'Oreal Paris L'Oreal Paris EverPure Moisture Shampoo and Conditioner Set",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/816UeZMogrL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41MUzj8r4RL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51G7xUxYSNL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41dEpS1kxKL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51J9x0Eb1HL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51DzXaqtrkL._AC_SL1500_.jpg"
  ],
  "hue": 263,
  "source": "curated",
},
{
  "id": "ad-126",
  "slug": "ouai-ouai-fine-hair-shampoo-conditioner-set",
  "name": "OUAI Fine Hair Shampoo and Conditioner Set",
  "tagline": "10 oz, Fine Hair (volumizing) formula, sulfate-free",
  "description": "OUAI’s sulfate-free Fine Hair duo focuses on volume. Choose this shampoo and conditioner pairing if heavier formulas leave your roots flat.",
  "category": "hair",
  "collection": "Hair",
  "brand": "OUAI",
  "material": "Formula",
  "features": [
    "10 oz, Fine Hair (volumizing) formula, sulfate-free",
    "OUAI hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "10 oz, Fine Hair (volumizing) formula, sulfate-free"
    },
    {
      "label": "Brand",
      "value": "OUAI"
    }
  ],
  "priceHint": 64,
  "asin": "B084ZWKJ8S",
  "searchKeywords": "OUAI OUAI Fine Hair Shampoo and Conditioner Set",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51JfDGJYNvL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31zllzE+acL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/418MYa7oXnL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41lu01OgfyL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41XQfcpxiuL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41tnukO+GQL._AC_SL1500_.jpg"
  ],
  "hue": 100,
  "source": "curated",
},
{
  "id": "ad-127",
  "slug": "grande-cosmetics-grande-cosmetics-grandelash-md-lash-enhancing",
  "name": "GrandeLASH-MD Lash Serum, 1 mL Starter",
  "tagline": "1 mL, 6-week starter supply",
  "description": "The 1 mL GrandeLASH-MD starter contains a six-week supply. Check the size before ordering if you usually buy the three-month serum.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Grande Cosmetics",
  "material": "Formula",
  "features": [
    "1 mL, 6-week starter supply",
    "Grande Cosmetics makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1 mL, 6-week starter supply"
    },
    {
      "label": "Brand",
      "value": "Grande Cosmetics"
    }
  ],
  "priceHint": 36,
  "asin": "B082WZTJV5",
  "searchKeywords": "Grande Cosmetics Grande Cosmetics GrandeLASH-MD Lash Enhancing Serum",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71Whd2okyBL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41y2Yw6zsML._AC_SL1500_.jpg"
  ],
  "hue": 257,
  "source": "curated",
},
{
  "id": "ad-128",
  "slug": "wet-n-wild-wet-n-wild-mega-last",
  "name": "wet n wild Breakup Proof Gel Liner in Blackest Black",
  "tagline": "Blackest Black shade, 16-hour wear, waterproof satin gel finish",
  "description": "The retractable Mega Last gel eyeliner leaves a satin edge along the lashes. Choose Blackest Black for a deep waterproof line.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "wet n wild",
  "material": "Formula",
  "features": [
    "Blackest Black shade, 16-hour wear, waterproof satin gel finish",
    "wet n wild makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "Blackest Black shade, 16-hour wear, waterproof satin gel finish"
    },
    {
      "label": "Brand",
      "value": "wet n wild"
    }
  ],
  "priceHint": 2,
  "asin": "B082YPRCMM",
  "searchKeywords": "wet n wild wet n wild Mega Last Breakup Proof Waterproof Retractable Gel",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71+f2s7pQ8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81f8eP1jNmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61P5wB+7D9L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61XFm3V9p9L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61c5iQfE-xL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61JLhiKMnJL._AC_SL1500_.jpg"
  ],
  "hue": 238,
  "source": "curated",
},
{
  "id": "ad-129",
  "slug": "dyson-dyson-supersonic-origin-hair-dryer",
  "name": "Dyson Supersonic Origin Hair Dryer",
  "tagline": "1600 W dryer with four heat settings and a styling concentrator.",
  "description": "The 1,600-watt Supersonic Origin pairs four heat settings with one styling concentrator. Check the kit if you also use a diffuser.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Dyson",
  "material": "Formula",
  "features": [
    "1600 W dryer with four heat settings and a styling concentrator.",
    "Dyson tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1600 W dryer with four heat settings and a styling concentrator."
    },
    {
      "label": "Brand",
      "value": "Dyson"
    }
  ],
  "priceHint": 400,
  "asin": "B0CF391P2L",
  "searchKeywords": "Dyson Dyson Supersonic Origin Hair Dryer",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/21lAYHS+jnL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41C6SuIS2GL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41I-H1wxT2L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51p2Wq2TXlL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31wrhxbT1PL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31roLRA-SIL._AC_SL1500_.jpg"
  ],
  "hue": 309,
  "source": "curated",
},
{
  "id": "ad-130",
  "slug": "mielle-organics-mielle-organics-rosemary-mint-hair-oil",
  "name": "Mielle Rosemary Mint Hair Oil with Biotin, 2 oz",
  "tagline": "2 oz, rosemary mint scent",
  "description": "Rosemary and mint give this Mielle Organics hair oil an herbal scent. The 2 oz bottle suits anyone who enjoys a minty finish.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Mielle Organics",
  "material": "Formula",
  "features": [
    "2 oz, rosemary mint scent",
    "Mielle Organics hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "2 oz, rosemary mint scent"
    },
    {
      "label": "Brand",
      "value": "Mielle Organics"
    }
  ],
  "priceHint": 9,
  "asin": "B07N7PK9QK",
  "searchKeywords": "Mielle Organics Mielle Organics Rosemary Mint Hair Oil with Biotin",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31Us-DA-ysL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51BbEmWHvEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51SSaP8TioL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51KWFL3cMUL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51Su3po7+cL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Jhf6OLMzL._AC_SL1500_.jpg"
  ],
  "hue": 308,
  "source": "curated",
},
{
  "id": "ad-131",
  "slug": "chi-chi-original-1-ceramic-hair-straightener-flat",
  "name": "CHI Original 1-Inch Ceramic Flat Iron",
  "tagline": "1 inch ceramic floating plates, fixed heat setting with analog on/off switch",
  "description": "The CHI Original has floating ceramic plates and a simple on-off switch. Its fixed temperature leaves no room to dial down the heat.",
  "category": "tools",
  "collection": "Tools",
  "brand": "CHI",
  "material": "Formula",
  "features": [
    "1 inch ceramic floating plates, fixed heat setting with analog on/off switch",
    "CHI tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1 inch ceramic floating plates, fixed heat setting with analog on/off switch"
    },
    {
      "label": "Brand",
      "value": "CHI"
    }
  ],
  "priceHint": 44,
  "asin": "B0009V1YR8",
  "searchKeywords": "CHI CHI Original 1\" Ceramic Hair Straightener Flat Iron",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31ZJhAoNM7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41-oo8RXoKL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41co-2flivL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41E4cElJF4L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51cHIKv+l+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41sIMhviBcL._AC_SL1500_.jpg"
  ],
  "hue": 116,
  "source": "curated",
},
{
  "id": "ad-132",
  "slug": "babylisspro-babylisspro-nano-titanium-mini-flat-iron-hair",
  "name": "BaBylissPRO Nano Titanium Mini Flat Iron",
  "tagline": "0.5-inch plates, single 430°F heat setting",
  "description": "Half-inch plates let you work on small sections around a fringe. The Nano Titanium Mini runs at a single temperature of 430°F.",
  "category": "tools",
  "collection": "Tools",
  "brand": "BaBylissPRO",
  "material": "Formula",
  "features": [
    "0.5-inch plates, single 430°F heat setting",
    "BaBylissPRO tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.5-inch plates, single 430°F heat setting"
    },
    {
      "label": "Brand",
      "value": "BaBylissPRO"
    }
  ],
  "priceHint": 45,
  "asin": "B075LMF5NF",
  "searchKeywords": "BaBylissPRO BaBylissPRO Nano Titanium Mini Flat Iron Hair Straightener",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61iXmf+r-XL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31sTcYd64sL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41laaeYHisL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41l8anklWbL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41DDSXFfbbL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41pGozavTuL._AC_SL1500_.jpg"
  ],
  "hue": 339,
  "source": "curated",
},
{
  "id": "ad-133",
  "slug": "eos-eos-cashmere-body-mist-vanilla",
  "name": "eos Vanilla Cashmere Body Mist, 6 fl oz",
  "tagline": "6 fl oz, Vanilla Cashmere scent",
  "description": "If you already wear sweet vanilla lotion, this eos mist keeps the scent consistent. The 6 fl oz bottle holds a gourmand vanilla blend.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "eos",
  "material": "Formula",
  "features": [
    "6 fl oz, Vanilla Cashmere scent",
    "eos fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "6 fl oz, Vanilla Cashmere scent"
    },
    {
      "label": "Brand",
      "value": "eos"
    }
  ],
  "priceHint": 13,
  "asin": "B0FM2CCBS1",
  "searchKeywords": "eos eos Cashmere Body Mist- Vanilla",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61a3jzoKtmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31EcShcZyVL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31uscCI1Q4L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41WFgTIxIJL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51qzuQqUF2L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41NE0LmU00L._AC_SL1500_.jpg"
  ],
  "hue": 289,
  "source": "curated",
},
{
  "id": "ad-134",
  "slug": "sol-de-janeiro-sol-de-janeiro-cheirosa-40",
  "name": "Sol de Janeiro Cheirosa 40 Hair and Body Mist",
  "tagline": "240 ml/8.1 fl oz, scent Cheirosa 40 (amber plum, jasmine & vanilla)",
  "description": "Amber plum, jasmine and vanilla give Cheirosa 40 a sweet floral profile. This 240 mL bottle holds 8.1 fl oz of hair and body mist.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Sol de Janeiro",
  "material": "Formula",
  "features": [
    "240 ml/8.1 fl oz, scent Cheirosa 40 (amber plum, jasmine & vanilla)",
    "Sol de Janeiro fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "240 ml/8.1 fl oz, scent Cheirosa 40 (amber plum, jasmine & vanilla)"
    },
    {
      "label": "Brand",
      "value": "Sol de Janeiro"
    }
  ],
  "priceHint": 39,
  "asin": "B099T9WLZX",
  "searchKeywords": "Sol de Janeiro Sol de Janeiro Cheirosa 40 Hair & Body Fragrance Mist",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31NTex5B-WL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41pMl5a8pfL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/418JKokckUL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41NosUnCn1L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51ET0keRAgL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/510QUsJDZ+L._AC_SL1500_.jpg"
  ],
  "hue": 213,
  "source": "curated",
},
{
  "id": "ad-135",
  "slug": "bella-vita-luxury-bellavita-luxury-honey-oud-eau",
  "name": "Bella Vita Luxury Honey Oud Eau de Parfum",
  "tagline": "100 ml (3.4 fl oz), scent Honey Oud",
  "description": "Honey Oud pairs a sweet gourmand character with oud. Try a sample first if you usually wear dry woods before committing to 100 mL.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Bella Vita Luxury",
  "material": "Formula",
  "features": [
    "100 ml (3.4 fl oz), scent Honey Oud",
    "Bella Vita Luxury fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "100 ml (3.4 fl oz), scent Honey Oud"
    },
    {
      "label": "Brand",
      "value": "Bella Vita Luxury"
    }
  ],
  "priceHint": 21,
  "asin": "B09X5BQ969",
  "searchKeywords": "Bella Vita Luxury Bella Vita Luxury Bellavita Luxury Honey Oud Eau de Parfum",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61XgBmBmp3L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31e79e6dvCL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41xgUHfM5fL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51u552tCElL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51VKMUkjD2L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/4162dV1SlaL._AC_SL1500_.jpg"
  ],
  "hue": 9,
  "source": "curated",
},
{
  "id": "ad-136",
  "slug": "bodycology-bodycology-long-lasting-fragrance-body-mist-cherry",
  "name": "Bodycology Cherry Blossom Body Mist, 8 fl oz",
  "tagline": "8 fl oz, Cherry Blossom floral scent",
  "description": "Bodycology Cherry Blossom leans sweet and floral. The 8 fl oz mist makes sense for someone who already enjoys soft blossom scents.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Bodycology",
  "material": "Formula",
  "features": [
    "8 fl oz, Cherry Blossom floral scent",
    "Bodycology fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "8 fl oz, Cherry Blossom floral scent"
    },
    {
      "label": "Brand",
      "value": "Bodycology"
    }
  ],
  "priceHint": 5,
  "asin": "B0D23654ZR",
  "searchKeywords": "Bodycology Bodycology Long-Lasting Fragrance Body Mist, Cherry Blossom, 8",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31TL-nMxyCL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31Z2Brdx9IL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51wMPJjPTwL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41yCUJW3OZL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41DLPNwkr0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/411FdEQnwPL._AC_SL1500_.jpg"
  ],
  "hue": 351,
  "source": "curated",
},
{
  "id": "ad-137",
  "slug": "dossier-dossier-ambery-saffron-inspired-by-baccarat-rouge",
  "name": "Dossier Ambery Saffron, 50 mL",
  "tagline": "50 mL amber fragrance with saffron and woody notes.",
  "description": "Saffron, amber wood and leather shape this unisex Dossier scent. Sample it if you like a leather accent in a warm, woody fragrance.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Dossier",
  "material": "Formula",
  "features": [
    "50 mL amber fragrance with saffron and woody notes.",
    "Dossier fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "50 mL amber fragrance with saffron and woody notes."
    },
    {
      "label": "Brand",
      "value": "Dossier"
    }
  ],
  "priceHint": 39,
  "asin": "B0BZD3PQVZ",
  "searchKeywords": "Dossier Dossier Ambery Saffron - Inspired by Baccarat Rouge",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31+vpMYq2pL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41sI6Cq1jOL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/311X-Tpe30L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31PA2xv-0ZL._AC_SL1500_.jpg"
  ],
  "hue": 215,
  "source": "curated",
},
{
  "id": "ad-138",
  "slug": "victoria-s-secret-victoria-s-secret-body-fragrance",
  "name": "Victoria’s Secret Pure Seduction Body Mist",
  "tagline": "8.4 fl oz fruity floral mist with plum and freesia.",
  "description": "Pure Seduction brings red plum and casaba melon together with freesia. This 8.4 fl oz body mist suits a taste for fruity florals.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Victoria's Secret",
  "material": "Formula",
  "features": [
    "8.4 fl oz fruity floral mist with plum and freesia.",
    "Victoria's Secret fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "8.4 fl oz fruity floral mist with plum and freesia."
    },
    {
      "label": "Brand",
      "value": "Victoria's Secret"
    }
  ],
  "priceHint": 17,
  "asin": "B0HGHFP1JC",
  "searchKeywords": "Victoria's Secret Victoria's Secret Body Fragrance Mist, Pure Seduction",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/614fdJMoZ+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31+3V7VOS0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31r8YkuyQDL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41INfk2bInL._AC_SL1500_.jpg"
  ],
  "hue": 48,
  "source": "curated",
},
{
  "id": "ad-139",
  "slug": "victoria-s-secret-victoria-s-secret-bombshell-summer",
  "name": "Victoria’s Secret Bombshell Summer Mist",
  "tagline": "8.4 fl oz, scent Bombshell Summer",
  "description": "Look for “Summer” on the bottle if you want this fruity floral edition of Bombshell. This is the 8.4 fl oz fragrance mist.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Victoria's Secret",
  "material": "Formula",
  "features": [
    "8.4 fl oz, scent Bombshell Summer",
    "Victoria's Secret fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "8.4 fl oz, scent Bombshell Summer"
    },
    {
      "label": "Brand",
      "value": "Victoria's Secret"
    }
  ],
  "priceHint": 68,
  "asin": "B0C2PRWWRJ",
  "searchKeywords": "Victoria's Secret Victoria's Secret Bombshell Summer Scented Fragrance Mist",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31kcS3IMx6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71D84gWR2JL._AC_SL1500_.jpg"
  ],
  "hue": 127,
  "source": "curated",
},
{
  "id": "ad-140",
  "slug": "dime-beauty-dime-beauty-7-summers-perfume-women",
  "name": "DIME Beauty 7 Summers Eau de Toilette, 50 mL",
  "tagline": "1.7 oz / 50 ml, Eau de Toilette (EDT), hypoallergenic",
  "description": "Check the concentration when comparing bottles of 7 Summers. This DIME Beauty fragrance comes as a 50 mL eau de toilette.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "DIME Beauty",
  "material": "Formula",
  "features": [
    "1.7 oz / 50 ml, Eau de Toilette (EDT), hypoallergenic",
    "DIME Beauty fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.7 oz / 50 ml, Eau de Toilette (EDT), hypoallergenic"
    },
    {
      "label": "Brand",
      "value": "DIME Beauty"
    }
  ],
  "priceHint": 43,
  "asin": "B0B1LC8W79",
  "searchKeywords": "DIME Beauty DIME Beauty 7 Summers Perfume for Women",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31phkB0MG1L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41zg8H8GzYL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41fdhPrPMNL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41x5cRCcR+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41rOLmJ1lTL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31nGbsKA24L._AC_SL1500_.jpg"
  ],
  "hue": 117,
  "source": "curated",
},
{
  "id": "ad-141",
  "slug": "dossier-dossier-ambery-vanilla-women-edp",
  "name": "Dossier Ambery Vanilla Eau de Parfum, 50 mL",
  "tagline": "1.7 fl oz (50 ml), scent Ambery Vanilla",
  "description": "Dossier Ambery Vanilla is a sweet gourmand perfume for anyone who likes dessert scents. This bottle holds 50 mL of eau de parfum.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Dossier",
  "material": "Formula",
  "features": [
    "1.7 fl oz (50 ml), scent Ambery Vanilla",
    "Dossier fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.7 fl oz (50 ml), scent Ambery Vanilla"
    },
    {
      "label": "Brand",
      "value": "Dossier"
    }
  ],
  "priceHint": 23,
  "asin": "B0BZDZJDTG",
  "searchKeywords": "Dossier Dossier Ambery Vanilla - Women EDP",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61636Y+k6XL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31jkvDaRYfL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41NZTBrBCEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/411WSvFQAmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Dj3XMVGOL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31UQtt3VWhL._AC_SL1500_.jpg"
  ],
  "hue": 52,
  "source": "curated",
},
{
  "id": "ad-142",
  "slug": "phlur-phlur-body-mist-discovery-set-of-5",
  "name": "PHLUR Body Mist Discovery Set of Five",
  "tagline": "1 fl oz each, 5 scents: Vanilla Skin, Beach Skin, Heavy Cream, Matcha Milk & Paradise Nectar",
  "description": "Compare Vanilla Skin, Beach Skin, Heavy Cream, Matcha Milk and Paradise Nectar in five 1 fl oz mists before choosing a full bottle.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "PHLUR",
  "material": "Formula",
  "features": [
    "1 fl oz each, 5 scents: Vanilla Skin, Beach Skin, Heavy Cream, Matcha Milk & Paradise Nectar",
    "PHLUR fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1 fl oz each, 5 scents: Vanilla Skin, Beach Skin, Heavy Cream, Matcha Milk & Paradise Nectar"
    },
    {
      "label": "Brand",
      "value": "PHLUR"
    }
  ],
  "priceHint": 42,
  "asin": "B0H46JTHT9",
  "searchKeywords": "PHLUR PHLUR Body Mist Discovery Set of 5",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61pemfEi5IL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61YjP2agGJL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61iCCzXW9NL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41VhAbAVciL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41AK-k2tL1L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41oJarogvKL._AC_SL1500_.jpg"
  ],
  "hue": 261,
  "source": "curated",
},
{
  "id": "ad-143",
  "slug": "k18-k18-leave-in-molecular-repair-hair-mask",
  "name": "K18 Leave-In Molecular Repair Hair Mask, 50 mL",
  "tagline": "50 mL leave-in treatment with a four-minute wait.",
  "description": "K18’s peptide mask adds a four-minute pause to wash day. The leave-in format suits bleached or color-treated hair routines.",
  "category": "hair",
  "collection": "Hair",
  "brand": "K18",
  "material": "Formula",
  "features": [
    "50 mL leave-in treatment with a four-minute wait.",
    "K18 hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "50 mL leave-in treatment with a four-minute wait."
    },
    {
      "label": "Brand",
      "value": "K18"
    }
  ],
  "priceHint": 29,
  "asin": "B0961ZS96M",
  "searchKeywords": "K18 K18 Leave-In Molecular Repair Hair Mask",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/710BX5Vlu9L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41dsFtkmj6L._AC_SL1500_.jpg"
  ],
  "hue": 22,
  "source": "curated",
},
{
  "id": "ad-144",
  "slug": "cerave-cerave-gentle-hydrating-shampoo-hyaluronic-acid-hair",
  "name": "CeraVe Gentle Hydrating Shampoo, 12 fl oz",
  "tagline": "12 fl oz, fragrance-free/unscented formula",
  "description": "CeraVe pairs hyaluronic acid with a fragrance-free shampoo formula. Pick the 12 fl oz bottle if you prefer an unscented wash.",
  "category": "hair",
  "collection": "Hair",
  "brand": "CeraVe",
  "material": "Formula",
  "features": [
    "12 fl oz, fragrance-free/unscented formula",
    "CeraVe hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "12 fl oz, fragrance-free/unscented formula"
    },
    {
      "label": "Brand",
      "value": "CeraVe"
    }
  ],
  "priceHint": 9,
  "asin": "B0DV42H38H",
  "searchKeywords": "CeraVe CeraVe Gentle Hydrating Shampoo with Hyaluronic Acid for",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71U5J4gT4qL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71n5oH45RjL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71Q-fF7W7nL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/711Lq5Yg2YL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71o-c9QjL8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71uWcI0-uDL._AC_SL1500_.jpg"
  ],
  "hue": 161,
  "source": "curated",
},
{
  "id": "ad-145",
  "slug": "herbal-essences-herbal-essences-shampoo-conditioner-set-rose",
  "name": "Herbal Essences Rose Hips Shampoo and Conditioner",
  "tagline": "29.2 fl oz each (2-pack), rose hips scent",
  "description": "This rose-scented set includes two 29.2 fl oz bottles, one each of shampoo and conditioner. Allow space for both on the shower shelf.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Herbal Essences",
  "material": "Formula",
  "features": [
    "29.2 fl oz each (2-pack), rose hips scent",
    "Herbal Essences hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "29.2 fl oz each (2-pack), rose hips scent"
    },
    {
      "label": "Brand",
      "value": "Herbal Essences"
    }
  ],
  "priceHint": 21,
  "asin": "B086S4Q7JH",
  "searchKeywords": "Herbal Essences Herbal Essences Shampoo & Conditioner Set, Rose Hips -",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71rA9Nq-rFL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81jre+Jf-uL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81Oblef7B0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71NrQaP16dL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51i3YLQncNL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/614kxeB-6uL._AC_SL1500_.jpg"
  ],
  "hue": 341,
  "source": "curated",
},
{
  "id": "ad-146",
  "slug": "conair-conair-curling-iron-brush-short-hair-nylon",
  "name": "Conair ¾-Inch Curling Brush for Short Hair",
  "tagline": "¾-in barrel, 25 heat settings",
  "description": "A narrow barrel wrapped in nylon bristles helps catch shorter layers. This Conair curling brush gives you 25 heat settings to choose from.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Conair",
  "material": "Formula",
  "features": [
    "¾-in barrel, 25 heat settings",
    "Conair tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "¾-in barrel, 25 heat settings"
    },
    {
      "label": "Brand",
      "value": "Conair"
    }
  ],
  "priceHint": 16,
  "asin": "B08B4G79VN",
  "searchKeywords": "Conair Conair Curling Iron Brush for Short Hair, Nylon",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51WCMimiTPL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/21zuMnbw6bL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41qMIRG66aL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Y40PfxoIL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41qxOvbfyoL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41G92dhf7JL._AC_SL1500_.jpg"
  ],
  "hue": 275,
  "source": "curated",
},
{
  "id": "ad-147",
  "slug": "salt-stone-salt-stone-hair-body-mist-women",
  "name": "Salt & Stone Saffron & Cedar Hair and Body Mist",
  "tagline": "3.4 fl oz (100 ml), Saffron & Cedar scent, sweet ambery woody",
  "description": "Saffron & Cedar brings a sweet amber note to a woody fragrance. One 100 mL Salt & Stone mist covers both hair and body.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Salt & Stone",
  "material": "Formula",
  "features": [
    "3.4 fl oz (100 ml), Saffron & Cedar scent, sweet ambery woody",
    "Salt & Stone fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "3.4 fl oz (100 ml), Saffron & Cedar scent, sweet ambery woody"
    },
    {
      "label": "Brand",
      "value": "Salt & Stone"
    }
  ],
  "priceHint": 45,
  "asin": "B0H2G28G12",
  "searchKeywords": "Salt & Stone Salt & Stone Hair & Body Mist for Women &",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31sCIJCO0lL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31Za-tGpZhL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41pxwF5ZpDL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41wuzlThwnL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41rO8S8AX8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41pxjCtBNtL._AC_SL1500_.jpg"
  ],
  "hue": 110,
  "source": "curated",
},
{
  "id": "ad-148",
  "slug": "lattafa-lattafa-angham-eau-de-parfum",
  "name": "Lattafa Angham Eau de Parfum, 100 mL",
  "tagline": "100 ml, unisex EDP",
  "description": "Praline and cacao give the original Angham a dessert-like sweetness. Choose this 100 mL unisex perfume if you enjoy gourmand scents.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Lattafa",
  "material": "Formula",
  "features": [
    "100 ml, unisex EDP",
    "Lattafa fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "100 ml, unisex EDP"
    },
    {
      "label": "Brand",
      "value": "Lattafa"
    }
  ],
  "priceHint": 25,
  "asin": "B0DF85K4N5",
  "searchKeywords": "Lattafa Lattafa Angham Eau de Parfum",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31PxAcuHWSL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41xAYX4ZoEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41eu0rCzFkL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41-p1-8RpTL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/511nNxMOiQL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41z9BYbWYIL._AC_SL1500_.jpg"
  ],
  "hue": 329,
  "source": "curated",
},
{
  "id": "ad-149",
  "slug": "lattafa-lattafa-angham-second-song-eau-de-parfum",
  "name": "Lattafa Angham Second Song Eau de Parfum",
  "tagline": "100 ml, scent Angham Second Song (unisex oriental vanilla)",
  "description": "Look for Second Song on the box when shopping for this vanilla-led edition of Angham. The unisex eau de parfum comes in a 100 mL bottle.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Lattafa",
  "material": "Formula",
  "features": [
    "100 ml, scent Angham Second Song (unisex oriental vanilla)",
    "Lattafa fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "100 ml, scent Angham Second Song (unisex oriental vanilla)"
    },
    {
      "label": "Brand",
      "value": "Lattafa"
    }
  ],
  "priceHint": 41,
  "asin": "B0GKPLFC7S",
  "searchKeywords": "Lattafa Lattafa Angham Second Song Eau de Parfum 100ml",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31BBi89m+3L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41kVzOAy9BL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31XysHmYh3L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41sm957GzwL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41FSNqZvgtL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41fjXT0YrkL._AC_SL1500_.jpg"
  ],
  "hue": 280,
  "source": "curated",
},
{
  "id": "ad-150",
  "slug": "lattafa-lattafa-angham-citrus-spicy-gourmand-musky-perfume",
  "name": "Lattafa Angham Fragrance, 250 mL",
  "tagline": "Check the bottle size and fragrance format before ordering.",
  "description": "This 250 mL edition pairs spiced vanilla with sandalwood, coffee and whiskey notes. Check the size when comparing Angham fragrances.",
  "category": "fragrance",
  "collection": "Fragrance",
  "brand": "Lattafa",
  "material": "Formula",
  "features": [
    "Check the bottle size and fragrance format before ordering.",
    "Lattafa fragrance",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "Check the bottle size and fragrance format before ordering."
    },
    {
      "label": "Brand",
      "value": "Lattafa"
    }
  ],
  "priceHint": 15,
  "asin": "B0FHBRTBFK",
  "searchKeywords": "Lattafa Lattafa Angham – Citrus, Spicy, Gourmand, Musky –",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61MP+H2Y0BL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/21TpjQbEK7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51pjgpEgPPL._AC_SL1500_.jpg"
  ],
  "hue": 56,
  "source": "curated",
},
{
  "id": "ad-151",
  "slug": "maybelline-maybelline-instant-age-rewind-eraser-dark-circles",
  "name": "Maybelline Instant Age Rewind Eraser Concealer 110",
  "tagline": "0.2 fl oz, shade 110, up to 12HR wear natural finish",
  "description": "Shade 110 of Instant Age Rewind has a natural finish. Choose this 0.2 fl oz concealer for targeted coverage around the eyes.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Maybelline",
  "material": "Formula",
  "features": [
    "0.2 fl oz, shade 110, up to 12HR wear natural finish",
    "Maybelline makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.2 fl oz, shade 110, up to 12HR wear natural finish"
    },
    {
      "label": "Brand",
      "value": "Maybelline"
    }
  ],
  "priceHint": 10,
  "asin": "B004Y9GTOO",
  "searchKeywords": "Maybelline Maybelline Instant Age Rewind Eraser Dark Circles Multi-Use",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61Rvwym7itL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31A3MZjwE+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Q2c359YUL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41ky001l4cL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51yCZDFIL+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51CnQzEUCML._AC_SL1500_.jpg"
  ],
  "hue": 96,
  "source": "curated",
},
{
  "id": "ad-152",
  "slug": "maybelline-maybelline-fit-me-matte-poreless-pressed-face",
  "name": "Maybelline Fit Me Matte + Poreless Powder 120",
  "tagline": "Shade 120 Classic Ivory, matte poreless finish for normal-to-oily skin",
  "description": "Classic Ivory is shade 120 in this pressed powder. Fit Me Matte + Poreless suits normal to oily skin when you want a low-shine finish.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Maybelline",
  "material": "Formula",
  "features": [
    "Shade 120 Classic Ivory, matte poreless finish for normal-to-oily skin",
    "Maybelline makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "Shade 120 Classic Ivory, matte poreless finish for normal-to-oily skin"
    },
    {
      "label": "Brand",
      "value": "Maybelline"
    }
  ],
  "priceHint": 9,
  "asin": "B00PFCSO1U",
  "searchKeywords": "Maybelline Maybelline Fit Me Matte + Poreless Pressed Face",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/81aT8hlgjeL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41u5XWvHJtL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51YZkmfTr0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/517d76vXFEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51S-R+qwXML._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51HCGz29R0L._AC_SL1500_.jpg"
  ],
  "hue": 66,
  "source": "curated",
},
{
  "id": "ad-153",
  "slug": "e-l-f-e-l-f-power-grip",
  "name": "e.l.f. Power Grip Primer, Translucent Gel",
  "tagline": "0.811 fl oz, translucent gel finish",
  "description": "Power Grip gives makeup grip under foundation while leaving your shade unchanged. This translucent e.l.f. gel comes in a 0.811 fl oz size.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "e.l.f.",
  "material": "Formula",
  "features": [
    "0.811 fl oz, translucent gel finish",
    "e.l.f. makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.811 fl oz, translucent gel finish"
    },
    {
      "label": "Brand",
      "value": "e.l.f."
    }
  ],
  "priceHint": 11,
  "asin": "B09XMYFTB7",
  "searchKeywords": "e.l.f. e.l.f. Power Grip Primer",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61FfGNgMGsL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31t+Ua+JWSL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31wZaj4NUNL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51+wliydZcL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41cwT-WGSKL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51pGrAglYGL._AC_SL1500_.jpg"
  ],
  "hue": 331,
  "source": "curated",
},
{
  "id": "ad-154",
  "slug": "t3-t3-switch-kit-classic-trio-interchangeable-curling",
  "name": "T3 Switch Kit Classic Trio Curling Iron",
  "tagline": "3 ceramic clip barrels, 9 adjustable heat settings",
  "description": "Three ceramic clip barrels let you change curl size with one handle. The T3 Switch Kit Classic Trio has nine heat settings.",
  "category": "tools",
  "collection": "Tools",
  "brand": "T3",
  "material": "Formula",
  "features": [
    "3 ceramic clip barrels, 9 adjustable heat settings",
    "T3 tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "3 ceramic clip barrels, 9 adjustable heat settings"
    },
    {
      "label": "Brand",
      "value": "T3"
    }
  ],
  "priceHint": 350,
  "asin": "B0CRG6S7W8",
  "searchKeywords": "T3 T3 Switch Kit Classic Trio Interchangeable Curling Iron",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31I-TIui6RL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51vYug9Bg0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51ELmGKTqrL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51Iy7O8nKgL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41zgknS5PTL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51X8TYmG+iL._AC_SL1500_.jpg"
  ],
  "hue": 152,
  "source": "curated",
},
{
  "id": "ad-155",
  "slug": "t3-t3-curlwrap-automatic-rotating-curling-iron-longer",
  "name": "T3 CurlWrap 1-Inch Automatic Curling Iron",
  "tagline": "1\" barrel, 9 heat settings, 2 timer settings, auto-rotating ceramic barrel",
  "description": "The ceramic barrel rotates for you on this 1-inch T3 curling iron. Two timer options and nine heat settings let you adjust each curl.",
  "category": "tools",
  "collection": "Tools",
  "brand": "T3",
  "material": "Formula",
  "features": [
    "1\" barrel, 9 heat settings, 2 timer settings, auto-rotating ceramic barrel",
    "T3 tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1\" barrel, 9 heat settings, 2 timer settings, auto-rotating ceramic barrel"
    },
    {
      "label": "Brand",
      "value": "T3"
    }
  ],
  "priceHint": 168,
  "asin": "B0DCW1WQYH",
  "searchKeywords": "T3 T3 CurlWrap Automatic Rotating Curling Iron with Longer",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31xlwNlfy9L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/21miZYIXF1L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41fBKEVOcOL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51+kpeqqSnL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/313aly0O-aL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/412DCFjmiIL._AC_SL1500_.jpg"
  ],
  "hue": 233,
  "source": "curated",
},
{
  "id": "ad-156",
  "slug": "hot-tools-hot-tools-professional-1-25-extended",
  "name": "Hot Tools 1¼-Inch Extended Barrel Curling Iron",
  "tagline": "1.25 inch barrel, 6-inch extended 24K gold barrel, 450°F max heat",
  "description": "A 6-inch gold barrel gives long sections room to wrap. Choose the 1¼-inch Hot Tools iron for a wider bend and looser curls.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Hot Tools",
  "material": "Formula",
  "features": [
    "1.25 inch barrel, 6-inch extended 24K gold barrel, 450°F max heat",
    "Hot Tools tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1.25 inch barrel, 6-inch extended 24K gold barrel, 450°F max heat"
    },
    {
      "label": "Brand",
      "value": "Hot Tools"
    }
  ],
  "priceHint": 54,
  "asin": "B0CW7M1Y96",
  "searchKeywords": "Hot Tools Hot Tools Professional 1.25\" Extended Barrel Curling Iron",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51vE5fNqaeL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/3141k-v2SkL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51HxPmPqnXL._AC_SL1500_.jpg"
  ],
  "hue": 114,
  "source": "curated",
},
{
  "id": "ad-157",
  "slug": "hot-tools-hot-tools-24k-gold-professional-1",
  "name": "Hot Tools 24K Gold ½-Inch Extended Curling Iron",
  "tagline": "1/2\" barrel, tight curls; wrong for those who want loose waves",
  "description": "The slim half-inch barrel shapes tight curls and fits shorter layers. Choose a wider Hot Tools barrel if you prefer loose waves.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Hot Tools",
  "material": "Formula",
  "features": [
    "1/2\" barrel, tight curls; wrong for those who want loose waves",
    "Hot Tools tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1/2\" barrel, tight curls; wrong for those who want loose waves"
    },
    {
      "label": "Brand",
      "value": "Hot Tools"
    }
  ],
  "priceHint": 56,
  "asin": "B0CW6MK8Z5",
  "searchKeywords": "Hot Tools Hot Tools 24K Gold Professional 1/2\" Extended Barrel Curling",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51key6ynhmL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31HobPrgE4L._AC_SL1500_.jpg"
  ],
  "hue": 41,
  "source": "curated",
},
{
  "id": "ad-158",
  "slug": "hot-tools-hot-tools-professional-3-4-extended",
  "name": "Hot Tools ¾-Inch Extended Barrel Curling Iron",
  "tagline": "3/4 inch barrel, 450 °F max heat, ideal for defined curls",
  "description": "The ¾-inch Hot Tools barrel gives a more defined curl than a wide iron. Its extended length leaves extra room for longer sections.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Hot Tools",
  "material": "Formula",
  "features": [
    "3/4 inch barrel, 450 °F max heat, ideal for defined curls",
    "Hot Tools tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "3/4 inch barrel, 450 °F max heat, ideal for defined curls"
    },
    {
      "label": "Brand",
      "value": "Hot Tools"
    }
  ],
  "priceHint": 56,
  "asin": "B0CW7J7F4M",
  "searchKeywords": "Hot Tools Hot Tools Professional 3/4\" Extended Barrel Curling Iron",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51dhR0XwK9L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/21bL0gUgjoL._AC_SL1500_.jpg"
  ],
  "hue": 94,
  "source": "curated",
},
{
  "id": "ad-159",
  "slug": "ghd-ghd-platinum-styler-1-flat-iron-hair",
  "name": "ghd Platinum+ 1-Inch Flat Iron",
  "tagline": "1 inch plates, locked at 365°F with no dial",
  "description": "The ghd Platinum+ keeps its 1-inch plates at 365°F. It suits a simple styling routine if you prefer to skip temperature adjustments.",
  "category": "tools",
  "collection": "Tools",
  "brand": "ghd",
  "material": "Formula",
  "features": [
    "1 inch plates, locked at 365°F with no dial",
    "ghd tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "1 inch plates, locked at 365°F with no dial"
    },
    {
      "label": "Brand",
      "value": "ghd"
    }
  ],
  "priceHint": 223,
  "asin": "B07F7Q4PTN",
  "searchKeywords": "ghd ghd Platinum+ Styler 1\" Flat Iron Hair Straightener,",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31Cye9MlGyL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41jtQezZ4ZL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51-hvE5NV6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51zssouSF5L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41QdTw5OQdL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51vnj9+vjyL._AC_SL1500_.jpg"
  ],
  "hue": 347,
  "source": "curated",
},
{
  "id": "ad-160",
  "slug": "bio-ionic-bio-ionic-twist-3-in-1",
  "name": "Bio Ionic Twist 3-in-1 Curling Iron and Wand",
  "tagline": "0.5\" wand, 1\" tapered, 1.25\" clip barrels; 6 heat settings up to 430°F",
  "description": "Switch from a half-inch wand to a 1-inch tapered barrel or a 1¼-inch clip iron. The Bio Ionic Twist offers six heat settings.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Bio Ionic",
  "material": "Formula",
  "features": [
    "0.5\" wand, 1\" tapered, 1.25\" clip barrels; 6 heat settings up to 430°F",
    "Bio Ionic tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.5\" wand, 1\" tapered, 1.25\" clip barrels; 6 heat settings up to 430°F"
    },
    {
      "label": "Brand",
      "value": "Bio Ionic"
    }
  ],
  "priceHint": 199,
  "asin": "B0GTRNWPHK",
  "searchKeywords": "Bio Ionic Bio Ionic Twist 3-in-1 Interchangeable Curling Iron & Wand",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61YgP7FANcL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31mTFARy0BL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/517DJQ6KzhL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51TzRp7n2VL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51oXsVEbFzL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51GqHWktVxL._AC_SL1500_.jpg"
  ],
  "hue": 200,
  "source": "curated",
},
{
  "id": "ad-161",
  "slug": "imissiu-imissiu-tourmaline-3-in-1-curling-wand",
  "name": "iMissiu Tourmaline 3-in-1 Curling Wand Set",
  "tagline": "20-25 mm, 9-19 mm and 25 mm ceramic barrels, 302-410°F heat",
  "description": "Two tapered ceramic barrels and a 25 mm barrel let you vary curl size. This iMissiu set ranges from 302°F to 410°F.",
  "category": "tools",
  "collection": "Tools",
  "brand": "iMissiu",
  "material": "Formula",
  "features": [
    "20-25 mm, 9-19 mm and 25 mm ceramic barrels, 302-410°F heat",
    "iMissiu tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "20-25 mm, 9-19 mm and 25 mm ceramic barrels, 302-410°F heat"
    },
    {
      "label": "Brand",
      "value": "iMissiu"
    }
  ],
  "priceHint": 26,
  "asin": "B071ZGFB7Y",
  "searchKeywords": "iMissiu iMissiu Tourmaline 3 in 1 Curling Wand Set",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51+1c8YZPxL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41HeSNil4gL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31u7KesitZL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/518zJV1niKL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31vZY6GKl6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51mfHPYKfVL._AC_SL1500_.jpg"
  ],
  "hue": 142,
  "source": "curated",
},
{
  "id": "ad-162",
  "slug": "dyson-dyson-corrale-hair-straightener",
  "name": "Dyson Corrale Cordless Straightener Set",
  "tagline": "4 Piece Set, 410°F max heat, cordless up to 30 minutes",
  "description": "The four-piece Dyson Corrale set offers up to 30 minutes of cordless styling. Compare that window with your usual straightening time.",
  "category": "tools",
  "collection": "Tools",
  "brand": "Dyson",
  "material": "Formula",
  "features": [
    "4 Piece Set, 410°F max heat, cordless up to 30 minutes",
    "Dyson tools",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "4 Piece Set, 410°F max heat, cordless up to 30 minutes"
    },
    {
      "label": "Brand",
      "value": "Dyson"
    }
  ],
  "priceHint": 540,
  "asin": "B0C7FZB9Q9",
  "searchKeywords": "Dyson Dyson Corrale™ Hair Straightener",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31bdqKQeeML._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41apqXCL7hL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Vv4RNv-RL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41dVE+vRZKL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41A0In4gReL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Xl6efGJcL._AC_SL1500_.jpg"
  ],
  "hue": 225,
  "source": "curated",
},
{
  "id": "ad-163",
  "slug": "eltamd-eltamd-uv-clear-face-sunscreen-zinc-oxide",
  "name": "EltaMD UV Clear Tinted Face Sunscreen SPF 46",
  "tagline": "Tinted, 1.7 oz, SPF 46, oil-free and fragrance-free",
  "description": "EltaMD UV Clear Tinted combines SPF 46 with a hint of color. The 1.7 oz zinc oxide face lotion is oil-free and fragrance-free.",
  "category": "sun-spf",
  "collection": "Sun Spf",
  "brand": "EltaMD",
  "material": "Formula",
  "features": [
    "Tinted, 1.7 oz, SPF 46, oil-free and fragrance-free",
    "EltaMD sun spf",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "Tinted, 1.7 oz, SPF 46, oil-free and fragrance-free"
    },
    {
      "label": "Brand",
      "value": "EltaMD"
    }
  ],
  "priceHint": 46,
  "asin": "B00ZPWR0N8",
  "searchKeywords": "EltaMD EltaMD UV Clear Tinted Face Sunscreen with Zinc Oxide",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71bM5lg60zL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41c-xTOdk-L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/414Vxn0RhlL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41vwi0E9gzL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51IjdIHsD6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41KqaP3rtrL._AC_SL1500_.jpg"
  ],
  "hue": 116,
  "source": "curated",
},
{
  "id": "ad-164",
  "slug": "blue-lizard-blue-lizard-sensitive-mineral-sunscreen-spf",
  "name": "Blue Lizard Sensitive Mineral Sunscreen SPF 50",
  "tagline": "5 fl oz fragrance-free lotion with zinc oxide and titanium dioxide.",
  "description": "Blue Lizard Sensitive uses zinc oxide and titanium dioxide as its mineral filters. This fragrance-free SPF 50 lotion comes in a 5 fl oz size.",
  "category": "sun-spf",
  "collection": "Sun Spf",
  "brand": "Blue Lizard",
  "material": "Formula",
  "features": [
    "5 fl oz fragrance-free lotion with zinc oxide and titanium dioxide.",
    "Blue Lizard sun spf",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "5 fl oz fragrance-free lotion with zinc oxide and titanium dioxide."
    },
    {
      "label": "Brand",
      "value": "Blue Lizard"
    }
  ],
  "priceHint": 13,
  "asin": "B084ZP848Y",
  "searchKeywords": "Blue Lizard Blue Lizard Sensitive Mineral Sunscreen SPF 50 Sunscreen Lotion",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61+tKVVtVAL._SX679_.jpg"
  ],
  "hue": 322,
  "source": "curated",
},
{
  "id": "ad-165",
  "slug": "neutrogena-neutrogena-ultra-sheer-dry-touch-sunscreen-lotion",
  "name": "Neutrogena Ultra Sheer Dry-Touch Sunscreen SPF 70",
  "tagline": "3 fl. oz, SPF 70, dry-touch matte finish, water-resistant up to 80 minutes",
  "description": "Choose Ultra Sheer Dry-Touch for a matte finish. This 3 fl oz SPF 70 lotion lists up to 80 minutes of water resistance.",
  "category": "sun-spf",
  "collection": "Sun Spf",
  "brand": "Neutrogena",
  "material": "Formula",
  "features": [
    "3 fl. oz, SPF 70, dry-touch matte finish, water-resistant up to 80 minutes",
    "Neutrogena sun spf",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "3 fl. oz, SPF 70, dry-touch matte finish, water-resistant up to 80 minutes"
    },
    {
      "label": "Brand",
      "value": "Neutrogena"
    }
  ],
  "priceHint": 10,
  "asin": "B005IHT94S",
  "searchKeywords": "Neutrogena Neutrogena Ultra Sheer Dry Touch Sunscreen Lotion, SPF",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/31mI8r4FGAL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51-oDJ4iBSL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41E5nVLNQDL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41DQiWbKh+L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41DlJG8UNxL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41aKayEvZSL._AC_SL1500_.jpg"
  ],
  "hue": 316,
  "source": "curated",
},
{
  "id": "ad-166",
  "slug": "ogx-ogx-renewing-argan-oil-of-morocco-shampoo",
  "name": "OGX Renewing Argan Oil of Morocco Shampoo",
  "tagline": "13 fl oz, Moroccan Oil scent, sulfate-free surfactants",
  "description": "A Moroccan oil scent is part of this OGX wash. Choose the 13 fl oz shampoo if you like fragranced hair care with sulfate-free surfactants.",
  "category": "hair",
  "collection": "Hair",
  "brand": "OGX",
  "material": "Formula",
  "features": [
    "13 fl oz, Moroccan Oil scent, sulfate-free surfactants",
    "OGX hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "13 fl oz, Moroccan Oil scent, sulfate-free surfactants"
    },
    {
      "label": "Brand",
      "value": "OGX"
    }
  ],
  "priceHint": 5,
  "asin": "B0048F5ATO",
  "searchKeywords": "OGX OGX Renewing + Argan Oil of Morocco Shampoo",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71IZaT3F7OL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41S6hO6dhWL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/414QXzjNIjL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41zuDzd3hhL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/415ntqt9rxL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51YcSyDgGdL._AC_SL1500_.jpg"
  ],
  "hue": 276,
  "source": "curated",
},
{
  "id": "ad-167",
  "slug": "nexxus-nexxus-keraphix-repair-shampoo-damaged-hair",
  "name": "Nexxus Keraphix Repair Shampoo for Damaged Hair",
  "tagline": "13.5 fl oz, KRT Keratin Resistance Therapy, for damaged hair",
  "description": "The 13.5 fl oz Keraphix shampoo is the cleansing step in the Nexxus Keratin Resistance Therapy range for damaged hair.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Nexxus",
  "material": "Formula",
  "features": [
    "13.5 fl oz, KRT Keratin Resistance Therapy, for damaged hair",
    "Nexxus hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "13.5 fl oz, KRT Keratin Resistance Therapy, for damaged hair"
    },
    {
      "label": "Brand",
      "value": "Nexxus"
    }
  ],
  "priceHint": 17,
  "asin": "B079LXH68Z",
  "searchKeywords": "Nexxus Nexxus KERAPHIX Repair Shampoo for Damaged Hair",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71twWghPhuL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61gxQqcbtWL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61OPiPcr3mL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61790NnCf5L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61Q3GHet73L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/61dEAjbXrWL._AC_SL1500_.jpg"
  ],
  "hue": 107,
  "source": "curated",
},
{
  "id": "ad-168",
  "slug": "luseta-luseta-rosemary-mint-shampoo-conditioner-set-hair",
  "name": "Luseta Rosemary Mint Shampoo and Conditioner",
  "tagline": "16.9 oz x 2, rosemary mint scent",
  "description": "The Luseta duo carries an herbal mint scent through both wash steps. Each bottle holds 16.9 oz of shampoo or conditioner.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Luseta",
  "material": "Formula",
  "features": [
    "16.9 oz x 2, rosemary mint scent",
    "Luseta hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "16.9 oz x 2, rosemary mint scent"
    },
    {
      "label": "Brand",
      "value": "Luseta"
    }
  ],
  "priceHint": 25,
  "asin": "B0CGTW78F9",
  "searchKeywords": "Luseta Luseta Rosemary Mint Shampoo and Conditioner Set for",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/41mr1Ka+xrL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41QbUfQk8UL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41QRayd3J7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41-UsNl7flL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41H8tXCCB3L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41FNaoMREML._AC_SL1500_.jpg"
  ],
  "hue": 189,
  "source": "curated",
},
{
  "id": "ad-169",
  "slug": "hask-hask-monoi-coconut-oil-nourishing-shampoo",
  "name": "HASK Monoi Coconut Oil Nourishing Shampoo",
  "tagline": "355 ml, scent Coconut/Monoi",
  "description": "Coconut and monoi give this HASK shampoo a tropical scent. The 355 mL bottle suits anyone who likes fragrance in their wash routine.",
  "category": "hair",
  "collection": "Hair",
  "brand": "HASK",
  "material": "Formula",
  "features": [
    "355 ml, scent Coconut/Monoi",
    "HASK hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "355 ml, scent Coconut/Monoi"
    },
    {
      "label": "Brand",
      "value": "HASK"
    }
  ],
  "priceHint": 11,
  "asin": "B00IDD0A92",
  "searchKeywords": "HASK HASK Monoi Coconut Oil Nourishing Shampoo",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61D8P0nrb8L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71yoFEBpxxL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/71wqBVK5A4L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/515LToEbxeL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31LjAoWPFEL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/31rw6+HPKwL._AC_SL1500_.jpg"
  ],
  "hue": 326,
  "source": "curated",
},
{
  "id": "ad-170",
  "slug": "kitsch-kitsch-rice-water-solid-shampoo-conditioner-set",
  "name": "Kitsch Rice Water Shampoo and Conditioner Bars",
  "tagline": "6.5 oz total (2 bars), rice water scent",
  "description": "Two rice water bars replace liquid shampoo and conditioner in your travel kit. Together they weigh 6.5 oz, so pack a case for each.",
  "category": "hair",
  "collection": "Hair",
  "brand": "Kitsch",
  "material": "Formula",
  "features": [
    "6.5 oz total (2 bars), rice water scent",
    "Kitsch hair",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "6.5 oz total (2 bars), rice water scent"
    },
    {
      "label": "Brand",
      "value": "Kitsch"
    }
  ],
  "priceHint": 28,
  "asin": "B0GP9GNJVB",
  "searchKeywords": "Kitsch Kitsch Rice Water Solid Shampoo and Conditioner Set",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/81zieqMUqML._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/518DJ6kV9kL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51ETxoNjWtL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Yk36yd+6L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41ToD9buELL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41WtdZPT54L._AC_SL1500_.jpg"
  ],
  "hue": 191,
  "source": "curated",
},
{
  "id": "ad-171",
  "slug": "grande-cosmetics-grande-cosmetics-grandelash-md-lash-enhanci-2",
  "name": "Grande Cosmetics GrandeLASH-MD Lash Serum, 2 mL",
  "tagline": "2 ml tube on this listing, not the 1 ml starter",
  "description": "The 2 mL GrandeLASH-MD lash serum holds twice the volume of the 1 mL starter. Check the tube size when comparing refills.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Grande Cosmetics",
  "material": "Formula",
  "features": [
    "2 ml tube on this listing, not the 1 ml starter",
    "Grande Cosmetics makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "2 ml tube on this listing, not the 1 ml starter"
    },
    {
      "label": "Brand",
      "value": "Grande Cosmetics"
    }
  ],
  "priceHint": 36,
  "asin": "B00325D0WK",
  "searchKeywords": "Grande Cosmetics Grande Cosmetics GrandeLASH-MD Lash Enhancing Serum",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/71Tfs0iyo5L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41Rx7r18xFL._AC_SL1500_.jpg"
  ],
  "hue": 236,
  "source": "curated",
},
{
  "id": "ad-172",
  "slug": "julep-julep-eyeshadow-101-cr-me-to-powder",
  "name": "Julep Eyeshadow 101 Stick in Champagne Shimmer",
  "tagline": "Champagne Shimmer shade, shimmer finish",
  "description": "Champagne Shimmer catches light on the lids. This Julep shadow starts as a cream and settles into a powder finish with visible sparkle.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Julep",
  "material": "Formula",
  "features": [
    "Champagne Shimmer shade, shimmer finish",
    "Julep makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "Champagne Shimmer shade, shimmer finish"
    },
    {
      "label": "Brand",
      "value": "Julep"
    }
  ],
  "priceHint": 20,
  "asin": "B01LW1983J",
  "searchKeywords": "Julep Julep Eyeshadow 101 Crème-to-Powder Eyeshadow Stick, Champagne Shimmer",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/51CrFgP0i7L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/519Xj3LKT-L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41WDpmv20UL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41kWybkBDHL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41fTfkoNH0L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41WQ0kZzWzL._AC_SL1500_.jpg"
  ],
  "hue": 55,
  "source": "curated",
},
{
  "id": "ad-173",
  "slug": "thrive-causemetics-thrive-causemetics-liquid-lash-extensions-mascara",
  "name": "Thrive Liquid Lash Extensions Mascara in Brynn",
  "tagline": "0.38 oz, shade Brynn (Rich Black)",
  "description": "Brynn is the rich black shade in this 0.38 oz Thrive Causemetics mascara. Choose a waterproof formula instead for swimming.",
  "category": "makeup",
  "collection": "Makeup",
  "brand": "Thrive Causemetics",
  "material": "Formula",
  "features": [
    "0.38 oz, shade Brynn (Rich Black)",
    "Thrive Causemetics makeup",
    "Confirm the live Amazon page before you buy"
  ],
  "specs": [
    {
      "label": "Details",
      "value": "0.38 oz, shade Brynn (Rich Black)"
    },
    {
      "label": "Brand",
      "value": "Thrive Causemetics"
    }
  ],
  "priceHint": 26,
  "asin": "B0F566TFJN",
  "searchKeywords": "Thrive Causemetics Thrive Causemetics Liquid Lash Extensions Mascara",
  "badge": "New",
  "images": [
    "https://m.media-amazon.com/images/I/61XEyq3FZ3L._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41U7AQTnUGL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51lLek-RgrL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41qAInlnhTL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/41MJC3L-qUL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/51vqDo4BgzL._AC_SL1500_.jpg"
  ],
  "hue": 59,
  "source": "curated",
}
]
