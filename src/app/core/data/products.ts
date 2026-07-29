import { Product } from "../models/product.model";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'CeraVe Hydrating Cleanser',
    slug: 'cerave-hydrating-cleanser',
    brand: 'cerave',
    category: 'care',
    price: 18500,
    oldPrice: 21000,
    discountPercentage: 12,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
    ],
    description: 'A gentle daily cleanser that removes dirt, makeup, and excess oil without disrupting the skin barrier.',
    ingredients: 'Ceramides, Hyaluronic Acid, Glycerin',
    howToUse: 'Massage onto wet skin and rinse thoroughly.',
    size: [
      { label: '236ml', stock: 18 },
      { label: '473ml', stock: 9 }
    ],
    rating: 4.8,
    reviewCount: 342,

    collections: [
      'featured',
      'new-arrivals',
      'skin-exclusive'
    ],

    active: true
  },


  {
    id: 2,
    name: 'The Ordinary Niacinamide 10% + Zinc 1%',
    slug: 'the-ordinary-niacinamide-10-zinc-1',
    brand: 'the-ordinary',
    category: 'care',
    price: 12000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289333/The-Ordinary-Niacinamide-10-Zinc-1-Serum-1-oz_9f073c77-4653-48a1-9112-d26b3612db85.71104854b4cfdafc3c56a544c1ab9ee4_kdbfpk.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289333/612NxRjAoCL._AC_UF1000_1000_QL80__ld3tct.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289333/71GGYOOrm1L._AC_UF350_350_QL80__jfdjbv.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289334/613CFOwbuGL._AC_UL495_SR435_495__syxnft.jpg',
    ],
    description: 'A high-strength vitamin and mineral serum formulated to reduce blemishes and balance oil.',
    ingredients: 'Niacinamide, Zinc PCA',
    howToUse: 'Apply a few drops morning and evening before moisturizer.',
    size: [
      { label: '30ml', stock: 30 },
      { label: '60ml', stock: 14 }
    ],
    rating: 4.7,
    reviewCount: 587,

    collections: [
      'featured',
      'new-arrivals',
      'best-sellers'
    ],

    active: true
  },


  {
    id: 3,
    name: 'COSRX Advanced Snail 96 Mucin Essence',
    slug: 'cosrx-advanced-snail-96-mucin-essence',
    brand: 'cosrx',
    category: 'care',
    price: 22000,
    oldPrice: 24500,
    discountPercentage: 10,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289529/416kUGx2rQL._AC_UF350_350_QL80__mogiwk.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289529/71nUiC925zL_gcq0bt.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289528/416kUGx2rQL._AC_UF1000_1000_QL80__ebm7it.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289528/advanced-snail-96-mucin-power-essence_qbgrne.jpg'

    ],
    description: 'Hydrating essence that helps repair and soothe dry, irritated skin.',
    ingredients: '96% Snail Secretion Filtrate',
    howToUse: 'Apply after toner and gently pat into the skin.',
    size: [
      { label: '100ml', stock: 22 }
    ],
    rating: 4.9,
    reviewCount: 824,

    collections: [
      'featured',
      'best-sellers'
    ],

    active: true
  },


  {
    id: 4,
    name: 'Beauty of Joseon Relief Sun SPF50+',
    slug: 'beauty-of-joseon-relief-sun-spf50',
    brand: 'beauty-of-joseon',
    category: 'care',
    price: 17000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289707/Beauty-of-Joseon-Relief-Sun-Rice-Probiotics-art_1200x_pjzaqw.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289706/51GJxH70PyL._AC_UF1000_1000_QL80__qktubj.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289705/b_7d948853-1d8e-4dce-b97f-386d237129ed_qwnvou.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784289705/61MpY4ea6jL._AC_UF894_1000_QL80__nx3eho.jpg'

    ],
    description: 'Lightweight sunscreen with rice extract and probiotics for daily UV protection.',
    ingredients: 'Rice Extract, Probiotics',
    howToUse: 'Apply generously as the last step of your morning skincare routine.',
    size: [
      { label: '50ml', stock: 35 }
    ],
    rating: 4.9,
    reviewCount: 465,

    collections: [
      'featured',
      'new-arrivals'
    ],

    active: true
  },


  {
    id: 5,
    name: 'Dior Sauvage Eau de Parfum',
    slug: 'dior-sauvage-eau-de-parfum',
    brand: 'dior',
    category: 'fragrance',
    price: 98000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290551/s-l1200_w3qcht.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290551/375x500.48100_kj05wy.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290551/34179055_fpx_tqfv7g.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290551/375x500.48100_kj05wy.jpg'
    ],
    description: 'A fresh and powerful fragrance with bergamot, lavender, and amber woods.',
    howToUse: 'Spray lightly onto pulse points.',
    size: [
      { label: '60ml', stock: 12 },
      { label: '100ml', stock: 6 },
      { label: '200ml', stock: 2 }
    ],
    rating: 4.8,
    reviewCount: 510,

    collections: [
      'best-sellers'
    ],

    active: true
  },


  {
    id: 6,
    name: 'Chanel Coco Mademoiselle',
    slug: 'chanel-coco-mademoiselle',
    brand: 'chanel',
    category: 'fragrance',
    price: 125000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290681/116w_gdseer.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290681/rspjfcopfonw_bzorr8.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290682/vaHthu9jhQPzQvvNMjCima_tsrrkq.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290681/rspjfcopfonw_bzorr8.jpg'
    ],
    description: 'A sophisticated floral fragrance with notes of orange, rose, and patchouli.',
    howToUse: 'Spray onto pulse points.',
    size: [
      { label: '50ml', stock: 8 },
      { label: '100ml', stock: 4 }
    ],
    rating: 4.9,
    reviewCount: 378,

    collections: [
      'featured',
      'best-sellers'
    ],

    active: true
  },


  {
    id: 7,
    name: 'Fenty Beauty Pro Filt’r Soft Matte Foundation',
    slug: 'fenty-beauty-pro-filtr-soft-matte-foundation',
    brand: 'fenty-beauty',
    category: 'make-up',
    price: 29500,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290971/IXR34CRXKJHCLB25FJZR6XFWKQ_qvzop8.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290969/61JLUcAb_9L_qczoi0.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290967/Fenty-Beauty-by-Rihanna-Pro-Filt-R-Soft-Matte-Longwear-Foundation-220-Light-Medium-With-Warm-Peach-Undertones_1ec926d5-049e-4357-bd41-a74e160dd1f5.fdd7df6cef3471ed29c028a990af6802_pra3dz.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784290968/maxresdefault_qlzgve.jpg'
    ],
    description: 'Long-wearing matte foundation with buildable medium to full coverage.',
    howToUse: 'Apply with a brush, sponge, or fingertips.',
    size: [
      { label: '30ml', stock: 28 }
    ],
    rating: 4.7,
    reviewCount: 296,

    collections: [
      'featured',
      'best-sellers'
    ],

    active: true
  },


  {
    id: 8,
    name: 'Olaplex No.3 Hair Perfector',
    slug: 'olaplex-no3-hair-perfector',
    brand: 'olaplex',
    category: 'hair-care',
    price: 32000,
    oldPrice: 35000,
    discountPercentage: 9,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291085/000782033-R514030006-2_lqkpmi.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291083/Olaplex_No.3_Hair_Perfector-1_vyunxv.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291082/2025_No3_250ml_Product-Packshot_01_GBL_1440x1440_75b3f607-57a5-476a-a556-a1295c26c8fd_bgj4im.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291082/61J1mJhNJfL._AC_UF1000_1000_QL80__kykaeh.jpg'
    ],
    description: 'Professional-strength hair treatment that repairs and strengthens damaged hair.',
    howToUse: 'Apply before shampooing and leave on for at least 10 minutes.',
    size: [
      { label: '100ml', stock: 15 },
      { label: '250ml', stock: 5 }
    ],
    rating: 4.8,
    reviewCount: 411,

    collections: [
      'new-arrivals',
      'best-sellers'
    ],

    active: true
  },

  {
    id: 9,
    name: 'La Roche-Posay Effaclar Purifying Gel',
    slug: 'la-roche-posay-effaclar-purifying-gel',
    brand: 'la-roche-posay',
    category: 'care',
    price: 19500,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291295/LYSkin-la-roche-posay-effaclar-purifying-foaming-gel-for-oily-skins-200ml-LRP00007_4_kiqn44.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291291/la-roche-posay-face-cleanser-effaclar-cleansing-foaming-gel-200ml-3337872411083-front_sqhhkq.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291292/LYSkin-la-roche-posay-effaclar-purifying-foaming-gel-for-oily-skins-200ml-LRP00007_8_qj214n.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291224/la-roche-posay-face-cleanser-effaclar-cleansing-foaming-gel-200ml-3337872411083-front_mzpq8m.png'
    ],
    description: 'Foaming facial cleanser for oily and acne-prone skin.',
    ingredients: 'Zinc PCA, Thermal Spring Water',
    howToUse: 'Massage onto damp skin and rinse.',
    size: [
      { label: '200ml', stock: 18 }
    ],
    rating: 4.8,
    reviewCount: 290,
    collections: [
      'featured',
      'best-sellers'
    ],
    active: true
  },

  {
    id: 10,
    name: 'CeraVe Moisturizing Cream',
    slug: 'cerave-moisturizing-cream',
    brand: 'cerave',
    category: 'care',
    price: 23000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291443/CeraVe-Moisturising-Cream-454g-1_rzkfjb.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291442/cerave-moisturising-cream-jar-454g-1-1_pzdzkz.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291444/3337875597388_CeraVe-Global_MoisturizingCream_16oz-Jar_GP1_ANGLE.png_btkphv.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291439/lyskin-cerave-CER00010-800x800_i2l4vi.jpg'
    ],
    description: 'Rich moisturizer for dry to very dry skin.',
    ingredients: 'Ceramides, Hyaluronic Acid',
    howToUse: 'Apply morning and night.',
    size: [
      { label: '454g', stock: 12 }
    ],
    rating: 4.9,
    reviewCount: 512,
    collections: [
      'skin-exclusive',
      'best-sellers'
    ],
    active: true
  },

  {
    id: 11,
    name: 'COSRX Low pH Good Morning Gel Cleanser',
    slug: 'cosrx-low-ph-good-morning-cleanser',
    brand: 'cosrx',
    category: 'care',
    price: 15500,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291593/eng_pl_COSRX-Low-pH-Good-Morning-Gel-Cleanser-Gentle-Face-Wash-150ml-1199_3_vodeqk.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291594/Cosrx-Low-pH-Good-Morning-Gel-Cleanser-Korean-K-Beauty-World_eooyd1.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291596/COSRXLowpHGoodMorningGelCleanser150mL1_mb8d9k.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291591/eng_pl_COSRX-Low-pH-Good-Morning-Gel-Cleanser-Gentle-Face-Wash-150ml-1199_5_wljvbf.webp'

    ],
    description: 'Gentle morning cleanser with low pH formula.',
    howToUse: 'Use morning and night.',
    size: [
      { label: '150ml', stock: 20 }
    ],
    rating: 4.8,
    reviewCount: 240,
    collections: [
      'new-arrivals'
    ],
    active: true
  },

  {
    id: 12,
    name: 'Beauty of Joseon Glow Serum',
    slug: 'beauty-of-joseon-glow-serum',
    brand: 'beauty-of-joseon',
    category: 'care',
    price: 18500,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291986/61Gfh4Hpx-L._AC_UF1000_1000_QL80__pqa2mx.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291986/7i9zd8g54ih71_rsojie.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291989/Beauty_of_Joseon_Glow_Serum_Propolis_Niacinamide_60ml_K_Beauty_World_wpxoc9.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784291990/instagram_portrait_size_16_3f74e728-e86e-4ac7-854c-79446ecee709_1600x_dp46yt.jpg'
    ],
    description: 'Hydrating glow serum with propolis and niacinamide.',
    howToUse: 'Apply after toner.',
    size: [
      { label: '30ml', stock: 25 }
    ],
    rating: 4.9,
    reviewCount: 321,
    collections: [
      'featured',
      'skin-exclusive'
    ],
    active: true
  },

  {
    id: 13,
    name: 'Dior Miss Dior Eau de Parfum',
    slug: 'dior-miss-dior-edp',
    brand: 'dior',
    category: 'fragrance',
    price: 118000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292122/s-l1200_nix3xp.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292124/51-CUqwFlYL._AC_UF1000_1000_QL80__rgcmoo.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292126/41w57vlpq-L._AC_UF1000_1000_QL80__umxbku.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292122/s-l1200_nix3xp.png'
    ],
    description: 'Elegant floral fragrance.',
    howToUse: 'Spray onto pulse points.',
    size: [
      { label: '100ml', stock: 6 }
    ],
    rating: 4.9,
    reviewCount: 412,
    collections: [
      'featured'
    ],
    active: true
  },

  {
    id: 14,
    name: 'Chanel Bleu de Chanel',
    slug: 'bleu-de-chanel',
    brand: 'chanel',
    category: 'fragrance',
    price: 10000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292212/s-l1200_od6t9b.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292219/51VQnIf8-xL._AC_UF1000_1000_QL80__eh1giz.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292216/51S7QmCQqXL._AC_UF1000_1000_QL80__lr1dfb.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292214/375x500.49912_loltng.jpg'

    ],
    description: 'Woody aromatic fragrance for men.',
    howToUse: 'Spray onto pulse points.',
    size: [
      { label: '100ml', stock: 5 }
    ],
    rating: 4.8,
    reviewCount: 355,
    collections: [
      'best-sellers'
    ],
    active: true
  },

  {
    id: 15,
    name: 'Fenty Beauty Gloss Bomb',
    slug: 'fenty-beauty-gloss-bomb',
    brand: 'fenty-beauty',
    category: 'make-up',
    price: 18000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292341/images_s60qr9.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292336/s-l400_pcmorc.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292338/71l4ONYWhFL._AC_UF1000_1000_QL80__ctkyjq.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292334/images_wqmhxs.webp'
    ],
    description: 'Universal lip luminizer.',
    howToUse: 'Apply directly to lips.',
    size: [
      { label: '9ml', stock: 22 }
    ],
    rating: 4.9,
    reviewCount: 280,
    collections: [
      'new-arrivals'
    ],
    active: true
  },

  {
    id: 16,
    name: 'Fenty Beauty Invisimatte Powder',
    slug: 'fenty-beauty-invisimatte-powder',
    brand: 'fenty-beauty',
    category: 'make-up',
    price: 22000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292559/28291279102-1_bmaypo.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292560/images_u9d431.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292566/MWY_Ojqs8M0-1179542_1_qvbc64.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292564/images_ulifvg.webp'
    ],
    description: 'Blotting powder for shine control.',
    howToUse: 'Apply throughout the day.',
    size: [
      { label: '8.5g', stock: 16 }
    ],
    rating: 4.7,
    reviewCount: 181,
    collections: [
      'featured'
    ],
    active: true
  },

  {
    id: 17,
    name: 'Olaplex No.4 Bond Maintenance Shampoo',
    slug: 'olaplex-no4-shampoo',
    brand: 'olaplex',
    category: 'hair-care',
    price: 29000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292665/4-N4_PDP_Claim_1440x1440_Textless_uhbjin.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292662/71Ewhhl_tJL._AC_UF1000_1000_QL80__p0t1sq.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292657/62160_olaplex_no4-bond-maintenance-shampoo-bottle-texture_250ml_lifestyle_ejtvcy.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292660/Large_JPG-No.4BondMaintenanceShampoo-2_1440x_e48e6bd6-19f9-4864-9076-4d65f5ff0993_yjfxaa.jpg'
    ],
    description: 'Repairs and strengthens damaged hair.',
    howToUse: 'Apply to wet hair.',
    size: [
      { label: '250ml', stock: 17 }
    ],
    rating: 4.8,
    reviewCount: 267,
    collections: [
      'best-sellers'
    ],
    active: true
  },

  {
    id: 18,
    name: 'Olaplex No.5 Bond Maintenance Conditioner',
    slug: 'olaplex-no5-conditioner',
    brand: 'olaplex',
    category: 'hair-care',
    price: 15000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292759/61OLMvoFOHL._AC_UF1000_1000_QL80__e7dnel.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292761/2025_No5_1000ml_ProductPackshot_01_GBL_1440x1440_03be8b7c-f770-41bd-b647-9f8c724f6d9c_f9q396.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292765/Lyskin-OLAPLEX-OLA00007-1_is065p.webp',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292767/2025_No5_250ml_Product_Packshot_01_GBL_1440x1440_622d30f9-640f-4df4-b33e-97cd3d5ed514_ba3ylf.png'
    ],
    description: 'Deeply nourishes and repairs hair.',
    howToUse: 'Use after shampoo.',
    size: [
      { label: '250ml', stock: 15 }
    ],
    rating: 4.9,
    reviewCount: 210,
    collections: [
      'featured',
      'new-arrivals'
    ],
    active: true
  },

  {
    id: 19,
    name: 'The Ordinary Hyaluronic Acid 2% + B5',
    slug: 'the-ordinary-hyaluronic-acid-b5',
    brand: 'the-ordinary',
    category: 'care',
    price: 20000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292853/2618749_fcnwqs.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292856/rdn-hyaluronic-acid-2pct-b5-30ml_gymmlh.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292859/ord-hyaluronic-acid-2pct-B5-30ml-Clr-Acu_wina2w.png',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784292862/612NxRjAoCL._AC_UL495_SR435_495__mlgo4i.jpg'
    ],
    description: 'Hydrating serum with multiple forms of hyaluronic acid.',
    howToUse: 'Apply before moisturizer.',
    size: [
      { label: '30ml', stock: 31 }
    ],
    rating: 4.8,
    reviewCount: 430,
    collections: [
      'skin-exclusive'
    ],
    active: true
  },

  {
    id: 20,
    name: 'La Roche-Posay Anthelios Invisible Fluid SPF50+',
    slug: 'la-roche-posay-anthelios-fluid',
    brand: 'la-roche-posay',
    category: 'care',
    price: 1000,
    images: [
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784293725/s-l400_zm1owh.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784293721/61FD53opkLL._AC_UF1000_1000_QL80__kyyluu.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784293718/s-l1200_u2wuqd.jpg',
      'https://res.cloudinary.com/dsao6ghfo/image/upload/v1784293718/lrpproductpagesunantheliosuvmune400fluidspspf503337875797597frontpng_nvo2xc.png'
    ],
    description: 'Ultra-light sunscreen with very high UV protection.',
    howToUse: 'Apply every morning.',
    size: [
      { label: '50ml', stock: 19 }
    ],
    rating: 4.9,
    reviewCount: 391,
    collections: [
      'featured',
      'skin-exclusive'
    ],
    active: true
  }
];