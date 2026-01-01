import React, { useState } from "react";
import { Link } from "react-router-dom";
import PregBotLogo from "../assets/pregbot1_logo1.jpg";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSignup = () => {
    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    if (!agreed) {
      alert("Please accept Terms & Conditions");
      return;
    }
    console.log({ username, email, password });
    alert("Signup successful!");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <img src={PregBotLogo} alt="PregBot" style={styles.logo} />
          <h2 style={styles.logoText}>PregAIBot</h2>
        </div>

        <h3 style={styles.title}>New here? Signup is easy</h3>
        <p style={styles.subtitle}>It only takes a few steps</p>

        <input
          type="text"
          placeholder="Username"
          style={styles.input}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label style={styles.checkboxContainer}>
          <input
            type="checkbox"
            style={styles.checkbox}
            checked={agreed}
            onChange={() => setAgreed(!agreed)}
          />
          <span>I agree to all Terms and Conditions</span>
        </label>

        <button style={styles.button} onClick={handleSignup}>
          Sign Up
        </button>

        <p style={styles.loginLink}>
          I already have an account?{" "}
          <Link to="/login" style={styles.createLink}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#f4eff7",
  },
  card: {
    width: "390px",
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0px 4px 14px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: "15px",
  },
  logo: {
    width: "70px",
    height: "70px",
    marginRight: "12px",
  },
  logoText: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#222",
    margin: 0,
  },
  title: {
    fontSize: "18px",
    fontWeight: "600",
    margin: "5px 0",
    color: "#222",
  },
  subtitle: {
    color: "#666",
    marginBottom: "20px",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  checkboxContainer: {
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    color: "#555",
    marginTop: "8px",
    marginBottom: "15px",
  },
  checkbox: {
    marginRight: "6px",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "8px",
    border: "none",
    backgroundImage: "linear-gradient(to right, #ff416c, #8e2de2)",
    color: "#fff",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "16px",
    fontWeight: "bold",
  },
  loginLink: {
    marginTop: "20px",
    fontSize: "14px",
  },
  createLink: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Signup;
