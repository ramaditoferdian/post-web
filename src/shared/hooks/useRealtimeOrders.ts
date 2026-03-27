import { useEffect } from 'react'
import { useOrderStore } from '../stores/orderStore'
// import { supabase } from '../supabase'
// import { Order, OrderItem } from '../types'

export function useRealtimeOrders() {
  const addOrder = useOrderStore(state => state.addOrder)
  const updateOrder = useOrderStore(state => state.updateOrder)

  useEffect(() => {
    // Temporary simulated realtime using BroadcastChannel
    const channel = new BroadcastChannel('orders-sync')
    
    channel.onmessage = (event) => {
      const { type, payload } = event.data
      if (type === 'INSERT') {
        addOrder(payload.new)
      } else if (type === 'UPDATE') {
        updateOrder(payload.new)
      }
    }

    return () => { channel.close() }
  }, [addOrder, updateOrder])
}
