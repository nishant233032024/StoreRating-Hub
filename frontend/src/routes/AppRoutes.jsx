import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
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
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/user/stores" element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserStoresPage />
          </ProtectedRoute>
        } />
        <Route path="/user/password" element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserPasswordPage />
          </ProtectedRoute>
        } />

        <Route path="/owner/dashboard" element={
          <ProtectedRoute allowedRoles={["STORE_OWNER"]}>
            <OwnerDashboardPage />
          </ProtectedRoute>
        } />
        <Route path="/owner/password" element={
          <ProtectedRoute allowedRoles={["STORE_OWNER"]}>
            <OwnerPasswordPage />
          </ProtectedRoute>
        } />

        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminUsersPage />
          </ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminStoresPage />
          </ProtectedRoute>
        } />
        <Route path="/admin/ratings" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminRatingsPage />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;