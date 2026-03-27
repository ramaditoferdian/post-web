import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { KioskLayout } from './KioskLayout'
import { BrowsePage } from './pages/BrowsePage'
import { CartPage } from './pages/CartPage'
import { PaymentPage } from './pages/PaymentPage'
import '@shared/styles/index.css'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename="/kiosk">
        <Routes>
          <Route path="/" element={<KioskLayout />}>
            <Route index element={<BrowsePage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="payment" element={<PaymentPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)
