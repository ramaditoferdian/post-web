import { create } from 'zustand'
import { Product } from '../types'
import { DUMMY_PRODUCTS } from '../data/dummyProducts'

interface ProductState {
  products: Record<string, Product>
  
  // Actions
  setProducts: (products: Product[]) => void
  setProductAvailability: (productId: string, available: boolean) => void
  
  // Selectors mapped as computed getters
  getProductsByCategory: (category: string) => Product[]
  getAllProducts: () => Product[]
}

// Convert mock array to Record for easy lookup
const initialProducts = DUMMY_PRODUCTS.reduce((acc, p) => {
  acc[p.id] = p
  return acc
}, {} as Record<string, Product>)

export const useProductStore = create<ProductState>((set, get) => ({
  products: initialProducts,

  setProducts: (productsList: Product[]) => {
    const products: Record<string, Product> = {}
    productsList.forEach(p => { products[p.id] = p })
    set({ products })
  },

  setProductAvailability: (productId: string, available: boolean) => {
    set((state) => ({
      products: {
        ...state.products,
        [productId]: {
          ...state.products[productId],
          available
        }
      }
    }))
  },

  getProductsByCategory: (category: string) => {
    const list = get().getAllProducts()
    if (category === 'All' || category === 'All Items') return list
    return list.filter(p => p.category === category)
  },

  getAllProducts: () => Object.values(get().products)
}))
