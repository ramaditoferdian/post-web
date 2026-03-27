import { Outlet, NavLink } from 'react-router-dom'
import { Monitor, History, Coffee } from 'lucide-react'
import { useRealtimeOrders } from '@shared/hooks/useRealtimeOrders'
import { useRealtimeProducts } from '@shared/hooks/useRealtimeProducts'

export function CashierLayout() {
  // Initialize realtime subscriptions
  useRealtimeOrders()
  useRealtimeProducts()

  return (
    <div className="flex flex-col h-screen w-full bg-dark-950 text-dark-50">
      {/* Top Navbar */}
      <header className="h-16 flex-shrink-0 border-b border-dark-800 bg-dark-900 flex items-center justify-between px-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight">POS Cafe</h1>
            <p className="text-[10px] text-blue-400 font-medium uppercase tracking-widest">Cashier Terminal</p>
          </div>
        </div>

        <nav className="flex items-center space-x-2">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => 
              `px-4 py-2 rounded-lg font-medium flex items-center transition-colors ${
                isActive ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:text-slate-200 hover:bg-dark-800'
              }`
            }
          >
            <Monitor className="w-4 h-4 mr-2" />
            New Order
          </NavLink>
          
          <NavLink 
            to="/history" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-lg font-medium flex items-center transition-colors ${
                isActive ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:text-slate-200 hover:bg-dark-800'
              }`
            }
          >
            <History className="w-4 h-4 mr-2" />
            Order History
          </NavLink>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        <Outlet />
      </main>
    </div>
  )
}
