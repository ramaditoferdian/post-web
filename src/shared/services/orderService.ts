import { supabase } from '../supabase'
import { v4 as uuidv4 } from 'uuid'
import { Order, OrderItem, OrderSource, OrderStatus, PaymentMethod } from '../types'

// Module-level guard to prevent UI double-clicks from spawning two Supabase inserts
let _isSubmitting = false

// Temporary BroadcastChannel for frontend-only demo
const orderChannel = new BroadcastChannel('orders-sync')

export const createOrder = async (
  items: Omit<OrderItem, 'id' | 'order_id'>[],
  source: OrderSource,
  paymentMethod: PaymentMethod | null
): Promise<{ order: Order | null; error: Error | null }> => {
  if (_isSubmitting) return { order: null, error: new Error('Already submitting') }
  
  _isSubmitting = true
  try {
    const orderId = uuidv4()
    
    // Auto-generate order number YYMMDD-XXXX
    const date = new Date()
    const yymmdd = date.toISOString().slice(2, 10).replace(/-/g, '')
    const randomHex = Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0').toUpperCase()
    const order_number = `${yymmdd}-${randomHex}`

    // Calculate total
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    // Determine initial status based on payment method
    let initialStatus = OrderStatus.CREATED
    if (paymentMethod === PaymentMethod.CASH) {
      initialStatus = OrderStatus.PAID
    } else if (paymentMethod === PaymentMethod.QRIS) {
      initialStatus = OrderStatus.WAITING_PAYMENT
    }

    const newOrder: Order = {
      id: orderId,
      order_number,
      status: initialStatus,
      source,
      total,
      payment_method: paymentMethod,
      created_at: date.toISOString(),
      updated_at: date.toISOString()
    }

    const orderItems: OrderItem[] = items.map(i => ({
      ...i,
      id: uuidv4(),
      order_id: orderId
    }))

    // In a real app we'd insert into Supabase here.
    // For now, since Supabase is a placeholder, we just simulate success.
    
    // const { error: orderError } = await supabase.from('orders').insert([newOrder])
    // if (orderError) throw orderError
    // const { error: itemsError } = await supabase.from('order_items').insert(orderItems)
    // if (itemsError) throw itemsError

    // attach items for immediate local use
    newOrder.items = orderItems

    // Simulate Supabase Realtime INSERT event
    orderChannel.postMessage({ type: 'INSERT', payload: { new: newOrder } })

    return { order: newOrder, error: null }
  } catch (err: any) {
    console.error('Failed to create order:', err)
    return { order: null, error: err }
  } finally {
    _isSubmitting = false
  }
}

export const updateOrderStatus = async (
  orderId: string, 
  newStatus: OrderStatus
): Promise<{ error: Error | null }> => {
  try {
    // Real Supabase call
    // const { error } = await supabase
    //   .from('orders')
    //   .update({ status: newStatus, updated_at: new Date().toISOString() })
    //   .eq('id', orderId)
      
    // if (error) throw error
    
    // Simulate Supabase Realtime UPDATE event
    orderChannel.postMessage({ 
      type: 'UPDATE', 
      payload: { new: { id: orderId, status: newStatus, updated_at: new Date().toISOString() } } 
    })
    
    return { error: null }
  } catch (err: any) {
    console.error(`Failed to update order ${orderId} to ${newStatus}:`, err)
    return { error: err }
  }
}

export const fetchTodaysOrders = async (): Promise<Order[]> => {
  // Real app: fetch from Supabase
  // const { data } = await supabase.from('orders').select('*').gte('created_at', today)
  return []
}

export const fetchOrderItems = async (orderId: string): Promise<OrderItem[]> => {
  // Real app: fetch from Supabase
  // const { data } = await supabase.from('order_items').select('*').eq('order_id', orderId)
  return []
}
