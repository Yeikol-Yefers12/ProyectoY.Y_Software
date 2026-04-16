'use client'
import { useEffect } from 'react'

/**
 * Hook to automatically clear a state message after a specific timeout.
 * This prevents creating multiple repeated useEffects for UI notifications.
 *
 * @param {any} state - The current state to monitor. If truthy, the timer starts.
 * @param {function} setState - The state updater function (called to clear the state).
 * @param {number} delay - The timeout in milliseconds (defaults to 10000).
 */
export function useAutoClear(state, setState, delay = 10000) {
  useEffect(() => {
    if (!state) return undefined

    const timer = setTimeout(() => {
      setState('')
    }, delay)

    return () => clearTimeout(timer)
  }, [state, setState, delay])
}
