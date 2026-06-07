import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{
      padding: "12px 24px",
      borderBottom: "1px solid #ddd",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#1a1a2e",
      color: "#fff"
    }}>
      <span style={{ fontWeight: "bold", fontSize: 18 }}>StoreHub</span>

      <ul style={{ display: "flex", gap: "20px", listStyle: "none", margin: 0, padding: 0 }}>
        {user?.role === "USER" && (
          <>
            <li><Link to="/user/stores" style={{ color: "#fff", textDecoration: "none" }}>Stores</Link></li>
            <li><Link to="/user/password" style={{ color: "#fff", textDecoration: "none" }}>Change Password</Link></li>
          </>
        )}
        {user?.role === "STORE_OWNER" && (
          <>
            <li><Link to="/owner/dashboard" style={{ color: "#fff", textDecoration: "none" }}>Dashboard</Link></li>
            <li><Link to="/owner/password" style={{ color: "#fff", textDecoration: "none" }}>Change Password</Link></li>
          </>
        )}
        {user?.role === "ADMIN" && (
          <>
            <li><Link to="/admin/dashboard" style={{ color: "#fff", textDecoration: "none" }}>Dashboard</Link></li>
            <li><Link to="/admin/users" style={{ color: "#fff", textDecoration: "none" }}>Users</Link></li>
            <li><Link to="/admin/stores" style={{ color: "#fff", textDecoration: "none" }}>Stores</Link></li>
          </>
        )}
      </ul>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {user && <span style={{ color: "#aaa", fontSize: 14 }}>{user.name?.split(" ")[0]} ({user.role})</span>}
        {user
          ? <button onClick={handleLogout} style={{ padding: "6px 14px", cursor: "pointer" }}>Logout</button>
          : <Link to="/login" style={{ color: "#fff" }}>Login</Link>
        }
      </div>
    </nav>
  );
};

export default Navbar;