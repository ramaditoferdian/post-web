import React from 'react'
import { Order, OrderSource } from '@shared/types'
import { Monitor, Smartphone, Clock } from 'lucide-react'

interface KDSOrderCardProps {
  order: Order
  actionLabel?: string
  actionIcon?: React.ReactNode
  onAction?: () => void
  isNewRecord?: boolean
}

export function KDSOrderCard({ order, actionLabel, actionIcon, onAction, isNewRecord }: KDSOrderCardProps) {
  const isKiosk = order.source === OrderSource.KIOSK
  
  // Format HH:MM
  const timeStr = new Date(order.created_at).toLocaleTimeString('en-GB', {
    hour: '2-digit', minute: '2-digit'
  })

  // Elapsed time (minutes)
  const elapsedMs = Date.now() - new Date(order.created_at).getTime()
  const elapsedMins = Math.floor(elapsedMs / 60000)
  
  const isLate = elapsedMins > 15 // Example logic for late orders

  return (
    <div className={`
      relative bg-dark-800 rounded-xl border flex flex-col overflow-hidden shadow-lg transition-all
      ${isNewRecord ? 'border-orange-500 shadow-orange-500/10 animate-pulse-once' : 'border-dark-700'}
      ${isLate ? 'border-red-500/50' : ''}
    `}>
      {/* Header */}
      <div className={`flex items-center justify-between p-3 border-b border-dark-700 ${isNewRecord ? 'bg-orange-500/10' : 'bg-dark-900'}`}>
        <div>
          <span className="font-bold text-lg text-slate-100">
            #{order.order_number.split('-')[1]}
            {isNewRecord && <span className="ml-2 text-xs text-orange-400 uppercase tracking-wider">New</span>}
          </span>
          <div className="flex items-center text-xs text-slate-400 mt-0.5 space-x-2">
            <span className="flex items-center">
              {isKiosk ? <Smartphone className="w-3 h-3 mr-1" /> : <Monitor className="w-3 h-3 mr-1" />}
              {isKiosk ? 'Kiosk' : 'Cashier'}
            </span>
          </div>
        </div>
        
        <div className={`flex items-center font-bold font-mono ${isLate ? 'text-red-400' : 'text-slate-300'}`}>
          <Clock className="w-3.5 h-3.5 mr-1.5" />
          {timeStr}
          <span className="text-xs ml-1 opacity-70">({elapsedMins}m)</span>
        </div>
      </div>

      {/* Items */}
      <div className="p-4 flex-1">
        <ul className="space-y-4">
          {order.items?.map((item, idx) => (
            <li key={idx} className="flex flex-col">
              <div className="flex items-start">
                <span className="font-bold text-lg text-blue-400 mr-3 min-w-[24px]">{item.quantity}×</span>
                <span className="font-medium text-slate-200 text-lg leading-tight">{item.product_name}</span>
              </div>
              {item.notes && (
                <div className="mt-1 ml-9">
                  <span className="inline-block bg-yellow-500/20 text-yellow-500 border border-yellow-500/20 text-sm font-medium px-2 py-0.5 rounded-md italic">
                    📝 {item.notes}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Action */}
      {actionLabel && onAction && (
        <div className="p-3 bg-dark-900 border-t border-dark-700">
          <button
            onClick={onAction}
            className="w-full flex items-center justify-center py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold transition-colors shadow-lg shadow-blue-900/20"
          >
            {actionIcon && <span className="mr-2">{actionIcon}</span>}
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  )
}
