import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const AdminRatingsPage = () => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get("/admin/ratings")
      .then((res) => setRatings(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="All Ratings">
      {loading ? <p>Loading...</p> : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                {["ID", "User", "Email", "Store", "Rating", "Date"].map((h) => (
                  <th key={h} style={{ padding: "12px 14px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ratings.map((r, idx) => (
                <tr key={r.id} style={{ background: idx % 2 === 0 ? "#fafafa" : "#fff", borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px 14px" }}>{r.id}</td>
                  <td style={{ padding: "10px 14px" }}>{r.userName}</td>
                  <td style={{ padding: "10px 14px", color: "#555" }}>{r.userEmail}</td>
                  <td style={{ padding: "10px 14px" }}>{r.storeName}</td>
                  <td style={{ padding: "10px 14px", color: "#f59e0b", fontWeight: 600 }}>{r.rating}</td>
                  <td style={{ padding: "10px 14px", color: "#555" }}>{new Date(r.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminRatingsPage;