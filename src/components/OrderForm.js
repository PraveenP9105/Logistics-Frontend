import React, { useState } from "react";

function OrderForm({ addOrder }) {
    const [customer, setCustomer] = useState("");
    const [destination, setDestination] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        const newOrder = {
            id: Date.now(),
            customer, destination, status: "Created", location: "Warehouse",
            history: [{ status: "Created", time: new Date().toLocaleString() }],
        }
        addOrder(newOrder);
        setCustomer("");
        setDestination("");
    }
    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-body">
                    <h4 className="card-title mb-3">Create Shipment Order</h4>
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-5">
                            <input type="text" className="form-control" placeholder="Customer Name" value={customer} onChange={(e) => setCustomer(e.target.value)} required />
                        </div>

                        <div className="col-md-5">
                            <input type="text" className="form-control" placeholder="Destination" value={destination} onChange={(e) => setDestination(e.target.value)} required />
                        </div>

                        <div className="col-md-2 d-grid">
                            <button type="submit" className="btn btn-success">Create</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default OrderForm;