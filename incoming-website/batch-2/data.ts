import { Product, Testimonial, BlogPost } from './types';

// Import image assets directly for Vite bundling
import heroSilkform from './assets/images/hero_silkform_tube_1784530581421.jpg';
import beautyInBalance from './assets/images/beauty_in_balance_models_1784530598403.jpg';
import essentialFormula from './assets/images/essential_formula_smile_1784530612937.jpg';
import glowtoneDna from './assets/images/pink_glowtone_dna_1784628322206.jpg';
import glowtoneDnaOriginal from './assets/images/glowtone_cream_dna_1784530630428.jpg';
import dnaGlassBg from './assets/images/dna_glass_bg_1784630451499.jpg';
import beigeCreamTube from './assets/images/beige_cream_tube_1784630470474.jpg';
import goldelixirFaceOil from './assets/images/goldelixir_face_oil_1784631756604.jpg';
import aquaveilMicellarToner from './assets/images/aquaveil_micellar_toner_1784631775450.jpg';
import dailyResetSet from './assets/images/daily_reset_set_1784631793748.jpg';
import everydayGlowSet from './assets/images/everyday_glow_set_1784623600295.jpg';
import softpressBodyEmulsion from './assets/images/softpress_body_emulsion_1784623617371.jpg';
import velvetsheildBodyBalm from './assets/images/velvetsheild_body_balm_1784623634315.jpg';

export const IMAGES = {
  heroSilkform,
  beautyInBalance,
  essentialFormula,
  glowtoneDna,
  glowtoneDnaOriginal,
  dnaGlassBg,
  beigeCreamTube,
  goldelixirFaceOil,
  aquaveilMicellarToner,
  dailyResetSet,
  everydayGlowSet,
  softpressBodyEmulsion,
  velvetsheildBodyBalm,
  creamTexture: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1000',
  serumModel: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
  bodycareModel: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600',
  setsModel: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=600',
  pocketModel: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600'
};

export const PRODUCTS: Product[] = [
  {
    id: 'everyday-glow-set',
    variantId: 'gid://shopify/ProductVariant/49508152312036',
    name: 'Everyday Glow Set',
    brandName: 'Grangettes Switzerland',
    price: 112.00,
    rating: 4.9,
    reviewsCount: 142,
    category: 'sets',
    image: IMAGES.everydayGlowSet,
    hoverImage: IMAGES.creamTexture,
    description: 'A complete daily glow collection featuring our Softpress Body Emulsion, Glowtone Radiance Cream, and hydration boosters. Together, they create a synchronized pathway to balanced, radiant, and resilient skin.',
    size: 'Full Kit',
    sizes: ['Full Kit'],
    ingredients: ['Softpress Body Emulsion', 'Glowtone Radiance Cream', 'Botanical Squalane', 'Stabilized Vitamin C'],
    benefits: ['Provides complete all-day hydration from face to body', 'Synchronizes moisture levels and cellular renewal', 'Reduces redness and skin fatigue', 'Saves over 20% compared to purchasing separately']
  },
  {
    id: 'silkform-lifting-gel',
    variantId: 'gid://shopify/ProductVariant/49508155556068',
    name: 'Silkform Lifting Gel',
    brandName: 'Grangettes Switzerland',
    price: 42.00,
    rating: 4.8,
    reviewsCount: 124,
    category: 'skincare',
    isNew: true,
    image: IMAGES.heroSilkform,
    hoverImage: IMAGES.beautyInBalance,
    description: 'An advanced lifting gel concentrate formulated with Coenzyme Q10 and pure encapsulated Retinol. It rapidly firms saggy skin, improves elastic rebound, and deeply hydrates for a youthful visage.',
    size: '30 ml / 1.0 fl.oz.',
    sizes: ['30 ml', '50 ml'],
    ingredients: ['Coenzyme Q10', 'Encapsulated Retinol', 'Marine Collagen', 'Hyaluronic Acid', 'Centella Asiatica Extract'],
    benefits: ['Visibly lifts and tightens facial contours', 'Reduces appearance of fine lines and deep wrinkles', 'Promotes cellular renewal and collagen synthesis', 'Deep lock-in hydration up to 24 hours']
  },
  {
    id: 'softpress-body-emulsion',
    variantId: 'gid://shopify/ProductVariant/49508192911588',
    name: 'Softpress Body Emulsion',
    brandName: 'Grangettes Switzerland',
    price: 38.00,
    rating: 4.7,
    reviewsCount: 98,
    category: 'bodycare',
    image: IMAGES.softpressBodyEmulsion,
    hoverImage: IMAGES.creamTexture,
    description: 'A luxurious, rapidly absorbing body lotion loaded with essential lipids, niacinamide, and botanical squalane. Restores skin moisture barrier while smoothing dry patches and flaky texture.',
    size: '200 ml / 6.8 fl.oz.',
    sizes: ['200 ml', '400 ml'],
    ingredients: ['Botanical Squalane', 'Niacinamide 5%', 'Ceramide NP', 'Shea Butter', 'Organic Aloe Vera'],
    benefits: ['Intensely hydrates and repairs lipid barrier', 'Improves skin elasticity and overall tone', 'Absorbs instantly without greasy residue', 'Fades dullness and uneven texture']
  },
  {
    id: 'glowtone-radiance-cream',
    variantId: 'gid://shopify/ProductVariant/49508152312036',
    name: 'Glowtone Radiance Cream',
    brandName: 'Grangettes Switzerland',
    price: 48.00,
    rating: 4.9,
    reviewsCount: 156,
    category: 'skincare',
    isNew: true,
    image: IMAGES.beigeCreamTube,
    hoverImage: IMAGES.creamTexture,
    description: 'Dermatologist-tested radiance correcting cream designed to reduce redness, skin fatigue, and hyperpigmentation. Infused with stabilized Vitamin C and Peptide complex for a lit-from-within glow.',
    size: '40 ml / 1.35 fl.oz.',
    sizes: ['40 ml', '60 ml'],
    ingredients: ['Stabilized Vitamin C', 'Oligopeptide-34', 'Pro-Vitamin B5', 'Green Tea Extract', 'Allantoin'],
    benefits: ['Evens skin tone and targets hyperpigmentation', 'Provides intensive antioxidant defense', 'Soothes redness and post-procedure irritation', 'Imparts a soft-focus velvet radiant finish']
  },
  {
    id: 'velvetsheild-body-balm',
    variantId: 'gid://shopify/ProductVariant/49508192911588',
    name: 'Velvetsheild Body Balm',
    brandName: 'Grangettes Switzerland',
    price: 44.00,
    rating: 4.6,
    reviewsCount: 74,
    category: 'bodycare',
    image: IMAGES.velvetsheildBodyBalm,
    hoverImage: IMAGES.creamTexture,
    description: 'A decadent, melt-in-skin concentrated balm for ultra-dry areas. Heals and protects skin in extreme environments, leaving a velvet-soft protective shield.',
    size: '50 ml / 1.7 fl.oz.',
    sizes: ['50 ml', '100 ml'],
    ingredients: ['Moringa Seed Oil', 'Cupuacu Butter', 'Golden Jojoba', 'Vitamin E', 'Roman Chamomile Oil'],
    benefits: ['Locks in deep, long-lasting environmental moisture', 'Heals severe cracking, flaking, and rough skin', 'Forms a protective breathable barrier', 'Calms irritated, wind-burned skin']
  },
  {
    id: 'daily-reset-set',
    name: 'Daily Reset Set',
    brandName: 'Grangettes Switzerland',
    price: 98.00,
    originalPrice: 115.00,
    rating: 5.0,
    reviewsCount: 230,
    category: 'sets',
    isNew: true,
    image: IMAGES.dailyResetSet,
    hoverImage: IMAGES.creamTexture,
    description: 'The ultimate synergistic regimen including our flagship Silkform Lifting Gel and Glowtone Radiance Cream, designed to restore harmony, elasticity, and brilliant luminosity daily.',
    size: 'Full Kit',
    sizes: ['Full Kit'],
    ingredients: ['Combination of Silkform Gel & Glowtone Radiance Cream'],
    benefits: ['Complete 2-step daily firming and brightening routine', 'Optimizes serum-to-cream moisture delivery', 'Saves 15% compared to purchasing items separately', 'Comes in a luxury collectible gift box']
  },
  {
    id: 'aquaveil-micellar-toner',
    name: 'Aquaveil Micellar Toner',
    brandName: 'Grangettes Switzerland',
    price: 36.00,
    rating: 4.5,
    reviewsCount: 65,
    category: 'skincare',
    image: IMAGES.aquaveilMicellarToner,
    hoverImage: IMAGES.creamTexture,
    description: 'A hydrating 2-in-1 toner and micellar solution that sweeps away microscopic impurities, resets skin pH, and preps for active serum absorption.',
    size: '150 ml / 5.1 fl.oz.',
    sizes: ['150 ml', '250 ml'],
    ingredients: ['Micellar Micelles', 'Rose Water', 'Hyaluronic Acid Complex', 'Witch Hazel', 'Cucumber Extract'],
    benefits: ['Cleanses deeply without drying or stripping skin', 'Restores optimal skin pH balance immediately', 'Prepares pores for maximum product absorption', 'Soothes and cools inflamed or tight skin']
  },
  {
    id: 'goldelixir-face-oil',
    name: 'Goldelixir Face Oil',
    brandName: 'Grangettes Switzerland',
    price: 54.00,
    originalPrice: 68.00,
    rating: 4.8,
    reviewsCount: 112,
    category: 'skincare',
    isNew: true,
    image: IMAGES.goldelixirFaceOil,
    hoverImage: IMAGES.creamTexture,
    description: 'An exquisite face oil blending 8 rare organic cold-pressed seed oils to deeply nourish, repair, and plump skin. Imparts a luxurious satiny gloss without weight.',
    size: '30 ml / 1.0 fl.oz.',
    sizes: ['30 ml'],
    ingredients: ['Organic Rosehip Oil', 'Prickly Pear Seed Oil', 'Argan Oil', 'Sea Buckthorn', 'Marula Oil'],
    benefits: ['Intensely plumps and smooths fine expression lines', 'Replenishes essential fatty acids and lipids', 'Brightens dull, tired, sleep-deprived skin', 'Creates a radiant, dewy finish under makeup']
  },
  {
    id: 'day-glow-set',
    name: 'Day Glow Set',
    brandName: 'Grangettes Switzerland',
    price: 82.00,
    originalPrice: 94.00,
    rating: 4.8,
    reviewsCount: 88,
    category: 'sets',
    image: IMAGES.everydayGlowSet,
    hoverImage: IMAGES.creamTexture,
    description: 'Awaken your radiance with our Day Glow duo. Featuring our high-absorption Micellar Toner and Superstar Face Oil to leave a perfect, bouncy morning skin finish.',
    size: 'Duo Kit',
    sizes: ['Duo Kit'],
    ingredients: ['Micellar Toner', 'Superstar Face Oil'],
    benefits: ['Bouncy morning complexion starter kit', 'Feeds skin with protective antioxidants', 'Smooths skin surface for perfect cosmetic application', 'Maintains long-lasting skin moisture retention']
  },
  {
    id: 'makeup-cleansing-face-lotion',
    variantId: 'gid://shopify/ProductVariant/49508582228196',
    name: 'Make-up cleansing face lotion',
    brandName: 'Grangettes Switzerland',
    price: 35.00,
    originalPrice: 45.00,
    rating: 4.9,
    reviewsCount: 156,
    category: 'skincare',
    image: '/Make-up cleansing face lotion before image.png',
    hoverImage: '/Make-up cleansing face lotion after image.png',
    description: 'A gentle yet effective face lotion designed to effortlessly remove makeup while cleansing and refreshing your skin.',
    size: '150 ml / 5.0 fl.oz.',
    sizes: ['150 ml'],
    ingredients: ['Micellar Water', 'Aloe Vera', 'Chamomile Extract'],
    benefits: ['Removes waterproof makeup', 'Soothes and hydrates skin', 'Leaves skin feeling fresh and clean']
  },
  {
    id: 'soothing-face-cream',
    variantId: 'gid://shopify/ProductVariant/49508152312036',
    name: 'Soothing face cream',
    brandName: 'Grangettes Switzerland',
    price: 42.00,
    originalPrice: 60.00,
    rating: 4.9,
    reviewsCount: 128,
    category: 'skincare',
    image: '/Soothing face cream before image.png',
    hoverImage: '/Soothing face cream after image.png',
    description: 'A deeply nourishing and soothing face cream designed to calm redness, restore natural barrier function, and provide long-lasting comfort.',
    size: '50 ml / 1.7 fl.oz.',
    sizes: ['50 ml'],
    ingredients: ['Ceramides', 'Centella Asiatica', 'Colloidal Oatmeal', 'Squalane'],
    benefits: ['Relieves skin tightness & irritation', 'Reinforces protective skin barrier', 'Smooths rough texture for velvety soft feel']
  },
  {
    id: 'purifying-face-gel',
    variantId: 'gid://shopify/ProductVariant/49508155556068',
    name: 'Purifying face gel',
    brandName: 'Grangettes Switzerland',
    price: 28.00,
    originalPrice: 38.00,
    rating: 4.8,
    reviewsCount: 112,
    category: 'skincare',
    image: '/purifying face gel before image.png',
    hoverImage: '/purifying face gel after image.png',
    description: 'A deep-cleansing face gel that purifies pores and balances oil production for a clear, matte complexion.',
    size: '100 ml / 3.4 fl.oz.',
    sizes: ['100 ml'],
    ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Zinc PCA'],
    benefits: ['Deeply cleanses pores', 'Reduces excess sebum', 'Prevents breakouts']
  },
  {
    id: 'anti-ageing-face-cream',
    variantId: 'gid://shopify/ProductVariant/49508138615012',
    name: 'Anti-ageing face cream',
    brandName: 'Grangettes Switzerland',
    price: 65.00,
    originalPrice: 85.00,
    rating: 4.9,
    reviewsCount: 204,
    category: 'skincare',
    image: '/Anti-ageing face cream before image.png',
    hoverImage: '/Anti-ageing face cream after image.png',
    description: 'An advanced anti-ageing cream formulated to visibly reduce fine lines and wrinkles while intensely hydrating the skin.',
    size: '50 ml / 1.7 fl.oz.',
    sizes: ['50 ml'],
    ingredients: ['Retinol', 'Peptides', 'Hyaluronic Acid'],
    benefits: ['Firms and plumps skin', 'Reduces fine lines', 'Deeply moisturizes']
  },
  {
    id: 'eye-contour-gel',
    variantId: 'gid://shopify/ProductVariant/49508146446564',
    name: 'Eye contour gel',
    brandName: 'Grangettes Switzerland',
    price: 38.00,
    originalPrice: 48.00,
    rating: 4.8,
    reviewsCount: 95,
    category: 'skincare',
    image: '/Eye contour gel before image.png',
    hoverImage: '/Eye contour gel after image.png',
    description: 'A refreshing eye gel that targets dark circles, puffiness, and fine lines around the delicate eye contour.',
    size: '15 ml / 0.5 fl.oz.',
    sizes: ['15 ml'],
    ingredients: ['Caffeine', 'Niacinamide', 'Hyaluronic Acid', 'Peptides'],
    benefits: ['Reduces puffiness & dark circles', 'Smoothes delicate eye area', 'Provides immediate cooling hydration']
  },
  {
    id: 'regenerating-body-milk',
    variantId: 'gid://shopify/ProductVariant/49508192911588',
    name: 'Regenerating body milk',
    brandName: 'Grangettes Switzerland',
    price: 40.00,
    originalPrice: 52.00,
    rating: 4.9,
    reviewsCount: 140,
    category: 'bodycare',
    image: '/Regenerating body milk before image.png',
    hoverImage: '/Regenerating body milk after image.png',
    description: 'A lightweight yet deeply hydrating body milk that absorbs quickly to restore skin supple elasticity and radiance.',
    size: '200 ml / 6.8 fl.oz.',
    sizes: ['200 ml'],
    ingredients: ['Shea Butter', 'Vitamin E', 'Squalane', 'Jojoba Oil'],
    benefits: ['Intense 24h body hydration', 'Non-greasy rapid absorption', 'Improves skin elasticity & firmness']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    author: 'Priya Nathan',
    role: 'Dermatologist',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    text: '"I\'ve tried everything at this price point and nothing comes close. My skin feels balanced after every wash, which used to be a problem for me."',
    rating: 4,
    productImage: IMAGES.heroSilkform,
    productName: 'Silkform Lifting Gel',
    productPrice: 42.00
  },
  {
    id: 'testimonial-2',
    author: 'Camille Rose',
    role: 'Makeup Artist',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    text: '"Nothing else I have used keeps my skin this soft for so long. It has become the one step in my routine I never skip."',
    rating: 4,
    productImage: IMAGES.beigeCreamTube,
    productName: 'Glowtone Radiance Cream',
    productPrice: 48.00
  },
  {
    id: 'testimonial-3',
    author: 'Monica Webb',
    role: 'Skincare Blogger',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    text: '"I was skeptical at first, but the texture and result won me over fast. My skin feels noticeably smoother, even in dry winter months."',
    rating: 4,
    productImage: IMAGES.aquaveilMicellarToner,
    productName: 'Aquaveil Micellar Toner',
    productPrice: 36.00
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Everyday Body Care Essentials for Busy Routines',
    category: 'Routine',
    author: 'Sam Smith',
    date: '18.06.26',
    image: '/skin editorial image 1.png',
    fallbackImage: IMAGES.softpressBodyEmulsion,
    readTime: '4 min read'
  },
  {
    id: 'post-2',
    title: 'The Glow Cream Behind Smooth and Even Skin',
    category: 'Glow',
    author: 'Sam Smith',
    date: '18.06.26',
    image: '/skin editoiral image 2.png',
    fallbackImage: IMAGES.serumModel,
    readTime: '5 min read'
  },
  {
    id: 'post-3',
    title: 'Firming Body Balms Designed for Dry Skin Support',
    category: 'Hydration',
    author: 'Sam Smith',
    date: '18.06.26',
    image: '/skin editorial image 3.png',
    fallbackImage: IMAGES.velvetsheildBodyBalm,
    readTime: '6 min read'
  }
];

export const INTENTION_CARDS = [
  {
    id: '1',
    number: '1',
    pill: 'Step 1',
    image: '/card 1 image.png',
    title: 'Step 1',
    text: 'Experience deep hydration and rejuvenation with our expertly formulated products that leave your skin feeling fresh and revitalized.'
  },
  {
    id: '2',
    number: '2',
    pill: 'Step 2',
    image: '/card 2 image.png',
    title: 'Step 2',
    text: "Unlock your skin's natural glow and radiance with our powerful ingredients that enhance luminosity for a vibrant, youthful appearance."
  },
  {
    id: '3',
    number: '3',
    pill: 'Step 3',
    image: '/card 3 image.png',
    title: 'Step 3',
    text: 'Harness the power of advanced molecular technology in our formulas, delivering targeted benefits for smoother, healthier skin.'
  }
];
