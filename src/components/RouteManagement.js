import React, { useState } from "react";

function RouteManagement() {
    const [route, setRoute] = useState("");

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-body">
                    <h4>Route Management</h4>
                    <input type="text" className="form-control mt-3" placeholder="Enter Route (e.g., Chennai → Salem)" value={route} onChange={(e) => setRoute(e.target.value)} />
                    {route && (
                        <div className="alert alert-info mt-3">
                            Assigned Route: <strong>{route}</strong>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RouteManagement;