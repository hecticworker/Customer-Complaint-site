import { Routes, Route, Navigate } from "react-router-dom";
// import "./App.css";

import Layout from "./pages/Layout/Layout.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx"
import SubmitComplaint from "./pages/SubmitComplaint/SubmitComplaint.jsx"

import AuthBg from "./pages/Layout/AuthBg.jsx"
import Login from "./pages/Auth/Login.jsx"
import Register from "./pages/Auth/Register.jsx"
import ChangePass from "./pages/Auth/ChangePass.jsx"
import ForgotPass from "./pages/Auth/ForgotPass.jsx"
import VerifyOTP from "./pages/Auth/VerifyOTP.jsx"

import AdminLogin from "./pages/Admin/Auth/Login.jsx"
import AdminRegister from "./pages/Admin/Auth/Register.jsx"
import AdminLayout from "./pages/Admin/Layout/Layout.jsx"
import AdminDashboard from "./pages/Admin/Dashboard.jsx"
import Employees from "./pages/Admin/Employees.jsx"
import Users from "./pages/Admin/Users.jsx"
import Tickets from "./pages/Admin/Tickets.jsx"
import SingleUserTicket from "./pages/Admin/SingleUserTicket.jsx"

function App() {
  return (
    <Routes>
      <Route element={<AuthBg />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPass />} />
        <Route path="/change-pass" element={<ChangePass />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
      </Route>

      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/submit-complaint" element={<SubmitComplaint />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/employees" element={<Employees />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/tickets" element={<Tickets />} />
        <Route path="/admin/user-ticket/101" element={<SingleUserTicket />} />
      </Route>
    </Routes>
  )
}
export default App
