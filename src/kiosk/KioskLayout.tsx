import React from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Coffee } from 'lucide-react'
import { useKioskCartStore } from './stores/cartStore'
import { useRealtimeProducts } from '@shared/hooks/useRealtimeProducts'
import { useRealtimeOrders } from '@shared/hooks/useRealtimeOrders'

export function KioskLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const items = useKioskCartStore(state => state.items)
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const isBrowsePage = location.pathname === '/'

  // We only need products to check availability, not orders, but 
  // keeping both synchronized is useful if payment relies on order state.
  useRealtimeProducts()
  useRealtimeOrders()

  return (
    <div className="flex flex-col h-screen w-full bg-dark-950 text-dark-50 max-w-4xl mx-auto shadow-2xl border-x border-dark-900">
      {/* Header */}
      <header className="h-20 flex-shrink-0 bg-dark-900 border-b border-dark-800 flex items-center justify-between px-6 z-10">
        <div className="flex items-center">
          {!isBrowsePage && (
            <button 
              onClick={() => navigate(-1)}
              className="mr-4 p-2 bg-dark-800 text-slate-300 rounded-full hover:bg-dark-700 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-2xl leading-tight tracking-tight text-slate-100">POS Cafe</h1>
            </div>
          </div>
        </div>

        {/* Cart Button (Only on Browse Page) */}
        {isBrowsePage && (
          <button 
            onClick={() => navigate('/cart')}
            className="flex items-center px-4 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20"
          >
            <ShoppingCart className="w-5 h-5 mr-3" />
            <span className="mr-3">{totalItems} Items</span>
            <div className="bg-white/20 px-2 py-0.5 rounded text-sm min-w-[28px] text-center">
              {items.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString('id-ID')}
            </div>
          </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative bg-dark-950">
        <Outlet />
      </main>
    </div>
  )
}
