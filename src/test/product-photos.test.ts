import { describe, expect, it } from 'vitest';
import { PRODUCTS, applyUploadedProductPhotos } from '@/site/data';

describe('Anti ageing face cream uploaded photos', () => {
  it('uses exactly the four numbered uploads in order for the first product', () => {
    const product = PRODUCTS[0];
    expect(product?.id).toBe('anti-ageing-face-cream');
    expect(product?.images?.map((url) => url.split('/').at(-1))).toEqual([
      'anti-ageing_face_cream_1.png',
      'anti-ageing_face_cream_2.png',
      'anti-ageing_face_cream_3.png',
      'anti-ageing_face_cream_4.png',
    ]);
    expect(product?.image).toBe(product?.images?.[0]);
    expect(product?.hoverImage).toBe(product?.images?.[1]);
  });

  it('preserves uploaded photos when the live catalog refreshes', () => {
    const product = PRODUCTS[0];
    if (!product) throw new Error('First product is missing');
    const refreshed = applyUploadedProductPhotos({ ...product, id: 'live-id', name: 'Anti ageing face cream', image: 'old-photo', hoverImage: 'old-hover', images: [] });
    expect(refreshed.images).toEqual(product.images);
    expect(refreshed.image).toBe(product.image);
  });

  it('does not assign the first product photos to any other product', () => {
    for (const product of PRODUCTS.slice(1)) {
      expect(applyUploadedProductPhotos(product)).toBe(product);
      expect(product.images).not.toEqual(PRODUCTS[0]?.images);
    }
  });
});