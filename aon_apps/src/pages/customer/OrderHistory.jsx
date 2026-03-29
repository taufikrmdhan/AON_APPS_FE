import React, { useEffect, useState } from "react";
import { getOrders } from "../../services/api";

export default function OrderHistory({ userId }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders(userId).then(setOrders);
  }, [userId]);

  return (
    <div style={{padding:"20px"}}>
      <h2>History Transaksi</h2>
      {orders.map(order => (
        <div key={order.orderId} style={{border:"1px solid #ddd", padding:"10px", marginBottom:"10px", borderRadius:"8px"}}>
          <p>Order ID: {order.orderId}</p>
          <p>Total: Rp {order.totalPrice}</p>
          <p>Status Order: {order.order_status}</p>
          <p>Payment Status: {order.payment_status}</p>
          <p>QRIS: <a href={order.qrisUrl} target="_blank">Lihat QRIS</a></p>
          <ul>
            {order.items.map(item => <li key={item.product_name}>{item.product_name} x {item.qty} = Rp {item.price}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}