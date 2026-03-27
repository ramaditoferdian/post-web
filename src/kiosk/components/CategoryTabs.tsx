import React from 'react'

interface CategoryTabsProps {
  categories: string[]
  activeCategory: string
  onSelect: (c: string) => void
}

export function CategoryTabs({ categories, activeCategory, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex overflow-x-auto space-x-3 p-6 pb-2 no-scrollbar border-b border-dark-800">
      {categories.map(c => (
        <button
          key={c}
          onClick={() => onSelect(c)}
          className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all border-2 ${
            activeCategory === c 
              ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-900/20' 
              : 'bg-dark-900 text-slate-400 border-dark-800 hover:border-dark-700 hover:text-slate-200'
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}
