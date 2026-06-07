import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      setSuccess(response?.data?.message || "Registration successful");

      setForm({
        name: "",
        email: "",
        address: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      if (err?.response?.data?.errors?.length) {
        setError(err.response.data.errors.map((e) => e.message).join(", "));
      } else {
        setError(err?.response?.data?.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>
          Name: 20–60 chars · Password: 8–16 chars, 1 uppercase, 1 special char
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label htmlFor="name" style={styles.label}>
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="email" style={styles.label}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="address" style={styles.label}>
              Address
            </label>
            <textarea
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter address"
              rows="4"
              style={styles.textarea}
              required
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="password" style={styles.label}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="8–16 chars, uppercase + special char"
              style={styles.input}
              required
            />
          </div>

          {error ? <p style={styles.error}>{error}</p> : null}
          {success ? <p style={styles.success}>{success}</p> : null}

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f4f4",
    padding: "24px",
  },
  card: {
    width: "100%",
    maxWidth: "640px",
    backgroundColor: "#ffffff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: {
    margin: 0,
    marginBottom: "8px",
    textAlign: "center",
    fontSize: "36px",
    fontWeight: "700",
    color: "#1f1f1f",
  },
  subtitle: {
    margin: 0,
    marginBottom: "28px",
    textAlign: "center",
    fontSize: "16px",
    color: "#666",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#444",
  },
  input: {
    height: "48px",
    padding: "0 14px",
    border: "1px solid #d0d0d0",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
  },
  textarea: {
    padding: "12px 14px",
    border: "1px solid #d0d0d0",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
    resize: "vertical",
  },
  button: {
    height: "48px",
    marginTop: "6px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#1c2240",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
  },
  error: {
    margin: 0,
    color: "#d93025",
    fontSize: "15px",
    textAlign: "center",
    lineHeight: "1.5",
  },
  success: {
    margin: 0,
    color: "#188038",
    fontSize: "15px",
    textAlign: "center",
    lineHeight: "1.5",
  },
  footerText: {
    marginTop: "18px",
    textAlign: "center",
    fontSize: "15px",
    color: "#555",
  },
  link: {
    color: "#1c2240",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default RegisterPage;