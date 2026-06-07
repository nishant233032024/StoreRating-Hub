import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const DisplayStars = ({ rating }) => {
  const numericRating = parseFloat(rating) || 0;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = starIndex <= Math.floor(numericRating);
        const isHalf = !isFull && (starIndex - 0.5 <= numericRating);
        return (
          <span key={starIndex} style={{ position: 'relative', display: 'inline-block', fontSize: '20px', color: '#e2e8f0', lineHeight: '1' }}>
            <span style={{ position: 'absolute', top: 0, left: 0, width: isFull ? '100%' : isHalf ? '50%' : '0%', overflow: 'hidden', color: '#f59e0b' }}>★</span>
            ★
          </span>
        );
      })}
    </div>
  );
};

const UserDashboardPage = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", address: "", sortBy: "name", order: "ASC" });
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState({ text: "", isErr: false });

  useEffect(() => {
    fetchStores();
  }, [filters]);

  const fetchStores = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await api.get(`/user/stores?${query}`);
      if (res.data.success) setStores(res.data.data);
    } catch (err) {
      console.error("Failed to fetch store listings");
    }
  };

  const handleRating = async (storeId, scoreValue) => {
    try {
      const res = await api.post("/user/ratings", { storeId, rating: scoreValue });
      if (res.data.success) {
        alert(res.data.message);
        fetchStores();
      }
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to process rating selection");
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setMsg({ text: "", isErr: false });
    try {
      const res = await api.put("/user/change-password", { password });
      if (res.data.success) {
        setMsg({ text: res.data.message, isErr: false });
        setPassword("");
      }
    } catch (err) {
      setMsg({ text: err?.response?.data?.message || "Password modification failed", isErr: true });
    }
  };

  return (
    <DashboardLayout title="Normal User Dashboard">
      <div style={{ background: "white", padding: "20px", borderRadius: "8px", marginBottom: "30px", border: "1px solid #e5e7eb" }}>
        <h4 style={{ margin: "0 0 12px 0" }}>Update Account Password</h4>
        {msg.text && <p style={{ color: msg.isErr ? "#ef4444" : "#10b981", fontSize: "14px", fontWeight: "bold" }}>{msg.text}</p>}
        <form onSubmit={handlePasswordUpdate} style={{ display: "flex", gap: "12px" }}>
          <input type="password" placeholder="New Password (8-16 chars, 1 Upper, 1 Special)" required value={password} onChange={e => setPassword(e.target.value)} style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px", width: "320px" }} />
          <button type="submit" style={{ padding: "8px 16px", background: "#1f2937", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Change Password</button>
        </form>
      </div>

      <h3 style={{ marginBottom: "15px" }}>Discover & Evaluate Stores</h3>
      <div style={{ display: "flex", gap: "12px", marginBottom: "25px", background: "white", padding: "15px", borderRadius: "8px", border: "1px solid #e5e7eb", flexWrap: "wrap" }}>
        <input type="text" placeholder="Search by Store Name..." onChange={e => setFilters({ ...filters, name: e.target.value })} style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px" }} />
        <input type="text" placeholder="Search by Address..." onChange={e => setFilters({ ...filters, address: e.target.value })} style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px" }} />
        <select onChange={e => setFilters({ ...filters, sortBy: e.target.value })} style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px" }}>
          <option value="name">Sort by Corporate Name</option>
          <option value="address">Sort by Location Address</option>
          <option value="overallRating">Sort by Performance Score</option>
        </select>
        <select onChange={e => setFilters({ ...filters, order: e.target.value })} style={{ padding: "8px", border: "1px solid #cbd5e1", borderRadius: "4px" }}>
          <option value="ASC">Ascending Order</option>
          <option value="DESC">Descending Order</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {stores.map(item => (
          <div key={item.id} style={{ background: "white", padding: "20px", borderRadius: "8px", border: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
            <h4 style={{ margin: "0 0 6px 0" }}>{item.name}</h4>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 12px 0" }}>📍 {item.address}</p>
            <div style={{ background: "#f8fafc", padding: "10px", borderRadius: "6px", marginBottom: "15px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "13px", color: "#475569" }}>Global:</span>
                <DisplayStars rating={item.overallRating} />
                <span style={{ fontSize: "13px", fontWeight: "bold" }}>({item.overallRating})</span>
              </div>
              <p style={{ margin: 0, fontSize: "13px" }}>Your Score: <b style={{ color: "#2563eb" }}>{item.userRating ? `★ ${item.userRating}` : "Not evaluated"}</b></p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: "#475569" }}>Assign:</span>
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} onClick={() => handleRating(item.id, star)} style={{ padding: "4px 8px", background: item.userRating === star ? "#2563eb" : "#e2e8f0", color: item.userRating === star ? "white" : "black", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "12px", fontWeight: "bold" }}>{star}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default UserDashboardPage;