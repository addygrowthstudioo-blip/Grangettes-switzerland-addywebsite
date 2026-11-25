import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from './types';
import { PRODUCTS as initialProducts, applyUploadedProductPhotos } from './data';
import { fetchShopifyProducts } from './lib/shopify';

const CatalogContext = createContext<Product[]>(initialProducts);

export const useCatalog = () => useContext(CatalogContext);

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  useEffect(() => {
    fetchShopifyProducts()
      .then((fetched) => {
        if (fetched && fetched.length > 0) {
          setProducts(fetched.map(applyUploadedProductPhotos));
        }
      })
      .catch((err) => {
        console.error('Failed to fetch Shopify products in CatalogContext:', err);
      });
  }, []);

  return (
    <CatalogContext.Provider value={products}>
      {children}
    </CatalogContext.Provider>
  );
};
