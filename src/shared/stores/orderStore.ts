import { create } from 'zustand'
import { Order, OrderItem, OrderStatus } from '../types'

interface OrderState {
  orders: Record<string, Order>             // O(1) lookups
  orderItems: Record<string, OrderItem[]>   // items keyed by order_id
  
  // Actions
  setOrders: (ordersList: Order[]) => void
  addOrder: (order: Order) => void
  updateOrder: (order: Partial<Order> & { id: string }) => void
  
  setOrderItems: (items: OrderItem[]) => void
  addOrderItem: (item: OrderItem) => void
  
  // Computed
  getTodaysOrders: () => Order[]
  getActiveKDSOrders: () => Order[]
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: {},
  orderItems: {},

  setOrders: (ordersList) => {
    const orders: Record<string, Order> = {}
    ordersList.forEach(o => { orders[o.id] = o })
    set({ orders })
  },

  addOrder: (order) => {
    set((state) => ({
      orders: { ...state.orders, [order.id]: order }
    }))
  },

  updateOrder: (orderUpdate) => {
    set((state) => {
      const existing = state.orders[orderUpdate.id]
      if (!existing) return state // Ignore updates for unknown orders
      return {
        orders: {
          ...state.orders,
          [orderUpdate.id]: { ...existing, ...orderUpdate }
        }
      }
    })
  },

  setOrderItems: (itemsList) => {
    const orderItems: Record<string, OrderItem[]> = {}
    itemsList.forEach(item => {
      if (!orderItems[item.order_id]) orderItems[item.order_id] = []
      orderItems[item.order_id].push(item)
    })
    set({ orderItems })
  },

  addOrderItem: (item) => {
    set((state) => {
      const items = state.orderItems[item.order_id] || []
      // prevent duplicates
      if (items.find(i => i.id === item.id)) return state
      
      return {
        orderItems: {
          ...state.orderItems,
          [item.order_id]: [...items, item]
        }
      }
    })
  },

  getTodaysOrders: () => {
    // In a real app, filter by today's date. For now, return all since it's a demo.
    return Object.values(get().orders).sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  },
  
  getActiveKDSOrders: () => {
    // KDS only shows PAID, IN_PROGRESS, READY
    const activeStatues = [OrderStatus.PAID, OrderStatus.IN_PROGRESS, OrderStatus.READY]
    return Object.values(get().orders)
      .filter(o => activeStatues.includes(o.status))
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) // oldest first
  }
}))
