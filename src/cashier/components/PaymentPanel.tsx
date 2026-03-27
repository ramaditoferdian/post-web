import React from 'react'
import { PaymentMethod } from '@shared/types'
import { X, Banknote, QrCode } from 'lucide-react'

interface PaymentPanelProps {
  total: number
  onConfirm: (method: PaymentMethod) => void
  onCancel: () => void
  isSubmitting: boolean
}

export function PaymentPanel({ total, onConfirm, onCancel, isSubmitting }: PaymentPanelProps) {
  return (
    <div className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-dark-800">
          <h2 className="text-xl font-bold text-slate-200">Select Payment</h2>
          <button 
            onClick={onCancel}
            disabled={isSubmitting}
            className="p-2 text-slate-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="text-center py-4 bg-dark-950 rounded-xl border border-dark-800">
            <p className="text-slate-400 font-medium mb-1">Total Amount</p>
            <div className="text-4xl font-black text-blue-400 tracking-tight">
              Rp {total.toLocaleString('id-ID')}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onConfirm(PaymentMethod.CASH)}
              disabled={isSubmitting}
              className="group flex flex-col items-center justify-center p-6 bg-dark-800 border-2 border-dark-700 rounded-xl hover:border-emerald-500 hover:bg-emerald-500/10 active:bg-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Banknote className="w-8 h-8 text-emerald-500" />
              </div>
              <span className="font-bold text-lg text-slate-200">Cash</span>
              <span className="text-xs text-slate-400 mt-1">Instant Payment</span>
            </button>

            <button
              onClick={() => onConfirm(PaymentMethod.QRIS)}
              disabled={isSubmitting}
              className="group flex flex-col items-center justify-center p-6 bg-dark-800 border-2 border-dark-700 rounded-xl hover:border-blue-500 hover:bg-blue-500/10 active:bg-blue-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <QrCode className="w-8 h-8 text-blue-500" />
              </div>
              <span className="font-bold text-lg text-slate-200">QRIS</span>
              <span className="text-xs text-slate-400 mt-1">E-Wallet / Bank</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
