import React from 'react'
import { Product } from '../types'
import { Plus } from 'lucide-react'

interface ProductCardProps {
  product: Product
  onClick: (product: Product) => void
  disabled?: boolean
}

export function ProductCard({ product, onClick, disabled = false }: ProductCardProps) {
  const isUnavailable = !product.available
  const isActuallyDisabled = disabled || isUnavailable

  return (
    <div 
      onClick={() => {
        if (!isActuallyDisabled) onClick(product)
      }}
      className={`
        relative overflow-hidden rounded-xl border p-4 flex flex-col h-full transition-all
        ${isActuallyDisabled 
          ? 'bg-dark-800 border-dark-700 opacity-60 cursor-not-allowed grayscale' 
          : 'bg-dark-800 border-dark-700 hover:border-blue-500/50 hover:bg-dark-700 cursor-pointer active:scale-[0.98]'
        }
      `}
    >
      {/* Decorative colored dot based on category */}
      <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${
        product.category === 'Coffee' ? 'bg-amber-700' :
        product.category === 'Food' ? 'bg-orange-600' :
        'bg-blue-500'
      }`} />

      <h3 className="font-semibold text-lg text-slate-200 mt-2 mb-1 pr-6 tracking-tight leading-tight">
        {product.name}
      </h3>
      
      <div className="mt-auto flex items-end justify-between pt-4">
        <span className="text-blue-400 font-medium">
          Rp {product.price.toLocaleString('id-ID')}
        </span>
        
        {!isActuallyDisabled && (
          <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
        )}
      </div>

      {isUnavailable && (
        <div className="absolute inset-0 bg-dark-950/40 backdrop-blur-[1px] flex items-center justify-center">
          <div className="bg-red-500/90 text-white text-xs font-bold px-3 py-1 rounded shadow-lg transform -rotate-12 outline outline-4 outline-dark-900 border border-white/20 uppercase tracking-widest">
            Habis
          </div>
        </div>
      )}
    </div>
  )
}
