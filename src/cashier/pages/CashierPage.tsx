import { useState } from 'react'
import { ProductGrid } from '../components/ProductGrid'
import { CartPanel } from '../components/CartPanel'
import { PaymentPanel } from '../components/PaymentPanel'
import { Product, OrderItem, OrderSource, PaymentMethod } from '@shared/types'
import { createOrder } from '@shared/services/orderService'

type CartItemInput = Omit<OrderItem, 'id' | 'order_id'>

export function CashierPage() {
  const [cart, setCart] = useState<CartItemInput[]>([])
  const [showPayment, setShowPayment] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handlers for ProductGrid
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.findIndex(item => item.product_id === product.id)
      if (existing >= 0) {
        const newCart = [...prev]
        newCart[existing].quantity += 1
        return newCart
      }
      return [...prev, {
        product_id: product.id,
        product_name: product.name,
        price: product.price,
        quantity: 1,
        notes: ''
      }]
    })
  }

  // Handlers for CartPanel
  const handleUpdateQty = (index: number, delta: number) => {
    setCart(prev => {
      const newCart = [...prev]
      const newQty = newCart[index].quantity + delta
      if (newQty <= 0) {
        newCart.splice(index, 1)
      } else {
        newCart[index].quantity = newQty
      }
      return newCart
    })
  }

  const handleUpdateNotes = (index: number, notes: string) => {
    setCart(prev => {
      const newCart = [...prev]
      newCart[index].notes = notes
      return newCart
    })
  }

  // Handlers for Checkout
  const handlePaymentConfirm = async (method: PaymentMethod) => {
    setIsSubmitting(true)
    const { error } = await createOrder(cart, OrderSource.CASHIER, method)
    
    setIsSubmitting(false)
    if (!error) {
      setCart([])
      setShowPayment(false)
      // Show success toast here
    } else {
      alert('Failed to create order')
    }
  }

  return (
    <div className="flex h-full w-full overflow-hidden bg-dark-950">
      <div className="flex-1 min-w-0 h-full">
        <ProductGrid onAddToCart={handleAddToCart} />
      </div>
      
      <CartPanel 
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onUpdateNotes={handleUpdateNotes}
        onRemove={(idx: number) => handleUpdateQty(idx, -999)}
        onClear={() => setCart([])}
        onProceed={() => setShowPayment(true)}
      />

      {showPayment && (
        <PaymentPanel 
          total={cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
          onConfirm={handlePaymentConfirm}
          onCancel={() => setShowPayment(false)}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  )
}
