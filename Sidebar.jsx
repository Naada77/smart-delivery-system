
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar p-3">
      <h4 className="text-white mb-4">Main Panel</h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <button className="nav-link btn btn-link p-0" onClick={() => navigate("/driver")}>
            Driver Dashboard
          </button>
        </li>
        <li className="nav-item mb-2">
          <button className="nav-link btn btn-link p-0" onClick={() => navigate("/client")}>
            Client Dashboard
          </button>
        </li>
        <li className="nav-item mb-2">
          <button className="nav-link btn btn-link p-0" onClick={() => navigate("/admin")}>
            Admin Dashboard
          </button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn btn-link p-0">Logout</button>
        </li>
      </ul>
    </div>
  );
}
