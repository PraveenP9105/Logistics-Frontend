import React from "react";

function TrackingPage({ orders, setSelectedOrder, updateStatus }) {
    return (
        <div className="container mt-4">
            <h4 className="mb-3">Live Tracking</h4>
            <div className="row">
                {orders.map((order) => (
                    <div key={order.id} className="col-md-4 mb-3">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">{order.customer}</h5>
                                <p className="card-text"><strong>Destination:</strong> {order.destination}</p>
                                <p><span className="badge bg-info text-dark">{order.status}</span></p>

                                <div className="d-flex justify-content-between mt-3">
                                    <button className="btn btn-warning btn-sm" disabled={order.status === "Delivered"} onClick={() => updateStatus(order.id, "Out for Delivery")}>
                                        Out for Delivery
                                    </button>

                                    <button className="btn btn-success btn-sm" disabled={order.status === "Delivered"} onClick={() => updateStatus(order.id, "Delivered")}>
                                        Delivered
                                    </button>

                                    <button className="btn btn-secondary btn-sm" onClick={() => setSelectedOrder(order)}>
                                        History
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TrackingPage;