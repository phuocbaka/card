import React from "react";
import { Outlet, Navigate } from "react-router-dom";

export default function Admin() {
  const token = localStorage.getItem("adminToken");

  // ❌ Chưa login → đá về login
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <aside style={{ width: 220, background: "#111", color: "#fff", padding: 20 }}>
        <h3>Admin</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><a href="/admin/dashboard">Dashboard</a></li>
          <li><a href="/admin/users">Users</a></li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: 30 }}>
        <Outlet /> {/* 👈 BẮT BUỘC */}
      </main>

    </div>
  );
}
