import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { QRISDisplay } from '../components/QRISDisplay'
import { useKioskCartStore } from '../stores/cartStore'
import { createOrder } from '@shared/services/orderService'
import { OrderSource, PaymentMethod } from '@shared/types'
import { CheckCircle2 } from 'lucide-react'

export function PaymentPage() {
  const navigate = useNavigate()
  const items = useKioskCartStore(state => state.items)
  const clearCart = useKioskCartStore(state => state.clearCart)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  // Redirect back if empty
  useEffect(() => {
    if (items.length === 0 && !isSuccess) {
      navigate('/')
    }
  }, [items, navigate, isSuccess])

  const handleSimulatePayment = async () => {
    setIsSubmitting(true)
    
    // Create order using shared service. Using QRIS as standard payment method for Kiosk.
    const { error } = await createOrder(items, OrderSource.KIOSK, PaymentMethod.QRIS)
    
    setIsSubmitting(false)
    if (!error) {
      setIsSuccess(true)
      clearCart()
      
      // Auto redirect after 5 seconds
      setTimeout(() => {
        navigate('/', { replace: true })
      }, 5000)
    } else {
      alert('Failed to complete order. Please try again.')
    }
  }

  if (isSuccess) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-emerald-950/20 animate-in fade-in zoom-in duration-500">
        <div className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/20 animate-bounce">
          <CheckCircle2 className="w-16 h-16 text-white" />
        </div>
        <h2 className="text-4xl font-black text-slate-100 mb-4 tracking-tight">Payment Successful!</h2>
        <p className="text-xl text-emerald-400 font-medium max-w-md mx-auto mb-12">
          Your order has been sent to the kitchen. Please take your receipt.
        </p>
        
        <button
          onClick={() => navigate('/', { replace: true })}
          className="px-8 py-4 bg-dark-800 hover:bg-dark-700 text-slate-200 rounded-xl font-bold text-lg border border-dark-700 transition-colors"
        >
          Start New Order
        </button>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-dark-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="z-10 w-full">
        <QRISDisplay 
          total={totalPrice}
          onSimulatePayment={handleSimulatePayment}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  )
}
