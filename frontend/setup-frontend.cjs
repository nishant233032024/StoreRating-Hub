const fs = require("fs");
const path = require("path");

const rootDir = process.cwd();

const files = {
  "src/api/axios.js": `import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

export default api;
`,

  "src/components/Navbar.jsx": `import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "16px", borderBottom: "1px solid #ddd" }}>
      <ul style={{ display: "flex", gap: "16px", listStyle: "none", margin: 0, padding: 0 }}>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/user/stores">User Stores</Link></li>
        <li><Link to="/owner/dashboard">Owner Dashboard</Link></li>
        <li><Link to="/admin/dashboard">Admin Dashboard</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
`,

  "src/components/ProtectedRoute.jsx": `import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
`,

  "src/components/Loader.jsx": `const Loader = () => {
  return <div style={{ padding: "16px" }}>Loading...</div>;
};

export default Loader;
`,

  "src/components/RatingForm.jsx": `const RatingForm = () => {
  return (
    <form style={{ display: "grid", gap: "12px", maxWidth: "400px" }}>
      <h3>Rate Store</h3>
      <input type="number" min="1" max="5" placeholder="Enter rating (1-5)" />
      <textarea placeholder="Write your review"></textarea>
      <button type="submit">Submit Rating</button>
    </form>
  );
};

export default RatingForm;
`,

  "src/context/AuthContext.jsx": `import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Demo User",
    role: "admin",
  });

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const value = useMemo(
    () => ({
      user,
      setUser,
      login,
      logout,
      isAuthenticated: !!user,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
`,

  "src/layouts/DashboardLayout.jsx": `import Navbar from "../components/Navbar";

const DashboardLayout = ({ title, children }) => {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h1>{title}</h1>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
`,

  "src/pages/auth/LoginPage.jsx": `const LoginPage = () => {
  return (
    <div style={{ padding: "24px" }}>
      <h2>Login Page</h2>
      <p>Login form will come here.</p>
    </div>
  );
};

export default LoginPage;
`,

  "src/pages/auth/RegisterPage.jsx": `const RegisterPage = () => {
  return (
    <div style={{ padding: "24px" }}>
      <h2>Register Page</h2>
      <p>Register form will come here.</p>
    </div>
  );
};

export default RegisterPage;
`,

  "src/pages/user/UserStoresPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";
import RatingForm from "../../components/RatingForm";

const UserStoresPage = () => {
  return (
    <DashboardLayout title="User Stores">
      <p>List of stores for users.</p>
      <RatingForm />
    </DashboardLayout>
  );
};

export default UserStoresPage;
`,

  "src/pages/user/UserPasswordPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const UserPasswordPage = () => {
  return (
    <DashboardLayout title="User Password">
      <p>Change user password here.</p>
    </DashboardLayout>
  );
};

export default UserPasswordPage;
`,

  "src/pages/owner/OwnerDashboardPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const OwnerDashboardPage = () => {
  return (
    <DashboardLayout title="Owner Dashboard">
      <p>Owner dashboard content goes here.</p>
    </DashboardLayout>
  );
};

export default OwnerDashboardPage;
`,

  "src/pages/owner/OwnerPasswordPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const OwnerPasswordPage = () => {
  return (
    <DashboardLayout title="Owner Password">
      <p>Change owner password here.</p>
    </DashboardLayout>
  );
};

export default OwnerPasswordPage;
`,

  "src/pages/admin/AdminDashboardPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const AdminDashboardPage = () => {
  return (
    <DashboardLayout title="Admin Dashboard">
      <p>Admin dashboard overview goes here.</p>
    </DashboardLayout>
  );
};

export default AdminDashboardPage;
`,

  "src/pages/admin/AdminUsersPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const AdminUsersPage = () => {
  return (
    <DashboardLayout title="Admin Users">
      <p>Manage users here.</p>
    </DashboardLayout>
  );
};

export default AdminUsersPage;
`,

  "src/pages/admin/AdminStoresPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const AdminStoresPage = () => {
  return (
    <DashboardLayout title="Admin Stores">
      <p>Manage stores here.</p>
    </DashboardLayout>
  );
};

export default AdminStoresPage;
`,

  "src/pages/admin/AdminRatingsPage.jsx": `import DashboardLayout from "../../layouts/DashboardLayout";

const AdminRatingsPage = () => {
  return (
    <DashboardLayout title="Admin Ratings">
      <p>Manage ratings here.</p>
    </DashboardLayout>
  );
};

export default AdminRatingsPage;
`,

  "src/routes/AppRoutes.jsx": `import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import UserStoresPage from "../pages/user/UserStoresPage";
import UserPasswordPage from "../pages/user/UserPasswordPage";
import OwnerDashboardPage from "../pages/owner/OwnerDashboardPage";
import OwnerPasswordPage from "../pages/owner/OwnerPasswordPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminStoresPage from "../pages/admin/AdminStoresPage";
import AdminRatingsPage from "../pages/admin/AdminRatingsPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/user/stores"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserStoresPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/password"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserPasswordPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/dashboard"
          element={
            <ProtectedRoute allowedRoles={["owner"]}>
              <OwnerDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/password"
          element={
            <ProtectedRoute allowedRoles={["owner"]}>
              <OwnerPasswordPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminUsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/stores"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminStoresPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/ratings"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminRatingsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
`,

  "src/App.jsx": `import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
`,

  "src/main.jsx": `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
`,
};

for (const [relativePath, content] of Object.entries(files)) {
  const fullPath = path.join(rootDir, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

console.log("Boilerplate structure created successfully.");