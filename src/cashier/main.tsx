import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CashierLayout } from './CashierLayout'
import { CashierPage } from './pages/CashierPage'
import { OrderHistoryPage } from './pages/OrderHistoryPage'
import '@shared/styles/index.css'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename="/cashier">
        <Routes>
          <Route path="/" element={<CashierLayout />}>
            <Route index element={<CashierPage />} />
            <Route path="history" element={<OrderHistoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)
