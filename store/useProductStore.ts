import { create } from 'zustand';
import { Product, CreateProductData } from '../types';

interface ProductState {
  products: Product[];
  likedIds: Set<number>;
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  toggleLike: (id: number) => void;
  removeProduct: (id: number) => void;
  createProduct: (data: CreateProductData) => void;
  getProductById: (id: number) => Product | undefined;
  getProducts: ()=> Product[] | undefined
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  likedIds: new Set<number>(),
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
    const response = await fetch('https://dummyjson.com/products');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const fetchedProducts: Product[] = data.products.map((prod: any) => ({
      id: prod.id,
      title: prod.title,
      description: prod.description,
      price: prod.price,
      thumbnail: prod.thumbnail,
    }));

      // добавляем полученные продукты к тем что уже есть
      const { products } = get();
      const existingIds = new Set(products.map(prod => prod.id));
      const newFetchedProducts = fetchedProducts.filter(prod => !existingIds.has(prod.id));

      set((state) => ({
        products: [...state.products, ...newFetchedProducts],
        loading: false,
      }));
 

    } catch (error) {
      console.error('Error fetching products:', error);
      set({ error: 'Failed to load products', loading: false });
    }
  },

  toggleLike: (id: number) => {
    set((state) => {
      const newLikedIds = new Set(state.likedIds);
      if (newLikedIds.has(id)) {
        newLikedIds.delete(id);
      } else {
        newLikedIds.add(id);
      }
      return { likedIds: newLikedIds };
    });
  },

  removeProduct: (id: number) => {
    set((state) => ({
      products: state.products.filter(p => p.id !== id),
      likedIds: new Set([...state.likedIds].filter(likedId => likedId !== id)) // Удаляем из избранных, если был
    }));
  },

  createProduct: (data: CreateProductData) => {
    set((state) => {
      const newId = Math.max(...state.products.map(p => p.id), 0) + 1;
      const newProduct: Product = {
        id: newId,
        title: data.title,
        description: data.description,
        price: parseFloat(data.price), // строку в число
        thumbnail: data.thumbnail,
      };

      return {
        products: [...state.products, newProduct],
      };
    });
  },

  getProductById: (id: number) => {
    const { products } = get();
    return products.find(prod => prod.id === id);
  },

  getProducts: () => {
    const { products } = get();
    return products;
  },
}));