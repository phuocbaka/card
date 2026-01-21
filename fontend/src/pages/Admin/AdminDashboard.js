import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "../../components/Admin/Sidebar";
import Header from "../../components/Admin/Header";
import "./AdminLayout.css";

export default function AdminLayout() {
  const token = localStorage.getItem("adminToken");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="admin-layout">
      <div className="admin-main">
        <Header />
        <div className="admin-content">
          <Outlet /> {/* 👈 render dashboard / users */}
        </div>
      </div>
    </div>
  );
}
