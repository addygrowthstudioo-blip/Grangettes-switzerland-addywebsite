import { describe, expect, it } from 'vitest';
import { PRODUCTS, applyUploadedProductPhotos } from '@/site/data';

const photoNames = (product: { images?: string[] }) =>
  (product.images ?? []).map((url) => url.split('/').at(-1));

const uploadedPhotoProducts = [
  {
    index: 0,
    id: 'anti-ageing-face-cream',
    name: 'Anti ageing face cream',
    photos: [
      'anti-ageing_face_cream_1.png',
      'anti-ageing_face_cream_2.png',
      'anti-ageing_face_cream_3.png',
      'anti-ageing_face_cream_4.png',
    ],
  },
  {
    index: 1,
    id: 'eye-contour-gel',
    name: 'Eye contour gel',
    photos: [
      'eye_contour_gel_1.png',
      'eye_contour_gel_2.png',
      'eye_contour_gel_3.png',
      'eye_contour_gel_4.png',
    ],
  },
  {
    index: 2,
    id: 'soothing-face-cream',
    name: 'Soothing face cream',
    photos: [
      'soothing_face_cream_1.png',
      'soothing_face_cream_2.png',
      'soothing_face_cream_3.png',
      'soothing_face_cream_4.png',
    ],
  },
  {
    index: 3,
    id: 'purifying-face-gel',
    name: 'purifying face gel',
    photos: [
      'purifying_face_gel_1.png',
      'purifying_face_gel_2.png',
      'purifying_face_gel_3.png',
      'purifying_face_gel_4.png',
    ],
  },
  {
    index: 4,
    id: 'regenerating-body-milk',
    name: 'Regenerating body milk',
    photos: [
      'regenerating_body_milk_1.png',
      'regenerating_body_milk_2.png',
      'regenerating_body_milk_3.png',
      'regenerating_body_milk_4.png',
    ],
  },
  {
    index: 5,
    id: 'makeup-cleansing-face-lotion',
    name: 'Make-up cleansing face lotion',
    photos: [
      'cleansing_lotion_bottle.webp',
      'cleansing_lotion_model.webp',
      'cleansing_lotion_texture.webp',
      'cleansing_lotion_supplied_packaging.webp',
    ],
  },
];

describe.each(uploadedPhotoProducts)('$name uploaded photos', ({ index, id, name, photos }) => {
  it('uses exactly the matching uploads in order', () => {
    const product = PRODUCTS[index];
    if (!product) throw new Error(`Product ${id} is missing`);
    expect(product.id).toBe(id);
    expect(photoNames(product)).toEqual(photos);
    expect(product.image).toBe(product.images?.[0]);
    expect(product.hoverImage).toBe(product.images?.[1]);
  });

  it('preserves uploaded photos when the live catalog refreshes', () => {
    const product = PRODUCTS[index];
    if (!product) throw new Error(`Product ${id} is missing`);
    const refreshed = applyUploadedProductPhotos({
      ...product,
      id: 'live-id',
      name,
      image: 'old-photo',
      hoverImage: 'old-hover',
      images: [],
    });
    expect(refreshed.images).toEqual(product.images);
    expect(refreshed.image).toBe(product.image);
    expect(refreshed.hoverImage).toBe(product.hoverImage);
  });

  it('does not give its photos to any other product', () => {
    for (const [i, product] of PRODUCTS.entries()) {
      if (i === index) continue;
      expect(photoNames(applyUploadedProductPhotos(product))).toEqual(photoNames(product));
      expect(photoNames(product)).not.toEqual(photos);
    }
  });
});

describe('products without uploaded photos', () => {
  it('keeps the live catalog photos untouched', () => {
    const product = PRODUCTS[0];
    if (!product) throw new Error('Missing reference product');
    const unknownProduct = { ...product, id: 'unrelated-product', variantId: 'unrelated-variant', name: 'Unrelated product' };
    expect(applyUploadedProductPhotos(unknownProduct)).toBe(unknownProduct);
  });
});
