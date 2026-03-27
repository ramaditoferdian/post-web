import { supabase } from '../supabase'
import { Product } from '../types'

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    // Real app: fetch from Supabase
    // const { data, error } = await supabase.from('products').select('*')
    // if (error) throw error
    // return data as Product[]
    return []
  } catch (err) {
    console.error('Failed to fetch products:', err)
    return []
  }
}

// Temporary BroadcastChannel for frontend-only demo
const productChannel = new BroadcastChannel('products-sync')

export const toggleProductAvailability = async (productId: string, isAvailable: boolean): Promise<{error: Error | null}> => {
  try {
    // Real app: update Supabase
    // const { error } = await supabase
    //   .from('products')
    //   .update({ available: isAvailable })
    //   .eq('id', productId)
    // if (error) throw error
    
    // Simulate Supabase Realtime UPDATE event
    productChannel.postMessage({ type: 'UPDATE', payload: { new: { id: productId, available: isAvailable } } })

    return { error: null }
  } catch (err: any) {
    console.error('Failed to update product availability:', err)
    return { error: err }
  }
}
