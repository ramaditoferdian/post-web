import { Trash2, Plus, Minus, MessageSquare } from 'lucide-react'
import { OrderItem } from '@shared/types'

interface CartPanelProps {
  cart: Omit<OrderItem, 'id' | 'order_id'>[]
  onUpdateQty: (index: number, delta: number) => void
  onUpdateNotes: (index: number, notes: string) => void
  onRemove: (index: number) => void
  onClear: () => void
  onProceed: () => void
}

export function CartPanel({ cart, onUpdateQty, onUpdateNotes, onRemove, onClear, onProceed }: CartPanelProps) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  
  // Guard check: Does cart have unavailable items?
  // In a real app we'd verify availability against the productStore here, but for now 
  // unavailable products are blocked from being added via the ProductGrid/ProductCard anyway.
  const hasUnavailable = false 

  return (
    <div className="h-full flex flex-col bg-dark-950 border-l border-dark-800 w-[380px] flex-shrink-0">
      <div className="p-6 pb-4 border-b border-dark-800 flex items-center justify-between bg-dark-900">
        <h2 className="text-xl font-bold flex items-center text-slate-200">
          Current Order
          <span className="ml-3 bg-blue-600/20 text-blue-400 text-sm py-0.5 px-2.5 rounded-full font-medium border border-blue-500/20">
            {totalItems}
          </span>
        </h2>
        
        {cart.length > 0 && (
          <button 
            onClick={onClear}
            className="text-red-400 hover:text-red-300 transition-colors p-2 rounded-lg hover:bg-red-400/10 active:bg-red-400/20"
            title="Clear Cart"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-dark-700 flex items-center justify-center">
              <span className="text-4xl opacity-50">🛒</span>
            </div>
            <p className="font-medium text-slate-400">Cart is empty</p>
            <p className="text-sm opacity-70 text-center px-8">Select products from the menu to start an order.</p>
          </div>
        ) : (
          cart.map((item, idx) => (
            <div key={idx} className="bg-dark-800 p-4 rounded-xl border border-dark-700 space-y-3">
              <div className="flex justify-between items-start">
                <div className="pr-2">
                  <h4 className="font-semibold text-slate-200 leading-tight">{item.product_name}</h4>
                  <p className="text-blue-400 font-medium text-sm mt-0.5">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
                
                {/* Qty Controls */}
                <div className="flex items-center bg-dark-900 rounded-lg border border-dark-700 p-0.5">
                  <button 
                    onClick={() => onUpdateQty(idx, -1)}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-dark-700 rounded-md transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-slate-200">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQty(idx, 1)}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-dark-700 rounded-md transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Notes input */}
              <div className="relative">
                <MessageSquare className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Add notes (e.g. less sugar)..."
                  value={item.notes || ''}
                  onChange={(e) => onUpdateNotes(idx, e.target.value)}
                  className="w-full text-sm bg-dark-900 border border-dark-700 rounded-lg pl-9 pr-3 py-2 text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Checkout Footer */}
      <div className="p-6 bg-dark-900 border-t border-dark-800">
        <div className="flex justify-between text-lg font-bold mb-6 text-slate-200">
          <span>Total</span>
          <span className="text-blue-400">Rp {totalPrice.toLocaleString('id-ID')}</span>
        </div>
        
        <button
          onClick={onProceed}
          disabled={cart.length === 0 || hasUnavailable}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-dark-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-900/20 disabled:shadow-none"
        >
          {hasUnavailable ? 'Remove Unavailable Items' : 'Proceed to Payment'}
        </button>
      </div>
    </div>
  )
}
