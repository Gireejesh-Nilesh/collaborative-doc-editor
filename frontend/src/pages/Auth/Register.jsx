import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, password }),
      });

      setSuccess(true);
      setTimeout(() => navigate("/login"), 2500);
    } catch (err) {
      setError(
        err.message || "Registration failed. Username or email might be taken.",
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>
          Sign up to start sharing documents with your team
        </p>

        {error && <div style={styles.errorAlert}>{error}</div>}
        {success && (
          <div style={styles.successAlert}>
            Account created! Redirecting to sign in...
          </div>
        )}

        <form onSubmit={handleRegisterSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a screen name"
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              style={styles.input}
            />
          </div>
          <button type="submit" style={styles.btn}>
            Register Developer Profile
          </button>
        </form>

        <p style={styles.switchText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Sign in instead
          </Link>
        </p>
      </div>
    </div>
  );
};

// Reuses the identical input styling tokens as the Login component for visual harmony
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "calc(100vh - 120px)",
    background: "#f5f6f9",
  },
  card: {
    background: "#fff",
    padding: "3rem",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    width: "100%",
    maxWidth: "420px",
  },
  title: {
    fontSize: "1.75rem",
    marginBottom: "0.5rem",
    color: "#1e1e2e",
    textAlign: "center",
    fontWeight: "700",
  },
  subtitle: {
    color: "#6b7280",
    marginBottom: "2rem",
    fontSize: "0.9rem",
    textAlign: "center",
  },
  form: { display: "flex", flexDirection: "column", gap: "1.25rem" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "0.4rem" },
  label: { fontSize: "0.85rem", fontWeight: "600", color: "#4b5563" },
  input: {
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "0.95rem",
  },
  btn: {
    background: "#98c379",
    color: "#282c34",
    border: "none",
    padding: "0.75rem",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  errorAlert: {
    backgroundColor: "#fdeded",
    color: "#5f2120",
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    fontSize: "0.85rem",
    border: "1px solid #f5c6cb",
  },
  successAlert: {
    backgroundColor: "#e6f4ea",
    color: "#137333",
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    fontSize: "0.85rem",
    border: "1px solid #ceead6",
  },
  switchText: {
    marginTop: "1.5rem",
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#4b5563",
  },
  link: { color: "#3b82f6", textDecoration: "none", fontWeight: "600" },
};

export default Register;
