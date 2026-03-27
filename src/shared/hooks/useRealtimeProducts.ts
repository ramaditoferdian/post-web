import { useEffect } from 'react'
import { useProductStore } from '../stores/productStore'
// import { supabase } from '../supabase'

export function useRealtimeProducts() {
  const setProductAvailability = useProductStore(state => state.setProductAvailability)

  useEffect(() => {
    // Temporary simulated realtime using BroadcastChannel
    const channel = new BroadcastChannel('products-sync')
    
    channel.onmessage = (event) => {
      const { type, payload } = event.data
      if (type === 'UPDATE') {
        const { id, available } = payload.new
        setProductAvailability(id, available)
      }
    }

    return () => { channel.close() }
  }, [setProductAvailability])
}
