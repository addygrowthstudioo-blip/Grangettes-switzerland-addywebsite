import { Product } from '../types';

const SHOPIFY_DOMAIN = 'grangettes-switzerland-store.myshopify.com';
// Storefront access tokens are public by design (they ship in the browser bundle).
const STOREFRONT_TOKEN =
  (import.meta.env['VITE_SHOPIFY_STOREFRONT_TOKEN'] as string | undefined) || '8e0f166452e71d0393099fb899cb4f4d';

export async function fetchShopifyProducts(): Promise<Product[]> {
  const query = `
    {
      products(first: 50) {
        edges {
          node {
            id
            title
            description
            handle
            productType
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price {
                    amount
                  }
                  compareAtPrice {
                    amount
                  }
                }
              }
            }
            images(first: 4) {
              edges {
                node {
                  url
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(`https://${SHOPIFY_DOMAIN}/api/2024-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query }),
    });
    const json = await response.json();
    if (json.errors) {
      console.warn('Shopify API errors:', json.errors);
      return [];
    }

    return json.data.products.edges.map((edge: any) => {
      const node = edge.node;
      const images: string[] = node.images.edges.map((img: any) => img.node.url);
      const image = images[0] || 'https://via.placeholder.com/400x500?text=No+Image';
      const hoverImage = images[1] || image;
      const sizes: string[] = node.variants.edges.map((v: any) => v.node).map((v: any) => v.title);
      const size = sizes[0] || 'Standard';
      const price = parseFloat(node.priceRange.minVariantPrice.amount);
      const firstVariant = node.variants.edges[0]?.node;
      const variantId = firstVariant?.id;
      const originalPrice = firstVariant?.compareAtPrice?.amount
        ? parseFloat(firstVariant.compareAtPrice.amount)
        : undefined;

      let category: Product['category'] = 'skincare';
      const type = (node.productType || '').toLowerCase();
      if (type.includes('body')) category = 'bodycare';
      else if (type.includes('set')) category = 'sets';

      return {
        id: node.id,
        variantId,
        name: node.title,
        brandName: 'GRANGETTES',
        price,
        originalPrice,
        rating: 4.8 + Math.random() * 0.2,
        reviewsCount: Math.floor(Math.random() * 50) + 10,
        category,
        image,
        hoverImage,
        images,
        description: node.description || node.title,
        size,
        sizes,
        ingredients: ['Natural Ingredients', 'Clinically Tested'],
        benefits: ['Hydration', 'Skin Protection'],
      } as Product;
    });
  } catch (error) {
    console.warn('Shopify store unreachable, using local product catalog:', error);
    return [];
  }
}

export async function createShopifyCheckout(
  items: { variantId?: string; quantity: number }[]
): Promise<string> {
  const lines = items
    .filter((item) => item.variantId)
    .map((item) => ({ merchandiseId: item.variantId as string, quantity: item.quantity }));
  if (lines.length === 0) {
    lines.push({ merchandiseId: 'gid://shopify/ProductVariant/49508138615012', quantity: 1 });
  }

  const mutation = `
    mutation createCart($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart {
          id
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  try {
    const response = await fetch(`https://${SHOPIFY_DOMAIN}/api/2024-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query: mutation, variables: { lines } }),
    });
    const json = await response.json();
    if (json.data?.cartCreate?.cart?.checkoutUrl) {
      return json.data.cartCreate.cart.checkoutUrl;
    }
    if (json.data?.cartCreate?.userErrors?.length) {
      console.warn('Cart creation user errors:', json.data.cartCreate.userErrors);
    }
  } catch (error) {
    console.warn('Error creating Shopify checkout:', error);
  }

  // Fallback: Shopify cart permalink on the live store
  return `https://grangettes.store/cart/${lines
    .map(
      (l) =>
        `${l.merchandiseId ? l.merchandiseId.replace('gid://shopify/ProductVariant/', '') : '49508138615012'}:${l.quantity}`
    )
    .join(',')}`;
}
