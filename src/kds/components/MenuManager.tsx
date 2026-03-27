import React, { useState } from 'react'
import { X, Search } from 'lucide-react'
import { useProductStore } from '@shared/stores/productStore'
import { toggleProductAvailability } from '@shared/services/productService'

interface MenuManagerProps {
  onClose: () => void
}

export function MenuManager({ onClose }: MenuManagerProps) {
  const getAllProducts = useProductStore(state => state.getAllProducts)
  const setProductAvailability = useProductStore(state => state.setProductAvailability)
  const [searchQuery, setSearchQuery] = useState('')

  const products = getAllProducts()
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleToggle = async (productId: string, currentStatus: boolean) => {
    const newStatus = !currentStatus
    
    // Optimistic UI update
    setProductAvailability(productId, newStatus)
    
    // Request backend
    const { error } = await toggleProductAvailability(productId, newStatus)
    if (error) {
      // Revert on error
      setProductAvailability(productId, currentStatus)
      alert('Failed to update product availability')
    }
  }

  return (
    <div className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm z-50 flex justify-end animate-in slide-in-from-right-full duration-300">
      <div className="w-[400px] h-full bg-dark-900 border-l border-dark-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-dark-800 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-200">Menu Availability</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-dark-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500 transition-colors text-sm"
            />
          </div>
        </div>

        {/* Product List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar">
          {filtered.map(product => (
            <div key={product.id} className="flex items-center justify-between p-3 bg-dark-800 rounded-lg border border-dark-700">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${product.available ? 'bg-emerald-500' : 'bg-red-500'}`} />
                <span className={`font-medium ${product.available ? 'text-slate-200' : 'text-slate-500 line-through decoration-slate-600'}`}>
                  {product.name}
                </span>
              </div>
              
              <button
                onClick={() => handleToggle(product.id, product.available)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors border ${
                  product.available 
                    ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                }`}
              >
                {product.available ? 'Set Habis' : 'Set Tersedia'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
