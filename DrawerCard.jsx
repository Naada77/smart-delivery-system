import { useState } from "react";

export default function DrawerCard({ id, initialStatus }) {
  const [status, setStatus] = useState(initialStatus);
  const [confirmed, setConfirmed] = useState(false);

  const handleOpen = () => {
    alert(`Drawer ${id} is now OPEN.`);
  };

  const handleConfirm = () => {
    alert(`Delivery for Drawer ${id} has been confirmed.`);
    setStatus("full");
    setConfirmed(true);
  };

  return (
    <div className="card shadow drawer-card text-center p-3">
      <h5>Drawer {id}</h5>
      <p className={`status ${status}`}>{status === "empty" ? "Empty" : "Full"}</p>

      <button 
        className="btn btn-primary w-100 mb-2" 
        onClick={handleOpen}
      >
        Open Drawer
      </button>

      <button 
        className={`w-100 ${confirmed ? "btn-secondary" : "btn-success"}`} 
        onClick={handleConfirm} 
        disabled={confirmed}
      >
        {confirmed ? "Confirmed" : "Confirm Delivery"}
      </button>
    </div>
  );
}
