import React from 'react'
import { Order, OrderSource } from '../types'
import { StatusBadge } from './StatusBadge'
import { Monitor, Smartphone, Clock } from 'lucide-react'

interface OrderCardProps {
  order: Order
  onClick?: (order: Order) => void
  children?: React.ReactNode // For action buttons
}

export function OrderCard({ order, onClick, children }: OrderCardProps) {
  const isKiosk = order.source === OrderSource.KIOSK
  // Format MM/DD HH:MM
  const timeStr = new Date(order.created_at).toLocaleString('en-GB', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  })

  // Group items by ID for display if we have them
  const itemMap = new Map<string, {name: string, qty: number, notes: string[]}>()
  if (order.items) {
    order.items.forEach(item => {
      const existing = itemMap.get(item.product_id)
      if (existing) {
        existing.qty += item.quantity
        if (item.notes) existing.notes.push(item.notes)
      } else {
        itemMap.set(item.product_id, {
          name: item.product_name,
          qty: item.quantity,
          notes: item.notes ? [item.notes] : []
        })
      }
    })
  }

  return (
    <div 
      onClick={() => onClick?.(order)}
      className={`bg-dark-800 rounded-xl border border-dark-700 flex flex-col overflow-hidden transition-colors ${onClick ? 'cursor-pointer hover:border-dark-600' : ''}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-dark-900 border-b border-dark-700">
        <div className="flex flex-col">
          <span className="font-bold text-slate-200">#{order.order_number.split('-')[1]}</span>
          <div className="flex items-center text-xs text-slate-400 mt-1 space-x-2">
            <span className="flex items-center">
              {isKiosk ? <Smartphone className="w-3 h-3 mr-1" /> : <Monitor className="w-3 h-3 mr-1" />}
              {isKiosk ? 'Kiosk' : 'Cashier'}
            </span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {timeStr}
            </span>
          </div>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Items List */}
      <div className="p-3 flex-1 flex flex-col min-h-[100px] overflow-y-auto no-scrollbar">
        {order.items && order.items.length > 0 ? (
          <ul className="space-y-3">
            {Array.from(itemMap.values()).map((item, idx) => (
              <li key={idx} className="text-sm">
                <div className="flex items-start">
                  <span className="font-medium text-blue-400 mr-2">{item.qty}×</span>
                  <span className="text-slate-300">{item.name}</span>
                </div>
                {item.notes.length > 0 && (
                  <div className="text-xs text-yellow-500/70 pl-6 mt-1 flex italic">
                    <span className="mr-1">📝</span> 
                    {item.notes.join(', ')}
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-sm text-slate-500 italic h-full flex items-center justify-center">
            No items loaded
          </div>
        )}
      </div>

      {/* Footer / Actions */}
      {children && (
        <div className="p-3 pt-0 mt-auto">
          {children}
        </div>
      )}
    </div>
  )
}
