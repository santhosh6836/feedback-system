// App.jsx
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import LoginPage from "./components/LoginPage";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import "./App.css";

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

function AppRoutes() {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);

  // ✅ Handles login and redirects to role-based dashboard
  const handleLogin = (role) => {
    setUserRole(role);
    if (role === "admin") {
      navigate("/admin");
    } else if (role === "student") {
      navigate("/student");
    }
  };

  // ✅ Logout → clears state and returns to login
  const handleLogout = () => {
    setUserRole(null);
    navigate("/", { replace: true });
  };

  // ✅ Role switch → logs out and returns to login
  const handleRoleSwitch = () => {
    setUserRole(null);
    navigate("/", { replace: true });
  };

  return (
    <Routes>
      {/* ✅ Login page */}
      <Route path="/" element={<LoginPage onLogin={handleLogin} />} />

      {/* ✅ Admin dashboard */}
      <Route
        path="/admin"
        element={
          userRole === "admin" ? (
            <AdminDashboard
              onLogout={handleLogout}
              onRoleSwitch={handleRoleSwitch}
            />
          ) : (
            <LoginPage onLogin={handleLogin} />
          )
        }
      />

      {/* ✅ Student dashboard */}
      <Route
        path="/student"
        element={
          userRole === "student" ? (
            <StudentDashboard
              onLogout={handleLogout}
              onRoleSwitch={handleRoleSwitch}
            />
          ) : (
            <LoginPage onLogin={handleLogin} />
          )
        }
      />

      {/* ✅ Catch-all route */}
      <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
    </Routes>
  );
}

export default App;
