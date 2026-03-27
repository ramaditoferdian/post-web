import React from 'react'

interface QRISDisplayProps {
  total: number
  onSimulatePayment: () => void
  isSubmitting: boolean
}

export function QRISDisplay({ total, onSimulatePayment, isSubmitting }: QRISDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto">
      <div className="w-full bg-white rounded-3xl p-8 flex flex-col items-center shadow-xl shadow-blue-900/5">
        <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-widest text-center">Gopay / ShopeePay / OVO</h3>
        
        {/* Placeholder QR */}
        <div className="w-64 h-64 border-4 border-slate-900 p-2 rounded-xl flex flex-wrap relative">
          {/* Faux QR Code Pattern */}
          {Array.from({ length: 144 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-[8.33%] h-[8.33%] ${Math.random() > 0.5 ? 'bg-slate-900' : 'bg-transparent'}`}
            />
          ))}
          {/* Eyes */}
          <div className="absolute top-2 left-2 w-12 h-12 border-[6px] border-slate-900 bg-white" />
          <div className="absolute top-2 right-2 w-12 h-12 border-[6px] border-slate-900 bg-white" />
          <div className="absolute bottom-2 left-2 w-12 h-12 border-[6px] border-slate-900 bg-white" />
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Total Payment</p>
          <p className="text-3xl font-black text-blue-600 tracking-tight">Rp {total.toLocaleString('id-ID')}</p>
        </div>
      </div>

      <div className="mt-8 w-full p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex flex-col items-center">
        <p className="text-yellow-500 text-sm font-medium mb-4 text-center">
          Mayar payment gateway integration is deferred to the backend phase. Use this button to simulate a successful payment.
        </p>
        
        <button
          onClick={onSimulatePayment}
          disabled={isSubmitting}
          className="w-full py-4 bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 disabled:opacity-50 text-dark-950 font-black text-lg rounded-xl transition-all shadow-lg shadow-yellow-500/20"
        >
          {isSubmitting ? 'Processing...' : 'Simulate Payment'}
        </button>
      </div>
    </div>
  )
}
