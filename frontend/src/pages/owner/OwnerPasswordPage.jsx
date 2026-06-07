import { useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";

const OwnerPasswordPage = () => {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      const res = await api.patch("/owner/password", form);
      setMessage(res.data.message);
      setForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update password");
    }
  };

  const inputStyle = { width: "100%", padding: "10px 12px", border: "1px solid #ddd", borderRadius: 6, fontSize: 14, boxSizing: "border-box" };

  return (
    <DashboardLayout title="Change Password">
      <div style={{ maxWidth: 420 }}>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>Current Password</label>
            <input type="password" name="currentPassword" value={form.currentPassword} onChange={handleChange} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 4, fontWeight: 500 }}>New Password</label>
            <input type="password" name="newPassword" placeholder="8–16 chars, uppercase + special char" value={form.newPassword} onChange={handleChange} required style={inputStyle} />
          </div>
          {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}
          {message && <p style={{ color: "green", margin: 0 }}>{message}</p>}
          <button type="submit" style={{ padding: 12, background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>
            Update Password
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default OwnerPasswordPage;