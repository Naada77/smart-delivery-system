

import DrawerCard from "../components/DrawerCard";

export default function DriverDashboard() {
  const orders = [
    { id: "#1051", customer: "Mohamed Ali", box: "Box #12", drawer: "Drawer 1", status: "Pending" },
    { id: "#1052", customer: "Sara Mostafa", box: "Box #5", drawer: "Drawer 3", status: "Pending" }
  ];

  const drawers = [
    { id: 1, status: "empty" },
    { id: 2, status: "full" },
    { id: 3, status: "empty" },
  ];

  return (
    <div className="d-flex">
      
      <div className="container-fluid p-4">
        <h2 className="fw-bold mb-4">Driver Dashboard</h2>

        <div className="card shadow mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="m-0">Today's Orders</h5>
          </div>
          <div className="card-body">
            <table className="table table-striped text-center">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Box Location</th>
                  <th>Drawer</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.box}</td>
                    <td>{order.drawer}</td>
                    <td>
                      <span className={`badge ${order.status === "Pending" ? "bg-warning" : "bg-success"}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <h4 className="fw-bold mb-3">Custom Box Drawers</h4>
        <div className="row g-4">
          {drawers.map(d => (
            <div className="col-md-4" key={d.id}>
              <DrawerCard id={d.id} initialStatus={d.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
