import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const AdminStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", email: "", address: "" });
  const [loading, setLoading] = useState(false);

  const fetchStores = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/stores", { params: filters });
      setStores(res.data.data || []);
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchStores(); }, []);

  const handleSearch = (e) => { e.preventDefault(); fetchStores(); };

  const inputStyle = { padding: "8px 10px", border: "1px solid #ddd", borderRadius: 5, fontSize: 13 };

  return (
    <DashboardLayout title="Manage Stores">
      <form onSubmit={handleSearch} style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <input placeholder="Name" value={filters.name} onChange={(e) => setFilters((p) => ({ ...p, name: e.target.value }))} style={inputStyle} />
        <input placeholder="Email" value={filters.email} onChange={(e) => setFilters((p) => ({ ...p, email: e.target.value }))} style={inputStyle} />
        <input placeholder="Address" value={filters.address} onChange={(e) => setFilters((p) => ({ ...p, address: e.target.value }))} style={inputStyle} />
        <button type="submit" style={{ padding: "8px 16px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer" }}>Filter</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                {["ID", "Store Name", "Email", "Address", "Owner", "Rating"].map((h) => (
                  <th key={h} style={{ padding: "12px 14px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stores.map((s, idx) => (
                <tr key={s.id} style={{ background: idx % 2 === 0 ? "#fafafa" : "#fff", borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px 14px" }}>{s.id}</td>
                  <td style={{ padding: "10px 14px", fontWeight: 500 }}>{s.name}</td>
                  <td style={{ padding: "10px 14px", color: "#555" }}>{s.email}</td>
                  <td style={{ padding: "10px 14px", color: "#555" }}>{s.address}</td>
                  <td style={{ padding: "10px 14px" }}>{s.ownerName}</td>
                  <td style={{ padding: "10px 14px", color: "#f59e0b", fontWeight: 600 }}>{s.overallRating ?? "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminStoresPage;