import React from 'react'
import { Plus, Minus, X, AlertTriangle } from 'lucide-react'
import { KioskCartItem } from '../stores/cartStore'

interface KioskCartItemProps {
  item: KioskCartItem
  index: number
  isUnavailable: boolean
  onUpdateQty: (index: number, delta: number) => void
  onRemove: (index: number) => void
}

export function KioskCartItemComponent({ item, index, isUnavailable, onUpdateQty, onRemove }: KioskCartItemProps) {
  return (
    <div className={`p-4 rounded-2xl border-2 flex flex-col space-y-3 transition-colors ${
      isUnavailable ? 'bg-red-500/10 border-red-500/30' : 'bg-dark-900 border-dark-800'
    }`}>
      <div className="flex items-start justify-between">
        <div className="pr-4">
          <h4 className={`font-bold text-lg ${isUnavailable ? 'text-red-400' : 'text-slate-100'}`}>
            {item.product_name}
          </h4>
          <p className="text-blue-400 font-medium">Rp {item.price.toLocaleString('id-ID')}</p>
          
          {isUnavailable && (
            <div className="flex items-center text-red-500 text-sm font-bold mt-1 bg-red-500/10 px-2 py-1 rounded inline-flex">
              <AlertTriangle className="w-4 h-4 mr-1.5" />
              ITEM UNAVAILABLE
            </div>
          )}
        </div>

        <button 
          onClick={() => onRemove(index)}
          className="p-2 text-slate-500 hover:bg-dark-800 hover:text-red-400 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-dark-800/50">
        <div className="flex items-center space-x-4 bg-dark-950 rounded-xl p-1 border border-dark-800">
          <button 
            onClick={() => onUpdateQty(index, -1)}
            className="w-10 h-10 flex items-center justify-center bg-dark-800 text-slate-300 rounded-lg active:bg-dark-700"
          >
            <Minus className="w-5 h-5" />
          </button>
          <span className="font-bold text-xl text-slate-100 w-8 text-center">{item.quantity}</span>
          <button 
            onClick={() => onUpdateQty(index, 1)}
            className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-lg shadow-lg active:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
        
        <span className="font-bold text-lg text-slate-300">
          Rp {(item.price * item.quantity).toLocaleString('id-ID')}
        </span>
      </div>
    </div>
  )
}
