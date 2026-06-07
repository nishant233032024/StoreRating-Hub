import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const UserStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", address: "" });
  const [ratingInputs, setRatingInputs] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchStores = async () => {
    setLoading(true);
    try {
      const res = await api.get("/user/stores", {
        params: { name: filters.name, address: filters.address, sortBy: "name", order: "asc" }
      });
      setStores(res.data.data || []);
    } catch (err) {
      setMessage(err?.response?.data?.message || "Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStores(); }, []);

  const handleSearch = (e) => { e.preventDefault(); fetchStores(); };

  const handleRatingInput = (storeId, value) =>
    setRatingInputs((prev) => ({ ...prev, [storeId]: value }));

  const handleSubmitOrUpdate = async (store) => {
    const rating = Number(ratingInputs[store.id]);
    if (!rating || rating < 1 || rating > 5) {
      setMessage("Please enter a valid rating between 1 and 5");
      return;
    }
    try {
      if (store.userSubmittedRating !== null && store.userSubmittedRating !== undefined) {
        await api.put(`/user/ratings/${store.id}`, { rating });
        setMessage(`Rating updated for ${store.name}`);
      } else {
        await api.post("/user/ratings", { storeId: store.id, rating });
        setMessage(`Rating submitted for ${store.name}`);
      }
      fetchStores();
    } catch (err) {
      setMessage(err?.response?.data?.message || "Action failed");
    }
  };

  const stars = (val) => val ? "★".repeat(val) + "☆".repeat(5 - val) : "☆☆☆☆☆";

  return (
    <DashboardLayout title="All Stores">
      <form onSubmit={handleSearch} style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <input
          placeholder="Search by store name"
          value={filters.name}
          onChange={(e) => setFilters((p) => ({ ...p, name: e.target.value }))}
          style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: 6, fontSize: 14, flex: 1, minWidth: 200 }}
        />
        <input
          placeholder="Search by address"
          value={filters.address}
          onChange={(e) => setFilters((p) => ({ ...p, address: e.target.value }))}
          style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: 6, fontSize: 14, flex: 1, minWidth: 200 }}
        />
        <button type="submit" style={{ padding: "8px 20px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>
          Search
        </button>
      </form>

      {message && (
        <div style={{ padding: "10px 16px", background: "#f0f8ff", border: "1px solid #b3d4f0", borderRadius: 6, marginBottom: 16, color: "#0066aa" }}>
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading stores...</p>
      ) : stores.length === 0 ? (
        <p>No stores found.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                <th style={{ padding: "12px 16px", textAlign: "left" }}>Store Name</th>
                <th style={{ padding: "12px 16px", textAlign: "left" }}>Address</th>
                <th style={{ padding: "12px 16px", textAlign: "center" }}>Overall Rating</th>
                <th style={{ padding: "12px 16px", textAlign: "center" }}>Your Rating</th>
                <th style={{ padding: "12px 16px", textAlign: "center" }}>Rate (1–5)</th>
                <th style={{ padding: "12px 16px", textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((store, idx) => (
                <tr key={store.id} style={{ background: idx % 2 === 0 ? "#fafafa" : "#fff", borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 500 }}>{store.name}</td>
                  <td style={{ padding: "12px 16px", color: "#555" }}>{store.address}</td>
                  <td style={{ padding: "12px 16px", textAlign: "center", color: "#f59e0b" }}>
                    {store.overallRating ? `${store.overallRating} ${stars(Math.round(store.overallRating))}` : "No ratings yet"}
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "center", color: store.userSubmittedRating ? "#16a34a" : "#999" }}>
                    {store.userSubmittedRating ?? "Not rated"}
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "center" }}>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      placeholder="1–5"
                      value={ratingInputs[store.id] ?? ""}
                      onChange={(e) => handleRatingInput(store.id, e.target.value)}
                      style={{ width: 60, padding: "6px", border: "1px solid #ddd", borderRadius: 4, textAlign: "center" }}
                    />
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "center" }}>
                    <button
                      onClick={() => handleSubmitOrUpdate(store)}
                      style={{
                        padding: "6px 14px",
                        background: store.userSubmittedRating ? "#0066aa" : "#16a34a",
                        color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13
                      }}
                    >
                      {store.userSubmittedRating ? "Update" : "Submit"}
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

export default UserStoresPage;