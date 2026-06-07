import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const OwnerDashboardPage = () => {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/owner/dashboard");
        const { stores, ratings } = res.data.data;
        setStores(stores || []);
        setRatings(ratings || []);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load dashboard data panels");
      }
    };
    fetchData();
  }, []);

  const totalRatingsCount = stores.reduce((sum, store) => sum + parseInt(store.totalRatings, 10), 0);
  const aggregateAverageScore = stores.length > 0
    ? (stores.reduce((sum, store) => sum + parseFloat(store.averageRating), 0) / stores.length).toFixed(1)
    : "0.0";

  return (
    <DashboardLayout title="Owner Dashboard">
      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      <div style={{ display: "flex", gap: 20, marginBottom: 28, flexWrap: "wrap" }}>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "20px 28px", minWidth: 160, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1a1a2e" }}>★ {aggregateAverageScore}</div>
          <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>Average Rating (All Stores)</div>
        </div>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "20px 28px", minWidth: 160, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1a1a2e" }}>{totalRatingsCount}</div>
          <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>Total Ratings Received</div>
        </div>
      </div>

      <h3 style={{ marginBottom: 12 }}>Your Registered Store Locations</h3>
      {stores.length === 0 ? (
        <p style={{ color: "#888", marginBottom: 24 }}>No stores registered under your account profile.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, marginBottom: 30 }}>
          {stores.map((s) => (
            <div key={s.id} style={{ background: "white", padding: "16px", borderRadius: 6, border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 4px 0", color: "#1a1a2e" }}>{s.name}</h4>
              <p style={{ margin: "0 0 10px 0", fontSize: 13, color: "#64748b" }}>📍 {s.address}</p>
              <div style={{ fontSize: 14, color: "#475569" }}>
                Platform Score: <b style={{ color: "#10b981" }}>★ {s.averageRating}</b> ({s.totalRatings} reviews)
              </div>
            </div>
          ))}
        </div>
      )}

      <h3 style={{ marginBottom: 12 }}>Users Who Rated Your Stores</h3>
      {ratings.length === 0 ? (
        <p style={{ color: "#888" }}>No ratings submitted yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                <th style={{ padding: "12px 16px", textAlign: "left" }}>User Name</th>
                <th style={{ padding: "12px 16px", textAlign: "left" }}>User Email</th>
                <th style={{ padding: "12px 16px", textAlign: "left" }}>Target Store</th>
                <th style={{ padding: "12px 16px", textAlign: "center" }}>Assigned Rating</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((r, idx) => (
                <tr key={r.id || idx} style={{ background: idx % 2 === 0 ? "#fafafa" : "#fff", borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 16px" }}>{r.userName}</td>
                  <td style={{ padding: "12px 16px", color: "#555" }}>{r.userEmail}</td>
                  <td style={{ padding: "12px 16px" }}>{r.storeName}</td>
                  <td style={{ padding: "12px 16px", textAlign: "center", color: "#f59e0b", fontWeight: 600 }}>★ {r.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default OwnerDashboardPage;