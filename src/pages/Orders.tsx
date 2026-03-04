// src/pages/Orders.tsx
import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"

interface Order {
  id: number
  date: string
  items: { name: string; price: number; quantity: number }[]
  total: number
  payment: string
}

const Orders = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    if (!user) return

    const stored = localStorage.getItem("orders_" + user)
    if (stored) {
      setOrders(JSON.parse(stored))
    }
  }, [user])

  if (!user) {
    return <h2 style={{ padding: 100 }}>Please login to view orders.</h2>
  }

  return (
    <div className="orders-container">
      <h1>My Orders</h1>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map(order => (
        <div key={order.id} className="info-section">
          <p><strong>Date:</strong> {order.date}</p>
          <p><strong>Payment:</strong> {order.payment}</p>
          <p><strong>Total:</strong> ₱{order.total}</p>

          {order.items.map((item, i) => (
            <div key={i}>
              {item.name} x{item.quantity}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Orders