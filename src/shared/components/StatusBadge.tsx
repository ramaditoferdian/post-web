import React from 'react'
import { OrderStatus } from '../types'

export function StatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    [OrderStatus.CREATED]: 'bg-slate-700 text-slate-300',
    [OrderStatus.WAITING_PAYMENT]: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    [OrderStatus.PAID]: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    [OrderStatus.IN_PROGRESS]: 'bg-orange-500/20 text-orange-400 border border-orange-500/30',
    [OrderStatus.READY]: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    [OrderStatus.COMPLETED]: 'bg-slate-800 text-slate-400',
    [OrderStatus.CANCELLED]: 'bg-red-500/20 text-red-400 border border-red-500/30',
  }

  const labels: Record<OrderStatus, string> = {
    [OrderStatus.CREATED]: 'Created',
    [OrderStatus.WAITING_PAYMENT]: 'Waiting Payment',
    [OrderStatus.PAID]: 'Paid',
    [OrderStatus.IN_PROGRESS]: 'In Progress',
    [OrderStatus.READY]: 'Ready',
    [OrderStatus.COMPLETED]: 'Completed',
    [OrderStatus.CANCELLED]: 'Cancelled',
  }

  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}
