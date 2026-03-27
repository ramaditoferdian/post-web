import React, { useState } from 'react'
import { Bell, Flame, CheckCircle2, Play, Check, ClipboardList } from 'lucide-react'
import { useOrderStore } from '@shared/stores/orderStore'
import { updateOrderStatus } from '@shared/services/orderService'
import { OrderStatus } from '@shared/types'
import { KDSColumn } from '../components/KDSColumn'
import { MenuManager } from '../components/MenuManager'
import { useNewOrderAlert } from '../components/NewOrderAlert'
import { useRealtimeOrders } from '@shared/hooks/useRealtimeOrders'
import { useRealtimeProducts } from '@shared/hooks/useRealtimeProducts'

export function KDSPage() {
  const [isMenuManagerOpen, setIsMenuManagerOpen] = useState(false)
  const getActiveOrders = useOrderStore(state => state.getActiveKDSOrders)
  
  // Realtime
  useRealtimeOrders()
  useRealtimeProducts()
  
  // Audio chime
  useNewOrderAlert()

  const activeOrders = getActiveOrders()
  const newOrders = activeOrders.filter(o => o.status === OrderStatus.PAID)
  const inProgressOrders = activeOrders.filter(o => o.status === OrderStatus.IN_PROGRESS)
  const readyOrders = activeOrders.filter(o => o.status === OrderStatus.READY)

  return (
    <div className="flex flex-col h-screen w-full bg-dark-950 text-dark-50 overflow-hidden">
      {/* Header */}
      <header className="h-16 flex-shrink-0 bg-dark-900 border-b border-dark-800 flex items-center justify-between px-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white">
            <span className="text-lg">🍳</span>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight text-orange-500">Kitchen Display</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">KDS Terminal</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setIsMenuManagerOpen(true)}
            className="flex items-center px-4 py-2 bg-dark-800 hover:bg-dark-700 text-slate-200 rounded-lg text-sm font-medium border border-dark-700 transition-colors"
          >
            <ClipboardList className="w-4 h-4 mr-2 text-blue-400" />
            Menu Availability
          </button>

          <div className="flex items-center space-x-4 border-l border-dark-800 pl-6">
            <span className="text-sm font-medium text-slate-400">
              Total Active: <span className="text-slate-200 font-bold ml-1">{activeOrders.length}</span>
            </span>
            <div className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              LIVE
            </div>
          </div>
        </div>
      </header>

      {/* Kanban Board */}
      <main className="flex-1 flex overflow-x-auto bg-dark-950 p-6 space-x-6 no-scrollbar">
        <KDSColumn 
          title="New Orders"
          icon={<Bell className="w-5 h-5" />}
          orders={newOrders}
          emptyMessage="No new orders"
          actionLabel="Start Order"
          actionIcon={<Play className="w-4 h-4" />}
          onAction={(order) => updateOrderStatus(order.id, OrderStatus.IN_PROGRESS)}
          isNew={true}
        />
        
        <KDSColumn 
          title="In Progress"
          icon={<Flame className="w-5 h-5" />}
          orders={inProgressOrders}
          emptyMessage="No orders in progress"
          actionLabel="Mark as Ready"
          actionIcon={<Check className="w-4 h-4" />}
          onAction={(order) => updateOrderStatus(order.id, OrderStatus.READY)}
        />
        
        <KDSColumn 
          title="Ready for Pickup"
          icon={<CheckCircle2 className="w-5 h-5" />}
          orders={readyOrders}
          emptyMessage="No orders waiting"
          actionLabel="Complete"
          actionIcon={<CheckCircle2 className="w-4 h-4" />}
          onAction={(order) => updateOrderStatus(order.id, OrderStatus.COMPLETED)}
        />
      </main>

      {/* Menu Manager Sidebar */}
      {isMenuManagerOpen && (
        <MenuManager onClose={() => setIsMenuManagerOpen(false)} />
      )}
    </div>
  )
}
