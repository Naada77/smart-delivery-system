import { useState } from "react";

import { QRCodeCanvas } from "qrcode.react";

export default function ClientDashboard() {
  const [orders, setOrders] = useState([
    { id: "#1051", box: "Box #12", drawer: "Drawer 1", status: "Pending" },
    { id: "#1052", box: "Box #5", drawer: "Drawer 3", status: "Pending" }
  ]);

  const [selectedQR, setSelectedQR] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleShowQR = (orderId, drawer) => {
    setSelectedQR(`drawer:${drawer}`);
    setShowModal(true);

    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status: "Ready to Open" }
          : order
      )
    );
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedQR(null);
  };

 
  const getStatusClass = (status) => {
    switch (status) {
      case "Pending": return "status pending";
      case "Ready to Open": return "status ready";
      case "Full": return "status full";
      default: return "status";
    }
  };

  return (
    <div className="d-flex">
      
      <div className="container-fluid p-4">
        <h2 className="fw-bold mb-4">Client Dashboard</h2>

        <div className="card shadow mb-4">
          <div className="card-header bg-success text-white">
            <h5 className="m-0">Your Orders</h5>
          </div>
          <div className="card-body">
            <table className="table table-striped text-center">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Box Location</th>
                  <th>Drawer</th>
                  <th>Status</th>
                  <th>QR Code</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.box}</td>
                    <td>{order.drawer}</td>
                    <td>
                      <span className={getStatusClass(order.status)}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-info btn-sm"
                        onClick={() => handleShowQR(order.id, order.drawer)}
                      >
                        Show QR
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div
            className="modal show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content text-center p-4">
                <h5 className="mb-3">Scan to Open Drawer</h5>
                <QRCodeCanvas value={selectedQR} size={200} />
                <button className="btn btn-secondary mt-3" onClick={handleCloseModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

