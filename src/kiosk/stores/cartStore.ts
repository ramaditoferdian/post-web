import { create } from 'zustand'
import { OrderItem } from '@shared/types'

export type KioskCartItem = Omit<OrderItem, 'id' | 'order_id'>

interface CartState {
  items: KioskCartItem[]
  
  // Actions
  addItem: (item: KioskCartItem) => void
  updateQuantity: (index: number, delta: number) => void
  updateNotes: (index: number, notes: string) => void
  removeItem: (index: number) => void
  clearCart: () => void
  
  // Computed (handled via selectors in components to keep state simple)
}

export const useKioskCartStore = create<CartState>((set) => ({
  items: [],
  
  addItem: (item) => set((state) => {
    // Check if item already exists
    const existingIndex = state.items.findIndex(i => i.product_id === item.product_id)
    if (existingIndex >= 0) {
      const newItems = [...state.items]
      newItems[existingIndex].quantity += item.quantity
      return { items: newItems }
    }
    return { items: [...state.items, item] }
  }),
  
  updateQuantity: (index, delta) => set((state) => {
    const newItems = [...state.items]
    const newQty = newItems[index].quantity + delta
    if (newQty <= 0) {
      newItems.splice(index, 1)
    } else {
      newItems[index].quantity = newQty
    }
    return { items: newItems }
  }),
  
  updateNotes: (index, notes) => set((state) => {
    const newItems = [...state.items]
    newItems[index].notes = notes
    return { items: newItems }
  }),
  
  removeItem: (index) => set((state) => {
    const newItems = [...state.items]
    newItems.splice(index, 1)
    return { items: newItems }
  }),
  
  clearCart: () => set({ items: [] })
}))
