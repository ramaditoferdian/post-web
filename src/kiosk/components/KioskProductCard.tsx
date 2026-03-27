import React from 'react'
import { Product } from '@shared/types'
import { Plus } from 'lucide-react'

interface KioskProductCardProps {
  product: Product
  onClick: (product: Product) => void
}

export function KioskProductCard({ product, onClick }: KioskProductCardProps) {
  // If unavailable, Kiosk hides it entirely per requirements, 
  // but if we want to show it disabled we can. The plan says "hidden or disabled".
  // Let's hide it completely via container for simpler UI, OR just return null.
  // Actually, filtering it out higher up in BrowsePage is better, but we can double check here.
  if (!product.available) return null

  return (
    <div 
      onClick={() => onClick(product)}
      className="bg-dark-900 border-2 border-dark-800 rounded-2xl p-5 flex flex-col active:scale-95 transition-transform cursor-pointer relative overflow-hidden"
    >
      {/* Visual Placeholder for Product Image */}
      <div className="w-full aspect-square bg-dark-800 rounded-xl mb-4 flex items-center justify-center border border-dark-700">
        <span className="text-4xl opacity-20">☕</span>
      </div>

      <h3 className="font-bold text-xl text-slate-100 mb-1 leading-tight">
        {product.name}
      </h3>
      
      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="text-blue-400 font-bold text-lg">
          Rp {product.price.toLocaleString('id-ID')}
        </span>
        
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-900/30">
          <Plus className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}
