import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

/* ================= ROOT ================= */
export default function AuthSlider() {
  const [mode, setMode] = useState("login");
  const [sliding, setSliding] = useState(false);

  // ✅ Đã login → Home
  const token = localStorage.getItem("token");
  if (token) {
    return <Navigate to="/" replace />;
  }

  const switchToRegister = () => {
    setSliding(true);
    setTimeout(() => setMode("register"), 300);
  };

  const switchToLogin = () => {
    setSliding(false);
    setTimeout(() => setMode("login"), 300);
  };

  return (
    <div className="auth-wrapper">
      <div className={`auth-container ${sliding ? "register-mode" : ""}`}>

        {/* FORM */}
        <div className="form-panel">
          {mode === "login" ? <LoginForm /> : <RegisterForm />}
        </div>

        {/* PANEL ĐỎ */}
        <div className="overlay-panel">
          {mode === "login" ? (
            <>
              <h2>Hello, Friend!</h2>
              <p>Enter your personal details and start journey with us</p>
              <button onClick={switchToRegister}>SIGN UP</button>
            </>
          ) : (
            <>
              <h2>Welcome Back!</h2>
              <p>Sign in with Email & Password</p>
              <button onClick={switchToLogin}>SIGN IN</button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

/* ================= LOGIN ================= */
function LoginForm() {
  const navigate = useNavigate();

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const newErrors = {};
    if (!values.email) newErrors.email = "Email is required";
    if (!values.password) newErrors.password = "Password is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) return;

    setLoading(true);

    try {
      const res = await api.post("/auth/login", values);

      // ✅ SAVE TOKEN
      localStorage.setItem("token", res.data.token);

      // ✅ HOME
      navigate("/", { replace: true });
    } catch (err) {
      setErrors({
        email: "",
        password: err.response?.data?.message || "Login failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-inner">
      <h2>Sign In</h2>

      <Input
        placeholder="Email"
        value={values.email}
        error={errors.email}
        onChange={(e) => {
          setValues({ ...values, email: e.target.value });
          if (errors.email) setErrors({ ...errors, email: "" });
        }}
      />

      <Input
        type="password"
        placeholder="Password"
        value={values.password}
        error={errors.password}
        onChange={(e) => {
          setValues({ ...values, password: e.target.value });
          if (errors.password) setErrors({ ...errors, password: "" });
        }}
      />

      <span className="forgot">Forgot your password?</span>

      <button className="primary" onClick={handleSubmit} disabled={loading}>
        {loading ? "Signing in..." : "SIGN IN"}
      </button>
    </div>
  );
}

/* ================= REGISTER ================= */
function RegisterForm() {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const newErrors = {};
    if (!values.username) newErrors.username = "Username is required";
    if (!values.email) newErrors.email = "Email is required";
    if (!values.password) newErrors.password = "Password is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) return;

    setLoading(true);

    try {
      // ✅ REGISTER
      await api.post("/auth/register", values);

      // ✅ AUTO LOGIN
      const res = await api.post("/auth/login", {
        email: values.email,
        password: values.password,
      });

      localStorage.setItem("token", res.data.token);

      // ✅ HOME
      navigate("/", { replace: true });
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-inner">
      <h2>Create Account</h2>

      <Input
        placeholder="Username"
        value={values.username}
        error={errors.username}
        onChange={(e) => {
          setValues({ ...values, username: e.target.value });
          if (errors.username) setErrors({ ...errors, username: "" });
        }}
      />

      <Input
        placeholder="Email"
        value={values.email}
        error={errors.email}
        onChange={(e) => {
          setValues({ ...values, email: e.target.value });
          if (errors.email) setErrors({ ...errors, email: "" });
        }}
      />

      <Input
        type="password"
        placeholder="Password"
        value={values.password}
        error={errors.password}
        onChange={(e) => {
          setValues({ ...values, password: e.target.value });
          if (errors.password) setErrors({ ...errors, password: "" });
        }}
      />

      <button className="primary" onClick={handleSubmit} disabled={loading}>
        {loading ? "Creating..." : "SIGN UP"}
      </button>
    </div>
  );
}

/* ================= INPUT (FIX HEIGHT) ================= */
function Input({ error, ...props }) {
  return (
    <div className="input-group">
      <input className={error ? "error" : ""} {...props} />

      {/* 🔥 GIỮ CHỖ – KHÔNG ĐỔI HEIGHT */}
      <span className={`error-text ${error ? "show" : ""}`}>
        {error || " "}
      </span>
    </div>
  );
}
