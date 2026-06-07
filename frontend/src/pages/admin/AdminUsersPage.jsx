import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: "", email: "", address: "", role: "" });
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/users", { params: filters });
      setUsers(res.data.data || []);
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSearch = (e) => { e.preventDefault(); fetchUsers(); };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch { alert("Delete failed"); }
  };

  const inputStyle = { padding: "8px 10px", border: "1px solid #ddd", borderRadius: 5, fontSize: 13 };

  return (
    <DashboardLayout title="Manage Users">
      <form onSubmit={handleSearch} style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <input placeholder="Name" value={filters.name} onChange={(e) => setFilters((p) => ({ ...p, name: e.target.value }))} style={inputStyle} />
        <input placeholder="Email" value={filters.email} onChange={(e) => setFilters((p) => ({ ...p, email: e.target.value }))} style={inputStyle} />
        <input placeholder="Address" value={filters.address} onChange={(e) => setFilters((p) => ({ ...p, address: e.target.value }))} style={inputStyle} />
        <select value={filters.role} onChange={(e) => setFilters((p) => ({ ...p, role: e.target.value }))} style={inputStyle}>
          <option value="">All Roles</option>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
          <option value="STORE_OWNER">STORE_OWNER</option>
        </select>
        <button type="submit" style={{ padding: "8px 16px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer" }}>Filter</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                {["ID", "Name", "Email", "Address", "Role", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "12px 14px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, idx) => (
                <tr key={u.id} style={{ background: idx % 2 === 0 ? "#fafafa" : "#fff", borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px 14px" }}>{u.id}</td>
                  <td style={{ padding: "10px 14px" }}>{u.name}</td>
                  <td style={{ padding: "10px 14px", color: "#555" }}>{u.email}</td>
                  <td style={{ padding: "10px 14px", color: "#555", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.address}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ padding: "2px 8px", borderRadius: 12, fontSize: 12, background: u.role === "ADMIN" ? "#fef3c7" : u.role === "STORE_OWNER" ? "#e0f2fe" : "#f0fdf4", color: "#333" }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <button onClick={() => handleDelete(u.id)} style={{ padding: "4px 12px", background: "#dc2626", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 12 }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminUsersPage;