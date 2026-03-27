import React, { useState } from 'react'
import { Search, LayoutGrid, List as ListIcon } from 'lucide-react'
import { ProductCard } from '@shared/components'
import { useProductStore } from '@shared/stores/productStore'
import { Product } from '@shared/types'

const CATEGORIES = ['All', 'Coffee', 'Food', 'Drinks']

export function ProductGrid({ onAddToCart }: { onAddToCart: (p: Product) => void }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  const getProductsByCategory = useProductStore(state => state.getProductsByCategory)
  const products = getProductsByCategory(activeCategory)
  
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full bg-dark-900 overflow-hidden">
      {/* Search & Filter Bar */}
      <div className="p-6 pb-0 space-y-4 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search products... (Press / to focus)"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
            />
          </div>
          
          <div className="flex bg-dark-800 p-1 rounded-lg border border-dark-700">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-dark-700 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-dark-700 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <ListIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto space-x-2 pb-2 no-scrollbar">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-5 py-2 rounded-full font-medium whitespace-nowrap transition-colors border ${
                activeCategory === c 
                  ? 'bg-blue-600/20 text-blue-400 border-blue-500/50' 
                  : 'bg-dark-800 text-slate-400 border-dark-700 hover:bg-dark-700 hover:text-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
        {filtered.length > 0 ? (
          <div className={`grid gap-4 pb-20 ${
            viewMode === 'grid' 
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5' 
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {filtered.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onClick={onAddToCart} 
              />
            ))}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 italic">
            No products found matching "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  )
}
