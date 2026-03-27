import React from 'react'
import { Order } from '@shared/types'
import { KDSOrderCard } from './KDSOrderCard'

interface KDSColumnProps {
  title: string
  icon: React.ReactNode
  orders: Order[]
  emptyMessage: string
  actionLabel?: string
  actionIcon?: React.ReactNode
  onAction?: (order: Order) => void
  isNew?: boolean
}

export function KDSColumn({ title, icon, orders, emptyMessage, actionLabel, actionIcon, onAction, isNew }: KDSColumnProps) {
  return (
    <div className="flex flex-col h-full bg-dark-900 border-r border-dark-800 flex-1 min-w-[320px]">
      {/* Header */}
      <div className={`flex items-center justify-between p-4 border-b border-dark-800 ${isNew ? 'bg-orange-500/10' : 'bg-dark-900'}`}>
        <h2 className={`text-lg font-bold flex items-center ${isNew ? 'text-orange-400' : 'text-slate-200'}`}>
          <span className="mr-2">{icon}</span>
          {title}
        </h2>
        <span className="bg-dark-800 text-slate-300 font-bold px-3 py-1 rounded-full text-sm border border-dark-700">
          {orders.length}
        </span>
      </div>

      {/* Cards Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {orders.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
            <span className="text-4xl mb-3 opacity-80">{icon}</span>
            <p className="font-medium text-sm">{emptyMessage}</p>
          </div>
        ) : (
          orders.map(order => (
            <KDSOrderCard 
              key={order.id} 
              order={order} 
              actionLabel={actionLabel}
              actionIcon={actionIcon}
              onAction={onAction ? () => onAction(order) : undefined} 
              isNewRecord={isNew && (Date.now() - new Date(order.created_at).getTime() < 30000)} // Highlight if < 30s old
            />
          ))
        )}
      </div>
    </div>
  )
}
