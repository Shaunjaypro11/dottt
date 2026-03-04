import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"

interface CartItem {
  name: string
  price: number
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (name: string) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextType | null>(null)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(
    JSON.parse(localStorage.getItem("cart") || "[]")
  )

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }

  const addToCart = (item: CartItem) => {
    const existing = cart.find(i => i.name === item.name)

    let updatedCart

    if (existing) {
      updatedCart = cart.map(i =>
        i.name === item.name
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
      )
    } else {
      updatedCart = [...cart, item]
    }

    saveCart(updatedCart)
  }

  const removeFromCart = (name: string) => {
    saveCart(cart.filter(i => i.name !== name))
  }

  const clearCart = () => {
    saveCart([])
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)!