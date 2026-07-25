import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";
import ChangePassword from "../pages/Auth/ChangePassword";
import InvoiceList from "../pages/Invoices/InvoiceList";
import CreateInvoice from "../pages/Invoices/CreateInvoice";
import CustomerList from "../pages/Customers/CustomerList";
import ProductList from "../pages/Products/ProductList";
import CreateProduct from "../pages/Products/CreateProduct";

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="change-password" element={<ChangePassword />} />

        <Route path="invoices" element={<InvoiceList />} />

        <Route path="invoices/create" element={<CreateInvoice />} />

        <Route path="customers" element={<CustomerList />} />

        <Route path="products" element={<ProductList />} />

        <Route path="/products/create" element={<CreateProduct />} />
      </Route>
    </Routes>
  );
}
