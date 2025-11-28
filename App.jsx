
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DriverDashboard from "./pages/DriverDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import "./dashboard.css"; 

export default function App() {
  return (
    <Router>
      <div className="d-flex">
  <Sidebar />
  <div className="main-content flex-grow-1 p-4">
    <Routes>
      <Route path="/" element={<Navigate to="/driver" />} />
      <Route path="/driver" element={<DriverDashboard />} />
      <Route path="/client" element={<ClientDashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  </div>
</div>

    </Router>
  );
}

