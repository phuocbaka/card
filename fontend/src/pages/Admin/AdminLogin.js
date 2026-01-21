import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import "./AdminLogin.css";

export default function AdminLogin() {
  const navigate = useNavigate();

  // 🔹 STATE (PHẢI Ở TRÊN CÙNG)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // 🔹 CHECK LOGIN (SAU HOOKS)
  const isLoggedIn = !!localStorage.getItem("adminToken");

  // 🔹 Regex email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateEmail = (value) => {
    if (!value) return "Vui lòng nhập email";
    if (!emailRegex.test(value)) return "Email không đúng định dạng";
    return "";
  };

  const validatePassword = (value) => {
    if (!value) return "Vui lòng nhập mật khẩu";
    if (value.length < 6) return "Mật khẩu tối thiểu 6 ký tự";
    return "";
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (submitted) {
      setErrors((prev) => ({
        ...prev,
        email: validateEmail(value),
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (submitted) {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(value),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setErrors({
      email: emailError,
      password: passwordError,
    });

    if (emailError || passwordError) return;

    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/admin/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error();

      // ✅ SAVE TOKEN
      localStorage.setItem("adminToken", data.token);

      // ✅ REDIRECT
      navigate("/admin/dashboard", { replace: true });

    } catch {
      setErrors({
        email: "",
        password: "Email hoặc mật khẩu không đúng",
      });
    } finally {
      setLoading(false);
    }
  };

  // 🔹 REDIRECT SAU KHI KHAI BÁO HOOK
  if (isLoggedIn) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>Admin Panel</h2>
        <p className="subtitle">Login to manage system</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* EMAIL */}
          <div className="field">
            <input
              type="text"
              placeholder="Admin email"
              value={email}
              onChange={handleEmailChange}
            />
            {submitted && errors.email && (
              <p className="admin-error-text">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="field">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
            />
            {submitted && errors.password && (
              <p className="admin-error-text">{errors.password}</p>
            )}
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
