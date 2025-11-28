
import { useState } from "react";


export default function AdminDashboard() {
  const [orders, setOrders] = useState([
    { id: "#1051", client: "Mohamed Ali", box: "Box #12 / Drawer 1", driver: "Driver A", status: "Pending", date: "22-11-2025 10:30" },
    { id: "#1052", client: "Sara Mostafa", box: "Box #5 / Drawer 3", driver: "Driver B", status: "Delivered", date: "21-11-2025 16:45" }
  ]);

  const handleConfirm = (orderId) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status: "Delivered" }
          : order
      )
    );
    alert(`Order ${orderId} is now Confirmed`);
  };

  return (
    <div className="d-flex">
      
      <div className="container-fluid p-4">
        <h2 className="fw-bold mb-4">Admin Dashboard</h2>

        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>Total Orders</h5>
                <p className="display-6">{orders.length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>Active Drivers</h5>
                <p className="display-6">25</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>Completed Deliveries</h5>
                <p className="display-6">{orders.filter(o => o.status === "Delivered").length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>Pending Orders</h5>
                <p className="display-6">{orders.filter(o => o.status !== "Delivered").length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h5 className="m-0">All Orders</h5>
          </div>
          <div className="card-body">
            <table className="table table-striped table-hover text-center">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Client Name</th>
                  <th>Box / Drawer</th>
                  <th>Driver Assigned</th>
                  <th>Status</th>
                  <th>Date / Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.client}</td>
                    <td>{order.box}</td>
                    <td>{order.driver}</td>
                    <td>
                      <span className={`badge ${order.status === "Delivered" ? "bg-success" : "bg-warning"}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.date}</td>
                    <td>
                      {order.status !== "Delivered" ? (
                        <button className="btn btn-success btn-sm" onClick={() => handleConfirm(order.id)}>Confirm</button>
                      ) : (
                        <button className="btn btn-secondary btn-sm" disabled>Confirmed</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
