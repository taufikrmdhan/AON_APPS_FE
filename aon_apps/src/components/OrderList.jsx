import React, { useEffect, useState } from "react";
import { getOrders } from "../services/api";

export default function OrderList({ userId }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders(userId).then(setOrders);
  }, [userId]);

  return (
    <div>
      <h2>History Order</h2>
      {orders.map(order => (
        <div key={order.orderId} style={{border:'1px solid gray', margin:'10px', padding:'10px'}}>
          <p>Order ID: {order.orderId}</p>
          <p>Total: Rp {order.totalPrice}</p>
          <p>Status Order: {order.order_status}</p>
          <p>Payment Status: {order.payment_status}</p>
          <p>QRIS: <a href={order.qrisUrl} target="_blank">Lihat QRIS</a></p>
          <ul>
            {order.items.map(item => (
              <li key={item.product_name}>{item.product_name} x {item.qty} = Rp {item.price}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}