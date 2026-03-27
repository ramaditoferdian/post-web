export enum OrderStatus {
  CREATED = 'CREATED',
  WAITING_PAYMENT = 'WAITING_PAYMENT',
  PAID = 'PAID',
  IN_PROGRESS = 'IN_PROGRESS',
  READY = 'READY',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum OrderSource {
  CASHIER = 'CASHIER',
  KIOSK = 'KIOSK'
}

export enum PaymentMethod {
  CASH = 'CASH',
  QRIS = 'QRIS'
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
  image_url: string | null
  available: boolean
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  price: number
  quantity: number
  notes: string | null
}

export interface Order {
  id: string
  order_number: string
  status: OrderStatus
  source: OrderSource
  total: number
  payment_method: PaymentMethod | null
  created_at: string
  updated_at: string
  items?: OrderItem[] // Helper array for joining
}
