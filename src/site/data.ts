import { assetUrl } from './assetUrl';
import { Product, Testimonial, BlogPost } from './types';
import { pub } from './publicAssets';
import antiAgeingPhoto1 from './media/anti-ageing_face_cream_1.png.asset.json';
import antiAgeingPhoto2 from './media/anti-ageing_face_cream_2.png.asset.json';
import antiAgeingPhoto3 from './media/anti-ageing_face_cream_3.png.asset.json';
import antiAgeingPhoto4 from './media/anti-ageing_face_cream_4.png.asset.json';
import eyeContourPhoto1 from './media/eye_contour_gel_1.png.asset.json';
import eyeContourPhoto2 from './media/eye_contour_gel_2.png.asset.json';
import eyeContourPhoto3 from './media/eye_contour_gel_3.png.asset.json';
import eyeContourPhoto4 from './media/eye_contour_gel_4.png.asset.json';
import soothingPhoto1 from './media/soothing_face_cream_1.png.asset.json';
import soothingPhoto2 from './media/soothing_face_cream_2.png.asset.json';
import soothingPhoto3 from './media/soothing_face_cream_3.png.asset.json';
import soothingPhoto4 from './media/soothing_face_cream_4.png.asset.json';
import purifyingPhoto1 from './media/purifying_face_gel_1.png.asset.json';
import purifyingPhoto2 from './media/purifying_face_gel_2.png.asset.json';
import purifyingPhoto3 from './media/purifying_face_gel_3.png.asset.json';
import purifyingPhoto4 from './media/purifying_face_gel_4.png.asset.json';
import bodyMilkPhoto1 from './media/regenerating_body_milk_1.png.asset.json';
import bodyMilkPhoto2 from './media/regenerating_body_milk_2.png.asset.json';
import bodyMilkPhoto3 from './media/regenerating_body_milk_3.png.asset.json';
import bodyMilkPhoto4 from './media/regenerating_body_milk_4.png.asset.json';
import lotionBottle from './media/cleansing_lotion_bottle.webp.asset.json';
import lotionModel from './media/cleansing_lotion_model.webp.asset.json';
import lotionTexture from './media/cleansing_lotion_texture.webp.asset.json';
import lotionPackaging from './media/cleansing_lotion_supplied_packaging.webp.asset.json';

// Import image assets directly for Vite bundling
// Original bundled AQUA images could not be recovered (the files on the old site are corrupted),
// so these fallbacks point at the matching uploaded Grangettes photos instead.
const heroSilkform = pub('/HERO SECTION IMAGE 1.png');
const beautyInBalance = pub('/HERO SECTION IMAGE 3.png');
const essentialFormula = pub('/HERO SECTION IMAGE 1.png');
const glowtoneDna = pub('/our core philosophy image.png');
const glowtoneDnaOriginal = pub('/our core philosophy image.png');
const dnaGlassBg = pub('/our core philosophy image.png');
const beigeCreamTube = pub('/card 2 image.png');
const goldelixirFaceOil = pub('/Gallery image 5.png');
const aquaveilMicellarToner = pub('/Gallery image 6.png');
const dailyResetSet = pub('/sets image.png');
const everydayGlowSet = pub('/sets image.png');
const softpressBodyEmulsion = pub('/bodycare image.png');
const velvetsheildBodyBalm = pub('/bodycare image.png');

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

// Local copy of the six live Grangettes products (used when the Shopify store cannot be reached).
// Photos come from the live grangettes.store shop; variant IDs match that shop for checkout.
export const PRODUCTS: Product[] = [
  {
    id: 'anti-ageing-face-cream',
    variantId: 'gid://shopify/ProductVariant/44212653359421',
    name: 'Anti-ageing face cream',
    brandName: 'GRANGETTES',
    price: 37.00,
    rating: 4.9,
    reviewsCount: 24,
    category: 'skincare',
    image: assetUrl(antiAgeingPhoto1.url),
    hoverImage: assetUrl(antiAgeingPhoto2.url),
    images: [
      assetUrl(antiAgeingPhoto1.url),
      assetUrl(antiAgeingPhoto2.url),
      assetUrl(antiAgeingPhoto3.url),
      assetUrl(antiAgeingPhoto4.url)
    ],
    description: 'An advanced anti-ageing cream formulated to visibly reduce fine lines and wrinkles while intensely hydrating the skin.',
    size: 'Default Title',
    sizes: ['Default Title'],
    ingredients: ['Retinol', 'Peptides', 'Hyaluronic Acid'],
    benefits: ['Firms and plumps skin', 'Reduces fine lines', 'Deeply moisturizes']
  },
  {
    id: 'eye-contour-gel',
    variantId: 'gid://shopify/ProductVariant/44212673675581',
    name: 'Eye contour gel',
    brandName: 'GRANGETTES',
    price: 35.00,
    rating: 4.8,
    reviewsCount: 31,
    category: 'skincare',
    image: assetUrl(eyeContourPhoto1.url),
    hoverImage: assetUrl(eyeContourPhoto2.url),
    images: [
      assetUrl(eyeContourPhoto1.url),
      assetUrl(eyeContourPhoto2.url),
      assetUrl(eyeContourPhoto3.url),
      assetUrl(eyeContourPhoto4.url)
    ],
    description: 'A refreshing eye gel that targets dark circles, puffiness, and fine lines around the delicate eye contour.',
    size: 'Default Title',
    sizes: ['Default Title'],
    ingredients: ['Caffeine', 'Niacinamide', 'Hyaluronic Acid', 'Peptides'],
    benefits: ['Reduces puffiness & dark circles', 'Smoothes delicate eye area', 'Provides immediate cooling hydration']
  },
  {
    id: 'soothing-face-cream',
    variantId: 'gid://shopify/ProductVariant/44212673610045',
    name: 'Soothing face cream',
    brandName: 'GRANGETTES',
    price: 35.00,
    rating: 4.9,
    reviewsCount: 18,
    category: 'skincare',
    image: assetUrl(soothingPhoto1.url),
    hoverImage: assetUrl(soothingPhoto2.url),
    images: [
      assetUrl(soothingPhoto1.url),
      assetUrl(soothingPhoto2.url),
      assetUrl(soothingPhoto3.url),
      assetUrl(soothingPhoto4.url)
    ],
    description: 'A deeply nourishing and soothing face cream designed to calm redness, restore natural barrier function, and provide long-lasting comfort.',
    size: 'Default Title',
    sizes: ['Default Title'],
    ingredients: ['Ceramides', 'Centella Asiatica', 'Colloidal Oatmeal', 'Squalane'],
    benefits: ['Relieves skin tightness & irritation', 'Reinforces protective skin barrier', 'Smooths rough texture for velvety soft feel']
  },
  {
    id: 'purifying-face-gel',
    variantId: 'gid://shopify/ProductVariant/44212673577277',
    name: 'purifying face gel',
    brandName: 'GRANGETTES',
    price: 36.00,
    rating: 4.8,
    reviewsCount: 42,
    category: 'skincare',
    image: assetUrl(purifyingPhoto1.url),
    hoverImage: assetUrl(purifyingPhoto2.url),
    images: [
      assetUrl(purifyingPhoto1.url),
      assetUrl(purifyingPhoto2.url),
      assetUrl(purifyingPhoto3.url),
      assetUrl(purifyingPhoto4.url)
    ],
    description: 'A deep-cleansing face gel that purifies pores and balances oil production for a clear, matte complexion.',
    size: 'Default Title',
    sizes: ['Default Title'],
    ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Zinc PCA'],
    benefits: ['Deeply cleanses pores', 'Reduces excess sebum', 'Prevents breakouts']
  },
  {
    id: 'regenerating-body-milk',
    variantId: 'gid://shopify/ProductVariant/44212673806653',
    name: 'Regenerating body milk',
    brandName: 'GRANGETTES',
    price: 35.00,
    rating: 4.9,
    reviewsCount: 27,
    category: 'bodycare',
    image: assetUrl(bodyMilkPhoto1.url),
    hoverImage: assetUrl(bodyMilkPhoto2.url),
    images: [
      assetUrl(bodyMilkPhoto1.url),
      assetUrl(bodyMilkPhoto2.url),
      assetUrl(bodyMilkPhoto3.url),
      assetUrl(bodyMilkPhoto4.url)
    ],
    description: 'A lightweight yet deeply hydrating body milk that absorbs quickly to restore skin supple elasticity and radiance.',
    size: 'Default Title',
    sizes: ['Default Title'],
    ingredients: ['Shea Butter', 'Vitamin E', 'Squalane', 'Jojoba Oil'],
    benefits: ['Intense 24h body hydration', 'Non-greasy rapid absorption', 'Improves skin elasticity & firmness']
  },
  {
    id: 'makeup-cleansing-face-lotion',
    variantId: 'gid://shopify/ProductVariant/44212673708349',
    name: 'Make-up cleansing face lotion',
    brandName: 'GRANGETTES',
    price: 29.00,
    rating: 4.9,
    reviewsCount: 11,
    category: 'skincare',
    image: assetUrl(lotionBottle.url),
    hoverImage: assetUrl(lotionModel.url),
    images: [
      assetUrl(lotionBottle.url),
      assetUrl(lotionModel.url),
      assetUrl(lotionTexture.url),
      assetUrl(lotionPackaging.url)
    ],
    description: 'A gentle yet effective face lotion designed to effortlessly remove makeup while cleansing and refreshing your skin.',
    size: 'Default Title',
    sizes: ['Default Title'],
    ingredients: ['Micellar Water', 'Aloe Vera', 'Chamomile Extract'],
    benefits: ['Removes waterproof makeup', 'Soothes and hydrates skin', 'Leaves skin feeling fresh and clean']
  }
];

// Uploaded photos stay authoritative even when the live catalog refreshes.
// Products whose photos the owner supplied. Those uploads stay authoritative
// even when the live catalog refreshes.
const UPLOADED_PHOTO_PRODUCT_IDS = new Set(['anti-ageing-face-cream', 'eye-contour-gel', 'soothing-face-cream', 'purifying-face-gel', 'regenerating-body-milk', 'makeup-cleansing-face-lotion']);

export function applyUploadedProductPhotos(product: Product): Product {
  const normalize = (name: string) => name.toLowerCase().replace(/[-\s]+/g, ' ').trim();
  const uploadedProduct = PRODUCTS.find(
    (candidate) =>
      product.id === candidate.id
      || (Boolean(product.variantId) && product.variantId === candidate.variantId)
      || normalize(product.name) === normalize(candidate.name)
  );
  if (!uploadedProduct || !UPLOADED_PHOTO_PRODUCT_IDS.has(uploadedProduct.id)) return product;
  return { ...product, image: uploadedProduct.image, hoverImage: uploadedProduct.hoverImage, images: uploadedProduct.images ?? [] };
}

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
    image: pub('/skin editorial image 1.png'),
    fallbackImage: IMAGES.softpressBodyEmulsion,
    readTime: '4 min read'
  },
  {
    id: 'post-2',
    title: 'The Glow Cream Behind Smooth and Even Skin',
    category: 'Glow',
    author: 'Sam Smith',
    date: '18.06.26',
    image: pub('/skin editoiral image 2.png'),
    fallbackImage: IMAGES.serumModel,
    readTime: '5 min read'
  },
  {
    id: 'post-3',
    title: 'Firming Body Balms Designed for Dry Skin Support',
    category: 'Hydration',
    author: 'Sam Smith',
    date: '18.06.26',
    image: pub('/skin editorial image 3.png'),
    fallbackImage: IMAGES.velvetsheildBodyBalm,
    readTime: '6 min read'
  }
];

export const INTENTION_CARDS = [
  {
    id: '1',
    number: '1',
    pill: 'Step 1',
    image: pub('/card 1 image.png'),
    title: 'Step 1',
    text: 'Experience deep hydration and rejuvenation with our expertly formulated products that leave your skin feeling fresh and revitalized.'
  },
  {
    id: '2',
    number: '2',
    pill: 'Step 2',
    image: pub('/card 2 image.png'),
    title: 'Step 2',
    text: "Unlock your skin's natural glow and radiance with our powerful ingredients that enhance luminosity for a vibrant, youthful appearance."
  },
  {
    id: '3',
    number: '3',
    pill: 'Step 3',
    image: pub('/card 3 image.png'),
    title: 'Step 3',
    text: 'Harness the power of advanced molecular technology in our formulas, delivering targeted benefits for smoother, healthier skin.'
  }
];
