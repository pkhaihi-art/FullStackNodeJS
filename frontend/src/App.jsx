import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminNewProduct from "./pages/AdminNewProduct";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <nav style={{
                display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #eee"
            }}>
                <Link to="/">Sản phẩm</Link>
                <Link to="/login">Đăng nhập</Link>
                <Link to="/register">Đăng ký</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Products />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />


                <Route path="/admin/new" element={
                    <ProtectedRoute role="admin">
                        <AdminNewProduct />
                    </ProtectedRoute>
                } />

                <Route path="*" element={<div style={{ padding: 24 }}>404</div>} />
            </Routes>
        </BrowserRouter>
    );
}
