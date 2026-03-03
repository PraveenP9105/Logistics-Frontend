import React from "react";

function StatusHistory({ order }) {
    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-body">
                    <h4>Status History - {order.customer}</h4>
                    <ul className="list-group mt-3">
                        {order.history.map((item, index) => (
                            <li key={index} className="list-group-item">
                                <strong>{item.status}</strong>
                                <br />
                                <small className="text-muted">{item.time}</small>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default StatusHistory;