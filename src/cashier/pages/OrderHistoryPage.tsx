import React, { useState } from 'react'
import { useOrderStore } from '@shared/stores/orderStore'
import { OrderCard, EmptyState } from '@shared/components'
import { History, Search } from 'lucide-react'
import { OrderStatus } from '@shared/types'

const TABS = ['All', OrderStatus.CREATED, OrderStatus.WAITING_PAYMENT, OrderStatus.PAID, OrderStatus.IN_PROGRESS, OrderStatus.READY, OrderStatus.COMPLETED, OrderStatus.CANCELLED]

export function OrderHistoryPage() {
  const [activeTab, setActiveTab] = useState<string>('All')
  const [searchTerm, setSearchTerm] = useState('')
  const getTodaysOrders = useOrderStore(state => state.getTodaysOrders)
  
  const orders = getTodaysOrders()
  
  const filteredOrders = orders.filter(o => {
    const matchesTab = activeTab === 'All' || o.status === activeTab
    const matchesSearch = o.order_number.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesTab && matchesSearch
  })

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center">
          <History className="w-6 h-6 mr-2 text-blue-500" />
          Today's Orders
        </h2>
        
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search order #..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-dark-900 border border-dark-700 text-slate-200 pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-2 no-scrollbar border-b border-dark-800">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab 
                ? 'bg-dark-800 text-blue-400 border-blue-500' 
                : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-dark-800/50'
            }`}
          >
            {tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {filteredOrders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12">
            {filteredOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<History className="w-12 h-12 opacity-50" />}
            title="No orders found"
            description="Try changing the filter or search term."
          />
        )}
      </div>
    </div>
  )
}
