import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, ShoppingCart } from 'lucide-react'
import { useKioskCartStore } from '../stores/cartStore'
import { useProductStore } from '@shared/stores/productStore'
import { KioskCartItemComponent } from '../components/KioskCartItem'

export function CartPage() {
  const navigate = useNavigate()
  const items = useKioskCartStore(state => state.items)
  const { updateQuantity, updateNotes, removeItem, clearCart } = useKioskCartStore()
  const getProducts = useProductStore(state => state.getAllProducts)
  
  // Real-time availability check for products in cart
  const allProducts = getProducts()
  const productMap = new Map(allProducts.map(p => [p.id, p]))
  
  // Determine if any item in cart is currently unavailable
  const unavailableItems = items.filter(item => {
    const p = productMap.get(item.product_id)
    return p ? !p.available : true // if not found, consider it unavailable
  })
  
  const hasUnavailable = unavailableItems.length > 0
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <ShoppingCart className="w-24 h-24 text-slate-700 mb-6" />
        <h2 className="text-3xl font-bold text-slate-200 mb-2">Cart is empty</h2>
        <p className="text-slate-400 text-lg mb-8 max-w-sm">
          Looks like you haven't added anything to your cart yet.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-900/20 transition-all active:scale-95"
        >
          Browse Menu
        </button>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-dark-950">
      <div className="p-6 border-b border-dark-900 bg-dark-950 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-100">Review Your Order</h2>
        <button 
          onClick={clearCart}
          className="text-red-400 font-medium px-4 py-2 rounded-lg hover:bg-red-500/10 active:bg-red-500/20 transition-colors border border-transparent hover:border-red-500/20"
        >
          Empty Cart
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {hasUnavailable && (
          <div className="bg-red-500/10 border-2 border-red-500/30 rounded-2xl p-4 flex items-start text-red-400 mb-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <AlertCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-lg leading-tight mb-1">Items Unavailable</p>
              <p className="text-sm opacity-90 leading-snug">
                One or more items in your cart just became unavailable. Please remove them to proceed with your order.
              </p>
            </div>
          </div>
        )}

        {items.map((item, idx) => {
          const p = productMap.get(item.product_id)
          const isUnavailable = p ? !p.available : true
          
          return (
            <KioskCartItemComponent
              key={idx}
              item={item}
              index={idx}
              isUnavailable={isUnavailable}
              onUpdateQty={updateQuantity}
              onRemove={removeItem}
            />
          )
        })}
      </div>

      <div className="p-6 bg-dark-900 border-t border-dark-800 pb-safe">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xl text-slate-400 font-medium">Total Payment</span>
          <span className="text-3xl font-black text-blue-400">Rp {totalPrice.toLocaleString('id-ID')}</span>
        </div>

        <button
          onClick={() => navigate('/payment')}
          disabled={hasUnavailable}
          className="w-full py-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-2xl font-black text-2xl transition-all shadow-xl shadow-blue-900/20 disabled:shadow-none active:scale-[0.98] disabled:active:scale-100 flex items-center justify-center"
        >
          {hasUnavailable ? 'Remove Unavailable Items' : 'Pay Now'}
        </button>
      </div>
    </div>
  )
}
