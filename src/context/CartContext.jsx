import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'roman-cart'

export const unitPrice = (line) => line.price + line.options.reduce((s, o) => s + o.price, 0)

const lineKey = (id, options) => `${id}:${options.map((o) => o.id).sort().join(',')}`

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.item.id, action.options)
      const found = state.find((l) => l.key === key)
      if (found) {
        return state.map((l) => (l.key === key ? { ...l, qty: Math.min(20, l.qty + action.qty) } : l))
      }
      return [
        ...state,
        {
          key,
          id: action.item.id,
          name: action.item.name,
          price: action.item.price,
          options: action.options,
          qty: action.qty,
        },
      ]
    }
    case 'qty':
      return state.flatMap((l) => {
        if (l.key !== action.key) return [l]
        if (action.qty <= 0) return []
        return [{ ...l, qty: Math.min(20, action.qty) }]
      })
    case 'remove':
      return state.filter((l) => l.key !== action.key)
    case 'clear':
      return []
    default:
      return state
  }
}

const init = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, [], init)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      return
    }
  }, [lines])

  const add = useCallback((item, options = [], qty = 1) => dispatch({ type: 'add', item, options, qty }), [])
  const setQty = useCallback((key, qty) => dispatch({ type: 'qty', key, qty }), [])
  const remove = useCallback((key) => dispatch({ type: 'remove', key }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const openCart = useCallback(() => setOpen(true), [])
  const closeCart = useCallback(() => setOpen(false), [])

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + unitPrice(l) * l.qty, 0),
      add,
      setQty,
      remove,
      clear,
      isOpen,
      openCart,
      closeCart,
    }),
    [lines, isOpen, add, setQty, remove, clear, openCart, closeCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}