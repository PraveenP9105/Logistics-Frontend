import React from "react";

function NotificationPanel({ orders }) {
  return (
    <div className="container mt-4 mb-5">
      <div className="card bg-light shadow">
        <div className="card-body">
          <h4>Customer Notifications</h4>
          {orders.length === 0 && (
            <p className="text-muted mt-3">No shipments available.</p>
          )}
          {orders.map((order) => (
            <div key={order.id} className="alert alert-primary mt-3">
              Shipment for <strong>{order.customer}</strong> is currently{" "}
              <strong>{order.status}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NotificationPanel;