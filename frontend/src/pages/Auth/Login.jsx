import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../services/api";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // Connects directly to your Spring Boot WebSecurity authenticate mapping
      const responseData = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          usernameOrEmail: username,
          password: password,
        }),
      });

      // Extract the token string safely from any common DTO naming structures
      const extractedToken =
        responseData?.token || responseData?.accessToken || responseData?.jwt;

      if (extractedToken) {
        login(extractedToken, username);
        navigate("/workspace"); // Route cleanly into dashboard space
      } else {
        console.error("Backend Payload Keys Received:", responseData);
        throw new Error("Invalid backend token response structure.");
      }
    } catch (err) {
      setError(err.message || "Invalid username or password credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>
          Sign in to access your shared code architecture canvas
        </p>

        {error && <div style={styles.errorAlert}>{error}</div>}

        <form onSubmit={handleFormSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g., nilesh_owner"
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
              placeholder="••••••••"
              style={styles.input}
            />
          </div>
          <button type="submit" disabled={isSubmitting} style={styles.btn}>
            {isSubmitting ? "Authenticating Workspace..." : "Sign In"}
          </button>
        </form>

        <p style={styles.switchText}>
          Don't have an account?{" "}
          <Link to="/register" style={styles.link}>
            Create one here
          </Link>
        </p>
      </div>
    </div>
  );
};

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
    lineHeight: "1.5",
  },
  form: { display: "flex", flexDirection: "column", gap: "1.25rem" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "0.4rem" },
  label: { fontSize: "0.85rem", fontWeight: "600", color: "#4b5563" },
  input: {
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "0.95rem",
    outline: "none",
  },
  btn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "0.75rem",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "0.5rem",
    transition: "background 0.2s",
  },
  errorAlert: {
    backgroundColor: "#fdeded",
    color: "#5f2120",
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    fontSize: "0.85rem",
    border: "1px solid #f5c6cb",
    marginBottom: "1rem",
  },
  switchText: {
    marginTop: "1.5rem",
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#4b5563",
  },
  link: { color: "#3b82f6", textDecoration: "none", fontWeight: "600" },
};

export default Login;
