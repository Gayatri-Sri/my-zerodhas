import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

/*
  Signup.js
  - USE_FAKE_AUTH: true => simulate signup (UI-only) and redirect immediately
  - REDIRECT_URL: The full URL to your Dashboard app (dashboard folder). 
      Set it to 'http://localhost:3000' or whatever host:port your dashboard runs on.
  - If you later merge dashboard into the same SPA, change REDIRECT_TO_EXTERNAL = false
    and set REDIRECT_PATH to the internal route (e.g. "/dashboard" or "/buy").
*/

const USE_FAKE_AUTH = true;            // set false when you want to call backend
const REDIRECT_TO_EXTERNAL = true;     // true -> use full URL; false -> use internal navigate()
const REDIRECT_URL = "http://localhost:3000"; // <--- dashboard app URL
const REDIRECT_PATH = "/";             // if internal route (when REDIRECT_TO_EXTERNAL = false)

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function doRedirect() {
    if (REDIRECT_TO_EXTERNAL) {
      // full-page redirect to the external dashboard app
      window.location.href = REDIRECT_URL;
    } else {
      // internal navigation inside same SPA
      navigate(REDIRECT_PATH);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // client-side validation
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError("Please fill all fields.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // ---------- FAKE AUTH (UI testing) ----------
    if (USE_FAKE_AUTH) {
      setLoading(true);
      setTimeout(() => {
        // simulate storing credentials
        localStorage.setItem("authToken", "demo-token-123");
        localStorage.setItem("userName", form.name || "Demo User");
        setLoading(false);
        doRedirect();
      }, 600);
      return;
    }
    // ---------- END FAKE AUTH ----------

    // ----- REAL BACKEND SIGNUP -----
    setLoading(true);
    try {
      // adjust URL if your backend is on a different host/port
      const res = await axios.post("/api/auth/signup", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      const token = res?.data?.token || res?.data?.authToken || res?.data?.data?.token;
      if (!token) throw new Error("No token returned from server");

      localStorage.setItem("authToken", token);
      localStorage.setItem("userName", res?.data?.user?.name || form.name);

      doRedirect();
    } catch (err) {
      console.error(err);
      if (err?.response?.status === 404) {
        setError("Signup API not found (404). Check backend route.");
      } else {
        setError(err?.response?.data?.message || err.message || "Signup failed.");
      }
    } finally {
      setLoading(false);
    }
  }

  // Inline styles (kept same as before)
  const outer = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f6f7fb",
    padding: "20px",
  };

  const card = {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    borderRadius: "12px",
    padding: "28px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
  };

  const title = {
    margin: 0,
    marginBottom: "4px",
    fontSize: "26px",
    fontWeight: "600",
    textAlign: "center",
  };

  const subtitle = {
    textAlign: "center",
    marginBottom: "18px",
    color: "#555",
    fontSize: "14px",
  };

  const inputBase = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d6d9e0",
    marginBottom: "12px",
    fontSize: "15px",
    outline: "none",
    transition: "box-shadow 0.2s",
  };

  const button = {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "4px",
  };

  const errorBox = {
    background: "#ffe5e5",
    color: "#d40000",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "12px",
    textAlign: "center",
  };

  return (
    <div style={outer}>
      <div style={card}>
        <h1 style={title}>Create Account</h1>
        <p style={subtitle}>Join and start exploring</p>

        {error && <div style={errorBox}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={inputBase}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={inputBase}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={inputBase}
          />

          <input
            name="confirm"
            type="password"
            placeholder="Confirm Password"
            value={form.confirm}
            onChange={handleChange}
            style={inputBase}
          />

          <button type="submit" style={button} disabled={loading}>
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>


      </div>
    </div>
  );
}

export default Signup;
