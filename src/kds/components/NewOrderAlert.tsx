import { useEffect, useRef } from 'react'
import { useOrderStore } from '@shared/stores/orderStore'

export function useNewOrderAlert() {
  const getActiveOrders = useOrderStore(state => state.getActiveKDSOrders)
  const prevCountRef = useRef(0)

  useEffect(() => {
    const orders = getActiveOrders()
    const newCount = orders.length

    if (newCount > prevCountRef.current && prevCountRef.current !== 0) {
      // Create and play a simple beep using Web Audio API
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        
        osc.connect(gain)
        gain.connect(ctx.destination)
        
        osc.type = 'sine'
        osc.frequency.setValueAtTime(880, ctx.currentTime) // A5
        osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1) // A6
        
        gain.gain.setValueAtTime(0.5, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
        
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.3)
      } catch (e) {
        console.warn('Audio playback failed', e)
      }
    }
    
    prevCountRef.current = newCount
  }, [getActiveOrders()]) // depend on the getter result
}
