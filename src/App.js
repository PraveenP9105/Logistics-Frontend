import React, { useState } from "react";
import Navbar from "./components/Navbar";
import OrderForm from "./components/OrderForm";
import TrackingPage from "./components/TrackingPage";
import RouteManagement from "./components/RouteManagement";
import StatusHistory from "./components/StatusHistory";
import NotificationPanel from "./components/NotificationPanel";

function App() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const addOrder = (order) => {
    setOrders([...orders, order]);
  };

  const updateStatus = (id, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? {...order, status: newStatus, history: [ ...order.history, { status: newStatus, time: new Date().toLocaleString() },],
          } : order);
    setOrders(updatedOrders);
  };

  return (
    <div>
      <Navbar />
      <OrderForm addOrder={addOrder} />
      <TrackingPage orders={orders} setSelectedOrder={setSelectedOrder} updateStatus={updateStatus} />
      {selectedOrder && <StatusHistory order={selectedOrder} />}
      <RouteManagement />
      <NotificationPanel orders={orders} />
    </div>
  );
}

export default App;