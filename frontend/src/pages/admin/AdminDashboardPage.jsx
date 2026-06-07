import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/dashboard")
      .then((res) => setStats(res.data.data))
      .catch(() => setError("Failed to load stats"));
  }, []);

  const tiles = stats
    ? [
        { label: "Total Users", value: stats.totalUsers },
        { label: "Total Stores", value: stats.totalStores },
        { label: "Total Ratings", value: stats.totalRatings },
      ]
    : [];

  return (
    <DashboardLayout title="Admin Dashboard">
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 32 }}>
        {tiles.map((t) => (
          <div key={t.label} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "20px 32px", minWidth: 160, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: "#1a1a2e" }}>{t.value}</div>
            <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>{t.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          { to: "/admin/users", label: "Manage Users" },
          { to: "/admin/stores", label: "Manage Stores" },
          { to: "/admin/ratings", label: "View Ratings" },
        ].map((link) => (
          <Link key={link.to} to={link.to} style={{
            padding: "10px 20px", background: "#1a1a2e", color: "#fff",
            borderRadius: 6, textDecoration: "none", fontSize: 14
          }}>
            {link.label}
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboardPage;