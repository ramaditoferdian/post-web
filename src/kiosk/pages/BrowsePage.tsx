import React, { useState } from 'react'
import { CategoryTabs } from '../components/CategoryTabs'
import { KioskProductCard } from '../components/KioskProductCard'
import { useProductStore } from '@shared/stores/productStore'
import { useKioskCartStore } from '../stores/cartStore'
import { Product } from '@shared/types'

const CATEGORIES = ['All Items', 'Coffee', 'Food', 'Drinks']

export function BrowsePage() {
  const [activeCategory, setActiveCategory] = useState('All Items')
  const getProductsByCategory = useProductStore(state => state.getProductsByCategory)
  const addItem = useKioskCartStore(state => state.addItem)

  // Get products and filter out unavailable ones strictly for the Kiosk 
  // (Cashier shows them greyed out, Kiosk hides them completely)
  const products = getProductsByCategory(activeCategory).filter(p => p.available)

  const handleAddToCart = (product: Product) => {
    addItem({
      product_id: product.id,
      product_name: product.name,
      price: product.price,
      quantity: 1,
      notes: ''
    })
  }

  return (
    <div className="h-full flex flex-col pt-4">
      <CategoryTabs 
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />
      
      <div className="flex-1 overflow-y-auto p-6 pb-32 no-scrollbar">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {products.map(p => (
              <KioskProductCard 
                key={p.id}
                product={p}
                onClick={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 pb-20">
            <span className="text-6xl mb-4 opacity-30">🍽️</span>
            <p className="text-xl font-bold">No items available</p>
            <p className="opacity-70 mt-1">Please check back later</p>
          </div>
        )}
      </div>
    </div>
  )
}
