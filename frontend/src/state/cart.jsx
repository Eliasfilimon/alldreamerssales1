import React, { createContext, useContext, useReducer } from 'react'

const CartContext = createContext()

function reducer(state, action){
  switch(action.type){
    case 'add':
      const exists = state.find(i => i.id === action.item.id)
      if(exists) return state.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i)
      return [...state, { ...action.item, qty: 1 }]
    case 'remove':
      return state.filter(i => i.id !== action.id)
    case 'clear':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }){
  const [items, dispatch] = useReducer(reducer, [], () => {
    const raw = localStorage.getItem('alldreamers:cart')
    return raw ? JSON.parse(raw) : []
  })

  React.useEffect(() => {
    localStorage.setItem('alldreamers:cart', JSON.stringify(items))
  }, [items])
  return (
    <CartContext.Provider value={{ items, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
